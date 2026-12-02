#!/usr/bin/env python3
"""Inline images from ./assets into preview.src.html -> preview.html.

The Artifact page must be one self-contained file, so every __IMG_<name>__
token in the source is replaced with a base64 data URI of assets/<file>.
"""
import base64
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public" / "images"

IMAGES = {
    "mia1": "mia-1.jpg",
    "mia2": "mia-2.jpg",
    "bratapfel": "label-bratapfel.png",
    "snowfall": "label-first-snowfall.png",
    "viennese": "label-viennese-cookie.png",
    "tree": "label-first-tree.png",
}
MIME = {".jpg": "image/jpeg", ".png": "image/png"}

html = (ROOT / "preview.src.html").read_text(encoding="utf-8")
for key, filename in IMAGES.items():
    path = ASSETS / filename
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    uri = f"data:{MIME[path.suffix]};base64,{data}"
    token = f"__IMG_{key}__"
    if token not in html:
        raise SystemExit(f"token {token} not found in preview.src.html")
    html = html.replace(token, uri)

(ROOT / "preview.html").write_text(html, encoding="utf-8")
print(f"wrote preview.html ({len(html) / 1024:.0f} KB)")
