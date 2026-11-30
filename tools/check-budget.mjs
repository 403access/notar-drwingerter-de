#!/usr/bin/env node
/**
 * Budget- und Strukturprüfung für site/.
 * Keine Abhängigkeiten — nur Node-Bordmittel. Bricht mit Exit-Code 1 ab,
 * wenn ein Budget oder eine Pflichtangabe verletzt ist.
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const SITE = join(ROOT, "site");

const LIMITS = {
  htmlBytes: 25 * 1024,
  cssBytes: 28 * 1024,
  pageBytes: 90 * 1024,
  jsBytes: 0,
};

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

const files = walk(SITE);
const htmlFiles = files.filter((f) => extname(f) === ".html");
const cssFiles = files.filter((f) => extname(f) === ".css");
const jsFiles = files.filter((f) => extname(f) === ".js");

const problems = [];
const warn = [];

// --- 1. Größenbudgets -------------------------------------------------------
let cssTotal = 0;
for (const f of cssFiles) {
  const size = statSync(f).size;
  cssTotal += size;
  if (size > LIMITS.cssBytes) problems.push(`${relative(ROOT, f)}: CSS ${kb(size)} > ${kb(LIMITS.cssBytes)}`);
}
if (jsFiles.length > 0) problems.push(`JavaScript gefunden (${jsFiles.length} Datei(en)) — Budget ist 0 Byte.`);

const rows = [];
for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  const htmlSize = Buffer.byteLength(html);
  const assets = [...html.matchAll(/(?:src|href)="(\/[^"#?]+\.(?:css|png|svg|jpg|webp|avif|ico))(\?[^"]*)?"/g)]
    .map((m) => m[1]);
  const unique = [...new Set(assets)];
  const assetBytes = unique.reduce((sum, a) => {
    const p = join(SITE, a);
    return sum + (existsSync(p) ? statSync(p).size : 0);
  }, 0);
  const pageBytes = htmlSize + assetBytes;

  if (htmlSize > LIMITS.htmlBytes) problems.push(`${relative(SITE, f)}: HTML ${kb(htmlSize)} > ${kb(LIMITS.htmlBytes)}`);
  if (pageBytes > LIMITS.pageBytes) problems.push(`${relative(SITE, f)}: Seite ${kb(pageBytes)} > ${kb(LIMITS.pageBytes)}`);
  rows.push({ page: relative(SITE, f), html: kb(htmlSize), assets: kb(assetBytes), total: kb(pageBytes) });
}

// --- 2. Keine externen Requests (nur <a href> darf nach außen zeigen) -------
const EXTERNAL_ASSET =
  /<(?:script|img|iframe|link|source|video|audio)\b[^>]*\b(?:src|href)="((?:https?:)?\/\/[^"]+)"/gi;
for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(EXTERNAL_ASSET)) {
    const url = m[1].replace(/^\/\//, "https://");
    if (url.startsWith("https://notar-drwingerter.de/")) continue; // self-referential canonical/og
    problems.push(`${relative(SITE, f)}: externe Ressource eingebunden (${url}) — nicht erlaubt`);
  }
  if (/<script\b(?![^>]*application\/ld\+json)/i.test(html)) {
    problems.push(`${relative(SITE, f)}: <script> gefunden — es darf nur JSON-LD geben`);
  }
  if (/<style\b/i.test(html)) warn.push(`${relative(SITE, f)}: Inline-<style> gefunden`);
}

// --- 3. JSON-LD muss valides JSON sein -------------------------------------
for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [i, b] of blocks.entries()) {
    try {
      JSON.parse(b[1]);
    } catch (e) {
      problems.push(`${relative(SITE, f)}: JSON-LD Block ${i + 1} ist kein valides JSON (${e.message})`);
    }
  }
}

// --- 4. Cache-Version von style.css muss überall gleich sein --------------
const cssText = readFileSync(cssFiles[0], "utf8");
const cssVersion = (cssText.match(/\/\* version: ([0-9a-z\-]+) \*\//) || [])[1];
if (!cssVersion) {
  problems.push("site/assets/css/style.css: Kopfzeile '/* version: … */' fehlt");
} else {
  for (const f of htmlFiles) {
    const html = readFileSync(f, "utf8");
    const refs = [...html.matchAll(/style\.css\?v=([^"']+)/g)].map((m) => m[1]);
    for (const v of refs) {
      if (v !== cssVersion) {
        problems.push(`${relative(SITE, f)}: style.css?v=${v} ≠ CSS-Version ${cssVersion} (Cache!)`);
      }
    }
  }
}

// --- 5. Pflichtangaben im Impressum ---------------------------------------
const impressum = join(SITE, "impressum/index.html");
const datenschutz = join(SITE, "datenschutz/index.html");
if (!existsSync(impressum)) problems.push("site/impressum/index.html fehlt");
if (!existsSync(datenschutz)) problems.push("site/datenschutz/index.html fehlt");

if (existsSync(impressum)) {
  const t = readFileSync(impressum, "utf8");
  for (const needle of ["Notarkammer", "Aufsichtsbehörde", "Berufsbezeichnung", "Berufshaftpflicht", "USt-IdNr."]) {
    if (!t.includes(needle)) problems.push(`Impressum: Pflichtangabe fehlt — "${needle}"`);
  }
}
if (existsSync(datenschutz)) {
  const t = readFileSync(datenschutz, "utf8");
  for (const needle of ["Verantwortlicher", "Server-Logfiles", "Ihre Rechte", "Aufsichtsbehörde"]) {
    if (!t.includes(needle)) problems.push(`Datenschutz: Abschnitt fehlt — "${needle}"`);
  }
}

// --- 6. Offene Prüf-Marker: immer melden, Deploy nach Produktion blockt ---
// (Die Freigabe ist ein menschlicher Schritt, kein Lint-Fehler. Deshalb Warnung hier,
//  harte Sperre im Deploy-Workflow für das Environment "production".)
const markers = files.filter(
  (f) => /\.(html|css)$/.test(f) && readFileSync(f, "utf8").includes("PRUEFEN"),
);
if (markers.length) {
  const list = markers.map((f) => relative(SITE, f)).join(", ");
  warn.push(`offene PRUEFEN-Marker (rechtliche Freigabe nötig): ${list}`);
}

// --- 7. Ausgabe ------------------------------------------------------------
const pad = (s, n) => String(s).padEnd(n);
console.log(`${pad("Seite", 34)}${pad("HTML", 10)}${pad("Assets", 10)}Total`);
for (const r of rows) console.log(`${pad(r.page, 34)}${pad(r.html, 10)}${pad(r.assets, 10)}${r.total}`);
console.log(`\nCSS gesamt: ${cssTotal} B von ${LIMITS.cssBytes} B`);

if (warn.length) {
  console.log("\nHinweise:");
  for (const w of warn) console.log("  ! " + w);
}
if (problems.length) {
  console.error("\nBudgetprüfung fehlgeschlagen:");
  for (const p of problems) console.error("  ✗ " + p);
  process.exit(1);
}
console.log("\n✓ Budgets und Pflichtangaben in Ordnung.");

function kb(bytes) {
  return (bytes / 1024).toFixed(1) + " KB";
}
