#!/usr/bin/env python3
"""
Original background score for the animated short "Ghoonghat Ki Galti".

Every sound here is synthesised from scratch with numpy (no samples, no loops,
no melody taken from any song), so the track is safe to use on YouTube.

Style: Rajasthani folk feel - tanpura drone, dholak, nagara, manjira, khartal,
claps, harmonium, shehnai and algoza-style flute. 120 BPM, key of D.

Output: music.wav (44.1 kHz, 16-bit stereo, 82 s)
"""
import sys
import wave

import numpy as np
from scipy import signal

SR = 44100
DUR = 82.0
N = int(SR * DUR)
BPM = 120
BEAT = 60 / BPM          # 0.5 s
BAR = 4 * BEAT           # 2.0 s
S16 = BEAT / 4           # 0.125 s
rng = np.random.default_rng(7)


# ----------------------------------------------------------------- helpers
def tt(dur):
    return np.arange(int(dur * SR)) / SR


def midi2f(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def _sos(kind, f, order=2):
    return signal.butter(order, f, btype=kind, fs=SR, output="sos")


def bp(x, lo, hi, order=2):
    return signal.sosfilt(_sos("band", [lo, hi], order), x)


def lp(x, f, order=2):
    return signal.sosfilt(_sos("low", f, order), x)


def hp(x, f, order=2):
    return signal.sosfilt(_sos("high", f, order), x)


def t_of(bar, pos16=0.0, swing=True):
    """Time of a 16th-note position inside a bar (light folk swing)."""
    sw = 0.12 * S16 if (swing and int(pos16) % 2 == 1) else 0.0
    return bar * BAR + pos16 * S16 + sw


class Bus:
    def __init__(self):
        self.L = np.zeros(N)
        self.R = np.zeros(N)

    def add(self, start, sig, pan=0.0, gain=1.0):
        i = int(round(start * SR))
        if i >= N or len(sig) == 0:
            return
        if i < 0:
            sig = sig[-i:]
            i = 0
        n = min(len(sig), N - i)
        th = (pan + 1) * np.pi / 4
        self.L[i:i + n] += sig[:n] * np.cos(th) * gain
        self.R[i:i + n] += sig[:n] * np.sin(th) * gain

    def addst(self, start, L, R, gain=1.0):
        i = int(round(start * SR))
        n = min(len(L), N - i)
        self.L[i:i + n] += L[:n] * gain
        self.R[i:i + n] += R[:n] * gain


# ------------------------------------------------------------- instruments
def dh_bass(vel=1.0, bend=0.0):
    t = tt(0.6)
    f = 86 + 70 * np.exp(-t / 0.02)
    if bend:
        f = f * (1 + bend * (1 - np.exp(-t / 0.09)))
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t / 0.22) + 0.25 * np.sin(2 * ph) * np.exp(-t / 0.06)
    click = lp(rng.standard_normal(len(t)), 1200) * np.exp(-t / 0.006) * 0.5
    return np.tanh(1.4 * (s + click)) * vel * 0.9


def dh_na(vel=1.0, f0=440.0):
    t = tt(0.3)
    ratios = [1.0, 1.59, 2.14, 2.30, 2.65, 2.92]
    amps = [1.0, 0.6, 0.45, 0.35, 0.25, 0.2]
    decs = [0.11, 0.07, 0.05, 0.04, 0.03, 0.025]
    s = sum(a * np.sin(2 * np.pi * f0 * r * t + rng.uniform(0, 6.28)) * np.exp(-t / d)
            for r, a, d in zip(ratios, amps, decs))
    slap = bp(rng.standard_normal(len(t)), 1800, 6000) * np.exp(-t / 0.012) * 0.8
    return (0.5 * s + slap) * vel * 0.55


def dh_ti(vel=0.4):
    t = tt(0.08)
    s = bp(rng.standard_normal(len(t)), 2500, 7000) * np.exp(-t / 0.008)
    s += 0.3 * np.sin(2 * np.pi * 620 * t) * np.exp(-t / 0.02)
    return s * vel * 0.5


