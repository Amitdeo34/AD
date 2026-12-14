"""Hindi voice with F5-Hindi-24KHz (SPRING Lab, IIT Madras; CC BY 4.0 — credit it in the description).

Run by build.py:  python3 tts_f5.py JOBS.json      JOBS = {"voice": "m1", "speed": 1.0, "jobs": [{"text", "out"}]}
(a job may carry its own "seed" and "speed")
The model, vocab and reference clips download to voices/f5/ (not in git) on first use.
The reference clips are the model's own published samples; the voice follows the reference.
"""
import json
import os
import sys
import urllib.request

import soundfile as sf
import torch
import torchaudio

HERE = os.path.dirname(os.path.abspath(__file__))
DIR = os.path.join(HERE, "voices", "f5")
HF = "https://huggingface.co/SPRINGLab/F5-Hindi-24KHz/resolve/main/"
FILES = ["model_2500000.safetensors", "vocab.txt", "samples/output1.wav", "samples/output2.wav", "samples/output3.wav"]
REFS = {   # reference clip and its exact text
    "m1": ("output3.wav", "शिवगढ़ी गाँव, एक बड़ा गाँव था, और उसमेँ सबसे बड़ा मकान, पण्डित दुर्गाशङ्कर श्रीमुख का था"),
    "m2": ("output2.wav", "इस बागीचे में, आप शुरू से अन्त तक घूम आइये, तो दुनिया भर की सुन्दर चीज़ों के साथ, एक अनन्यता महसूस करेंगें"),
    "f1": ("output1.wav", "उसके दोस्त, प्रेमिकाएँ, और रिश्तेदार, उसे इसी नाम से बुलाते थे, और वो भी, अक्सर समझ जाता था, कि क्वैं उसी को संबोधित है"),
}


def _load(path, *a, **k):   # torchaudio's default loader needs a CUDA torchcodec here; soundfile is enough
    data, sr = sf.read(path, dtype="float32", always_2d=True)
    return torch.from_numpy(data.T.copy()), sr


def main():
    cfg = json.load(open(sys.argv[1], encoding="utf-8"))
    os.makedirs(DIR, exist_ok=True)
    for f in FILES:
        dst = os.path.join(DIR, os.path.basename(f))
        if not os.path.exists(dst):
            urllib.request.urlretrieve(HF + f, dst)
    torchaudio.load = _load
    torch.set_num_threads(os.cpu_count() or 4)
    from f5_tts.api import F5TTS
    tts = F5TTS(model="F5TTS_Small", ckpt_file=os.path.join(DIR, FILES[0]), vocab_file=os.path.join(DIR, "vocab.txt"), device="cpu")
    ref, ref_text = REFS[cfg.get("voice", "m1")]
    for job in cfg["jobs"]:
        tts.infer(ref_file=os.path.join(DIR, ref), ref_text=ref_text, gen_text=job["text"], file_wave=job["out"],
                  speed=job.get("speed", cfg.get("speed", 1.0)), nfe_step=32, remove_silence=False, seed=job.get("seed", 7))
        print("voice", os.path.basename(job["out"]), flush=True)


if __name__ == "__main__":
    main()
