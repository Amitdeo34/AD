#!/usr/bin/env python3
"""
Ginti 1 se 10 / Let's Count 1 to 10!  -  an animated learning video for young children.

Everything is generated here, offline:
  * every frame is vector cartoon art drawn with Cairo (no stock images),
  * the narration is a Piper neural text-to-speech voice (Hindi or English),
    pitch/formant-shifted to sound like a child,
  * the background music and sound effects are synthesised with NumPy.

Output: 1920x1080, 30 fps, H.264 (yuv420p) video + AAC stereo audio, MP4.

Usage
  python3 make_video.py --voice hi_IN-priyamvada-medium.onnx                 # Hindi (default)
  python3 make_video.py --lang en --voice en_US-amy-medium.onnx              # English
  python3 make_video.py --voice ... --stills 2,20,60                         # preview PNGs only

Needs: pycairo, numpy, Pillow (with raqm), piper-tts, ffmpeg (libx264).
Font: "Baloo 2" (OFL, Google Fonts; covers Latin + Devanagari).
"""
import argparse
import hashlib
import math
import os
import random
import subprocess
import sys
import wave
from multiprocessing import Pool

import cairo
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, SR = 1920, 1080, 30, 44100
HERE = os.path.dirname(os.path.abspath(__file__))
FONT = "Baloo 2"
OUTLINE = "#2D2A32"
TR = 0.9  # transition length (s)

WORDS = ["zero", "one", "two", "three", "four", "five",
         "six", "seven", "eight", "nine", "ten"]

SCENES = [
    dict(n=1, obj="apple", sing="apple", plural="apples", adj="red", bg="meadow", color="#E53935"),
    dict(n=2, obj="fish", sing="fish", plural="fish", adj="orange", bg="sea", color="#FB8C00"),
    dict(n=3, obj="duck", sing="duck", plural="ducks", adj="yellow", bg="pond", color="#F9A825"),
    dict(n=4, obj="frog", sing="frog", plural="frogs", adj="green", bg="lily", color="#43A047"),
    dict(n=5, obj="star", sing="star", plural="stars", adj="shining", bg="night", color="#FFB300"),
    dict(n=6, obj="flower", sing="flower", plural="flowers", adj="pink", bg="garden", color="#EC407A"),
    dict(n=7, obj="ladybug", sing="ladybug", plural="ladybugs", adj="little", bg="leaf", color="#C62828"),
    dict(n=8, obj="balloon", sing="balloon", plural="balloons", adj="colorful", bg="sky", color="#8E24AA"),
    dict(n=9, obj="cupcake", sing="cupcake", plural="cupcakes", adj="yummy", bg="party", color="#F06292"),
    dict(n=10, obj="butterfly", sing="butterfly", plural="butterflies", adj="blue", bg="flowers", color="#1E88E5"),
]
NUM_COLORS = [s["color"] for s in SCENES]

# ----------------------------------------------------------------- script text
LANGS = {
    "hi": dict(
        title="गिनती 1 से 10",
        intro=["नमस्ते दोस्तों! मैं हूँ, ओली उल्लू।",
               "आज हम, एक से दस तक, गिनती सीखेंगे!",
               "क्या आप तैयार हैं? चलो, शुरू करते हैं!"],
        title1="चलो गिनती सीखें!", title2="1 से 10",
        number="यह है नंबर {w}!",
        words=["एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस"],
        card=["एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस"],
        count=["एक!", "दो!", "तीन!", "चार!", "पाँच!", "छह!", "सात!", "आठ!", "नौ!", "दस!"],
        scenes=[
            dict(lets="चलो, सेब गिनते हैं!", summary="एक लाल सेब!", caption="लाल सेब"),
            dict(lets="चलो, मछलियाँ गिनते हैं!", summary="दो नारंगी मछलियाँ!", caption="नारंगी मछलियाँ"),
            dict(lets="चलो, बत्तखें गिनते हैं!", summary="तीन पीली बत्तखें!", caption="पीली बत्तखें"),
            dict(lets="चलो, मेंढक गिनते हैं!", summary="चार हरे मेंढक!", caption="हरे मेंढक"),
            dict(lets="चलो, तारे गिनते हैं!", summary="पाँच चमकते तारे!", caption="चमकते तारे"),
            dict(lets="चलो, फूल गिनते हैं!", summary="छह गुलाबी फूल!", caption="गुलाबी फूल"),
            dict(lets="चलो, लेडीबग गिनते हैं!", summary="सात छोटे लेडीबग!", caption="छोटे लेडीबग"),
            dict(lets="चलो, गुब्बारे गिनते हैं!", summary="आठ रंग-बिरंगे गुब्बारे!", caption="रंग-बिरंगे गुब्बारे"),
            dict(lets="चलो, कपकेक गिनते हैं!", summary="नौ स्वादिष्ट कपकेक!", caption="स्वादिष्ट कपकेक"),
            dict(lets="चलो, तितलियाँ गिनते हैं!", summary="दस नीली तितलियाँ!", caption="नीली तितलियाँ"),
        ],
        recap="अब सब मिलकर गिनते हैं!", recap_title="मेरे साथ गिनो!",
        hooray_say="वाह! शाबाश!", hooray_txt="शाबाश!",
        outro=["बहुत बढ़िया! आपने दस तक गिनती सीख ली!",
               "रोज़ अभ्यास करना। फिर मिलेंगे, बाय-बाय!"],
        outro_title="बहुत बढ़िया!", outro_sub="आप 10 तक गिन सकते हो!",
        out_name="Ginti-1-se-10-Hindi-Kids-1080p.mp4", pitch=1.22, length_scale=1.12,
    ),
    "en": dict(
        title="Let's Count 1 to 10!",
        intro=["Hello, friends! I'm Ollie the Owl.",
               "Today, let's learn to count, from one to ten!",
               "Are you ready? Here we go!"],
        title1="Let's Count", title2="1 to 10!",
        number="This is the number {w}!",
        words=WORDS[1:],
        card=[w.upper() for w in WORDS[1:]],
        count=[w.capitalize() + "!" for w in WORDS[1:]],
        scenes=[
            dict(lets="Let's count the apple!", summary="One red apple!", caption="red apple"),
            dict(lets="Let's count the fish!", summary="Two orange fish!", caption="orange fish"),
            dict(lets="Let's count the ducks!", summary="Three yellow ducks!", caption="yellow ducks"),
            dict(lets="Let's count the frogs!", summary="Four green frogs!", caption="green frogs"),
            dict(lets="Let's count the stars!", summary="Five shining stars!", caption="shining stars"),
            dict(lets="Let's count the flowers!", summary="Six pink flowers!", caption="pink flowers"),
            dict(lets="Let's count the ladybugs!", summary="Seven little ladybugs!", caption="little ladybugs"),
            dict(lets="Let's count the balloons!", summary="Eight colorful balloons!", caption="colorful balloons"),
            dict(lets="Let's count the cupcakes!", summary="Nine yummy cupcakes!", caption="yummy cupcakes"),
            dict(lets="Let's count the butterflies!", summary="Ten blue butterflies!", caption="blue butterflies"),
        ],
        recap="Now, let's count all together!", recap_title="Count with me!",
        hooray_say="Hooray!", hooray_txt="Hooray!",
        outro=["Great job! You can count to ten!",
               "Keep practicing, and see you next time. Bye-bye!"],
        outro_title="Great Job!", outro_sub="You can count to 10!",
        out_name="Count-to-10-Kids-1080p.mp4", pitch=1.0, length_scale=1.12,
    ),
}
L = LANGS["hi"]


# ----------------------------------------------------------------- helpers
def hexc(h, a=1.0):
    h = h.lstrip("#")
    return (int(h[0:2], 16) / 255, int(h[2:4], 16) / 255, int(h[4:6], 16) / 255, a)


def setc(ctx, c):
    if isinstance(c, str):
        c = hexc(c)
    if len(c) == 3:
        ctx.set_source_rgb(*c)
    else:
        ctx.set_source_rgba(*c)


def clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def lerp(a, b, t):
    return a + (b - a) * t


def ease_out_back(x, s=1.7):
    x = clamp(x) - 1.0
    return 1 + x * x * ((s + 1) * x + s)


def smooth(x):
    x = clamp(x)
    return x * x * (3 - 2 * x)


def pop(dt, dur=0.45, s=2.0):
    return 0.0 if dt <= 0 else ease_out_back(dt / dur, s)


def bump(dt, dur=0.45):
    return math.sin(math.pi * dt / dur) if 0 < dt < dur else 0.0


def ellipse(ctx, x, y, rx, ry, rot=0.0):
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rot)
    ctx.scale(rx, ry)
    ctx.new_sub_path()
    ctx.arc(0, 0, 1, 0, 2 * math.pi)
    ctx.restore()


def fs(ctx, fill, lw=6, stroke=OUTLINE):
    """Fill the current path, then outline it (cartoon style)."""
    setc(ctx, fill)
    if lw:
        ctx.fill_preserve()
        setc(ctx, stroke)
        ctx.set_line_width(lw)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.stroke()
    else:
        ctx.fill()


def rrect(ctx, x, y, w, h, r):
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    ctx.close_path()


def line(ctx, pts, color, lw):
    ctx.new_path()
    ctx.move_to(*pts[0])
    for p in pts[1:]:
        ctx.line_to(*p)
    setc(ctx, color)
    ctx.set_line_width(lw)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    ctx.stroke()


def set_font(ctx, size):
    ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    ctx.set_font_size(size)


# Devanagari (and any non-ASCII text) needs real shaping (matras, conjuncts, chandrabindu).
# Cairo's toy text API does not shape, so such text is rendered by Pillow + libraqm into a
# cached bitmap and painted through Cairo, which keeps all the same transforms.
FONT_FILES = [os.environ.get("KIDS_FONT", ""), os.path.expanduser("~/.fonts/Baloo2[wght].ttf"),
              os.path.join(HERE, "Baloo2[wght].ttf")]
_pil_fonts, _txt_cache = {}, {}


def is_complex(s):
    return any(ord(ch) > 127 for ch in s)


def pil_font(size):
    size = int(round(size))
    if size not in _pil_fonts:
        path = next(p for p in FONT_FILES if p and os.path.exists(p))
        f = ImageFont.truetype(path, size, layout_engine=ImageFont.Layout.RAQM)
        try:
            f.set_variation_by_axes([700])
        except Exception:
            pass
        _pil_fonts[size] = f
    return _pil_fonts[size]


def rgba255(c):
    c = hexc(c) if isinstance(c, str) else c
    if len(c) == 3:
        c = (*c, 1.0)
    return tuple(int(round(v * 255)) for v in c)