def nagara(vel=1.0):
    t = tt(1.2)
    f = 52 + 60 * np.exp(-t / 0.03)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t / 0.45) + 0.4 * np.sin(1.5 * ph) * np.exp(-t / 0.15)
    thump = lp(rng.standard_normal(len(t)), 400) * np.exp(-t / 0.03)
    rattle = bp(rng.standard_normal(len(t)), 300, 1500) * np.exp(-t / 0.08) * 0.3
    return np.tanh(1.8 * (s + 0.6 * thump + rattle)) * vel * 0.8


MANJ_F = [2793, 4187, 5274, 6271, 7459, 8370]


def manjira(open_=True, vel=1.0):
    dur = 0.9 if open_ else 0.12
    dec = 0.38 if open_ else 0.03
    t = tt(dur)
    s = sum(np.sin(2 * np.pi * f * (1 + 0.002 * rng.standard_normal()) * t + rng.uniform(0, 6.28))
            * np.exp(-t / (dec * (1 - 0.08 * i))) for i, f in enumerate(MANJ_F)) / len(MANJ_F)
    s = s + sum(np.sin(2 * np.pi * f * 1.013 * t) * np.exp(-t / dec) for f in MANJ_F[:3]) / 6
    hit = hp(rng.standard_normal(len(t)), 5000) * np.exp(-t / 0.004) * 0.6
    return (s + hit) * vel * 0.35


def crash(vel=1.0):
    t = tt(2.5)
    n = bp(rng.standard_normal(len(t)), 3000, 9000) * np.exp(-t / 0.55)
    s = sum(np.sin(2 * np.pi * f * 0.97 * t + rng.uniform(0, 6)) * np.exp(-t / 0.9) for f in MANJ_F) / 6
    return (0.35 * n + 0.6 * s) * vel * 0.4


def clap(vel=1.0):
    t = tt(0.25)
    env = np.zeros_like(t)
    for d in (0, 0.008, 0.017, 0.026):
        env += (t >= d) * np.exp(-np.maximum(t - d, 0) / 0.007)
    env += (t >= 0.026) * np.exp(-np.maximum(t - 0.026, 0) / 0.06) * 0.5
    return bp(rng.standard_normal(len(t)), 900, 2600) * env * vel * 0.5


def khartal(vel=0.6):
    t = tt(0.06)
    s = bp(rng.standard_normal(len(t)), 1200, 3500) * np.exp(-t / 0.006)
    s += 0.4 * np.sin(2 * np.pi * 1450 * t) * np.exp(-t / 0.012)
    return s * vel * 0.5


def tanpura_pluck(f0, dur=3.2):
    t = tt(dur)
    s = np.zeros_like(t)
    centre = 6 + 10 * np.exp(-t / 0.8)
    for k in range(1, 30):
        fk = f0 * k * (1 + 0.0004 * k)
        if fk > 9000:
            break
        amp = (1 / k ** 0.7) * (0.35 + np.exp(-((k - centre) / 3.0) ** 2))
        s += amp * np.sin(2 * np.pi * fk * t + rng.uniform(0, 6.28))
    env = (1 - np.exp(-t / 0.004)) * np.exp(-t / 1.6)
    return s * env * 0.08


def bass_note(m, dur, vel=1.0, slide=0.0):
    f = midi2f(m)
    t = tt(dur + 0.08)
    fr = f * 2 ** (slide * np.exp(-t / 0.07) / 12)
    ph = 2 * np.pi * np.cumsum(fr) / SR
    s = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    env = (1 - np.exp(-t / 0.004)) * np.exp(-t / 0.5)
    rel = np.clip((dur + 0.08 - t) / 0.08, 0, 1)
    return np.tanh(1.5 * s * env * rel) * vel * 0.45


_reed_cache = {}


