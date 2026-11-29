#!/usr/bin/env node
/**
 * Barrierefreiheits-Prüfung mit axe-core (aktuelle Version) über alle Seiten,
 * in zwei Viewports (Desktop + Mobil). Bricht bei jedem Verstoß ab.
 *
 * Chrome: CHROME_PATH setzen, sonst wird /usr/bin/google-chrome bzw. der
 * von Puppeteer mitgelieferte Browser verwendet.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, extname, relative } from "node:path";
import puppeteer from "puppeteer";

const ROOT = new URL("..", import.meta.url).pathname;
const SITE = join(ROOT, "site");
const BASE = process.env.SITE_URL || "http://127.0.0.1:8080";
const AXE = readFileSync(join(ROOT, "node_modules/axe-core/axe.min.js"), "utf8");

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

const pages = walk(SITE)
  .filter((f) => extname(f) === ".html")
  .map((f) => {
    const rel = relative(SITE, f);
    return rel === "index.html" ? "/" : "/" + rel.replace(/index\.html$/, "");
  })
  .sort();

const candidates = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));

const browser = await puppeteer.launch({
  executablePath,
  args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
});

const viewports = [
  { name: "desktop", width: 1280, height: 900 },
  { name: "mobil", width: 390, height: 844 },
];

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
let failures = 0;

for (const vp of viewports) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
  for (const path of pages) {
    await page.goto(BASE + path, { waitUntil: "networkidle0" });
    await page.evaluate(AXE);
    const result = await page.evaluate(
      (tags) =>
        window.axe.run(document, { runOnly: { type: "tag", values: tags } }).then((r) => ({
          violations: r.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            help: v.help,
            nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
            count: v.nodes.length,
          })),
        })),
      TAGS,
    );
    if (result.violations.length === 0) {
      console.log(`✓ ${vp.name.padEnd(8)} ${path}`);
      continue;
    }
    failures += result.violations.length;
    console.log(`✗ ${vp.name.padEnd(8)} ${path}`);
    for (const v of result.violations) {
      console.log(`    ${v.impact}: ${v.id} (${v.count}×) — ${v.nodes.join(", ")}`);
    }
  }
  await page.close();
}

await browser.close();

if (failures > 0) {
  console.error(`\n${failures} Verstoßgruppe(n) gefunden.`);
  process.exit(1);
}
console.log(`\n✓ axe-core ${process.env.AXE_VERSION || ""} — keine Verstöße in beiden Viewports.`);
