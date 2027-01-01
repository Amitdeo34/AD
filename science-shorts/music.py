"""Cinematic background music and sound effects, synthesised with numpy (no samples, no licences).

music(total, hits) -> stereo float array: dark pad (Am F C G), pulsing bass, kick, hats and a
soft pluck arpeggio, with a sub "boom" and a riser at each time in `hits`.
"""
import numpy as np

SR = 44100
BPM = 96
BEAT = 60 / BPM
CHORDS = [  # A minor, F, C, G (MIDI notes)
    (45, 57, 60, 64), (41, 57, 60, 65), (48, 55, 60, 64), (43, 55, 59, 62)]


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def band_noise(seconds, lo, hi, seed):
    n = max(1, int(seconds * SR))
    x = np.random.default_rng(seed).standard_normal(n)
    spec = np.fft.rfft(x)
    fr = np.fft.rfftfreq(n, 1 / SR)
    spec[(fr < lo) | (fr > hi)] = 0
    x = np.fft.irfft(spec, n)
    return x / (np.abs(x).max() + 1e-9)


def tone(f, seconds, harmonics=6, tilt=1.5, detune=(0.0,)):
    t = np.arange(int(seconds * SR)) / SR
    out = np.zeros_like(t)
    for d in detune:
        for k in range(1, harmonics + 1):
            out += np.sin(2 * np.pi * f * (1 + d) * k * t + k * 0.7) / k ** tilt
    return out / len(detune)


def put(buf, sig, t, pan=0.0, gain=1.0):
    i = int(max(0.0, t) * SR)
    m = min(len(sig), len(buf) - i)
    if m <= 0:
        return
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + m, 0] += sig[:m] * gain * l * 1.41
    buf[i:i + m, 1] += sig[:m] * gain * r * 1.41


def kick():
    t = np.arange(int(0.45 * SR)) / SR
    f = 48 + 110 * np.exp(-t / 0.03)
    return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.16))


def hat(seed):
    x = band_noise(0.06, 7000, 14000, seed)
    return x * np.exp(-np.arange(len(x)) / SR / 0.012)


def pluck(f):
    t = np.arange(int(0.5 * SR)) / SR
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t)) * np.exp(-t / 0.11)


def boom(amp=1.0):
    t = np.arange(int(2.6 * SR)) / SR
    f = 38 + 60 * np.exp(-t / 0.08)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.7)
    crack = band_noise(2.6, 60, 2500, 4) * np.exp(-t / 0.09) * 0.5
    return amp * np.tanh(1.6 * (body + crack))


def riser(seconds=1.4, amp=0.5):
    x = band_noise(seconds, 800, 9000, 8)
    t = np.arange(len(x)) / SR
    sweep = np.sin(2 * np.pi * np.cumsum(300 + 1500 * (t / seconds) ** 2) / SR) * 0.25
    return amp * (x * 0.6 + sweep) * (t / seconds) ** 2.2


def music(total, hits=()):
    n = int((total + 1) * SR)
    out = np.zeros((n, 2))
    bar = 4 * BEAT
    nbars = int(total / bar) + 2
    # pad: one chord per bar, soft crossfades
    for b in range(nbars):
        ch = CHORDS[b % 4]
        seg = np.zeros(int((bar + 0.6) * SR))
        for m in ch:
            seg += tone(hz(m), bar + 0.6, harmonics=5, tilt=1.7, detune=(-0.0016, 0.0, 0.0017)) * (0.5 if m < 50 else 0.32)
        t = np.arange(len(seg)) / SR
        seg *= np.clip(t / 0.5, 0, 1) * np.clip((bar + 0.6 - t) / 0.6, 0, 1) * (0.85 + 0.15 * np.sin(2 * np.pi * 0.4 * t))
        put(out, seg * 0.10, b * bar)
    # bass pulse (8ths), kick, hats, pluck arpeggio
    for b in range(nbars):
        ch = CHORDS[b % 4]
        root = hz(ch[0] - 12 if ch[0] > 44 else ch[0])
        for e in range(8):
            t0 = b * bar + e * BEAT / 2
            if t0 > total:
                break
            tt = np.arange(int(0.3 * SR)) / SR
            put(out, np.tanh(1.8 * np.sin(2 * np.pi * root * tt)) * np.exp(-tt / 0.12) * 0.16, t0)
            if b >= 1 and e in (0, 4):
                put(out, kick() * 0.32, t0)
            if b >= 1:
                put(out, hat(b * 8 + e) * (0.05 if e % 2 else 0.028), t0, pan=0.3 if e % 2 else -0.3)
            if b >= 2:
                notes = [ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[2] + 24]
                put(out, pluck(hz(notes[e % 4])) * 0.045, t0, pan=-0.5 + (e % 4) / 3)
    for h in hits:
        put(out, riser() * 0.22, h - 1.4)
        put(out, boom() * 0.55, h)
    fade = np.clip((total + 0.2 - np.arange(n) / SR) / 1.2, 0, 1)
    out *= fade[:, None]
    return out[: int(total * SR)]


# ------------------------------------------------------------------ effects
def whoosh(amp=0.16):
    x = band_noise(0.7, 400, 6000, 3)
    t = np.arange(len(x)) / SR
    e = np.where(t < 0.35, (t / 0.35) ** 2, np.exp(-(t - 0.35) * 10))
    return amp * x * e


def buzz(seconds=2.2, amp=0.05, f0=520, seed=1):
    """A mosquito wingbeat whine: buzzy harmonics, vibrato and a fly-by swell."""
    t = np.arange(int(seconds * SR)) / SR
    rng = np.random.default_rng(seed)
    f = f0 + 25 * np.sin(2 * np.pi * 7.5 * t + rng.random() * 6) + 15 * np.sin(2 * np.pi * 1.3 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(k * ph) / k ** 0.9 for k in range(1, 18))
    env = np.sin(np.pi * np.clip(t / seconds, 0, 1)) ** 1.3 * (0.75 + 0.25 * np.sin(2 * np.pi * 3 * t))
    return amp * x / 4 * env


def scan(seconds=0.9, amp=0.12):
    t = np.arange(int(seconds * SR)) / SR
    f = 380 * (4.5 ** (t / seconds))
    return amp * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / seconds) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 18 * t)))


def click(amp=0.4):
    x = band_noise(0.03, 1500, 9000, 5)
    return amp * x * np.exp(-np.arange(len(x)) / SR / 0.004)


def ding(amp=0.18):
    t = np.arange(int(1.4 * SR)) / SR
    return amp * (np.sin(2 * np.pi * 1568 * t) + 0.4 * np.sin(2 * np.pi * 2350 * t) * np.exp(-t / 0.2)) * np.exp(-t / 0.5)


def pop(amp=0.18):
    t = np.arange(int(0.12 * SR)) / SR
    f = 300 + 900 * np.exp(-t / 0.02)
    return amp * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.04)