def harmonium(chord, dur, vel=1.0):
    key = (tuple(chord), round(dur, 3))
    if key not in _reed_cache:
        t = tt(dur + 0.12)
        out = np.zeros_like(t)
        for m in chord:
            for det in (-4, 4):
                f = midi2f(m) * 2 ** (det / 1200)
                for k in range(1, 40):
                    fk = f * k
                    if fk > 10000:
                        break
                    g = (1 / k) * (1 + 1.5 * np.exp(-((fk - 1500) / 600) ** 2))
                    out += g * np.sin(2 * np.pi * fk * t + 0.3 * k + det)
        env = np.clip(t / 0.03, 0, 1) * np.clip((dur + 0.12 - t) / 0.12, 0, 1)
        _reed_cache[key] = out * env * 0.03
    return _reed_cache[key] * vel


def bell(f, dur=1.5, vel=1.0):
    t = tt(dur)
    s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / d)
            for r, a, d in ((1, 1, 0.6), (2.76, 0.4, 0.25), (5.4, 0.2, 0.12), (8.9, 0.1, 0.06)))
    return s * vel * 0.15


def crickets(dur, rate=0.55, f=4600, vel=1.0):
    t = tt(dur)
    car = np.sin(2 * np.pi * f * t)
    pulse = (np.sin(2 * np.pi * 32 * t) > 0.3).astype(float)
    burst = ((t % rate) < 0.13).astype(float)
    env = lp(pulse * burst, 400)
    fade = np.clip(t / 0.5, 0, 1) * np.clip((dur - t) / 0.8, 0, 1)
    return car * env * fade * vel * 0.06


def wind(dur, vel=1.0):
    t = tt(dur)
    n = lp(rng.standard_normal(len(t)), 700)
    mod = 0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * t) * np.sin(2 * np.pi * 0.07 * t + 1)
    fade = np.clip(t / 1.5, 0, 1) * np.clip((dur - t) / 1.5, 0, 1)
    return n * mod * fade * vel * 0.05


def firework(vel=1.0):
    t1 = tt(0.7)
    f = 900 + 1800 * t1 / 0.7
    whistle = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.12 * np.exp(-((t1 - 0.45) / 0.28) ** 2)
    t2 = tt(1.6)
    boom = lp(rng.standard_normal(len(t2)), 250) * np.exp(-t2 / 0.25) * 1.2
    crackle = (rng.random(len(t2)) < 0.004 * np.exp(-t2 / 0.5)).astype(float)
    crackle = bp(crackle, 2000, 8000) * 6 * np.exp(-t2 / 0.7)
    out = np.zeros(len(t1) + len(t2))
    out[:len(t1)] += whistle
    out[len(t1):] += boom + crackle * 0.5
    return out * vel


def whoosh(dur=0.45):
    t = tt(dur)
    n = rng.standard_normal(len(t))
    out = np.zeros_like(t)
    for i, (lo, hi) in enumerate(((300, 800), (700, 1600), (1400, 3000), (2500, 6000))):
        c = (i + 0.5) / 4 * dur
        out += bp(n, lo, hi) * np.exp(-((t - c) / (dur / 5)) ** 2)
    return out * 0.6


def boing(dur=0.6):
    t = tt(dur)
    f = (160 + 260 * (1 - np.exp(-t / 0.12))) * (1 + 0.10 * np.sin(2 * np.pi * 15 * t) * np.exp(-t / 0.35))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR)
    return s * np.exp(-t / 0.25) * np.clip(t / 0.01, 0, 1) * 0.35


def splash():
    t = tt(0.5)
    s = lp(rng.standard_normal(len(t)), 2500) * np.exp(-t / 0.08) * 0.5
    for _ in range(9):
        d = rng.uniform(0.03, 0.4)
        fr = rng.uniform(900, 2400)
        s += np.sin(2 * np.pi * fr * (t - d) * (1 + 3 * np.maximum(t - d, 0))) * (t > d) * np.exp(-np.maximum(t - d, 0) / 0.02) * 0.15
    return s


def hiss(dur=0.5):
    t = tt(dur)
    return bp(rng.standard_normal(len(t)), 3500, 9000) * np.clip(t / 0.03, 0, 1) * np.exp(-t / 0.2) * 0.35


