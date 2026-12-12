import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("/root/tts/kokoro.onnx", "/root/tts/voices.bin")
S = ["In Italy, if barbarians keep burning your town, you run into the swamp.",
     "Horses sink in the mud, so they can't follow you.",
     "But you can't build on mud either.",
     "So you hammer thousands of wooden poles deep into the clay."]
out, words, t = [], [], 0.0
for i, s in enumerate(S):
    a, sr = k.create(s, voice="am_liam", speed=1.0, lang="en-us")
    nz = np.where(np.abs(a) > .004)[0]; st, en = nz[0] / sr, nz[-1] / sr   # speech span (no trimming applied to audio)
    ws = s.split(); wt = [len(w.strip(",.!?")) + (2 if w[-1] in ",.!?" else 0) + 1.5 for w in ws]
    d = en - st; c = t + st
    for w, x in zip(ws, wt): words.append({"w": w.strip(".!?"), "s": round(c, 3), "e": round(c + d * x / sum(wt), 3)}); c += d * x / sum(wt)
    pause = int(sr * .18); out += [a, np.zeros(pause)]; t += (len(a) + pause) / sr
sf.write("preview_vo.wav", np.concatenate(out), sr)
json.dump({"dur": t, "words": words, "sent": []}, open("preview_vo.json", "w"))
print(round(t, 2)); print([(w["w"], w["s"]) for w in words if w["w"] in ("Horses", "But", "So", "swamp")])