def text_surface(s, size, fill, lw=0, rim=0, shadow=0.0, stroke=OUTLINE):
    key = (s, int(round(size)), str(fill), lw, rim, shadow, str(stroke))
    if key in _txt_cache:
        return _txt_cache[key]
    f = pil_font(size)
    x0, y0, x1, y1 = f.getbbox(s, anchor="ls")
    so = int(math.ceil((lw + rim) / 2))
    pad = so + int(size * 0.08) + 4
    w, h = int(x1 - x0 + 2 * pad), int(y1 - y0 + 2 * pad)
    ox, oy = pad - x0, pad - y0
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))

    def layer(dx, dy, col, sw, scol):
        lay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(lay).text((ox + dx, oy + dy), s, font=f, anchor="ls", fill=col,
                                 stroke_width=sw, stroke_fill=scol)
        return lay

    if shadow:
        col = (0, 0, 0, int(255 * shadow))
        img = Image.alpha_composite(img, layer(size * 0.025, size * 0.045, col, so, col))
    if rim:
        img = Image.alpha_composite(img, layer(0, 0, (255, 255, 255, 255), so, (255, 255, 255, 255)))
    img = Image.alpha_composite(img, layer(0, 0, rgba255(fill), int(round(lw / 2)), rgba255(stroke)))
    arr = np.asarray(img).astype(np.float32)
    a = arr[..., 3] / 255.0
    stride = cairo.ImageSurface.format_stride_for_width(cairo.FORMAT_ARGB32, w)
    bgra = np.zeros((h, stride // 4, 4), np.uint8)
    bgra[:, :w, 0] = arr[..., 2] * a
    bgra[:, :w, 1] = arr[..., 1] * a
    bgra[:, :w, 2] = arr[..., 0] * a
    bgra[:, :w, 3] = arr[..., 3]
    buf = bytearray(bgra.tobytes())
    surf = cairo.ImageSurface.create_for_data(buf, cairo.FORMAT_ARGB32, w, h, stride)
    res = (surf, buf, ox, oy, (x0 + x1) / 2, (y0 + y1) / 2)
    _txt_cache[key] = res
    return res


def measure(ctx, s, size):
    """(advance, ink_top, ink_bottom) relative to the baseline pen origin."""
    if is_complex(s):
        f = pil_font(size)
        _, y0, _, y1 = f.getbbox(s, anchor="ls")
        return f.getlength(s), y0, y1
    set_font(ctx, size)
    e = ctx.text_extents(s)
    return e.x_advance, e.y_bearing, e.y_bearing + e.height


def styled_text_at(ctx, s, px, py, size, fill, lw=0, rim=0, shadow=0.0, stroke=OUTLINE):
    """Draw text with its pen origin at (px, py): shadow, white rim, dark outline, fill."""
    if is_complex(s):
        surf, _, ox, oy, _, _ = text_surface(s, size, fill, lw, rim, shadow, stroke)
        ctx.set_source_surface(surf, px - ox, py - oy)
        ctx.paint()
        return
    set_font(ctx, size)
    if shadow:
        ctx.new_path()
        ctx.move_to(px + size * 0.025, py + size * 0.045)
        ctx.text_path(s)
        setc(ctx, (0, 0, 0, shadow))
        ctx.fill()
    ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    if rim:
        ctx.new_path()
        ctx.move_to(px, py)
        ctx.text_path(s)
        setc(ctx, "#FFFFFF")
        ctx.set_line_width(lw + rim)
        ctx.stroke()
    ctx.new_path()
    ctx.move_to(px, py)
    ctx.text_path(s)
    if lw:
        setc(ctx, stroke)
        ctx.set_line_width(lw)
        ctx.stroke_preserve()
    setc(ctx, fill)
    ctx.fill()


def text_origin(ctx, s, x, y, size):
    set_font(ctx, size)
    e = ctx.text_extents(s)
    return x - (e.x_bearing + e.width / 2), y - (e.y_bearing + e.height / 2), e


def draw_text(ctx, s, x, y, size, fill, lw=0, rim=0, shadow=0.0, stroke=OUTLINE):
    if is_complex(s):
        surf, _, ox, oy, cx, cy = text_surface(s, size, fill, lw, rim, shadow, stroke)
        ctx.set_source_surface(surf, x - ox - cx, y - oy - cy)
        ctx.paint()
        return
    px, py, _ = text_origin(ctx, s, x, y, size)
    styled_text_at(ctx, s, px, py, size, fill, lw, rim, shadow, stroke)


def bouncy_words(ctx, s, x, y, size, colors, lt, start, stagger=0.2, lw=12, rim=16):
    """Word-by-word pop-in (used for scripts such as Devanagari that must stay shaped)."""
    f = pil_font(size)
    x0, y0, x1, y1 = f.getbbox(s, anchor="ls")
    pen, py = x - (x0 + x1) / 2, y - (y0 + y1) / 2
    space = f.getlength(" ")
    for i, wd in enumerate(s.split(" ")):
        wb = f.getbbox(wd, anchor="ls")
        ccx, ccy = pen + (wb[0] + wb[2]) / 2, py + (wb[1] + wb[3]) / 2
        k = pop(lt - start - i * stagger, 0.5, 2.6)
        if k > 0:
            bob = math.sin(lt * 3.2 + i * 0.9) * size * 0.03
            ctx.save()
            ctx.translate(ccx, ccy + bob)
            ctx.rotate(0.05 * math.sin(lt * 2.1 + i))
            ctx.scale(k, k)
            styled_text_at(ctx, wd, pen - ccx, py - ccy, size, colors[i % len(colors)], lw, rim, 0.18)
            ctx.restore()
        pen += f.getlength(wd) + space


def bouncy_title(ctx, s, x, y, size, colors, lt, start, stagger=0.07, lw=12, rim=16):
    """Letters pop in one by one, then keep gently bobbing."""
    if is_complex(s):
        bouncy_words(ctx, s, x, y, size, colors, lt, start, max(stagger * 3, 0.18), lw, rim)
        return
    px, py, _ = text_origin(ctx, s, x, y, size)
    ci = 0
    for i, ch in enumerate(s):
        if ch == " ":
            continue
        set_font(ctx, size)
        adv = ctx.text_extents(s[:i]).x_advance if i else 0.0
        ce = ctx.text_extents(ch)
        cx = px + adv + ce.x_bearing + ce.width / 2
        cy = py + ce.y_bearing + ce.height / 2
        k = pop(lt - start - i * stagger, 0.45, 2.6)
        if k > 0:
            bob = math.sin(lt * 3.2 + i * 0.6) * size * 0.03
            ctx.save()
            ctx.translate(cx, cy + bob)
            ctx.rotate(0.06 * math.sin(lt * 2.1 + i))
            ctx.scale(k, k)
            styled_text_at(ctx, ch, px + adv - cx, py - cy, size,
                           colors[ci % len(colors)], lw, rim, 0.18)
            ctx.restore()
        ci += 1


def face(ctx, x, y, s=1.0):
    for sx in (-1, 1):
        ellipse(ctx, x + sx * 16 * s, y, 6.5 * s, 7.5 * s)
        setc(ctx, OUTLINE)
        ctx.fill()
        ellipse(ctx, x + sx * 16 * s - 2 * s, y - 3 * s, 2.3 * s, 2.3 * s)
        setc(ctx, "#FFFFFF")
        ctx.fill()
    ctx.new_path()
    ctx.arc(x, y + 6 * s, 11 * s, 0.15 * math.pi, 0.85 * math.pi)
    setc(ctx, OUTLINE)
    ctx.set_line_width(4.5 * s)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.stroke()
    for sx in (-1, 1):
        ellipse(ctx, x + sx * 30 * s, y + 12 * s, 8 * s, 5 * s)
        setc(ctx, hexc("#FF6F91", 0.55))
        ctx.fill()


def star_path(ctx, R, r, n=5, cx=0.0, cy=0.0):
    ctx.new_path()
    for k in range(2 * n):
        ang = -math.pi / 2 + k * math.pi / n
        rad = R if k % 2 == 0 else r
        x, y = cx + rad * math.cos(ang), cy + rad * math.sin(ang)
        if k == 0:
            ctx.move_to(x, y)
        else:
            ctx.line_to(x, y)
    ctx.close_path()


# ----------------------------------------------------------------- objects
# Each object is drawn centred on (0,0) inside roughly a 200 x 200 box.
def obj_apple(ctx, t, i):
    ctx.save()
    ctx.rotate(0.05 * math.sin(t * 2 + i))
    ctx.new_path()
    ctx.move_to(0, -52)
    ctx.curve_to(2, -70, 6, -85, 12, -98)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    setc(ctx, OUTLINE)
    ctx.set_line_width(17)
    ctx.stroke_preserve()
    setc(ctx, "#795548")
    ctx.set_line_width(8)
    ctx.stroke()
    ctx.new_path()
    ctx.move_to(10, -80)
    ctx.curve_to(25, -108, 58, -110, 72, -94)
    ctx.curve_to(55, -72, 26, -68, 10, -80)
    ctx.close_path()
    fs(ctx, "#66BB6A", 5)
    ctx.new_path()
    ctx.move_to(0, -55)
    ctx.curve_to(30, -86, 95, -72, 92, -5)
    ctx.curve_to(90, 55, 50, 95, 15, 88)
    ctx.curve_to(5, 86, -5, 86, -15, 88)
    ctx.curve_to(-50, 95, -90, 55, -92, -5)
    ctx.curve_to(-95, -72, -30, -86, 0, -55)
    ctx.close_path()
    fs(ctx, "#E53935", 6)
    ellipse(ctx, -50, -20, 12, 24, 0.35)
    setc(ctx, (1, 1, 1, 0.55))
    ctx.fill()
    face(ctx, 0, 18, 1.1)
    ctx.restore()


def obj_fish(ctx, t, i):
    ctx.save()
    ctx.translate(8 * math.sin(t * 1.5 + i), 6 * math.sin(t * 2.3 + i * 1.7))
    wig = 0.28 * math.sin(t * 7 + i)
    ctx.save()
    ctx.translate(-62, 0)
    ctx.rotate(wig)
    ctx.new_path()
    ctx.move_to(8, 0)
    ctx.curve_to(-20, -20, -40, -48, -44, -52)
    ctx.curve_to(-30, -15, -30, 15, -44, 52)
    ctx.curve_to(-40, 48, -20, 20, 8, 0)
    ctx.close_path()
    fs(ctx, "#F57C00", 6)
    ctx.restore()
    ctx.new_path()
    ctx.move_to(-28, -40)
    ctx.curve_to(-12, -78, 26, -74, 36, -44)
    ctx.close_path()
    fs(ctx, "#F57C00", 6)
    ellipse(ctx, 5, 0, 78, 54)
    fs(ctx, "#FFA726", 0)
    ctx.save()
    ellipse(ctx, 5, 0, 78, 54)
    ctx.clip()
    ctx.rectangle(-32, -60, 18, 120)
    ctx.rectangle(0, -60, 12, 120)
    setc(ctx, "#FFE0B2")
    ctx.fill()
    ctx.restore()
    ellipse(ctx, 5, 0, 78, 54)
    setc(ctx, OUTLINE)
    ctx.set_line_width(6)
    ctx.stroke()
    ellipse(ctx, -4, 22, 18, 10, 0.5)
    fs(ctx, "#F57C00", 4)
    ellipse(ctx, 46, -12, 15, 15)
    fs(ctx, "#FFFFFF", 4)
    ellipse(ctx, 49, -11, 8, 8)
    setc(ctx, OUTLINE)
    ctx.fill()
    ellipse(ctx, 46, -14, 3, 3)
    setc(ctx, "#FFFFFF")
    ctx.fill()
    ctx.new_path()
    ctx.arc(64, 10, 10, 0.1 * math.pi, 0.8 * math.pi)
    setc(ctx, OUTLINE)
    ctx.set_line_width(4)
    ctx.stroke()
    ellipse(ctx, 36, 14, 8, 5)
    setc(ctx, hexc("#FF6F91", 0.55))
    ctx.fill()
    ctx.restore()


def obj_duck(ctx, t, i):
    ctx.save()
    ctx.translate(0, 5 * math.sin(t * 2.4 + i))
    ctx.rotate(0.04 * math.sin(t * 2.4 + i + 1))
    ellipse(ctx, 0, 78, 100, 14)
    setc(ctx, (1, 1, 1, 0.45))
    ctx.set_line_width(4)
    ctx.stroke()
    ctx.new_path()
    ctx.move_to(-60, -10)
    ctx.curve_to(-80, -15, -95, -30, -98, -40)
    ctx.curve_to(-102, 10, -80, 70, -10, 72)
    ctx.curve_to(50, 74, 88, 50, 82, 10)
    ctx.curve_to(78, -10, 40, -15, 10, -10)
    ctx.close_path()
    fs(ctx, "#FFE14D", 6)
    ctx.new_path()
    ctx.move_to(-48, 15)
    ctx.curve_to(-32, -12, 22, -6, 26, 25)
    ctx.curve_to(10, 46, -32, 46, -48, 15)
    ctx.close_path()
    fs(ctx, "#FBC02D", 5)
    ellipse(ctx, 48, -42, 42, 40)
    fs(ctx, "#FFE14D", 6)
    ctx.new_path()
    ctx.move_to(80, -42)
    ctx.curve_to(100, -50, 120, -42, 114, -30)
    ctx.curve_to(106, -20, 88, -22, 80, -28)
    ctx.close_path()
    fs(ctx, "#FF8F00", 5)
    ellipse(ctx, 60, -52, 7, 8)
    setc(ctx, OUTLINE)
    ctx.fill()
    ellipse(ctx, 58, -55, 2.5, 2.5)
    setc(ctx, "#FFFFFF")
    ctx.fill()
    ellipse(ctx, 52, -30, 9, 6)
    setc(ctx, hexc("#FF6F91", 0.55))
    ctx.fill()
    ctx.restore()


def obj_frog(ctx, t, i):
    hop = max(0.0, math.sin(t * 2.0 + i * 1.3)) ** 10 * 28
    ctx.save()
    ctx.translate(0, 74)
    ctx.scale(104, 30)
    ctx.new_path()
    ctx.move_to(0, 0)
    ctx.arc(0, 0, 1, math.pi / 2 + 0.3, math.pi / 2 - 0.3 + 2 * math.pi)
    ctx.close_path()
    ctx.restore()
    fs(ctx, "#9CCC65", 5)
    ctx.save()
    ctx.translate(0, -hop)
    for sx in (-1, 1):
        ellipse(ctx, sx * 58, 48, 28, 17)
        fs(ctx, "#2E7D32", 5)
    ellipse(ctx, 0, 18, 72, 56)
    fs(ctx, "#43A047", 6)
    ellipse(ctx, 0, 32, 44, 30)
    setc(ctx, "#C5E1A5")
    ctx.fill()
    for sx in (-1, 1):
        ellipse(ctx, sx * 36, -36, 27, 25)
        fs(ctx, "#43A047", 6)
        ellipse(ctx, sx * 36, -38, 17, 17)
        fs(ctx, "#FFFFFF", 4)
        ellipse(ctx, sx * 36 + 2, -36, 8.5, 8.5)
        setc(ctx, OUTLINE)
        ctx.fill()
        ellipse(ctx, sx * 36 - 1, -40, 3, 3)
        setc(ctx, "#FFFFFF")
        ctx.fill()
    ctx.new_path()
    ctx.arc(0, -8, 30, 0.2 * math.pi, 0.8 * math.pi)
    setc(ctx, OUTLINE)
    ctx.set_line_width(5)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.stroke()
    for sx in (-1, 1):
        ellipse(ctx, sx * 46, 2, 9, 6)
        setc(ctx, hexc("#FF6F91", 0.6))
        ctx.fill()
        ellipse(ctx, sx * 30, 68, 17, 9)
        fs(ctx, "#2E7D32", 4)
    ctx.restore()


def obj_star(ctx, t, i):
    ctx.save()
    ctx.rotate(0.12 * math.sin(t * 1.8 + i))
    s = 1 + 0.05 * math.sin(t * 4 + i)
    ctx.scale(s, s)
    star_path(ctx, 98, 46)
    fs(ctx, "#FFD54F", 8)
    star_path(ctx, 62, 30, cx=-6, cy=-6)
    setc(ctx, (1, 1, 1, 0.25))
    ctx.fill()
    face(ctx, 0, 8, 1.0)
    ctx.restore()
    a = 0.5 + 0.5 * math.sin(t * 5 + i * 2)
    ctx.save()
    ctx.translate(70, -70)
    ctx.scale(0.5 + 0.5 * a, 0.5 + 0.5 * a)
    star_path(ctx, 18, 4, 4)
    setc(ctx, (1, 1, 1, 0.9))
    ctx.fill()
    ctx.restore()


def obj_flower(ctx, t, i):
    ctx.save()
    ctx.translate(0, 100)
    ctx.rotate(0.08 * math.sin(t * 1.7 + i))
    ctx.translate(0, -100)
    ctx.new_path()
    ctx.move_to(0, 10)
    ctx.curve_to(-8, 45, 8, 75, 0, 100)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    setc(ctx, OUTLINE)
    ctx.set_line_width(16)
    ctx.stroke_preserve()
    setc(ctx, "#43A047")
    ctx.set_line_width(9)
    ctx.stroke()
    ctx.new_path()
    ctx.move_to(2, 72)
    ctx.curve_to(15, 45, 45, 42, 58, 50)
    ctx.curve_to(48, 70, 22, 80, 2, 72)
    ctx.close_path()
    fs(ctx, "#66BB6A", 5)
    for k in range(6):
        a = k * math.pi / 3 + 0.3
        ellipse(ctx, 40 * math.cos(a), -28 + 40 * math.sin(a), 30, 30)
        fs(ctx, "#F48FB1", 5)
    ellipse(ctx, 0, -28, 30, 30)
    fs(ctx, "#FFD54F", 5)
    face(ctx, 0, -30, 0.72)
    ctx.restore()


def obj_ladybug(ctx, t, i):
    ctx.save()
    ctx.rotate(0.15 * math.sin(t * 1.3 + i * 2))
    ctx.translate(0, 4 * math.sin(t * 5 + i))
    for sx in (-1, 1):
        for k in range(3):
            line(ctx, [(sx * 50, -12 + k * 36), (sx * 88, -28 + k * 44)], OUTLINE, 7)
        ctx.new_path()
        ctx.move_to(sx * 10, -82)
        ctx.curve_to(sx * 14, -100, sx * 26, -108, sx * 34, -112)
        setc(ctx, OUTLINE)
        ctx.set_line_width(5)
        ctx.stroke()
        ellipse(ctx, sx * 35, -113, 7, 7)
        ctx.fill()
    ellipse(ctx, 0, -62, 36, 30)
    fs(ctx, OUTLINE, 0)
    for sx in (-1, 1):
        ellipse(ctx, sx * 14, -70, 8, 8)
        setc(ctx, "#FFFFFF")
        ctx.fill()
        ellipse(ctx, sx * 14, -68, 4, 4)
        setc(ctx, OUTLINE)
        ctx.fill()
    ellipse(ctx, 0, 12, 74, 78)
    fs(ctx, "#E53935", 6)
    line(ctx, [(0, -64), (0, 89)], OUTLINE, 6)
    for (x, y, r) in [(-36, -20, 14), (36, -20, 14), (-42, 32, 12), (42, 32, 12), (-18, 66, 10), (18, 66, 10)]:
        ellipse(ctx, x, y, r, r)
        setc(ctx, OUTLINE)
        ctx.fill()
    ellipse(ctx, -40, -40, 9, 16, 0.6)
    setc(ctx, (1, 1, 1, 0.5))
    ctx.fill()
    ctx.restore()


BALLOON_COLORS = ["#EF5350", "#FFA726", "#FFEE58", "#66BB6A",
                  "#42A5F5", "#7E57C2", "#EC407A", "#26C6DA"]


def obj_balloon(ctx, t, i):
    col = BALLOON_COLORS[i % len(BALLOON_COLORS)]
    ctx.save()
    ctx.translate(4 * math.sin(t * 1.1 + i), 8 * math.sin(t * 1.6 + i * 0.9))
    ctx.rotate(0.06 * math.sin(t * 1.3 + i))
    ctx.new_path()
    ctx.move_to(0, 60)
    ctx.curve_to(12, 76, -12, 92, 0, 112)
    setc(ctx, OUTLINE)
    ctx.set_line_width(3)
    ctx.stroke()
    ctx.new_path()
    ctx.move_to(-10, 64)
    ctx.line_to(10, 64)
    ctx.line_to(0, 50)
    ctx.close_path()
    fs(ctx, col, 4)
    ellipse(ctx, 0, -22, 64, 78)
    fs(ctx, col, 6)
    ellipse(ctx, -26, -52, 10, 22, 0.4)
    setc(ctx, (1, 1, 1, 0.6))
    ctx.fill()
    ctx.restore()


_SPRINKLES = [(random.Random(s).uniform(-55, 55), random.Random(s + 99).uniform(-62, 8),
               random.Random(s + 7).uniform(0, math.pi),
               ["#FFEB3B", "#4FC3F7", "#81C784", "#FFFFFF", "#BA68C8"][s % 5]) for s in range(14)]


def obj_cupcake(ctx, t, i):
    ctx.save()
    ctx.translate(0, -abs(math.sin(t * 2.5 + i)) * 6)

    def wrapper():
        ctx.new_path()
        ctx.move_to(-66, 8)
        ctx.line_to(66, 8)
        ctx.line_to(48, 95)
        ctx.line_to(-48, 95)
        ctx.close_path()

    wrapper()
    setc(ctx, "#4FC3F7")
    ctx.fill()
    ctx.save()
    wrapper()
    ctx.clip()
    for x in range(-66, 70, 22):
        line(ctx, [(x, 8), (x * 0.72, 95)], "#29B6F6", 6)
    ctx.restore()
    wrapper()
    setc(ctx, OUTLINE)
    ctx.set_line_width(6)
    ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    ctx.stroke()
    face(ctx, 0, 50, 0.85)
    ellipse(ctx, 0, 0, 78, 28)
    fs(ctx, "#F8BBD0", 6)
    ellipse(ctx, 0, -28, 62, 26)
    fs(ctx, "#F8BBD0", 6)
    ellipse(ctx, 0, -52, 42, 22)
    fs(ctx, "#F8BBD0", 6)
    for (x, y, a, c) in _SPRINKLES:
        line(ctx, [(x - 5 * math.cos(a), y - 5 * math.sin(a)), (x + 5 * math.cos(a), y + 5 * math.sin(a))], c, 5)
    ctx.new_path()
    ctx.move_to(2, -86)
    ctx.curve_to(4, -96, 10, -102, 18, -106)
    setc(ctx, OUTLINE)
    ctx.set_line_width(4)
    ctx.stroke()
    ellipse(ctx, 0, -80, 16, 16)
    fs(ctx, "#E53935", 5)
    ellipse(ctx, -5, -85, 4, 4)
    setc(ctx, (1, 1, 1, 0.8))
    ctx.fill()
    ctx.restore()


def obj_butterfly(ctx, t, i):
    ctx.save()
    ctx.translate(6 * math.sin(t * 1.3 + i), 10 * math.sin(t * 2.1 + i * 1.3))
    ctx.rotate(0.1 * math.sin(t * 1.7 + i))
    flap = 0.45 + 0.55 * abs(math.cos(t * 6 + i * 0.8))
    for sx in (-1, 1):
        ctx.save()
        ctx.scale(sx * flap, 1)
        ellipse(ctx, 50, -28, 54, 42, -0.5)
        fs(ctx, "#42A5F5", 6)
        ellipse(ctx, 36, 38, 34, 30, 0.5)
        fs(ctx, "#1E88E5", 6)
        ellipse(ctx, 60, -36, 15, 12)
        setc(ctx, "#FFF59D")
        ctx.fill()
        ellipse(ctx, 40, 42, 9, 8)
        setc(ctx, "#FFFFFF")
        ctx.fill()
        ctx.restore()
    ellipse(ctx, 0, 8, 11, 52)
    fs(ctx, "#5D4037", 5)
    ellipse(ctx, 0, -52, 18, 17)
    fs(ctx, "#5D4037", 5)
    for sx in (-1, 1):
        ellipse(ctx, sx * 6, -54, 3.5, 3.5)
        setc(ctx, "#FFFFFF")
        ctx.fill()
        ctx.new_path()
        ctx.move_to(sx * 5, -66)
        ctx.curve_to(sx * 8, -84, sx * 18, -96, sx * 28, -102)
        setc(ctx, OUTLINE)
        ctx.set_line_width(4)
        ctx.stroke()
        ellipse(ctx, sx * 29, -103, 6, 6)
        ctx.fill()
    ctx.restore()


OBJ = dict(apple=obj_apple, fish=obj_fish, duck=obj_duck, frog=obj_frog, star=obj_star,
           flower=obj_flower, ladybug=obj_ladybug, balloon=obj_balloon,
           cupcake=obj_cupcake, butterfly=obj_butterfly)
GROUNDED = {"apple", "flower", "cupcake", "ladybug"}


def draw_obj(ctx, kind, x, y, size, t, i):
    ctx.save()
    ctx.translate(x, y)
    k = size / 200.0
    ctx.scale(k, k)
    if kind in GROUNDED:
        ellipse(ctx, 0, 100, 72, 12)
        setc(ctx, (0, 0, 0, 0.12))
        ctx.fill()
    OBJ[kind](ctx, t, i)
    ctx.restore()


# ----------------------------------------------------------------- owl host
def draw_owl(ctx, x, y, s, t, mouth=0.0, wave=0.0):
    ctx.save()
    ctx.translate(x, y + math.sin(t * 2.2) * 6 * s)
    ctx.scale(s, s)
    for fx in (-35, 35):
        ellipse(ctx, fx, 128, 22, 11)
        fs(ctx, "#FFA726", 5)
    ctx.save()
    ctx.translate(-86, 0)
    ctx.rotate(0.25 + 0.05 * math.sin(t * 3))
    ellipse(ctx, 0, 34, 32, 62)
    fs(ctx, "#6D4C41", 6)
    ctx.restore()
    ang = -0.25 - wave * (1.25 + 0.4 * math.sin(t * 11))
    ctx.save()
    ctx.translate(86, 0)
    ctx.rotate(ang)
    ellipse(ctx, 0, 34, 32, 62)
    fs(ctx, "#6D4C41", 6)
    ctx.restore()
    for sx in (-1, 1):
        ctx.new_path()
        ctx.move_to(sx * 40, -108)
        ctx.line_to(sx * 92, -150)
        ctx.line_to(sx * 86, -78)
        ctx.close_path()
        fs(ctx, "#795548", 6)
    ellipse(ctx, 0, 0, 100, 130)
    fs(ctx, "#8D6E63", 6)
    ellipse(ctx, 0, 42, 64, 80)
    setc(ctx, "#D7CCC8")
    ctx.fill()
    for (bx, by) in [(-25, 22), (0, 36), (25, 22), (-12, 62), (12, 62), (0, 88)]:
        line(ctx, [(bx - 9, by), (bx, by + 8), (bx + 9, by)], "#A1887F", 4)
    for sx in (-1, 1):
        ellipse(ctx, sx * 40, -50, 48, 46)
        fs(ctx, "#EFEBE9", 5)
    ph = (t + 0.7) % 3.7
    blink = abs(ph - 0.08) / 0.08 if ph < 0.16 else 1.0
    for sx in (-1, 1):
        ctx.save()
        ctx.translate(sx * 40, -50)
        ctx.scale(1, max(0.08, blink))
        ellipse(ctx, 0, 0, 32, 32)
        fs(ctx, "#FFFFFF", 5)
        ellipse(ctx, 3, 4, 17, 17)
        setc(ctx, OUTLINE)
        ctx.fill()
        ellipse(ctx, -3, -3, 6, 6)
        setc(ctx, "#FFFFFF")
        ctx.fill()
        ctx.restore()
    for sx in (-1, 1):
        ellipse(ctx, sx * 66, -14, 11, 7)
        setc(ctx, hexc("#FF6F91", 0.5))
        ctx.fill()
    op = 16 * clamp(mouth)
    if op > 1:
        ellipse(ctx, 0, -6 + op * 0.55, 12, 4 + op * 0.55)
        fs(ctx, "#B71C1C", 3)
    ctx.new_path()
    ctx.move_to(-11, -6 + op)
    ctx.line_to(11, -6 + op)
    ctx.line_to(0, 8 + op)
    ctx.close_path()
    fs(ctx, "#FB8C00", 4)
    ctx.new_path()
    ctx.move_to(-17, -24)
    ctx.line_to(17, -24)
    ctx.line_to(0, 4)
    ctx.close_path()
    fs(ctx, "#FFA726", 5)
    # graduation cap
    ctx.save()
    ctx.translate(0, -126)
    ctx.rotate(-0.08)
    ctx.rectangle(-44, -8, 88, 30)
    fs(ctx, "#37474F", 5)
    ctx.new_path()
    ctx.move_to(-104, -12)
    ctx.line_to(0, -42)
    ctx.line_to(104, -12)
    ctx.line_to(0, 18)
    ctx.close_path()
    fs(ctx, "#263238", 5)
    swing = 0.15 * math.sin(t * 2.5)
    ctx.new_path()
    ctx.move_to(0, -12)
    ctx.line_to(70, -4)
    ctx.line_to(74 + 30 * math.sin(swing), 30)
    setc(ctx, "#FFC107")
    ctx.set_line_width(5)
    ctx.stroke()
    ellipse(ctx, 74 + 30 * math.sin(swing), 36, 7, 11)
    fs(ctx, "#FFC107", 3)
    ellipse(ctx, 0, -14, 8, 5)
    fs(ctx, "#FFC107", 3)
    ctx.restore()
    ctx.restore()


# ----------------------------------------------------------------- backgrounds
def grad(ctx, stops, y0=0, y1=H, rect=None):
    g = cairo.LinearGradient(0, y0, 0, y1)
    for pos, col in stops:
        g.add_color_stop_rgba(pos, *hexc(col))
    ctx.set_source(g)
    if rect:
        ctx.rectangle(*rect)
        ctx.fill()
    else:
        ctx.paint()


def cloud(ctx, x, y, s, alpha=0.95):
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    ctx.new_path()
    for (cx, cy, r) in [(-62, 10, 40), (-20, -16, 54), (32, -6, 46), (72, 14, 34), (0, 18, 42)]:
        ctx.new_sub_path()
        ctx.arc(cx, cy, r, 0, 2 * math.pi)
    setc(ctx, (1, 1, 1, alpha))
    ctx.fill()
    ctx.restore()


def clouds(ctx, t, specs):
    for (x0, y, s, speed) in specs:
        x = (x0 + t * speed) % (W + 500) - 250
        cloud(ctx, x, y, s)


def sun(ctx, x, y, t, r=70):
    ctx.save()
    ctx.translate(x, y)
    ctx.save()
    ctx.rotate(t * 0.3)
    for k in range(12):
        ctx.save()
        ctx.rotate(k * math.pi / 6)
        ctx.new_path()
        ctx.move_to(r + 10, -11)
        ctx.line_to(r + 40, 0)
        ctx.line_to(r + 10, 11)
        ctx.close_path()
        setc(ctx, "#FFB300")
        ctx.fill()
        ctx.restore()
    ctx.restore()
    ellipse(ctx, 0, 0, r, r)
    setc(ctx, "#FFD54F")
    ctx.fill()
    face(ctx, 0, 6, 1.3)
    ctx.restore()


def grass_blades(ctx, y0, y1, color, n, seed):
    rnd = random.Random(seed)
    setc(ctx, color)
    ctx.new_path()
    for _ in range(n):
        x, y, h = rnd.uniform(0, W), rnd.uniform(y0, y1), rnd.uniform(14, 30)
        ctx.move_to(x - 5, y)
        ctx.line_to(x + rnd.uniform(-5, 5), y - h)
        ctx.line_to(x + 5, y)
        ctx.close_path()
    ctx.fill()


def tiny_flower(ctx, x, y, col, r=7):
    for k in range(5):
        a = k * 2 * math.pi / 5
        ellipse(ctx, x + r * math.cos(a), y + r * math.sin(a), r * 0.8, r * 0.8)
    setc(ctx, col)
    ctx.fill()
    ellipse(ctx, x, y, r * 0.6, r * 0.6)
    setc(ctx, "#FFD54F")
    ctx.fill()


def static_meadow(ctx, rainbow=False, flowers=False, fence=False):
    grad(ctx, [(0, "#7FD3FF"), (0.8, "#DDF5FF")], 0, 900)
    if rainbow:
        cols = ["#FF5252", "#FFA726", "#FFEE58", "#66BB6A", "#42A5F5", "#7E57C2"]
        for k, c in enumerate(cols):
            ctx.new_path()
            ctx.arc(1320, 1000, 720 - k * 30, math.pi, 2 * math.pi)
            setc(ctx, hexc(c, 0.5))
            ctx.set_line_width(31)
            ctx.stroke()
    ellipse(ctx, 420, 1000, 900, 330)
    setc(ctx, "#9BDB7A")
    ctx.fill()
    ellipse(ctx, 1560, 1030, 1000, 360)
    setc(ctx, "#7FCC5F")
    ctx.fill()
    if fence:
        setc(ctx, "#FFFFFF")
        for x in range(-20, W + 40, 70):
            ctx.new_path()
            ctx.move_to(x, 880)
            ctx.line_to(x, 768)
            ctx.line_to(x + 22, 744)
            ctx.line_to(x + 44, 768)
            ctx.line_to(x + 44, 880)
            ctx.close_path()
            ctx.fill()
        ctx.rectangle(0, 790, W, 18)
        ctx.rectangle(0, 845, W, 18)
        ctx.fill()
    if flowers:
        rnd = random.Random(3)
        for _ in range(70):
            x = rnd.uniform(0, W)
            y = rnd.uniform(800, 1070)
            tiny_flower(ctx, x, y, rnd.choice(["#FFFFFF", "#F8BBD0", "#FFF59D", "#E1BEE7"]), rnd.uniform(5, 9))
    ctx.new_path()
    ctx.move_to(0, 890)
    for x in range(0, W + 81, 80):
        ctx.line_to(x, 884 + 10 * math.sin(x / 130))
    ctx.line_to(W, H)
    ctx.line_to(0, H)
    ctx.close_path()
    setc(ctx, "#63B94B")
    ctx.fill()
    grass_blades(ctx, 890, H + 10, "#4FA63A", 520, 7)
    if flowers:
        rnd = random.Random(5)
        for _ in range(40):
            tiny_flower(ctx, rnd.uniform(0, W), rnd.uniform(920, 1075),
                        rnd.choice(["#FFFFFF", "#FF8A80", "#FFF176"]), rnd.uniform(6, 9))


def dyn_meadow(ctx, t):
    sun(ctx, 120, 112, t)
    clouds(ctx, t, [(0, 250, 1.0, 16), (700, 175, 0.8, 11), (1400, 300, 1.15, 20), (1900, 200, 0.7, 9)])


def static_sea(ctx):
    grad(ctx, [(0, "#62D2F7"), (1, "#0B6CB0")])
    for k in range(6):
        x = 250 + k * 320
        ctx.new_path()
        ctx.move_to(x - 60, 0)
        ctx.line_to(x + 60, 0)
        ctx.line_to(x + 280, H)
        ctx.line_to(x + 60, H)
        ctx.close_path()
        setc(ctx, (1, 1, 1, 0.06))
        ctx.fill()
    ctx.new_path()
    ctx.move_to(0, 960)
    for x in range(0, W + 81, 80):
        ctx.line_to(x, 955 + 14 * math.sin(x / 160 + 1))
    ctx.line_to(W, H)
    ctx.line_to(0, H)
    ctx.close_path()
    setc(ctx, "#F2D29B")
    ctx.fill()
    rnd = random.Random(11)
    for _ in range(60):
        ellipse(ctx, rnd.uniform(0, W), rnd.uniform(975, H), rnd.uniform(3, 7), rnd.uniform(2, 4))
        setc(ctx, "#E0B878")
        ctx.fill()
    for (x, y, c) in [(1550, 1015, "#FF8A65"), (980, 1040, "#FFB74D")]:
        star_path(ctx, 26, 12, cx=x, cy=y)
        setc(ctx, c)
        ctx.fill()


_BUBBLES = [(random.Random(b).uniform(0, W), random.Random(b + 50).uniform(40, 90),
             random.Random(b + 90).uniform(6, 16), random.Random(b + 130).uniform(0, 2000)) for b in range(20)]


def dyn_sea(ctx, t):
    for (x, h, col, ph) in [(60, 330, "#2E7D32", 0), (150, 250, "#43A047", 1), (1780, 300, "#2E7D32", 2), (1870, 400, "#43A047", 3)]:
        ctx.new_path()
        for k in range(21):
            f = k / 20
            xx = x + math.sin(t * 1.5 + ph + f * 3) * 22 * f
            yy = H - 20 - f * h
            if k == 0:
                ctx.move_to(xx, yy)
            else:
                ctx.line_to(xx, yy)
        setc(ctx, col)
        ctx.set_line_width(26)
        ctx.set_line_cap(cairo.LINE_CAP_ROUND)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND)
        ctx.stroke()
    for (x0, speed, r, ph) in _BUBBLES:
        y = H + 40 - ((t * speed + ph) % (H + 100))
        x = x0 + 12 * math.sin(t * 2 + ph)
        ellipse(ctx, x, y, r, r)
        setc(ctx, (1, 1, 1, 0.55))
        ctx.set_line_width(3)
        ctx.stroke()
        ellipse(ctx, x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.25)
        setc(ctx, (1, 1, 1, 0.8))
        ctx.fill()


def static_pond(ctx):
    grad(ctx, [(0, "#86D6FF"), (1, "#E6F7FF")], 0, 380)
    ellipse(ctx, 300, 390, 640, 110)
    setc(ctx, "#9CCC65")
    ctx.fill()
    ellipse(ctx, 1450, 400, 820, 130)
    setc(ctx, "#8BC34A")
    ctx.fill()
    for (x, y, r) in [(260, 300, 46), (330, 310, 36), (1250, 300, 52), (1600, 305, 40), (1680, 315, 30)]:
        ctx.rectangle(x - 7, y, 14, 50)
        setc(ctx, "#795548")
        ctx.fill()
        ellipse(ctx, x, y - r * 0.4, r, r)
        setc(ctx, "#689F38")
        ctx.fill()
    grad(ctx, [(0, "#7FD8F7"), (1, "#2D9CDB")], 360, H, rect=(0, 360, W, H - 360))
    ctx.new_path()
    ctx.move_to(0, 372)
    for x in range(0, W + 81, 80):
        ctx.line_to(x, 366 + 6 * math.sin(x / 90))
    ctx.line_to(W, 352)
    ctx.line_to(0, 352)
    ctx.close_path()
    setc(ctx, "#7CB342")
    ctx.fill()
    for (x0, side) in [(30, 1), (1890, -1)]:
        for k in range(6):
            x = x0 + side * k * 22
            top = 760 + (k % 3) * 40
            line(ctx, [(x, H), (x + side * 6, top)], "#558B2F", 8)
            ellipse(ctx, x + side * 6, top + 10, 9, 26)
            setc(ctx, "#6D4C41")
            ctx.fill()


def dyn_pond(ctx, t):
    sun(ctx, 1810, 110, t, 60)
    clouds(ctx, t, [(200, 130, 0.75, 12), (1000, 90, 0.6, 9), (1600, 170, 0.8, 15)])
    rnd = random.Random(21)
    for _ in range(9):
        x, y, ph = rnd.uniform(100, W - 100), rnd.uniform(420, 1040), rnd.uniform(0, 1)
        r = (t * 0.45 + ph) % 1
        ellipse(ctx, x, y, 30 + 70 * r, (30 + 70 * r) * 0.22)
        setc(ctx, (1, 1, 1, 0.45 * (1 - r)))
        ctx.set_line_width(3)
        ctx.stroke()


def lily_pad(ctx, x, y, r, col, rot):
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rot)
    ctx.scale(r, r * 0.55)
    ctx.new_path()
    ctx.move_to(0, 0)
    ctx.arc(0, 0, 1, 0.3, 2 * math.pi - 0.3)
    ctx.close_path()
    ctx.restore()
    setc(ctx, col)
    ctx.fill()