# ------------------------------------------------------ continuous melodic voices
SCALE = [0, 2, 4, 5, 7, 9, 10, 12, 14, 16, 17, 19, 21]


def upper_neighbour(deg):
    for s in SCALE:
        if s > deg:
            return s
    return deg + 2


def phrase_events(bar0, bars, grace=True, gate=1.0):
    """bars: list of bars; each bar is a list of (degree|None, length_in_16ths)."""
    ev = []
    for bi, bar in enumerate(bars):
        pos = 0
        for deg, d16 in bar:
            if deg is not None:
                ts = (bar0 + bi) * BAR + pos * S16
                d = d16 * S16 * gate
                if grace and d16 >= 4:
                    ev.append((ts, 0.055, upper_neighbour(deg)))
                    ev.append((ts + 0.055, d - 0.055, deg))
                else:
                    ev.append((ts, d, deg))
            pos += d16
        assert pos == 16, (bar0 + bi, pos)
    return ev


def build_line(events, sa_midi, glide=0.03, vib_rate=5.6, vib_depth=0.25, att=0.025):
    f = np.full(N, np.nan)
    amp = np.zeros(N)
    age = np.zeros(N)
    for ts, d, deg in events:
        i0 = int(ts * SR)
        i1 = min(int((ts + d) * SR), N)
        if i1 <= i0:
            continue
        f[i0:i1] = midi2f(sa_midi + deg)
        tl = np.arange(i1 - i0) / SR
        rel = min(0.05, d * 0.3)
        e = np.clip(tl / att, 0, 1) * np.clip((d - tl) / rel, 0, 1)
        e = e * (0.88 + 0.12 * np.clip(tl / 0.3, 0, 1))
        amp[i0:i1] = np.maximum(amp[i0:i1], e)
        age[i0:i1] = tl
    valid = ~np.isnan(f)
    idx = np.where(valid, np.arange(N), 0)
    np.maximum.accumulate(idx, out=idx)
    f = f[idx]
    first = int(np.argmax(valid))
    f[:first] = f[first]
    logf = np.log(f)
    a = np.exp(-1 / (glide * SR))
    zi = signal.lfilter_zi([1 - a], [1, -a]) * logf[0]
    logf, _ = signal.lfilter([1 - a], [1, -a], logf, zi=zi)
    t = np.arange(N) / SR
    depth = vib_depth * np.clip((age - 0.15) / 0.35, 0, 1)
    logf = logf + depth * np.sin(2 * np.pi * vib_rate * t) * np.log(2) / 12
    amp = lp(amp, 60)
    return np.exp(logf), np.clip(amp, 0, 1)


def additive(freq, amp, gain_fn, kmax):
    ph = 2 * np.pi * np.cumsum(freq) / SR
    out = np.zeros(N)
    for k in range(1, kmax + 1):
        fk = k * freq
        g = gain_fn(fk, k) * (fk < 16000)
        out += g * np.sin(k * ph)
    return out * amp


def shehnai_gain(fk, k):
    return (np.exp(-((fk - 1150) / 500) ** 2) + 0.7 * np.exp(-((fk - 2700) / 800) ** 2)
            + 0.35 * np.exp(-((fk - 520) / 380) ** 2) + 0.06) * k ** -0.25


def flute_gain(fk, k):
    return {1: 1.0, 2: 0.28, 3: 0.11, 4: 0.04}.get(k, 0.0) + 0 * fk


def render_shehnai(events, sa=62, vib_depth=0.28, glide=0.028):
    f, a = build_line(events, sa, glide=glide, vib_rate=5.8, vib_depth=vib_depth)
    s = additive(f, a, shehnai_gain, 22)
    breath = bp(rng.standard_normal(N), 1500, 5000) * a * 0.05
    return np.tanh(1.2 * (s * 0.22 + breath))


def render_flute(events, sa=74, vib_depth=0.15):
    f, a = build_line(events, sa, glide=0.04, vib_rate=4.8, vib_depth=vib_depth, att=0.05)
    s = additive(f, a, flute_gain, 4)
    breath = bp(rng.standard_normal(N), 1200, 6000) * a * 0.09
    return s * 0.25 + breath


