#!/usr/bin/env node
/**
 * Rendert die Markdown-Dokumente aus docs/ als HTML in das Pages-Artefakt.
 *
 * Ziel: Die Projekt-Dokumentation (Angebot, Ist-Analyse, CI, Launch-Checkliste …)
 * soll zusammen mit der Website-Vorschau unter /<repo>/docs/ lesbar sein — ohne
 * externen Renderer und ohne die Produktionsseite anzutasten.
 *
 * Es wird nur in _preview/ geschrieben. Alle Seiten erhalten noindex,nofollow;
 * relative Bildpfade (z. B. ../_research/shots/…) werden mitkopiert.
 */
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const DOCS = join(ROOT, "docs");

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
.bar nav{display:flex;gap:1.1rem;flex-wrap:wrap}
.tag{font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;border:1px solid rgba(247,245,239,.45);
  border-radius:999px;padding:.15rem .6rem;white-space:nowrap}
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
@media (prefers-color-scheme:dark){
  body{background:#0e1c2e;color:#e8e3d7}
  .bar{background:#0a1524}
  a{color:#9cc3f0}
  main code,main pre,main th{background:#152a45;border-color:#2b4260}
  main td,main th,main hr,.list li,footer,.docnav{border-color:#2b4260}
  .list a{color:#e8e3d7}
}
`;

function page({ title, body, prev, next, slug, isIndex = false }) {
  const nav = [];
  if (prev) nav.push(`<a class="prev" href="${prev.slug}.html">← ${esc(prev.title)}</a>`);
  if (next) nav.push(`<a class="next" href="${next.slug}.html">${esc(next.title)} →</a>`);
  const docTitle = isIndex ? title : `${title} — Dokumentation`;
  const source = isIndex ? "docs/" : `docs/${slug}.md`;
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
      return `<li><a href="${e.slug}.html">${esc(e.title)}</a>${desc ? `<p>${esc(desc)}</p>` : ""}</li>`;
    })
    .join("\n");
  const body = `<h1>Projektdokumentation</h1>
<p>Alle Dokumente zum Rebuild und Relaunch von <em>notar-drwingerter.de</em>. Diese Ausgabe ist
Teil der GitHub-Pages-Vorschau und absichtlich nicht indexierbar.</p>
<ul class="list">
${items}
</ul>`;
  return page({ title: "Dokumentation", body, slug: "index", isIndex: true });
}

export function buildDocs(outDir) {
  if (!existsSync(DOCS)) return 0;
  const outDocs = join(outDir, "docs");
  mkdirSync(outDocs, { recursive: true });

  const entries = readdirSync(DOCS)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => {
      const text = readFileSync(join(DOCS, file), "utf8");
      return { file, slug: file.replace(/\.md$/, ""), title: titleOf(text, file), text };
    });

  entries.forEach((entry, i) => {
    let body = md.render(entry.text);
    body = rewriteDocLinks(body);
    body = copyReferencedAssets(body, outDocs, outDir);
    const html = page({
      title: entry.title,
      body,
      prev: entries[i - 1],
      next: entries[i + 1],
      slug: entry.slug,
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
