#!/usr/bin/env python3
"""Crawl notar-drwingerter.de (Strato/CM4all website builder) into _research/raw/.

The live site 301-redirects https://notar-drwingerter.de/ to an internal
Strato host, so we pin the follow-up host and keep the logical path.
"""
import os
import re
import json
import time
import urllib.parse as up

import requests

BASE = "https://notar-drwingerter.de"
OUT = os.path.join(os.path.dirname(__file__), "raw")
os.makedirs(OUT, exist_ok=True)

s = requests.Session()
s.headers["User-Agent"] = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

seen = {}
queue = ["/"]
pages = {}

def slug(path):
    if path in ("", "/"):
        return "index"
    p = path.strip("/").replace("/", "__")
    return p or "index"

while queue:
    path = queue.pop(0)
    if path in seen:
        continue
    url = up.urljoin(BASE, path)
    try:
        r = s.get(url, timeout=40, allow_redirects=True, verify=False)
    except Exception as e:  # noqa: BLE001
        seen[path] = {"error": str(e)}
        print("ERR", path, e)
        continue
    html = r.text
    final = r.url
    fn = os.path.join(OUT, slug(path) + ".html")
    with open(fn, "w", encoding="utf-8") as f:
        f.write(html)
    pages[path] = {
        "path": path,
        "final_url": final,
        "status": r.status_code,
        "bytes": len(html.encode()),
        "file": os.path.relpath(fn, os.path.dirname(__file__)),
    }
    seen[path] = pages[path]
    print(r.status_code, path, "->", final, len(html))
    for href in re.findall(r'href="(/[^"#?]*)"', html):
        if href.startswith("/.") or href.startswith("//"):
            continue
        if href not in seen and href not in queue:
            queue.append(href)
    time.sleep(0.3)

with open(os.path.join(OUT, "crawl.json"), "w", encoding="utf-8") as f:
    json.dump(pages, f, indent=2, ensure_ascii=False)
print("pages:", len(pages))