# ----------------------------------------------------------------- the score
CH = {"D": [62, 66, 69], "C": [60, 64, 67], "G": [55, 59, 62]}
ROOT = {"D": 38, "C": 36, "G": 43}

drums = Bus()
perc = Bus()
bassb = Bus()
harm = Bus()
lead = Bus()
amb = Bus()
sfx = Bus()

# --- tanpura drone all the way (Pa, Sa', Sa', Sa every 2 s cycle)
plucks = [tanpura_pluck(midi2f(45)), tanpura_pluck(midi2f(62)),
          tanpura_pluck(midi2f(62) * 1.001), tanpura_pluck(midi2f(50))]
for c in range(41):
    t0 = c * BAR
    if t0 < 8:
        g = 1.0
    elif 36 <= t0 < 46 or 50 <= t0 < 54:
        g = 0.7
    elif t0 >= 76:
        g = 0.9
    else:
        g = 0.35
    for j, p in enumerate(plucks):
        amb.add(t0 + j * BEAT, p, pan=(-0.3 + 0.2 * j), gain=g)

# --- night ambience
amb.add(0.0, crickets(8.0, 0.55, 4600), pan=-0.5)
amb.add(0.3, crickets(7.5, 0.71, 5100), pan=0.6)
amb.add(0.0, wind(8.5), pan=0.0)
# awkward-silence crickets after the reveal sting
amb.add(41.2, crickets(2.2, 0.5, 4700, 1.3), pan=-0.3)
amb.add(41.4, crickets(2.0, 0.62, 5200, 1.2), pan=0.4)

# --- dholak patterns: pos16 -> list of (stroke, vel, extra)
PAT_A = {0: [("D", 1.0)], 2: [("t", 0.4)], 3: [("g", 0.55)], 4: [("n", 0.9)], 6: [("t", 0.4)],
         7: [("t", 0.3)], 8: [("n", 0.8), ("g", 0.45)], 10: [("G", 0.8)], 11: [("t", 0.35)],
         12: [("D", 0.9)], 14: [("n", 0.85)], 15: [("t", 0.4)]}
PAT_B = {k: list(v) for k, v in PAT_A.items()}
for p in range(16):
    PAT_B.setdefault(p, [("t", 0.28)])
PAT_B[10] = [("G", 0.85), ("n", 0.7)]
PAT_H = {0: [("D", 1.0)], 6: [("g", 0.6)], 8: [("n", 0.8)], 11: [("t", 0.4)], 12: [("G", 0.7)]}


def stroke(time, kind, vel):
    if kind == "D":
        drums.add(time, dh_bass(vel), pan=-0.15)
        drums.add(time, dh_na(vel * 0.85), pan=0.15)
    elif kind == "g":
        drums.add(time, dh_bass(vel), pan=-0.15)
    elif kind == "G":
        drums.add(time, dh_bass(vel, bend=0.35), pan=-0.15)
    elif kind == "n":
        drums.add(time, dh_na(vel, f0=440 + rng.uniform(-8, 8)), pan=0.15)
    elif kind == "t":
        drums.add(time, dh_ti(vel), pan=0.25)


def play_pat(bar, pat, gain=1.0, upto=16):
    for pos, hits in pat.items():
        if pos < upto:
            for kind, vel in hits:
                stroke(t_of(bar, pos) + rng.normal(0, 0.003), kind, vel * gain)


def fill(bar, start16=8, end16=16, v0=0.5, v1=1.0):
    n = end16 - start16
    for i, p in enumerate(range(start16, end16)):
        v = v0 + (v1 - v0) * i / max(n - 1, 1)
        stroke(t_of(bar, p), "n" if i % 2 == 0 else "t", v)
        if i % 4 == 0:
            stroke(t_of(bar, p), "g", v * 0.7)


# intro pickup roll 7-8 s
fill(3, 12, 16, 0.35, 0.95)
for b in range(4, 10):
    play_pat(b, PAT_A, 0.9, upto=12 if b == 9 else 16)