def static_lily(ctx):
    grad(ctx, [(0, "#6FE0EA"), (1, "#1AA2B5")])
    rnd = random.Random(8)
    for _ in range(16):
        x = rnd.choice([rnd.uniform(0, 700), rnd.uniform(0, W)])
        y = rnd.uniform(120, H)
        lily_pad(ctx, x, y, rnd.uniform(40, 80), hexc("#7CB342", 0.85), rnd.uniform(0, 6.28))
    for (x, y) in [(90, 1000), (1840, 980), (1700, 140), (680, 1040)]:
        for k in range(6):
            a = k * math.pi / 3
            ellipse(ctx, x + 14 * math.cos(a), y + 14 * math.sin(a), 14, 8, a)
        setc(ctx, "#F8BBD0")
        ctx.fill()
        ellipse(ctx, x, y, 7, 7)
        setc(ctx, "#FFEB3B")
        ctx.fill()


def dyn_lily(ctx, t):
    rnd = random.Random(31)
    for _ in range(10):
        x, y, ph = rnd.uniform(0, W), rnd.uniform(100, H), rnd.uniform(0, 1)
        r = (t * 0.4 + ph) % 1
        ellipse(ctx, x, y, 25 + 70 * r, (25 + 70 * r) * 0.5)
        setc(ctx, (1, 1, 1, 0.4 * (1 - r)))
        ctx.set_line_width(3)
        ctx.stroke()


