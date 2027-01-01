"""Original ambient space music, synthesised from scratch with numpy.

No samples, loops or melodies from any existing track, so YouTube Content ID
has nothing to match. Usage: python3 make_music.py OUT.wav SECONDS
"""
import sys
import wave

import numpy as np

SR = 44100
rng = np.random.default_rng(7)


def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def pad_note(freq, dur, amp):
    """Soft pad: three detuned voices, a few harmonics, slow swell."""
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for detune in (-0.12, 0.0, 0.13):
        f = freq * 2 ** (detune / 12)
        phase = rng.uniform(0, 2 * np.pi)
        for h, ha in ((1, 1.0), (2, 0.28), (3, 0.10), (4, 0.04)):
            out += ha * np.sin(2 * np.pi * f * h * t + phase * h)
    # slow tremolo for movement
    out *= 1 + 0.08 * np.sin(2 * np.pi * rng.uniform(0.07, 0.15) * t)
    att, rel = 2.8, 3.2
    env = np.minimum(1, t / att) * np.minimum(1, (dur - t) / rel).clip(0)
    return amp * out * env / 3


def bell(freq, dur=2.4, amp=0.05):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 2.2) * np.minimum(1, t / 0.004)
    tone = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 3)
    return amp * tone * env


def reverb(x, seconds=3.8, mix=0.38):
    n = int(seconds * SR)
    t = np.arange(n) / SR
    out = np.empty_like(x)
    for ch in range(2):
        ir = rng.standard_normal(n) * np.exp(-t * 6.9 / seconds)
        ir[: int(0.012 * SR)] = 0
        ir /= np.sqrt((ir ** 2).sum())
        size = 1 << int(np.ceil(np.log2(len(x) + n)))
        wet = np.fft.irfft(np.fft.rfft(x[:, ch], size) * np.fft.rfft(ir, size), size)[: len(x)]
        out[:, ch] = (1 - mix) * x[:, ch] + mix * wet * 0.9
    return out


def main(path, seconds):
    total = int(seconds * SR)
    mix = np.zeros((total, 2))

    # D minor colour: Dm(add9) - Bbmaj7 - Fadd9 - Csus2, 8 s each with overlap
    chords = [
        [50, 57, 62, 64, 65],
        [46, 53, 57, 62, 65],
        [41, 53, 57, 60, 67],
        [48, 55, 60, 62, 67],
    ]
    step, ring = 8.0, 11.0
    k = 0
    start = 0.0
    while start < seconds:
        notes = chords[k % len(chords)]
        for i, m in enumerate(notes):
            seg = pad_note(midi_hz(m), ring, 0.09 if i else 0.11)
            a = int(start * SR)
            b = min(total, a + len(seg))
            pan = 0.5 + 0.35 * np.sin(i * 1.7 + k)
            mix[a:b, 0] += seg[: b - a] * (1 - pan)
            mix[a:b, 1] += seg[: b - a] * pan
        start += step
        k += 1

    # low drone on D
    t = np.arange(total) / SR
    drone = 0.06 * np.sin(2 * np.pi * midi_hz(38) * t) * (1 + 0.15 * np.sin(2 * np.pi * 0.05 * t))
    mix += drone[:, None]

    # sparse twinkling bells from D minor pentatonic (high register)
    scale = [74, 77, 79, 81, 84, 86, 89]
    tt = 6.0
    while tt < seconds - 4:
        if rng.random() < 0.55:
            seg = bell(midi_hz(int(rng.choice(scale))), amp=rng.uniform(0.025, 0.05))
            a = int(tt * SR)
            b = min(total, a + len(seg))
            pan = rng.uniform(0.15, 0.85)
            mix[a:b, 0] += seg[: b - a] * (1 - pan)
            mix[a:b, 1] += seg[: b - a] * pan
        tt += rng.choice([0.75, 1.0, 1.5])

    mix = reverb(mix)
    fade_in, fade_out = int(3 * SR), int(5 * SR)
    mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
    mix[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]
    mix *= 0.7 / np.abs(mix).max()

    pcm = (mix * 32767).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


if __name__ == "__main__":
    main(sys.argv[1], float(sys.argv[2]))