fill(9, 12, 16, 0.5, 1.0)
for b in range(10, 18):
    play_pat(b, PAT_A, 1.0, upto=16)
# tension 36-38: ghost 16ths crescendo
for p in range(32):
    stroke(36 + p * S16 / 1.0 * 0.5 + 0.0, "t", 0.15 + 0.6 * p / 31)
# BIG reveal hit at 38.0
stroke(38.0, "D", 1.3)
drums.add(38.0, nagara(1.2))
perc.add(38.0, crash(1.1), pan=0.2)
# comedic sparse groove 42-46
for b in (21, 22):
    play_pat(b, PAT_H, 0.85, upto=12 if b == 22 else 16)
fill(22, 12, 16, 0.5, 1.0)
# Rana ji stomps 46-50: nagara on every beat, heavier on 1
for i in range(8):
    drums.add(46 + i * BEAT, nagara(1.0 if i % 4 == 0 else 0.7), pan=0.0)
# 50-54 soft: a few gentle taps
for b in (25, 26):
    for pos in (0, 8):
        stroke(t_of(b, pos), "g", 0.35)
# 54-58 groove back + fill
play_pat(27, PAT_A, 0.9)
play_pat(28, PAT_A, 0.95, upto=8)
fill(28, 8, 16, 0.4, 1.0)
# celebration 58-78
for b in range(29, 39):
    play_pat(b, PAT_B, 1.0, upto=16)
# final hit 78
stroke(78.0, "D", 1.3)
drums.add(78.0, nagara(1.3))
perc.add(78.0, crash(1.2), pan=-0.1)

# --- manjira / claps / khartal
for b in list(range(4, 18)):
    for pos in (0, 8):
        perc.add(t_of(b, pos), manjira(False, 0.7), pan=0.45)
    for pos in (4, 12):
        perc.add(t_of(b, pos), manjira(True, 0.6), pan=0.45)
for b in (27, 28):
    for pos in (4, 12):
        perc.add(t_of(b, pos), manjira(True, 0.6), pan=0.45)
for b in range(29, 39):
    for pos in (0, 4, 8, 12):
        perc.add(t_of(b, pos), manjira(False, 0.7), pan=0.45)
    for pos in (2, 6, 10, 14):
        perc.add(t_of(b, pos), manjira(True, 0.7), pan=0.45)
    for p in range(16):
        perc.add(t_of(b, p), khartal(0.75 if p % 4 == 0 else 0.4), pan=-0.5)
# claps: sakhis clap while the bride dances (28-36) and in the celebration
for b in list(range(14, 18)) + list(range(29, 39)):
    for pos in (4, 12):
        perc.add(t_of(b, pos), clap(0.9), pan=-0.25)
        perc.add(t_of(b, pos) + 0.012, clap(0.6), pan=0.3)

# --- bass + harmonium
GROOVE_CH = {4: "D", 5: "D", 6: "D", 7: "G", 8: "C", 9: "D"}
THEME_CH = ["D", "D", "C", "C", "D", "G", "D", "D"]
chords = dict(GROOVE_CH)
for i, c in enumerate(THEME_CH):
    chords[10 + i] = c
    chords[29 + i] = c
chords.update({21: "D", 22: "C", 27: "D", 28: "C", 37: "C", 38: "D"})

BASS_PAT = [(0, 5, 0), (6, 2, 0), (8, 3, 7), (11, 3, 0), (14, 2, 12)]
for b, c in chords.items():
    r = ROOT[c]
    for pos, d16, iv in BASS_PAT:
        if b == 22 and pos >= 12:
            continue
        slide = 5 if b in (21, 22) else 0   # comic "bwoop" bass
        bassb.add(t_of(b, pos), bass_note(r + iv, d16 * S16 * 0.9, 1.0, slide), pan=0.0)
    if b in (4, 5, 6, 7, 8, 9, 27, 28) or 29 <= b <= 38:
        for pos in (2, 6, 10, 14):
            harm.add(t_of(b, pos), harmonium(CH[c], 0.16, 0.9), pan=0.1)
    if 10 <= b <= 17 or 29 <= b <= 38:
        harm.add(b * BAR, harmonium(CH[c], BAR - 0.05, 0.55), pan=-0.1)