def static_night(ctx):
    grad(ctx, [(0, "#141A4A"), (0.6, "#26348A"), (1, "#4A5BB5")])
    ellipse(ctx, 130, 120, 70, 70)
    setc(ctx, "#FFF59D")
    ctx.fill()
    for (x, y, r) in [(105, 95, 12), (160, 140, 9), (150, 90, 7)]:
        ellipse(ctx, x, y, r, r)
        setc(ctx, "#FFE082")
        ctx.fill()
    for sx in (-1, 1):
        ctx.new_path()
        ctx.arc(130 + sx * 22, 118, 9, 0.1 * math.pi, 0.9 * math.pi)
        setc(ctx, OUTLINE)
        ctx.set_line_width(4)
        ctx.stroke()
    ctx.new_path()
    ctx.arc(130, 135, 10, 0.2 * math.pi, 0.8 * math.pi)
    ctx.stroke()
    ellipse(ctx, 400, 1090, 900, 250)
    setc(ctx, "#1F2A70")
    ctx.fill()
    ellipse(ctx, 1500, 1110, 1000, 290)
    setc(ctx, "#18225E")
    ctx.fill()
    for (x, y) in [(1240, 880), (1440, 860), (1680, 890)]:
        ctx.rectangle(x - 40, y, 80, 70)
        setc(ctx, "#0F174A")
        ctx.fill()
        ctx.new_path()
        ctx.move_to(x - 52, y)
        ctx.line_to(x, y - 44)
        ctx.line_to(x + 52, y)
        ctx.close_path()
        ctx.fill()
        ctx.rectangle(x - 14, y + 18, 28, 24)
        setc(ctx, "#FFD54F")
        ctx.fill()


