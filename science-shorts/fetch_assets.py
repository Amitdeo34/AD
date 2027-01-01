"""Downloads a Short's photos from Wikimedia Commons and writes their credits.

Run:  python3 fetch_assets.py mosquito
Writes assets/<slug>/<key>.jpg (not in git) and episodes/<slug>_credits.txt.
Also makes the thermal-camera version of the 'hand' photo (hand_thermal.jpg).
"""
import importlib
import io
import json
import os
import sys
import time
import urllib.parse
import urllib.request

import numpy as np
from PIL import Image

UA = "ScienceShortsBuilder/1.0 (educational video tool)"
HERE = os.path.dirname(os.path.abspath(__file__))


def get(url, tries=5):
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:
            if k == tries - 1:
                raise
            time.sleep(20 + 20 * k)


def info(title):
    q = {"action": "query", "format": "json", "titles": title, "prop": "imageinfo",
         "iiprop": "url|size|extmetadata", "iiurlwidth": 1920}
    d = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(q)))
    page = next(iter(d["query"]["pages"].values()))
    return page["imageinfo"][0]


def thermal(src, dst):
    """False-colour 'thermal camera' look: brightness and skin redness mapped to an iron palette."""
    im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32) / 255
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    heat = np.clip(0.55 * r + 0.25 * g + 0.2 * b + 0.35 * (r - b), 0, 1)
    heat = (heat - np.percentile(heat, 3)) / (np.percentile(heat, 99) - np.percentile(heat, 3) + 1e-6)
    heat = np.clip(heat, 0, 1) ** 1.2
    stops = np.array([[0, 0, 0.12], [0.35, 0, 0.55], [0.85, 0.1, 0.35], [1, 0.45, 0], [1, 0.85, 0.1], [1, 1, 0.85]])
    x = heat * (len(stops) - 1)
    i = np.clip(x.astype(int), 0, len(stops) - 2)
    f = (x - i)[..., None]
    out = stops[i] * (1 - f) + stops[i + 1] * f
    Image.fromarray((out * 255).astype(np.uint8)).save(dst, quality=92)


def main():
    slug = sys.argv[1]
    ep = importlib.import_module(f"episodes.{slug}")
    out = os.path.join(HERE, "assets", slug)
    os.makedirs(out, exist_ok=True)
    credits = []
    for key, (title, lic, author) in ep.ASSETS.items():
        ii = info(title)
        dst = os.path.join(out, f"{key}.jpg")
        if not os.path.exists(dst):
            # a standard thumbnail size (cached by Wikimedia); originals are rate-limited hard
            url = ii.get("thumburl") or ii["url"]
            if ii["width"] > 1920:
                url = url.replace(f"/{ii.get('thumbwidth')}px-", "/1920px-") if ii.get("thumbwidth") else url
            else:
                url = ii["url"] if not title.lower().endswith((".tif", ".tiff")) else url
            print("  get", url[-70:])
            im = Image.open(io.BytesIO(get(url))).convert("RGB")
            im.save(dst, quality=93)
            print(f"{key:7s} {im.size[0]}x{im.size[1]}  {title}")
            time.sleep(8)
        credits.append(f"{title[5:]} | {lic} | {author} | {ii['descriptionurl']}")
    if "hand" in ep.ASSETS:
        thermal(os.path.join(out, "hand.jpg"), os.path.join(out, "hand_thermal.jpg"))
    with open(os.path.join(HERE, "episodes", f"{slug}_credits.txt"), "w", encoding="utf-8") as f:
        f.write("Photos from Wikimedia Commons (title | licence | author | page):\n" + "\n".join(credits) + "\n")
    print("credits written")


if __name__ == "__main__":
    main()
