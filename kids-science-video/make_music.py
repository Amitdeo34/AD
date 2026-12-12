"""Original, playful background music for the kids science video.

Everything is synthesised here with numpy (marimba arpeggios, bass, a soft
strum, light drums and a bell melody), so no third-party music is used.

Usage: python3 make_music.py OUT.wav SECONDS [STYLE]
  STYLE 1 (default): episode 1 tune, C major, 112 BPM
  STYLE 2: episode 2 tune, F major, 104 BPM, I-vi-IV-V with new bell motifs
"""
import sys
import wave

import numpy as np

SR = 44100
BPM = 112
BEAT = 60 / BPM

# C, G/B, Am, F: bass root and chord tones (MIDI numbers)
CHORDS = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])]
# two-bar bell motifs on the C major pentatonic scale: (beat offset, note)
MOTIF_A = [(0, 76), (1, 79), (1.5, 76), (2, 74), (3, 72), (4, 74), (5, 76), (6, 79), (6.5, 81), (7, 79)]
MOTIF_B = [(0, 79), (1, 81), (1.5, 79), (2, 76), (3, 74), (4, 72), (5, 74), (5.5, 76), (6, 72)]


TRANSPOSE = 0

# style 2: C, Am, F, G (played transposed up to F major) and its own motifs
STYLES = {
    2: dict(BPM=104, TRANSPOSE=5,
            CHORDS=[(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62])],
            MOTIF_A=[(0, 72), (0.5, 74), (1, 76), (2, 79), (3, 76), (4, 74), (4.5, 72), (5, 74), (6, 76), (7, 72)],
            MOTIF_B=[(0, 76), (1, 79), (2, 81), (2.5, 79), (3, 76), (4, 79), (5, 76), (6, 74), (7, 72)]),
}


def midi(n):
    return 440.0 * 2 ** ((n + TRANSPOSE - 69) / 12)


def env_exp(n, decay, attack=0.004):
    t = np.arange(n) / SR
    return np.clip(t / attack, 0, 1) * np.exp(-t / decay)


def marimba(f, dur, amp):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * t)
         + 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.05)
         + 0.12 * np.sin(2 * np.pi * 10 * f * t) * np.exp(-t / 0.02))
    return amp * s * env_exp(n, 0.28)


def bell(f, dur, amp):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * t)
         + 0.4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / 0.25)
         + 0.2 * np.sin(2 * np.pi * 5.4 * f * t) * np.exp(-t / 0.1))
    return amp * s * env_exp(n, 0.6)


def bass(f, dur, amp):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t) + 0.1 * np.sin(6 * np.pi * f * t)
    return amp * s * np.clip(t / 0.01, 0, 1) * np.exp(-t / 0.35)


def strum(freqs, dur, amp):
    n = int(dur * SR)
    out = np.zeros(n + int(0.1 * SR))
    t = np.arange(n) / SR
    for k, f in enumerate(freqs):
        off = int(k * 0.018 * SR)
        s = sum((0.6 ** h) * np.sin(2 * np.pi * f * (h + 1) * t) for h in range(5))
        out[off:off + n] += amp * s * env_exp(n, 0.22)
    return out


def kick(amp):
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    f = 120 * np.exp(-t / 0.04) + 45
    return amp * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.09)


def noise_hit(dur, amp, lo, hi, decay, seed):
    n = int(dur * SR)
    x = np.random.default_rng(seed).standard_normal(n)
    spec = np.fft.rfft(x)
    fr = np.fft.rfftfreq(n, 1 / SR)
    spec[(fr < lo) | (fr > hi)] = 0
    x = np.fft.irfft(spec, n)
    x /= np.abs(x).max() + 1e-9
    return amp * x * np.exp(-np.arange(n) / SR / decay)


def make(seconds):
    n = int((seconds + 2) * SR)
    left, right = np.zeros(n), np.zeros(n)

    def add(sig, t, pan=0.0):
        i = int(t * SR)
        if i >= n:
            return
        m = min(len(sig), n - i)
        left[i:i + m] += sig[:m] * np.cos((pan + 1) * np.pi / 4)
        right[i:i + m] += sig[:m] * np.sin((pan + 1) * np.pi / 4)

    bar = 4 * BEAT
    hats = [noise_hit(0.06, 0.07, 6000, 14000, 0.015, s) for s in range(4)]
    clap = noise_hit(0.18, 0.15, 900, 4000, 0.04, 99)
    kk = kick(0.36)
    for b in range(int(seconds / bar) + 1):
        t0 = b * bar
        root, tri = CHORDS[b % 4]
        arp = [tri[0], tri[1], tri[2], tri[0] + 12, tri[2], tri[1], tri[0] + 12, tri[2]]
        for i, note in enumerate(arp):
            add(marimba(midi(note + 12), 0.5, 0.13 if i % 2 == 0 else 0.09), t0 + i * BEAT / 2, -0.3)
        if b < 2:  # gentle start: marimba only
            continue
        for bt, a in ((0, 0.32), (1.5, 0.16), (2, 0.3), (3.5, 0.16)):
            add(bass(midi(root), 0.45, a), t0 + bt * BEAT)
        for bt in (1, 3):
            add(strum([midi(x) for x in tri], 0.35, 0.05), t0 + bt * BEAT, 0.3)
            add(clap, t0 + bt * BEAT, 0.1)
        for bt in (0, 2):
            add(kk, t0 + bt * BEAT)
        for i in range(8):
            add(hats[i % 4] * (1.0 if i % 2 else 0.6), t0 + i * BEAT / 2, 0.4)
        if b % 8 in (4, 6):
            for bo, note in (MOTIF_A if (b // 8) % 2 == 0 else MOTIF_B):
                add(bell(midi(note), 1.0, 0.085), t0 + bo * BEAT, 0.15)

    mix = np.stack([left, right], 1)[: int(seconds * SR)]
    # light room reverb (exponential noise impulse response, FFT convolution)
    ir_n = int(0.9 * SR)
    ir = np.random.default_rng(3).standard_normal(ir_n) * np.exp(-np.arange(ir_n) / SR / 0.25)
    ir[: int(0.012 * SR)] = 0
    ir /= np.sqrt((ir ** 2).sum())
    size = 1 << int(np.ceil(np.log2(len(mix) + ir_n)))
    spec_ir = np.fft.rfft(ir, size)
    wet = np.stack([np.fft.irfft(np.fft.rfft(mix[:, c], size) * spec_ir, size)[: len(mix)] for c in range(2)], 1)
    out = mix + 0.18 * wet
    fi, fo = int(1.0 * SR), int(2.5 * SR)
    out[:fi] *= np.linspace(0, 1, fi)[:, None]
    out[-fo:] *= np.linspace(1, 0, fo)[:, None]
    return out / (np.abs(out).max() / 0.85)


def main():
    global BEAT
    path, seconds = sys.argv[1], float(sys.argv[2])
    style = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    if style in STYLES:
        globals().update(STYLES[style])
        BEAT = 60 / BPM
    out = make(seconds)
    with wave.open(path, "wb") as f:
        f.setnchannels(2)
        f.setsampwidth(2)
        f.setframerate(SR)
        f.writeframes((out * 32767).astype(np.int16).tobytes())


if __name__ == "__main__":
    main()