_TWINKLES = [(random.Random(k).uniform(0, W), random.Random(k + 300).uniform(0, 820),
              random.Random(k + 600).uniform(1.5, 4), random.Random(k + 900).uniform(1, 4),
              random.Random(k + 1200).uniform(0, 6.28)) for k in range(110)]


def dyn_night(ctx, t):
    for (x, y, r, sp, ph) in _TWINKLES:
        a = 0.3 + 0.7 * abs(math.sin(t * sp + ph))
        ellipse(ctx, x, y, r, r)
        setc(ctx, (1, 1, 0.9, a))
        ctx.fill()
    p = (t % 7.0) / 1.2
    if p < 1:
        x0, y0 = 600 + 900 * p, 80 + 300 * p
        g = cairo.LinearGradient(x0 - 160, y0 - 55, x0, y0)
        g.add_color_stop_rgba(0, 1, 1, 1, 0)
        g.add_color_stop_rgba(1, 1, 1, 1, 0.9 * (1 - p))
        ctx.set_source(g)
        ctx.set_line_width(5)
        ctx.new_path()
        ctx.move_to(x0 - 160, y0 - 55)
        ctx.line_to(x0, y0)
        ctx.stroke()


def static_leaf(ctx):
    grad(ctx, [(0, "#EAF6CF"), (1, "#B9DE86")])
    rnd = random.Random(14)
    for _ in range(11):
        x, y = rnd.uniform(0, W), rnd.uniform(0, H)
        L, Wd, rot = rnd.uniform(180, 380), rnd.uniform(70, 140), rnd.uniform(0, 6.28)
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(rot)
        ctx.new_path()
        ctx.move_to(-L, 0)
        ctx.curve_to(-L / 2, -Wd, L / 2, -Wd, L, 0)
        ctx.curve_to(L / 2, Wd, -L / 2, Wd, -L, 0)
        ctx.close_path()
        setc(ctx, hexc("#9CCC65", 0.45))
        ctx.fill()
        line(ctx, [(-L * 0.9, 0), (L * 0.9, 0)], hexc("#7CB342", 0.5), 6)
        ctx.restore()


