import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("/root/tts/kokoro.onnx", "/root/tts/voices.bin")
T = "In Italy, if barbarians keep burning your town, you run into the swamp. Horses sink in the mud, so they can't follow you. But you can't build on mud either. So you hammer thousands of wooden poles deep into the clay."
vs = [v for v in k.get_voices() if v[:3] in ('am_', 'bm_')]
print(vs)
for v in vs:
    a, sr = k.create(T, voice=v, speed=1.15, lang="en-us" if v.startswith('a') else "en-gb")
    sf.write(f"{v}.wav", a, sr)
