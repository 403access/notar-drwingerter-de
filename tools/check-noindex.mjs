#!/usr/bin/env node
/**
 * Sicherheitsnetz für das Pages-Artefakt: bricht ab, wenn irgendetwas
 * indexierbar wäre. Läuft in der Pipeline direkt vor dem Upload.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "_preview");
const problems = [];

if (!existsSync(OUT)) {
  console.error("_preview/ fehlt — zuerst `node tools/build-preview.mjs` ausführen.");
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

const htmlFiles = walk(OUT).filter((f) => extname(f) === ".html");
if (htmlFiles.length === 0) problems.push("keine HTML-Dateien im Artefakt");

for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  const page = relative(OUT, f);
  const robots = html.match(/<meta name="robots" content="([^"]+)">/i);
  if (!robots) {
    problems.push(`${page}: kein robots-Meta`);
    continue;
  }
  if (!/noindex/i.test(robots[1])) problems.push(`${page}: robots="${robots[1]}" ohne noindex`);
  if (!/nofollow/i.test(robots[1])) problems.push(`${page}: robots="${robots[1]}" ohne nofollow`);
  if ((html.match(/<meta name="robots"/gi) || []).length > 1) {
    problems.push(`${page}: mehrere robots-Metas`);
  }
  if (!html.includes("preview-note")) problems.push(`${page}: Vorschau-Hinweis fehlt`);

  // Projektseiten liegen unter /<repo>/ — root-absolute Pfade würden 404 liefern.
  const base = (process.env.PREVIEW_BASE || "/notar-drwingerter-de/").replace(/\/$/, "");
  const rootAbsolute = [...html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)]
    .map((m) => m[1])
    .filter((u) => !u.startsWith(base + "/") && u !== base);
  if (rootAbsolute.length) {
    problems.push(`${page}: Pfade ohne Projekt-Präfix ${base}/ → ${rootAbsolute.slice(0, 3).join(", ")}`);
  }
}

const robotsTxt = existsSync(join(OUT, "robots.txt")) ? readFileSync(join(OUT, "robots.txt"), "utf8") : "";
if (!/User-agent:\s*\*/i.test(robotsTxt) || !/Disallow:\s*\/\s*$/m.test(robotsTxt)) {
  problems.push("robots.txt sperrt nicht alles (Disallow: / fehlt)");
}
if (existsSync(join(OUT, "sitemap.xml"))) {
  problems.push("sitemap.xml ist noch vorhanden (sollte in der Vorschau fehlen)");
}

console.log(`Geprüft: ${htmlFiles.length} Seiten, robots.txt, sitemap.xml`);

if (problems.length) {
  console.error("\nVorschau ist NICHT indexiersicher:");
  for (const p of problems) console.error("  ✗ " + p);
  process.exit(1);
}
console.log("✓ Vorschau ist vollständig auf noindex gesetzt.");