def static_sky(ctx):
    grad(ctx, [(0, "#5EC2FF"), (1, "#E6F7FF")])
    ellipse(ctx, 500, 1130, 820, 200)
    setc(ctx, "#A5D6A7")
    ctx.fill()
    ellipse(ctx, 1500, 1140, 900, 220)
    setc(ctx, "#81C784")
    ctx.fill()


def dyn_sky(ctx, t):
    clouds(ctx, t, [(0, 200, 1.1, 14), (600, 420, 0.8, 9), (1200, 150, 0.9, 18),
                    (1700, 650, 1.0, 12), (300, 780, 0.7, 16), (1000, 880, 0.9, 10)])
    for k in range(3):
        x = (k * 600 + t * 60) % (W + 200) - 100
        y = 140 + k * 60 + 8 * math.sin(t * 3 + k)
        f = 10 * math.sin(t * 9 + k)
        line(ctx, [(x - 18, y - f * 0.6), (x, y), (x + 18, y - f * 0.6)], "#37474F", 4)


def static_party(ctx):
    grad(ctx, [(0, "#FFE1EC"), (1, "#FFF4DC")])
    rnd = random.Random(4)
    for _ in range(60):
        ellipse(ctx, rnd.uniform(0, W), rnd.uniform(0, 880), *(2 * [rnd.uniform(10, 22)]))
        setc(ctx, hexc(rnd.choice(["#FF8A80", "#80D8FF", "#FFE57F", "#B9F6CA", "#EA80FC"]), 0.35))
        ctx.fill()
    flag_cols = ["#EF5350", "#FFCA28", "#42A5F5", "#66BB6A", "#AB47BC"]

    def sag(x):
        return 118 + 34 * (1 - ((x - W / 2) / (W / 2)) ** 2)

    ctx.new_path()
    ctx.move_to(0, sag(0))
    for x in range(0, W + 1, 40):
        ctx.line_to(x, sag(x))
    setc(ctx, OUTLINE)
    ctx.set_line_width(3)
    ctx.stroke()
    for k, x in enumerate(range(30, W, 70)):
        y = sag(x)
        ctx.new_path()
        ctx.move_to(x - 24, y)
        ctx.line_to(x + 24, y)
        ctx.line_to(x, y + 44)
        ctx.close_path()
        fs(ctx, flag_cols[k % 5], 3)
    ctx.rectangle(0, 890, W, H - 890)
    setc(ctx, "#FFFFFF")
    ctx.fill()
    for x in range(0, W, 80):
        ctx.rectangle(x, 890, 40, H - 890)
    setc(ctx, hexc("#FF8FB1", 0.45))
    ctx.fill()
    for x in range(0, W + 60, 60):
        ellipse(ctx, x, 890, 30, 14)
    setc(ctx, "#FFFFFF")
    ctx.fill()


BGS = {
    "meadow": (lambda c: static_meadow(c), dyn_meadow),
    "rainbow": (lambda c: static_meadow(c, rainbow=True), dyn_meadow),
    "flowers": (lambda c: static_meadow(c, flowers=True), dyn_meadow),
    "garden": (lambda c: static_meadow(c, fence=True, flowers=True), dyn_meadow),
    "sea": (static_sea, dyn_sea),
    "pond": (static_pond, dyn_pond),
    "lily": (static_lily, dyn_lily),
    "night": (static_night, dyn_night),
    "leaf": (static_leaf, None),
    "sky": (static_sky, dyn_sky),
    "party": (static_party, None),
}
_bg_cache = {}


def paint_bg(ctx, name, t):
    if name not in _bg_cache:
        surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
        BGS[name][0](cairo.Context(surf))
        _bg_cache[name] = surf
    ctx.set_source_surface(_bg_cache[name], 0, 0)
    ctx.paint()
    if BGS[name][1]:
        BGS[name][1](ctx, t)


# ----------------------------------------------------------------- scenes
GRID_ROWS = {1: [1], 2: [2], 3: [3], 4: [2, 2], 5: [3, 2], 6: [3, 3],
             7: [4, 3], 8: [4, 4], 9: [3, 3, 3], 10: [5, 5]}
AREA = (800, 1840, 185, 845)


def grid(n):
    x0, x1, y0, y1 = AREA
    rows = GRID_ROWS[n]
    cell = min((x1 - x0) / max(rows), (y1 - y0) / len(rows))
    size = min(cell * 0.82, 330)
    pos = []
    for r, c in enumerate(rows):
        y = y0 + (y1 - y0) * (r + 0.5) / len(rows)
        cx = (x0 + x1) / 2
        for k in range(c):
            pos.append((cx - c * cell / 2 + cell * (k + 0.5), y))
    return pos, size


def draw_track(ctx, n, lt):
    rrect(ctx, 960 - 385, 24, 770, 78, 39)
    setc(ctx, (1, 1, 1, 0.78))
    ctx.fill()
    for i in range(1, 11):
        x = 960 + (i - 5.5) * 72
        y = 63
        if i < n:
            ellipse(ctx, x, y, 26, 26)
            fs(ctx, NUM_COLORS[i - 1], 4)
            draw_text(ctx, str(i), x, y, 30, "#FFFFFF", lw=4)
        elif i == n:
            k = pop(lt - 0.4, 0.5)
            r = (27 + 3 * math.sin(lt * 5)) * max(k, 0.6)
            ellipse(ctx, x, y, r + 7, r + 7)
            setc(ctx, hexc(NUM_COLORS[i - 1], 0.3))
            ctx.fill()
            ellipse(ctx, x, y, r, r)
            fs(ctx, NUM_COLORS[i - 1], 5)
            draw_text(ctx, str(i), x, y, 34 * max(k, 0.6), "#FFFFFF", lw=5)
        else:
            ellipse(ctx, x, y, 24, 24)
            fs(ctx, "#FFFFFF", 3, "#B0BEC5")
            draw_text(ctx, str(i), x, y, 28, "#B0BEC5")


def draw_card(ctx, n, color, k, t):
    ctx.save()
    ctx.translate(470, 462)
    ctx.rotate(0.03 * math.sin(t * 1.6))
    ctx.scale(k, k)
    rrect(ctx, -250 + 10, -285 + 14, 500, 570, 56)
    setc(ctx, (0, 0, 0, 0.15))
    ctx.fill()
    rrect(ctx, -250, -285, 500, 570, 56)
    fs(ctx, "#FFFFFF", 12, color)
    draw_text(ctx, str(n), 0, -52, 400 if n < 10 else 340, color, lw=14, shadow=0.15)
    draw_text(ctx, L["card"][n - 1], 0, 200, 100, OUTLINE)
    ctx.restore()


def draw_caption(ctx, sc, k):
    n = sc["n"]
    words = " " + L["scenes"][n - 1]["caption"]
    size = 84
    wn = measure(ctx, str(n), size)[0]
    ww, wy0, wy1 = measure(ctx, words, size)
    _, ny0, ny1 = measure(ctx, str(n), size)
    total = wn + ww
    ctx.save()
    ctx.translate(1300, 962)
    ctx.scale(k, k)
    rrect(ctx, -total / 2 - 60, -62, total + 120, 124, 62)
    setc(ctx, (0, 0, 0, 0.12))
    ctx.save()
    ctx.translate(6, 8)
    ctx.fill()
    ctx.restore()
    rrect(ctx, -total / 2 - 60, -62, total + 120, 124, 62)
    fs(ctx, "#FFFFFF", 8, sc["color"])
    py = -(min(wy0, ny0) + max(wy1, ny1)) / 2
    styled_text_at(ctx, str(n), -total / 2, py, size, sc["color"], lw=8)
    styled_text_at(ctx, words, -total / 2 + wn, py, size, OUTLINE)
    ctx.restore()


def draw_count_scene(ctx, seg, lt, t, mouth):
    paint_bg(ctx, seg["bg"], t)
    draw_track(ctx, seg["n"], lt)
    k = pop(lt - seg["num_t"], 0.55)
    if k > 0:
        draw_card(ctx, seg["n"], seg["color"], k, t)
    pos, size = grid(seg["n"])
    for i, (x, y) in enumerate(pos):
        dt = lt - seg["obj_t"][i]
        kk = pop(dt, 0.42, 2.4)
        if kk <= 0:
            continue
        jy = -40 * bump(lt - seg["sum_t"] - i * 0.06, 0.45)
        draw_obj(ctx, seg["obj"], x, y + jy, size * kk, t, i)
        kb = pop(dt - 0.08, 0.35)
        if kb > 0:
            bx, by = x + size * 0.42, y + jy - size * 0.40
            r = max(22, size * 0.13) * kb
            ellipse(ctx, bx, by, r, r)
            fs(ctx, "#FFFFFF", 5, seg["color"])
            draw_text(ctx, str(i + 1), bx, by, r * 1.25, seg["color"], lw=0)
    kc = pop(lt - seg["sum_t"], 0.5)
    if kc > 0:
        draw_caption(ctx, seg, kc)
    wave = 1.0 if seg["sum_t"] < lt < seg["sum_t"] + 1.3 else 0.0
    draw_owl(ctx, 140, 905, 0.55, t, mouth, wave)


