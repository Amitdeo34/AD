#!/usr/bin/env python3
"""
YouTube channel art in the video's own cartoon style:
  avatar-800.png     800x800   profile picture (shown as a circle)
  banner-2560x1440.png         channel banner; name + tagline sit in the 1546x423 safe area
  watermark-150.png  150x150   video watermark (transparent)

Usage: python3 make_channel_art.py "Ollie Pathshala" "Fun learning for little ones"
"""
import math
import os
import sys

import cairo

import make_video as mv

HERE = os.path.dirname(os.path.abspath(__file__))
RAINBOW = ["#EF5350", "#FFA726", "#FDD835", "#66BB6A", "#42A5F5", "#AB47BC", "#EC407A"]


def avatar(path, size=800):
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size)
    ctx = cairo.Context(surf)
    ctx.scale(size / 800, size / 800)
    g = cairo.LinearGradient(0, 0, 0, 800)
    g.add_color_stop_rgba(0, *mv.hexc("#7FD3FF"))
    g.add_color_stop_rgba(1, *mv.hexc("#DDF5FF"))
    ctx.set_source(g)
    ctx.paint()
    # rainbow arc behind the owl
    for k, c in enumerate(RAINBOW[:6]):
        ctx.new_path()
        ctx.arc(400, 560, 420 - k * 34, math.pi, 2 * math.pi)
        mv.setc(ctx, mv.hexc(c, 0.55))
        ctx.set_line_width(34)
        ctx.stroke()
    # meadow
    mv.ellipse(ctx, 400, 860, 620, 300)
    mv.setc(ctx, "#7FCC5F")
    ctx.fill()
    mv.ellipse(ctx, 400, 900, 700, 260)
    mv.setc(ctx, "#63B94B")
    ctx.fill()
    for (x, y, col) in [(90, 700, "#FFFFFF"), (700, 690, "#F8BBD0"), (150, 760, "#FFF59D"), (660, 760, "#FFFFFF")]:
        mv.tiny_flower(ctx, x, y, col, 12)
    # sparkles
    for (x, y, r) in [(120, 150, 26), (690, 120, 32), (640, 300, 18), (110, 330, 20)]:
        mv.star_path(ctx, r, r * 0.42, 4, x, y)
        mv.setc(ctx, (1, 1, 1, 0.95))
        ctx.fill()
    mv.draw_owl(ctx, 400, 470, 2.05, 0.3, mouth=0.5, wave=1.0)
    surf.write_to_png(path)


def banner(path, name, tagline):
    W, H = 2560, 1440
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    ctx = cairo.Context(surf)
    k = W / mv.W  # draw in the video's 1920x1080 space, scaled to 2560x1440
    ctx.scale(k, k)
    mv.static_meadow(ctx, rainbow=True, flowers=True)
    mv.dyn_meadow(ctx, 0.4)
    # safe area (1546x423 centred) in 1920-space: x 380..1540, y 381..699
    pill_w = mv.measure(ctx, name, 150)[0] + 160
    mv.rrect(ctx, 960 - pill_w / 2, 395, pill_w, 200, 100)
    mv.setc(ctx, (1, 1, 1, 0.85))
    ctx.fill()
    mv.draw_text(ctx, name, 960, 490, 150, "#FF5252", lw=14, rim=0, shadow=0.15)
    tw = mv.measure(ctx, tagline, 56)[0]
    mv.rrect(ctx, 960 - tw / 2 - 44, 612, tw + 88, 84, 42)
    mv.fs(ctx, "#7E57C2", 6, "#FFFFFF")
    mv.draw_text(ctx, tagline, 960, 654, 56, "#FFFFFF")
    # mascot and objects outside the safe area (visible on desktop/TV)
    mv.draw_owl(ctx, 215, 560, 1.15, 0.3, mouth=0.5, wave=1.0)
    mv.draw_obj(ctx, "apple", 1660, 470, 200, 0.4, 0)
    mv.draw_obj(ctx, "duck", 1830, 640, 210, 0.4, 0)
    mv.draw_obj(ctx, "star", 1680, 700, 150, 0.4, 0)
    mv.draw_obj(ctx, "balloon", 1850, 380, 210, 0.4, 0)
    mv.draw_obj(ctx, "butterfly", 400, 230, 170, 0.4, 0)
    for i in range(10):
        x = 540 + i * 95
        mv.ellipse(ctx, x, 820, 36, 36)
        mv.fs(ctx, mv.NUM_COLORS[i], 5, "#FFFFFF")
        mv.draw_text(ctx, str(i + 1), x, 820, 46 if i < 9 else 38, "#FFFFFF", lw=5)
    surf.write_to_png(path)


def watermark(path, size=150):
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size)
    ctx = cairo.Context(surf)
    mv.draw_owl(ctx, size / 2, size * 0.52, size / 310, 0.3, mouth=0.0, wave=0.0)
    surf.write_to_png(path)


if __name__ == "__main__":
    name = sys.argv[1] if len(sys.argv) > 1 else "Ollie Pathshala"
    tag = sys.argv[2] if len(sys.argv) > 2 else "Fun learning for little ones  •  Hindi & English"
    mv.L = mv.LANGS["en"]
    out = os.path.join(HERE, "channel-art")
    os.makedirs(out, exist_ok=True)
    avatar(os.path.join(out, "avatar-800.png"))
    banner(os.path.join(out, "banner-2560x1440.png"), name, tag)
    watermark(os.path.join(out, "watermark-150.png"))
    for f in sorted(os.listdir(out)):
        print(f, os.path.getsize(os.path.join(out, f)), "bytes")
