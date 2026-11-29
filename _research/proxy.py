#!/usr/bin/env python3
"""Tiny caching reverse proxy: localhost:8099 -> pinned Strato host for the old site.

Needed because https://notar-drwingerter.de/ redirects to an internal Strato
hostname over plain HTTP, which Chrome refuses to load from the CLI directly.
"""
import http.server
import os
import socketserver
import sys

import requests
import urllib3

urllib3.disable_warnings()

UPSTREAM = "http://571125261.swh.strato-hosting.eu"
CACHE = os.path.join(os.path.dirname(__file__), "proxycache")
os.makedirs(CACHE, exist_ok=True)
s = requests.Session()
s.headers["User-Agent"] = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36"


class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def do_GET(self):
        key = self.path.replace("/", "_").replace("?", "_")[:180]
        fn = os.path.join(CACHE, key)
        if os.path.exists(fn):
            data = open(fn, "rb").read()
            ctype = "text/html; charset=utf-8" if key.endswith("_") or ".html" in key else "application/octet-stream"
            if os.path.exists(fn + ".ct"):
                ctype = open(fn + ".ct").read()
        else:
            try:
                r = s.get(UPSTREAM + self.path, timeout=40)
            except Exception as e:  # noqa: BLE001
                self.send_error(502, str(e))
                return
            data = r.content
            ctype = r.headers.get("Content-Type", "application/octet-stream")
            open(fn, "wb").write(data)
            open(fn + ".ct", "w").write(ctype)
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


socketserver.ThreadingTCPServer.allow_reuse_address = True
with socketserver.ThreadingTCPServer(("127.0.0.1", 8099), H) as httpd:
    print("serving on 8099", flush=True)
    httpd.serve_forever()