RAINBOW = ["#EF5350", "#FFA726", "#FDD835", "#66BB6A", "#42A5F5", "#AB47BC", "#EC407A"]


def draw_intro(ctx, seg, lt, t, mouth):
    paint_bg(ctx, "meadow", t)
    draw_obj(ctx, "balloon", 250, 560 + 10 * math.sin(t), 230, t, 0)
    draw_obj(ctx, "balloon", 1680, 590 + 10 * math.sin(t + 1), 230, t, 4)
    t1 = L["title1"]
    bouncy_title(ctx, t1, 960, 285, 170 if is_complex(t1) else 190, RAINBOW, lt, 0.3, 0.07, 12, 18)
    t2 = L["title2"]
    t2_cols = (["#42A5F5", "#EF5350", "#66BB6A"] if is_complex(t2) else
               ["#42A5F5", "#FFFFFF", "#EF5350", "#66BB6A", "#FFFFFF", "#FFA726", "#AB47BC", "#EC407A"])
    bouncy_title(ctx, t2, 960, 505, 230, t2_cols, lt, 1.1, 0.1, 13, 20)
    rise = 1 - smooth(lt / 0.8)
    wave = 1.0 if 1.0 < lt < 4.5 else 0.0
    draw_owl(ctx, 960, 845 + rise * 450, 0.95, t, mouth, wave)


def draw_recap(ctx, seg, lt, t, mouth):
    paint_bg(ctx, "rainbow", t)
    k = pop(lt - 0.2, 0.5)
    if k > 0:
        ctx.save()
        ctx.translate(960, 170)
        ctx.scale(k, k)
        draw_text(ctx, L["recap_title"], 0, 0, 130, "#FFFFFF", lw=12, rim=0, shadow=0.2, stroke="#7E57C2")
        ctx.restore()
    for i in range(10):
        dt = lt - seg["bub_t"][i]
        kk = pop(dt, 0.45, 2.4)
        if kk <= 0:
            continue
        r, c = divmod(i, 5)
        x, y = 960 + (c - 2) * 250, 430 + r * 260
        s = kk * (1 + 0.22 * bump(dt, 0.6)) * (1 + 0.15 * bump(lt - seg["hooray_t"] - i * 0.04, 0.45))
        ctx.save()
        ctx.translate(x, y)
        ctx.scale(s, s)
        ellipse(ctx, 6, 10, 100, 100)
        setc(ctx, (0, 0, 0, 0.15))
        ctx.fill()
        ellipse(ctx, 0, 0, 100, 100)
        fs(ctx, NUM_COLORS[i], 8, "#FFFFFF")
        draw_text(ctx, str(i + 1), 0, 0, 120 if i < 9 else 100, "#FFFFFF", lw=10)
        ctx.restore()
    if lt > seg["hooray_t"]:
        bouncy_title(ctx, L["hooray_txt"], 1180, 950, 140, RAINBOW, lt, seg["hooray_t"], 0.05, 10, 14)
    wave = 1.0 if lt > seg["hooray_t"] else 0.0
    draw_owl(ctx, 150, 900, 0.6, t, mouth, wave)


_CONFETTI = [(random.Random(k).uniform(0, W), random.Random(k + 500).uniform(70, 200),
              random.Random(k + 900).uniform(0, H), random.Random(k + 1300).uniform(-4, 4),
              RAINBOW[k % len(RAINBOW)]) for k in range(150)]


def draw_outro(ctx, seg, lt, t, mouth):
    paint_bg(ctx, "party", t)
    for (x0, sp, y0, spin, col) in _CONFETTI:
        y = (y0 + lt * sp) % (H + 60) - 30
        x = x0 + 25 * math.sin(lt * 1.5 + y0)
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(lt * spin)
        ctx.rectangle(-7, -4, 14, 8)
        setc(ctx, col)
        ctx.fill()
        ctx.restore()
    t1 = L["outro_title"]
    bouncy_title(ctx, t1, 960, 290, 200 if is_complex(t1) else 230, RAINBOW, lt, 0.25, 0.07, 13, 20)
    for j, x in enumerate((700, 960, 1220)):
        k = pop(lt - 1.0 - j * 0.2, 0.5, 2.6)
        if k > 0:
            draw_obj(ctx, "star", x, 545, 170 * k, t, j)
    k = pop(lt - 1.8, 0.5)
    if k > 0:
        ctx.save()
        ctx.translate(960, 720)
        ctx.scale(k, k)
        draw_text(ctx, L["outro_sub"], 0, 0, 92, "#7E57C2", lw=8, rim=14, shadow=0.15, stroke="#FFFFFF")
        ctx.restore()
    draw_owl(ctx, 1640, 880, 0.75, t, mouth, 1.0 if lt > 4.0 else 0.6 * bump(lt - 0.6, 2.0))


WIPE_COLORS = ["#FF6F91", "#FFC75F", "#4FC3F7"]


def draw_wipe(ctx, p):
    span = W + 700
    for j, col in enumerate(WIPE_COLORS):
        lead = smooth((p - j * 0.05) / 0.40)
        trail = smooth((p - 0.5 - (2 - j) * 0.05) / 0.40)
        if lead <= trail:
            continue
        xl, xt = -350 + lead * span, -350 + trail * span
        ctx.new_path()
        ctx.move_to(xt + 175, 0)
        ctx.line_to(xl + 175, 0)
        ctx.line_to(xl - 175, H)
        ctx.line_to(xt - 175, H)
        ctx.close_path()
        setc(ctx, col)
        ctx.fill()
    if 0.4 < p < 0.6:
        k = bump(p - 0.4, 0.2)
        star_path(ctx, 150 * k, 70 * k, cx=W / 2, cy=H / 2)
        fs(ctx, "#FFFFFF", 8 * k, "#FFFFFF")


# ----------------------------------------------------------------- timeline
class Voice:
    """Piper TTS with an optional pitch+formant shift (pitch > 1 makes an adult voice sound like a child)."""

    def __init__(self, model, cache, length_scale=1.12, pitch=1.0):
        self.model, self.cache, self.ls, self.pitch = model, cache, length_scale, pitch
        os.makedirs(cache, exist_ok=True)

    def say(self, text):
        key = hashlib.sha1(f"{text}|{self.ls}|{self.pitch}|{os.path.basename(self.model)}".encode()).hexdigest()[:16]
        out = os.path.join(self.cache, key + ".wav")
        if not os.path.exists(out):
            raw = out + ".raw.wav"
            subprocess.run([sys.executable, "-m", "piper", "-m", self.model, "--length-scale", str(self.ls),
                            "-f", raw], input=text.encode(), check=True,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            with wave.open(raw) as w:
                sr = w.getframerate()
            af = f"aresample={SR}"
            if abs(self.pitch - 1.0) > 1e-3:
                af = f"asetrate={sr * self.pitch:.0f},aresample={SR},atempo={1 / self.pitch:.5f}"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", raw, "-af", af, "-ac", "1", out], check=True)
            os.remove(raw)
        a = read_wav(out)
        idx = np.where(np.abs(a) > 0.02 * np.abs(a).max())[0]
        a = a[max(0, idx[0] - int(0.03 * SR)): idx[-1] + int(0.08 * SR)].copy()
        f = int(0.012 * SR)
        a[:f] *= np.linspace(0, 1, f)
        a[-f:] *= np.linspace(1, 0, f)
        return 0.85 * a / np.abs(a).max()


def read_wav(path):
    with wave.open(path) as w:
        data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
        if w.getnchannels() > 1:
            data = data.reshape(-1, w.getnchannels()).mean(axis=1)
    return data


def build_timeline(voice):
    V, S, segs = [], [], []

    def say(t, text):
        a = voice.say(text)
        V.append((t, a))
        return t + len(a) / SR

    seg = dict(kind="intro", start=0.0)
    S.append((0.25, "sparkle", 0))
    S.append((1.05, "sparkle", 1))
    e = 1.3 - 0.35
    for line_ in L["intro"]:
        e = say(e + 0.35, line_)
    seg["end"] = e + 0.9
    segs.append(seg)

    for sc in SCENES:
        n = sc["n"]
        lang = L["scenes"][n - 1]
        st = segs[-1]["end"]
        S.append((st - 0.45, "whoosh", 0))
        seg = dict(kind="count", start=st, **sc)
        seg["num_t"] = 0.6
        S.append((st + 0.6, "boing", 0))
        e = say(st + 0.75, L["number"].format(w=L["words"][n - 1]))
        e = say(e + 0.3, lang["lets"])
        c = e + 0.4
        obj_t = []
        for i in range(1, n + 1):
            obj_t.append(c - st)
            S.append((c - 0.04, "pop", i))
            a_end = say(c + 0.04, L["count"][i - 1])
            c += max(a_end - c + 0.22, 0.82)
        sum_t = c + 0.15
        S.append((sum_t, "ding", 0))
        e = say(sum_t + 0.1, lang["summary"])
        seg.update(obj_t=obj_t, sum_t=sum_t - st, end=e + 1.0)
        segs.append(seg)

    st = segs[-1]["end"]
    S.append((st - 0.45, "whoosh", 0))
    e = say(st + 0.6, L["recap"])
    c = e + 0.45
    bub = []
    for i in range(1, 11):
        bub.append(c - st)
        S.append((c - 0.04, "pop", i))
        a_end = say(c + 0.04, L["count"][i - 1])
        c += max(a_end - c + 0.12, 0.74)
    hooray = c + 0.2
    S.append((hooray, "tada", 0))
    e = say(hooray + 0.15, L["hooray_say"])
    segs.append(dict(kind="recap", start=st, bub_t=bub, hooray_t=hooray - st, end=e + 1.3))

    st = segs[-1]["end"]
    S.append((st - 0.45, "whoosh", 0))
    S.append((st + 0.25, "tada", 0))
    e = st + 0.9 - 0.4
    for line_ in L["outro"]:
        e = say(e + 0.4, line_)
    segs.append(dict(kind="outro", start=st, end=e + 2.2))
    return segs, V, S


# ----------------------------------------------------------------- audio
def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12.0)


def tone(freq, dur, partials, attack=0.004):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    y = np.zeros(n)
    for (mult, amp, dk) in partials:
        y += amp * np.sin(2 * np.pi * freq * mult * tt) * np.exp(-dk * tt)
    return y * np.minimum(1, tt / attack)


def marimba(f, dur=0.6):
    return tone(f, dur, [(1, 1, 7), (4, 0.3, 25), (9.9, 0.06, 50)])


def pluck(f, dur=0.9):
    return tone(f, dur, [(1, 1, 4), (2, 0.5, 6), (3, 0.3, 9), (4, 0.18, 12), (5, 0.1, 15)])


def bass_note(f, dur=0.5):
    return tone(f, dur, [(1, 1, 5), (2, 0.4, 8), (3, 0.15, 12)], 0.008)


def kick():
    tt = np.arange(int(0.25 * SR)) / SR
    f = 50 + 90 * np.exp(-30 * tt)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-12 * tt)


