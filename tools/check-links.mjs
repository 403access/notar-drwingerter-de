#!/usr/bin/env node
/**
 * Interner Link- und Ankercheck für site/ — offline, ohne Abhängigkeiten.
 * Prüft: existiert das Ziel? existiert der Anker? ist die URL kanonisch?
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, relative, dirname } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const SITE = join(ROOT, "site");
const ORIGIN = "https://notar-drwingerter.de";

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

const htmlFiles = walk(SITE).filter((f) => extname(f) === ".html");
const problems = [];
let checked = 0;

/** URL-Pfad -> Datei im site/-Verzeichnis */
const resolvePath = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  if (clean === "/" || clean === "") return join(SITE, "index.html");
  const candidate = join(SITE, clean);
  if (clean.endsWith("/")) return join(candidate, "index.html");
  if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  return join(candidate, "index.html");
};

const idsOf = (file) => {
  const html = readFileSync(file, "utf8");
  return new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
};

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const page = relative(SITE, file);
  const ids = idsOf(file);

  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = m[1];
    if (/^(mailto:|tel:|https?:\/\/)/.test(href)) continue;
    checked++;

    if (href.startsWith("#")) {
      if (!ids.has(href.slice(1))) problems.push(`${page}: Anker ${href} existiert nicht`);
      continue;
    }
    if (!href.startsWith("/")) {
      problems.push(`${page}: relativer Link "${href}" — bitte absolute Pfade verwenden`);
      continue;
    }
    if (href.includes(" ")) problems.push(`${page}: Leerzeichen in URL "${href}"`);

    const [pathPart, hashPart] = href.split("#");
    const target = resolvePath(pathPart);
    if (!existsSync(target)) {
      problems.push(`${page}: Ziel fehlt — ${href}`);
      continue;
    }
    if (hashPart && !idsOf(target).has(hashPart)) {
      problems.push(`${page}: Ankerziel fehlt — ${href}`);
    }
  }

  // Kanonische URL prüfen (die Fehlerseite ist bewusst ohne canonical)
  if (page === "404.html") continue;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonical) problems.push(`${page}: canonical fehlt`);
  else if (canonical[1] !== ORIGIN + "/" + (page === "index.html" ? "" : page.replace(/index\.html$/, ""))) {
    problems.push(`${page}: canonical "${canonical[1]}" passt nicht zum Pfad`);
  }

  // Doppelte IDs
  const all = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dupes = all.filter((id, i) => all.indexOf(id) !== i);
  if (dupes.length) problems.push(`${page}: doppelte id(s): ${[...new Set(dupes)].join(", ")}`);
}

// Sitemap gegen Dateien prüfen
const sitemap = readFileSync(join(SITE, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const loc of locs) {
  const path = loc.replace(ORIGIN, "");
  const target = resolvePath(path);
  if (!existsSync(target)) problems.push(`sitemap.xml: Ziel fehlt — ${loc}`);
}
const inSitemap = new Set(locs);
for (const file of htmlFiles) {
  const page = relative(SITE, file);
  if (page === "404.html") continue;
  const url = ORIGIN + "/" + (page === "index.html" ? "" : page.replace(/index\.html$/, ""));
  if (!inSitemap.has(url)) problems.push(`${page}: fehlt in sitemap.xml (${url})`);
}

console.log(`Interne Links geprüft: ${checked} · Seiten: ${htmlFiles.length} · Sitemap-Einträge: ${locs.length}`);
if (problems.length) {
  console.error("\nLinkcheck fehlgeschlagen:");
  for (const p of problems) console.error("  ✗ " + p);
  process.exit(1);
}
console.log("✓ Alle internen Links, Anker und Canonicals sind konsistent.");
