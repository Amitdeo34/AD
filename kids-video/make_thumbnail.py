#!/usr/bin/env python3
"""YouTube thumbnail (1280x720 JPEG) for the counting video, drawn with the video's own art."""
import os
import sys

import cairo
from PIL import Image

import make_video as mv

HERE = os.path.dirname(os.path.abspath(__file__))


def main(lang="hi", out=None):
    mv.L = mv.LANGS[lang]
    out = out or os.path.join(HERE, f"thumbnail-{lang}.jpg")
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, mv.W, mv.H)
    ctx = cairo.Context(surf)
    t = 0.6
    mv.paint_bg(ctx, "rainbow", t)

    title = "गिनती" if lang == "hi" else "Counting"
    mv.draw_text(ctx, title, 640, 250, 300 if lang == "hi" else 230, "#FF5252", lw=18, rim=26, shadow=0.2)
    sub = mv.L["title2"]
    mv.bouncy_title(ctx, sub, 640, 520, 250, ["#42A5F5", "#FF9800", "#43A047", "#AB47BC"] * 3, 20.0, 0.0, 0.07, 16, 24)
    tag = "Hindi Counting for Kids" if lang == "hi" else "Numbers for Kids"
    w = mv.measure(ctx, tag, 72)[0]
    mv.rrect(ctx, 640 - w / 2 - 50, 740 - 58, w + 100, 116, 58)
    mv.fs(ctx, "#7E57C2", 8, "#FFFFFF")
    mv.draw_text(ctx, tag, 640, 740, 72, "#FFFFFF")

    mv.draw_obj(ctx, "star", 1180, 230, 190, t, 0)
    mv.draw_obj(ctx, "balloon", 1790, 250, 230, t, 0)
    mv.draw_obj(ctx, "apple", 1190, 740, 200, t, 0)
    mv.draw_obj(ctx, "duck", 1780, 760, 210, t, 0)
    mv.draw_owl(ctx, 1480, 560, 1.45, 0.3, mouth=0.6, wave=1.0)

    for i in range(10):
        x, y = 150 + i * 180, 960
        mv.ellipse(ctx, x + 5, y + 8, 62, 62)
        mv.setc(ctx, (0, 0, 0, 0.18))
        ctx.fill()
        mv.ellipse(ctx, x, y, 62, 62)
        mv.fs(ctx, mv.NUM_COLORS[i], 7, "#FFFFFF")
        mv.draw_text(ctx, str(i + 1), x, y, 78 if i < 9 else 64, "#FFFFFF", lw=8)

    surf.flush()
    png = out + ".png"
    surf.write_to_png(png)
    Image.open(png).convert("RGB").resize((1280, 720), Image.LANCZOS).save(out, "JPEG", quality=92)
    os.remove(png)
    print("wrote", out, os.path.getsize(out), "bytes")


if __name__ == "__main__":
    main(*(sys.argv[1:2] or ["hi"]))