_rng = np.random.default_rng(1)
_SHAKER = np.diff(_rng.standard_normal(int(0.07 * SR)), prepend=0) * np.exp(-55 * np.arange(int(0.07 * SR)) / SR)


def add(buf, t, y, gain=1.0):
    i = int(round(t * SR))
    if i < 0:
        y, i = y[-i:], 0
    if i >= len(buf):
        return
    j = min(len(buf), i + len(y))
    buf[i:j] += gain * y[: j - i]


def make_music(total):
    buf = np.zeros(int(total * SR) + SR)
    bpm = 112
    beat = 60 / bpm
    bar = 4 * beat
    prog = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]]
    mel_a = [(0, 72), (1, 76), (2, 79), (3, 76), (4, 74), (5, 79), (6, 83), (7, 79),
             (8, 72), (9, 76), (10, 81), (10.5, 79), (11, 76), (12, 77), (13, 81), (14, 79), (15, 76)]
    mel_b = [(0, 79), (0.5, 79), (1, 76), (2, 72), (3, 76), (4, 74), (4.5, 74), (5, 71), (6, 67), (7, 71),
             (8, 72), (8.5, 76), (9, 79), (10, 81), (11, 79), (12, 77), (13, 74), (14, 72)]
    nbars = int(total / bar) + 2
    for b in range(nbars):
        t0 = b * bar
        ch = prog[b % 4]
        add(buf, t0, bass_note(mtof(ch[0] - 12 + 12), 0.6), 0.55)
        add(buf, t0 + 2 * beat, bass_note(mtof(ch[0]), 0.6), 0.5)
        add(buf, t0 + 3.5 * beat, bass_note(mtof(ch[0] + 7), 0.3), 0.35)
        for off in (1, 3):
            for k, m in enumerate(ch[1:]):
                add(buf, t0 + off * beat + k * 0.012, pluck(mtof(m), 0.5), 0.16)
        for off in (0, 2):
            add(buf, t0 + off * beat, kick(), 0.45)
        for k in range(8):
            add(buf, t0 + k * beat / 2, _SHAKER, 0.10 if k % 2 == 0 else 0.15)
    phrase = 4 * bar
    for p in range(int(total / phrase) + 1):
        mel = mel_a if p % 2 == 0 else mel_b
        for (bt, m) in mel:
            add(buf, p * phrase + bt * beat, marimba(mtof(m), 0.7), 0.30)
    buf /= np.abs(buf).max() + 1e-9
    fi = int(1.0 * SR)
    buf[:fi] *= np.linspace(0, 1, fi)
    end = int(total * SR)
    fo = int(2.5 * SR)
    buf[end - fo:end] *= np.linspace(1, 0, fo)
    buf[end:] = 0
    return buf[: end]


SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17]


def sfx(kind, p):
    if kind == "pop":
        tt = np.arange(int(0.09 * SR)) / SR
        blip = np.sin(2 * np.pi * np.cumsum(300 + 700 * tt / 0.09) / SR) * np.exp(-35 * tt)
        y = marimba(mtof(72 + SCALE[p % len(SCALE)]), 0.45) * 0.8
        y[: len(blip)] += 0.5 * blip
        return y
    if kind == "boing":
        tt = np.arange(int(0.55 * SR)) / SR
        f = 260 + 220 * np.exp(-6 * tt) * (1 + 0.25 * np.sin(2 * np.pi * 9 * tt))
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-5 * tt) * np.minimum(1, tt / 0.005)
    if kind == "ding":
        return tone(1318.5, 1.3, [(1, 1, 3), (2.76, 0.45, 5), (5.4, 0.2, 8)]) * 0.7
    if kind == "whoosh":
        n = int(0.75 * SR)
        noise = np.random.default_rng(7).standard_normal(n)
        k = 18
        c = np.cumsum(np.insert(noise, 0, 0))
        lp = (c[k:] - c[:-k]) / k
        lp = np.pad(lp, (0, n - len(lp)))
        env = np.sin(np.pi * np.arange(n) / n) ** 2
        return lp * env * 1.6
    if kind == "sparkle":
        y = np.zeros(int(0.9 * SR))
        for k, m in enumerate([84, 88, 91, 96, 100]):
            add(y, k * 0.06, tone(mtof(m), 0.5, [(1, 1, 9), (3, 0.2, 20)]), 0.35)
        return y
    if kind == "tada":
        y = np.zeros(int(1.8 * SR))
        for k, m in enumerate([72, 76, 79, 84]):
            add(y, k * 0.09, marimba(mtof(m), 0.6), 0.6)
        for m in (60, 64, 67, 72):
            add(y, 0.4, pluck(mtof(m), 1.3), 0.35)
        return y
    raise ValueError(kind)


def movavg(x, k):
    c = np.cumsum(np.insert(x, 0, 0.0))
    y = (c[k:] - c[:-k]) / k
    pad = len(x) - len(y)
    return np.pad(y, (pad // 2, pad - pad // 2), mode="edge")


def build_audio(total, V, S, path):
    n = int(round(total * SR))
    voice = np.zeros(n)
    for (t, a) in V:
        add(voice, t, a)
    fx = np.zeros(n)
    for (t, kind, p) in S:
        add(fx, t, sfx(kind, p))
    music = make_music(total)[:n]
    env = movavg(np.abs(voice), int(0.05 * SR))
    duck = movavg(np.clip(env / 0.06, 0, 1), int(0.35 * SR))
    mix = 0.95 * voice + 0.20 * music * (1 - 0.55 * duck) + 0.42 * fx
    mix /= np.abs(mix).max() + 1e-9
    mix = np.tanh(1.2 * mix) / np.tanh(1.2) * 0.66  # ~ -14 LUFS integrated (YouTube reference level)
    stereo = np.repeat((mix * 32767).astype(np.int16)[:, None], 2, axis=1)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(stereo.tobytes())
    spf = SR // FPS
    frames = int(round(total * FPS))
    v = voice[: frames * spf]
    v = np.pad(v, (0, frames * spf - len(v)))
    rms = np.sqrt((v.reshape(frames, spf) ** 2).mean(axis=1))
    ref = np.percentile(rms[rms > 0.01], 90) if (rms > 0.01).any() else 1.0
    m = np.clip((rms / ref - 0.12) / 0.75, 0, 1)
    m = np.convolve(m, [0.25, 0.5, 0.25], mode="same")
    return m


# ----------------------------------------------------------------- rendering
SEGS, ENV, TOTAL = None, None, None


def seg_at(t):
    for s in SEGS:
        if t < s["end"]:
            return s
    return SEGS[-1]


def render_frame(ctx, fi):
    t = fi / FPS
    seg = seg_at(t)
    lt = t - seg["start"]
    mouth = float(ENV[fi]) if fi < len(ENV) else 0.0
    ctx.set_operator(cairo.OPERATOR_SOURCE)
    setc(ctx, "#FFFFFF")
    ctx.paint()
    ctx.set_operator(cairo.OPERATOR_OVER)
    kind = seg["kind"]
    if kind == "intro":
        draw_intro(ctx, seg, lt, t, mouth)
    elif kind == "count":
        draw_count_scene(ctx, seg, lt, t, mouth)
    elif kind == "recap":
        draw_recap(ctx, seg, lt, t, mouth)
    else:
        draw_outro(ctx, seg, lt, t, mouth)
    for s in SEGS[:-1]:
        b = s["end"]
        if abs(t - b) < TR / 2:
            draw_wipe(ctx, (t - (b - TR / 2)) / TR)
    fade = max(1 - t / 0.4, (t - (TOTAL - 0.8)) / 0.8, 0.0)
    if fade > 0:
        setc(ctx, (0, 0, 0, clamp(fade)))
        ctx.paint()


def render_chunk(args):
    f0, f1, path = args
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    ctx = cairo.Context(surf)
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra",
           "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-c:v", "libx264", "-preset", "medium", "-tune", "animation", "-crf", "18",
           "-pix_fmt", "yuv420p", "-profile:v", "high", "-threads", "2", path]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for fi in range(f0, f1):
        render_frame(ctx, fi)
        surf.flush()
        p.stdin.write(bytes(surf.get_data()))
    p.stdin.close()
    p.wait()
    return path


def main():
    global SEGS, ENV, TOTAL, L
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", default="hi", choices=sorted(LANGS), help="narration + on-screen language")
    ap.add_argument("--voice", required=True,
                    help="Piper voice .onnx (hi_IN-priyamvada-medium.onnx for Hindi, en_US-amy-medium.onnx for English)")
    ap.add_argument("--pitch", type=float, default=None, help="voice pitch/formant factor (1.22 = child-like)")
    ap.add_argument("--length-scale", type=float, default=None, help="speaking speed (>1 = slower)")
    ap.add_argument("--out", default=None)
    ap.add_argument("--build", default=os.path.join(HERE, "build"))
    ap.add_argument("--stills", default="", help="comma-separated seconds: write PNG previews only")
    ap.add_argument("--workers", type=int, default=os.cpu_count() or 2)
    a = ap.parse_args()
    L = LANGS[a.lang]
    out_path = a.out or os.path.join(HERE, L["out_name"])
    os.makedirs(a.build, exist_ok=True)

    voice = Voice(a.voice, os.path.join(a.build, "tts"),
                  a.length_scale if a.length_scale else L["length_scale"],
                  a.pitch if a.pitch else L["pitch"])
    SEGS, V, S = build_timeline(voice)
    TOTAL = SEGS[-1]["end"]
    frames = int(round(TOTAL * FPS))
    TOTAL = frames / FPS
    audio_path = os.path.join(a.build, "audio.wav")
    ENV = build_audio(TOTAL, V, S, audio_path)
    print(f"timeline: {len(SEGS)} scenes, {TOTAL:.1f} s, {frames} frames")
    for s in SEGS:
        print(f"  {s['kind']:6s} {s.get('n', ''):>3} {s['start']:7.2f} -> {s['end']:7.2f}")

    if a.stills:
        surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
        ctx = cairo.Context(surf)
        for sec in a.stills.split(","):
            fi = int(float(sec) * FPS)
            render_frame(ctx, fi)
            p = os.path.join(a.build, f"still_{float(sec):06.2f}.png")
            surf.write_to_png(p)
            print("wrote", p)
        return

    nw = max(1, a.workers)
    bounds = [round(frames * k / nw) for k in range(nw + 1)]
    jobs = [(bounds[k], bounds[k + 1], os.path.join(a.build, f"part{k}.mp4")) for k in range(nw)]
    with Pool(nw) as pool:
        parts = pool.map(render_chunk, jobs)
    lst = os.path.join(a.build, "parts.txt")
    with open(lst, "w") as f:
        for p in parts:
            f.write(f"file '{p}'\n")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst,
                    "-i", audio_path, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
                    "-metadata", f"title={L['title']}", out_path], check=True)
    print("wrote", out_path)


if __name__ == "__main__":
    main()