# apology pad 50-54
harm.add(50.0, harmonium(CH["D"], 1.95, 0.7), pan=0.0)
harm.add(52.0, harmonium(CH["G"], 1.0, 0.7), pan=0.0)
harm.add(53.0, harmonium(CH["D"], 1.0, 0.7), pan=0.0)
bassb.add(50.0, bass_note(38, 3.8, 0.6), pan=0.0)
# tension pedal under the stomps
for i in range(4):
    bassb.add(46 + i * 1.0, bass_note(38, 0.9, 0.9), pan=0.0)
# final chord
harm.add(78.0, harmonium(CH["D"], 3.5, 1.0), pan=0.0)
bassb.add(78.0, bass_note(38, 3.5, 1.0), pan=0.0)

# --- melodies (all original)
R = None
FLUTE_GROOVE = [
    [(R, 8), (4, 1), (4, 1), (2, 2), (4, 2), (R, 2)],
    [(5, 2), (4, 2), (2, 2), (0, 2), (R, 4), (-3, 2), (0, 2)],
    [(R, 8), (7, 1), (7, 1), (5, 2), (7, 2), (R, 2)],
    [(9, 2), (7, 2), (5, 2), (4, 2), (2, 4), (R, 4)],
    [(4, 2), (5, 2), (7, 2), (9, 2), (10, 4), (9, 2), (7, 2)],
    [(9, 4), (7, 2), (5, 2), (4, 4), (2, 2), (4, 2)],
]
THEME = [
    [(7, 4), (9, 2), (7, 2), (5, 2), (4, 2), (2, 4)],
    [(4, 2), (5, 2), (7, 4), (4, 4), (2, 2), (0, 2)],
    [(2, 2), (4, 2), (5, 4), (7, 2), (9, 2), (10, 4)],
    [(9, 2), (7, 2), (5, 2), (4, 2), (2, 8)],
    [(12, 4), (10, 2), (9, 2), (7, 4), (9, 2), (10, 2)],
    [(12, 6), (14, 2), (12, 2), (10, 2), (9, 4)],
    [(7, 2), (9, 2), (7, 2), (5, 2), (4, 4), (5, 2), (4, 2)],
    [(2, 4), (4, 2), (2, 2), (0, 8)],
]
ENDING = [
    [(12, 2), (10, 2), (9, 2), (7, 2), (9, 2), (10, 2), (12, 4)],
    [(9, 2), (7, 2), (5, 2), (4, 2), (2, 2), (4, 2), (0, 4)],
]
TENSE = [[(12, 3), (8, 1), (7, 4), (5, 2), (4, 2), (1, 4)]]
LAUGH = [[(7, 1), (9, 1), (7, 1), (9, 1), (7, 1), (9, 1), (7, 2), (12, 4), (R, 4)],
         [(9, 2), (10, 2), (12, 2), (14, 2), (16, 8)]]
APOLOGY = [[(4, 4), (5, 2), (4, 2), (1, 4), (0, 4)]]

# flute: free alaap in the intro
alaap = [(0.8, 0.25, 5), (1.05, 1.15, 7), (2.3, 0.4, 9), (2.7, 0.3, 7), (3.0, 0.3, 5), (3.3, 1.0, 4),
         (4.45, 0.35, 2), (4.8, 0.35, 4), (5.15, 0.35, 5), (5.5, 1.1, 7), (6.7, 0.28, 10),
         (6.98, 0.28, 9), (7.26, 0.7, 7)]
fl_events = list(alaap)
fl_events += phrase_events(4, FLUTE_GROOVE, grace=False, gate=0.85)
fl_events += phrase_events(26, APOLOGY, grace=True)
lead.add(0, render_flute(fl_events), pan=-0.2, gain=1.5)
# flute doubles the theme an octave up near the end of the celebration
lead.add(0, render_flute(phrase_events(33, THEME[4:], grace=False), sa=86, vib_depth=0.1), pan=0.35, gain=0.45)

