#!/usr/bin/env python3
"""Extract readable content, assets and facts from the crawled CM4all pages."""
import glob
import json
import os
import re
from html.parser import HTMLParser

RAW = os.path.join(os.path.dirname(__file__), "raw")
OUT = os.path.join(os.path.dirname(__file__), "content")
os.makedirs(OUT, exist_ok=True)

SKIP_TAGS = {"script", "style", "noscript", "head"}


class TextExtract(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.chunks = []
        self.stack = []
        self.skip = 0
        self.links = []
        self.imgs = []
        self._in_a = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in SKIP_TAGS:
            self.skip += 1
            return
        if tag in ("br",):
            self.chunks.append("\n")
        if tag in ("p", "div", "tr", "li", "h1", "h2", "h3", "h4", "table"):
            self.chunks.append("\n")
        if tag == "a":
            self._in_a = a.get("href")
        if tag == "img":
            self.imgs.append({"src": a.get("src"), "alt": a.get("alt"), "title": a.get("title")})
        if tag in ("h1", "h2", "h3", "h4"):
            self.chunks.append("\n### ")

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag):
        if tag in SKIP_TAGS:
            self.skip = max(0, self.skip - 1)
            return
        if tag in ("p", "div", "tr", "li", "h1", "h2", "h3", "h4", "table"):
            self.chunks.append("\n")
        if tag == "a":
            self._in_a = None

    def handle_data(self, data):
        if self.skip:
            return
        t = data.replace("\xa0", " ")
        t = re.sub(r"[ \t]+", " ", t)
        if t.strip():
            self.chunks.append(t)
            if self._in_a:
                self.links.append((self._in_a, t.strip()[:80]))

    def text(self):
        s = "".join(self.chunks)
        s = re.sub(r"\n{3,}", "\n\n", s)
        lines = [l.strip() for l in s.split("\n")]
        out, prevblank = [], False
        for l in lines:
            if not l:
                if not prevblank:
                    out.append("")
                prevblank = True
            else:
                out.append(l)
                prevblank = False
        return "\n".join(out).strip()


index = {}
for fn in sorted(glob.glob(os.path.join(RAW, "*.html"))):
    base = os.path.basename(fn)[:-5]
    html = open(fn, encoding="utf-8", errors="replace").read()
    p = TextExtract()
    p.feed(html)
    txt = p.text()
    with open(os.path.join(OUT, base + ".txt"), "w", encoding="utf-8") as f:
        f.write(txt)
    title = re.search(r"<title>(.*?)</title>", html, re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', html)
    canon = re.search(r'<link href="([^"]*)" rel="canonical"', html)
    h1 = [re.sub("<[^>]+>", "", x).strip() for x in re.findall(r"<h1[^>]*>(.*?)</h1>", html, re.S)]
    index[base] = {
        "title": title.group(1) if title else None,
        "description": desc.group(1) if desc else None,
        "canonical": canon.group(1) if canon else None,
        "h1": h1,
        "chars": len(txt),
        "imgs": [i["src"] for i in p.imgs if i["src"]],
        "emails": sorted(set(re.findall(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}", txt + html))),
        "phones": sorted(set(re.findall(r"(?:\+49|\b0)[\d\s/()\-]{6,}\d", txt))),
    }

with open(os.path.join(OUT, "index.json"), "w", encoding="utf-8") as f:
    json.dump(index, f, indent=2, ensure_ascii=False)

for k, v in index.items():
    print(f"{k:45} {v['chars']:6} {v['title']}")
