# Narration: Kokoro am_liam, speed 1.0, one call per whole sentence (locked house voice). Writes vo.wav + vo.json (word timings).
import json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
TK = Tokenizer(); FIX = {"mˈætʃuː pˈɪkuː": "mˈɑːtʃuː pˈiːktʃuː"}  # say MAH-choo PEEK-choo
k = Kokoro("/root/tts/kokoro-v1.0.onnx", "/root/tts/voices-v1.0.bin")
S = open('script.txt').read().strip().split('\n')
out, words, sents, t = [], [], [], 0.0
for i, s in enumerate(S):
    ph = TK.phonemize(s, "en-us")
    for a0, b0 in FIX.items(): ph = ph.replace(a0, b0)
    a, sr = k.create(ph, voice="am_liam", speed=1.0, lang="en-us", is_phonemes=True)
    nz = np.where(np.abs(a) > .004)[0]; st, en = nz[0] / sr, nz[-1] / sr
    ws = s.split(); wt = [len(w.strip(",.!?")) + (2 if w[-1] in ",.!?" else 0) + 1.5 for w in ws]
    d = en - st; c = t + st; sents.append({"i": i, "s": round(t + st, 3), "e": round(t + en, 3), "text": s})
    for w, x in zip(ws, wt): words.append({"w": w.strip(".!?,"), "s": round(c, 3), "e": round(c + d * x / sum(wt), 3), "si": i}); c += d * x / sum(wt)
    pause = int(sr * .3); out += [a, np.zeros(pause)]; t += (len(a) + pause) / sr
sf.write("vo.wav", np.concatenate(out), sr); json.dump({"dur": t, "words": words, "sents": sents}, open("vo.json", "w"))
print(round(t, 1)); [print(x["i"], x["s"], x["e"]) for x in sents]