sh_events = phrase_events(10, THEME)
sh_events += phrase_events(24, TENSE)
sh_events += phrase_events(27, LAUGH)
sh_events += phrase_events(29, THEME)
sh_events += phrase_events(37, ENDING)
lead.add(0, render_shehnai(sh_events), pan=0.15, gain=1.0)

# comic "wah wah wah waaah" sting after the reveal
sting = [(38.45, 0.42, 7), (38.95, 0.42, 6), (39.45, 0.42, 5), (39.95, 1.25, 4)]
sting_sig = render_shehnai(sting, sa=50, vib_depth=0.0, glide=0.02)
# big wobble on the last note
t_all = np.arange(N) / SR
wob = 1 + 0.5 * np.sin(2 * np.pi * 6.5 * t_all) * ((t_all > 40.1) & (t_all < 41.3))
sfx.add(0, lp(sting_sig * wob, 1800), pan=0.0, gain=1.1)

# --- sound effects synced to the picture
sparkle = [74, 78, 81, 86]
for i, m in enumerate(sparkle):
    sfx.add(3.0 + 0.07 * i, bell(midi2f(m)), pan=-0.3 + 0.2 * i)
    sfx.add(72.0 + 0.07 * i, bell(midi2f(m)), pan=0.3 - 0.2 * i)
sfx.add(37.85, whoosh(0.45), pan=0.4)
sfx.add(38.25, boing(0.6), pan=-0.2)
sfx.add(38.9, splash(), pan=0.1)
sfx.add(48.2, hiss(0.5), pan=0.5)
sfx.add(49.2, hiss(0.5), pan=0.5)
FIREWORKS = [58.0, 60.0, 62.0, 64.5, 66.0, 68.0, 70.0, 72.0, 74.0, 76.0]
for i, ft in enumerate(FIREWORKS):
    sfx.add(ft - 0.7, firework(0.55), pan=(-0.6 if i % 2 else 0.6))


# ------------------------------------------------------------------- mixdown
def make_ir(dur=1.8):
    t = tt(dur)
    out = []
    for _ in range(2):
        n = rng.standard_normal(len(t)) * np.exp(-6.9 * t / dur)
        n = lp(n, 5500)
        n[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
        out.append(n / np.sqrt(np.sum(n ** 2)))
    return out


def mix():
    buses = [(drums, 0.8, 0.10), (perc, 1.4, 0.18), (bassb, 0.85, 0.0), (harm, 1.9, 0.3),
             (lead, 1.5, 0.35), (amb, 1.0, 0.4), (sfx, 1.0, 0.25)]
    L = np.zeros(N)
    Rr = np.zeros(N)
    sL = np.zeros(N)
    sR = np.zeros(N)
    for b, g, send in buses:
        L += b.L * g
        Rr += b.R * g
        sL += b.L * g * send
        sR += b.R * g * send
    irL, irR = make_ir()
    L += signal.fftconvolve(sL, irL)[:N] * 0.9
    Rr += signal.fftconvolve(sR, irR)[:N] * 0.9
    st = np.vstack([L, Rr])
    st = hp(st, 30)
    # gentle bus compression
    env = lp(np.max(np.abs(st), axis=0), 8)
    peak = np.max(env)
    thr = 0.35 * peak
    gain = np.where(env > thr, (env / thr) ** (1 / 2.5 - 1), 1.0)
    st = st * gain
    st = st / np.max(np.abs(st)) * 0.97
    st = np.tanh(st * 1.1) / np.tanh(1.1)
    st = st / np.max(np.abs(st)) * 0.89
    # fade out tail
    fade = np.clip((DUR - np.arange(N) / SR) / 2.5, 0, 1)
    return st * fade


def write_wav(path, st):
    data = (np.clip(st.T, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(data.tobytes())


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "music.wav"
    write_wav(out, mix())
    print("wrote", out, f"{DUR:.1f}s")
