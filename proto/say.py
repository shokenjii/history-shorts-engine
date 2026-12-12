import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("/root/tts/kokoro.onnx", "/root/tts/voices.bin")
text, voice, out = sys.argv[1], sys.argv[2], sys.argv[3]
a, sr = k.create(text, voice=voice, speed=1.12, lang="en-us")
nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(nz[0]-800,0):nz[-1]+2400]
sf.write(out, a, sr)
# proportional word timings (by letters + small pause weight for punctuation)
words = text.split(); w = [len(x.strip(",.!?")) + (3 if x[-1] in ",.!?" else 0) + 1 for x in words]
dur = len(a)/sr; t=0; res=[]
for x, wi in zip(words, w):
    d = dur*wi/sum(w); res.append({"w": x.strip(",.!?"), "s": round(t,3), "e": round(t+d,3)}); t += d
json.dump({"dur": dur, "words": res}, open(out+".json","w")); print(round(dur,2))
