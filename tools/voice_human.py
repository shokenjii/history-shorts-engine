import numpy as np, soundfile as sf, re
from kokoro_onnx import Kokoro
k = Kokoro("/root/tts/kokoro.onnx", "/root/tts/voices.bin")
# script written for speech: short clauses, emphasis punctuation; (speed, pause-after seconds)
LINES = [("In Italy...", 1.0, .18), ("if barbarians keep burning your town,", 1.22, .08), ("you run.", 1.05, .12), ("Straight into the swamp!", 1.18, .32),
 ("Horses sink in the mud,", 1.2, .06), ("so they can't follow you.", 1.15, .3),
 ("But wait.", 1.0, .15), ("You can't build on mud either...", 1.12, .28),
 ("So you hammer thousands of wooden poles,", 1.22, .05), ("deep into the clay!", 1.1, .4)]
def voice(name):
    parts = [p.split('*') for p in name.split('+')]
    return sum(k.get_voice_style(v) * float(w) for w, v in parts)
rng = np.random.default_rng(4)
for tag, v in [("liam_human", "1*am_liam"), ("liam_puck", ".7*am_liam+.3*am_puck"), ("liam_fenrir", ".65*am_liam+.35*am_fenrir")]:
    st = voice(v); out = []
    for text, sp, pause in LINES:
        a, sr = k.create(text, voice=st, speed=sp, lang="en-us")
        nz = np.where(np.abs(a) > .01)[0]; a = a[max(nz[0] - 300, 0): nz[-1] + 1200]
        out += [a, np.zeros(int(sr * (pause + rng.uniform(-.03, .05))))]
    sf.write(f"{tag}.wav", np.concatenate(out), sr)
