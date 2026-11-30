#!/usr/bin/env node
/**
 * Baut die Vorschau-Version für GitHub Pages aus site/.
 *
 * Unterschiede zur Produktion (site/ bleibt unberührt):
 *   - jede Seite bekommt <meta name="robots" content="noindex,nofollow">
 *   - robots.txt verbietet alles
 *   - sitemap.xml entfällt (eine gesperrte Seite braucht keine Sitemap)
 *   - .nojekyll, damit nichts nachbearbeitet wird
 *   - docs/*.md werden zusätzlich als HTML nach /docs/ gerendert
 *
 * Ergebnis: _preview/  → wird als Pages-Artefakt hochgeladen.
 */
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, extname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDocs } from "./build-docs.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "site");
const OUT = join(ROOT, "_preview");

// GitHub Pages liefert Projektseiten unter /<repo>/. Alle root-absoluten Pfade
// (href="/…", src="/…") müssen deshalb mit diesem Präfix versehen werden, sonst
// zeigen CSS, Favicon und Navigation ins Leere.
const BASE = process.env.PREVIEW_BASE || "/notar-drwingerter-de/";

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(SRC, OUT, { recursive: true });

// Projekt-Dokumentation als HTML und PDF unter /docs/ ins selbe Artefakt legen.
await buildDocs(OUT);

// --- HTML: noindex ---------------------------------------------------------
let pages = 0;
for (const file of walk(OUT).filter((f) => extname(f) === ".html")) {
  let html = readFileSync(file, "utf8");

  // vorhandene robots-Meta entfernen (z. B. "index,follow" im Impressum)
  html = html.replace(/[ \t]*<meta name="robots"[^>]*>\n?/gi, "");
  html = html.replace(/<\/title>/i, '</title>\n<meta name="robots" content="noindex,nofollow">');
  // Root-absolute Pfade auf das Projekt-Präfix umschreiben (idempotent, nur einmal).
  if (BASE !== "/") {
    const prefix = BASE.replace(/\/$/, "");
    html = html.replace(/(href|src)="\/(?!\/)/g, `$1="${prefix}/`);
  }

  writeFileSync(file, html);
  pages++;
}

// --- robots.txt: alles sperren --------------------------------------------
writeFileSync(
  join(OUT, "robots.txt"),
  [
    "# Vorschauversion (GitHub Pages) — absichtlich für alle Crawler gesperrt.",
    "# Produktiv gilt site/robots.txt mit Sitemap-Verweis.",
    "User-agent: *",
    "Disallow: /",
    "",
  ].join("\n"),
);

// --- Sitemap entfernen, .nojekyll setzen ----------------------------------
rmSync(join(OUT, "sitemap.xml"), { force: true });
writeFileSync(join(OUT, ".nojekyll"), "");

console.log(
  `Vorschau gebaut: ${relative(ROOT, OUT)}/ — ${pages} Seiten mit noindex, Pfad-Präfix "${BASE}", robots.txt gesperrt.`,
);
