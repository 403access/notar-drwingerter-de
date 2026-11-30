#!/usr/bin/env node
/**
 * Rendert die Markdown-Dokumente aus docs/ als HTML **und PDF** in das
 * Pages-Artefakt.
 *
 * Ziel: Die Projekt-Dokumentation (Angebot, Ist-Analyse, CI, Launch-Checkliste …)
 * soll zusammen mit der Website-Vorschau unter /<repo>/docs/ lesbar und als PDF
 * herunterladbar sein — ohne externen Dienst und ohne die Produktionsseite
 * anzutasten.
 *
 * Es wird nur in _preview/ geschrieben. Alle HTML-Seiten erhalten
 * noindex,nofollow; relative Bildpfade (z. B. ../_research/shots/…) werden
 * mitkopiert. PDFs entstehen mit dem lokal installierten Chrome/Chromium
 * (puppeteer), damit Tabellen, Seitenumbrüche und Kopf-/Fußzeilen stimmen.
 */
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import MarkdownIt from "markdown-it";
import puppeteer from "puppeteer";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const DOCS = join(ROOT, "docs");

// Dokumente, für die kein PDF erzeugt wird (Slug ohne .md). Standard: alle.
const PDF_SKIP = new Set([]);

const md = new MarkdownIt({ html: true, linkify: true });

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const plain = (s) =>
  String(s)
    .replace(/<[^>]+>/g, "")
    .replace(/[*_`#]/g, "")
    .replace(/\s+/g, " ")
    .trim();

function titleOf(text, fallback) {
  const m = text.match(/^#\s+(.+)$/m);
  return m ? plain(m[1]) : fallback;
}

function descriptionOf(text) {
  const lines = text.split("\n");
  let inFence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const t = line.trim();
    if (!t || t.startsWith("#") || t.startsWith("|") || t.startsWith(">") || t.startsWith("-")) {
      continue;
    }
    return plain(t).slice(0, 180);
  }
  return "";
}

/** Markdown-Links auf andere .md-Dateien auf .html umschreiben. */
function rewriteDocLinks(html) {
  return html.replace(/href="([^"#?]+)\.md(#[^"]*)?"/g, 'href="$1.html$2"');
}

/**
 * Kopiert relativ referenzierte Bilder aus dem Repo ins Artefakt und lässt
 * die src-Angabe unverändert (die relative Struktur bleibt gleich).
 */
function copyReferencedAssets(html, outDocs, outDir) {
  return html.replace(/\bsrc="([^"]+)"/g, (match, src) => {
    if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(src) || src.startsWith("data:") || src.startsWith("#")) {
      return match;
    }
    const source = resolve(DOCS, src);
    const target = resolve(outDocs, src);
    if (
      source.startsWith(ROOT + sep) &&
      target.startsWith(resolve(outDir) + sep) &&
      existsSync(source)
    ) {
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(source, target);
    }
    return match;
  });
}

const CSS = `
:root{
  --ink:#152a45;--ink-soft:#4b5b6e;--paper:#fbfaf7;--paper-alt:#f2efe8;
  --line:#ddd7c9;--line-strong:#b9b09c;--accent:#8a6a2f;--accent-soft:#f2e9d6;
  --font-serif:ui-serif,"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif;
  --font-sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --font-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
  --measure:46rem;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.65 var(--font-sans)}
a{color:#1f4f86;text-underline-offset:.16em}
a:hover{color:var(--accent)}
.bar{position:sticky;top:0;z-index:5;display:flex;gap:1rem;align-items:center;justify-content:space-between;
  padding:.7rem clamp(1rem,4vw,2.5rem);background:rgba(21,42,69,.97);color:#f7f5ef}
.bar a{color:#f7f5ef;text-decoration:none;font-size:.9rem}
.bar a:hover{text-decoration:underline;color:#fff}
.bar nav{display:flex;gap:1.1rem;flex-wrap:wrap;align-items:center}
.tag{font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;border:1px solid rgba(247,245,239,.45);
  border-radius:999px;padding:.15rem .6rem;white-space:nowrap}
.pdfbtn{display:inline-flex;align-items:center;gap:.35rem;border:1px solid rgba(247,245,239,.6);
  border-radius:999px;padding:.2rem .75rem;font-size:.82rem;white-space:nowrap}
.pdfbtn:hover{background:rgba(247,245,239,.12);text-decoration:none}
.wrap{max-width:var(--measure);margin:0 auto;padding:clamp(1.5rem,5vw,3.5rem) clamp(1rem,4vw,2rem)}
main h1{font-family:var(--font-serif);font-size:clamp(1.7rem,4.4vw,2.5rem);line-height:1.15;margin:0 0 1.2rem}
main h2{font-family:var(--font-serif);font-size:1.5rem;margin:2.2rem 0 .7rem;padding-top:.4rem;border-top:1px solid var(--line)}
main h3{font-family:var(--font-serif);font-size:1.18rem;margin:1.7rem 0 .5rem}
main p,main li{max-width:var(--measure)}
main hr{border:0;border-top:1px solid var(--line);margin:2rem 0}
main blockquote{margin:1.2rem 0;padding:.2rem 0 .2rem 1rem;border-left:3px solid var(--accent);color:var(--ink-soft)}
main code{font-family:var(--font-mono);font-size:.88em;background:var(--paper-alt);
  border:1px solid var(--line);border-radius:3px;padding:.08em .32em}
main pre{overflow:auto;background:var(--paper-alt);border:1px solid var(--line);border-radius:6px;
  padding:.9rem 1rem;line-height:1.5}
main pre code{background:none;border:0;padding:0;font-size:.85rem;white-space:pre}
main table{width:100%;border-collapse:collapse;margin:1.2rem 0;font-size:.92rem;display:block;overflow-x:auto}
main th,main td{border:1px solid var(--line);padding:.45rem .6rem;text-align:left;vertical-align:top}
main th{background:var(--paper-alt);font-weight:600}
main img{max-width:100%;height:auto;border:1px solid var(--line);border-radius:4px}
main ul,main ol{padding-left:1.4rem}
main li{margin:.25rem 0}
.docnav{display:flex;justify-content:space-between;gap:1rem;margin-top:3rem;padding-top:1.2rem;
  border-top:1px solid var(--line);font-size:.9rem}
.docnav a{max-width:45%}
.docnav .next{text-align:right;margin-left:auto}
footer{max-width:var(--measure);margin:0 auto;padding:1.5rem clamp(1rem,4vw,2rem) 3rem;
  color:var(--ink-soft);font-size:.82rem;border-top:1px solid var(--line)}
.list{list-style:none;padding:0;margin:1.5rem 0}
.list li{border-top:1px solid var(--line);padding:1rem 0}
.list li:first-child{border-top:0}
.list a{font-family:var(--font-serif);font-size:1.12rem;text-decoration:none;color:var(--brand,#152a45)}
.list a:hover{text-decoration:underline}
.list p{margin:.35rem 0 0;color:var(--ink-soft);font-size:.9rem}
.pdflink{display:inline-block;margin-left:.6rem;padding:.1rem .5rem;border:1px solid var(--line-strong);
  border-radius:999px;font:600 .68rem/1.6 var(--font-sans);letter-spacing:.05em;text-transform:uppercase;
  color:var(--ink-soft);text-decoration:none;vertical-align:middle}
.pdflink:hover{border-color:var(--accent);color:var(--accent);text-decoration:none}
@media (prefers-color-scheme:dark){
  body{background:#0e1c2e;color:#e8e3d7}
  .bar{background:#0a1524}
  a{color:#9cc3f0}
  main code,main pre,main th{background:#152a45;border-color:#2b4260}
  main td,main th,main hr,.list li,footer,.docnav,.pdflink{border-color:#2b4260}
  .list a{color:#e8e3d7}
}
`;

const PRINT_CSS = `
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
html,body{margin:0;padding:0;background:#fff;color:#152a45;
  font:10.5pt/1.55 "Helvetica Neue",Arial,system-ui,sans-serif}
main{max-width:none}
h1{font:700 22pt/1.2 Georgia,"Iowan Old Style",serif;margin:0 0 14pt;color:#152a45}
h2{font:700 15pt/1.25 Georgia,"Iowan Old Style",serif;margin:22pt 0 8pt;padding-top:6pt;
  border-top:1px solid #ddd7c9;break-after:avoid}
h3{font:700 12pt/1.3 Georgia,"Iowan Old Style",serif;margin:16pt 0 6pt;break-after:avoid}
p{margin:0 0 8pt;orphans:3;widows:3}
ul,ol{padding-left:16pt;margin:0 0 8pt}
li{margin:2pt 0;orphans:3;widows:3}
a{color:#1f4f86;text-decoration:none}
hr{border:0;border-top:1px solid #ddd7c9;margin:14pt 0}
blockquote{margin:10pt 0;padding:2pt 0 2pt 10pt;border-left:3px solid #8a6a2f;color:#4b5b6e}
code{font-family:"SFMono-Regular",Menlo,Consolas,monospace;font-size:9pt;background:#f2efe8;
  border:1px solid #ddd7c9;border-radius:2px;padding:0 2pt;word-break:break-word}
pre{background:#f2efe8;border:1px solid #ddd7c9;border-radius:4px;padding:8pt 10pt;
  white-space:pre-wrap;word-break:break-word;break-inside:avoid;font-size:8.8pt;line-height:1.45}
pre code{background:none;border:0;padding:0;font-size:inherit}
table{width:100%;border-collapse:collapse;margin:10pt 0;font-size:8.6pt;break-inside:auto}
thead{display:table-header-group}
tr{break-inside:avoid}
th,td{border:1px solid #ddd7c9;padding:4pt 6pt;text-align:left;vertical-align:top}
th{background:#f2efe8;font-weight:600}
img{max-width:100%;height:auto;border:1px solid #ddd7c9;border-radius:3px;break-inside:avoid}
strong{color:#0e1c2e}
`;

function page({ title, body, prev, next, slug, isIndex = false, pdf = false }) {
  const nav = [];
  if (prev) nav.push(`<a class="prev" href="${prev.slug}.html">← ${esc(prev.title)}</a>`);
  if (next) nav.push(`<a class="next" href="${next.slug}.html">${esc(next.title)} →</a>`);
  const docTitle = isIndex ? title : `${title} — Dokumentation`;
  const source = isIndex ? "docs/" : `docs/${slug}.md`;
  const pdfLink = pdf
    ? `<a class="pdfbtn" href="pdf/${slug}.pdf" download>PDF herunterladen</a>`
    : "";
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(docTitle)}</title>
<meta name="robots" content="noindex,nofollow">
<meta name="color-scheme" content="light dark">
<style>${CSS}</style>
</head>
<body>
<header class="bar">
  <a href="index.html">← Dokumentation</a>
  <nav>
    ${pdfLink}
    <a href="../index.html">Website-Vorschau</a>
    <span class="tag">Vorschau · noindex</span>
  </nav>
</header>
<main class="wrap">
${body}
${nav.length ? `<nav class="docnav">${nav.join("")}</nav>` : ""}
</main>
<footer>
  Interne Projektdokumentation Notar Dr. Alexander Wingerter · gerendert aus <code>${esc(source)}</code> ·
  nicht für Suchmaschinen (noindex, nofollow).
</footer>
</body>
</html>
`;
}

function indexPage(entries) {
  const items = entries
    .map((e) => {
      const desc = descriptionOf(e.text);
      const pdf = e.pdf ? `<a class="pdflink" href="pdf/${e.slug}.pdf" download>PDF</a>` : "";
      return `<li><a href="${e.slug}.html">${esc(e.title)}</a>${pdf}${desc ? `<p>${esc(desc)}</p>` : ""}</li>`;
    })
    .join("\n");
  const body = `<h1>Projektdokumentation</h1>
<p>Alle Dokumente zum Rebuild und Relaunch von <em>notar-drwingerter.de</em>. Diese Ausgabe ist
Teil der GitHub-Pages-Vorschau und absichtlich nicht indexierbar. Dokumente mit <strong>PDF</strong>
lassen sich zusätzlich als Druckfassung herunterladen.</p>
<ul class="list">
${items}
</ul>`;
  return page({ title: "Dokumentation", body, slug: "index", isIndex: true });
}

function printHtml({ title, body }) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="author" content="Notar Dr. Alexander Wingerter, Heilbronn">
<style>${PRINT_CSS}</style>
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`;
}

function findChrome() {
  return [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
  ]
    .filter(Boolean)
    .find((p) => existsSync(p));
}

async function renderPdfs(entries, outDocs) {
  const targets = entries.filter((e) => !PDF_SKIP.has(e.slug));
  if (targets.length === 0) return;

  if (process.env.SKIP_PDF === "1") {
    console.log("PDF-Erzeugung übersprungen (SKIP_PDF=1).");
    return;
  }

  const pdfDir = join(outDocs, "pdf");
  mkdirSync(pdfDir, { recursive: true });

  const executablePath = findChrome();
  const browser = await puppeteer.launch({
    executablePath,
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
  });

  try {
    const page = await browser.newPage();
    await page.emulateMediaType("print");

    for (const entry of targets) {
      // Temporäre HTML-Datei im selben Verzeichnis, damit relative Bildpfade
      // (../_research/…) beim Laden aus file:// aufgelöst werden können.
      const tmp = join(outDocs, `.${entry.slug}.print.html`);
      writeFileSync(tmp, printHtml(entry));
      await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
      await page.pdf({
        path: join(pdfDir, `${entry.slug}.pdf`),
        format: "A4",
        printBackground: true,
        margin: { top: "16mm", right: "15mm", bottom: "18mm", left: "15mm" },
        displayHeaderFooter: true,
        headerTemplate:
          '<div style="width:100%;padding:0 15mm;font:7.5pt Arial,sans-serif;color:#8a8f98;">' +
          "Notar Dr. Alexander Wingerter · Projektdokumentation</div>",
        footerTemplate:
          '<div style="width:100%;padding:0 15mm;font:7.5pt Arial,sans-serif;color:#8a8f98;display:flex;justify-content:space-between;">' +
          '<span>notar-drwingerter.de</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
      });
      rmSync(tmp, { force: true });
      entry.pdf = true;
    }
  } finally {
    await browser.close();
  }

  console.log(`PDFs erzeugt: ${targets.length} → ${relative(ROOT, pdfDir)}/`);
}

export async function buildDocs(outDir) {
  if (!existsSync(DOCS)) return 0;
  const outDocs = join(outDir, "docs");
  mkdirSync(outDocs, { recursive: true });

  const entries = readdirSync(DOCS)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => {
      const text = readFileSync(join(DOCS, file), "utf8");
      const entry = { file, slug: file.replace(/\.md$/, ""), title: titleOf(text, file), text };
      let body = md.render(text);
      body = rewriteDocLinks(body);
      entry.body = copyReferencedAssets(body, outDocs, outDir);
      return entry;
    });

  // Erst PDFs (setzt entry.pdf), dann HTML, damit die Download-Links stimmen.
  await renderPdfs(entries, outDocs);

  entries.forEach((entry, i) => {
    const html = page({
      title: entry.title,
      body: entry.body,
      prev: entries[i - 1],
      next: entries[i + 1],
      slug: entry.slug,
      pdf: Boolean(entry.pdf),
    });
    writeFileSync(join(outDocs, `${entry.slug}.html`), html);
  });

  writeFileSync(join(outDocs, "index.html"), indexPage(entries));

  // docs/assets/ (z. B. README-Screenshots) mitnehmen.
  const assets = join(DOCS, "assets");
  if (existsSync(assets)) {
    cpSync(assets, join(outDocs, "assets"), { recursive: true });
  }

  console.log(
    `Dokumentation gebaut: docs/ → ${relative(ROOT, outDocs)}/ (${entries.length} Dokumente + Index)`,
  );
  return entries.length;
}
