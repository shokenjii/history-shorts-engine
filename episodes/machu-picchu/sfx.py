# Machu Picchu episode sound: voice + sound effects only. NO MUSIC. Effects ducked well under the voice.
import json, os, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
EP = os.path.expanduser('~/vid/ep/')
J = json.load(open(EP + 'vo.json')); SN = J['sents']; S = lambda i: SN[i]['s']; E = lambda i: SN[i]['e']; D = J['dur'] + .5
sr = 48000; n = int(sr * D); rng = np.random.default_rng(11); mix = np.zeros(n); T = np.arange(n) / sr
bp = lambda x, lo, hi: lfilter(*butter(2, [lo / (sr / 2), hi / (sr / 2)], 'band'), x)
lp = lambda x, f: lfilter(*butter(2, f / (sr / 2)), x)
hp = lambda x, f: lfilter(*butter(2, f / (sr / 2), 'high'), x)
noise = lambda L: rng.standard_normal(int(L))
def add(sig, t, g=1.0):
    i = int(max(0, t) * sr); sig = sig[:max(0, n - i)]; mix[i:i + len(sig)] += sig * g
def tt(d): return np.arange(int(d * sr)) / sr
win = lambda a, b, f=.4: np.clip(np.minimum((T - a) / f, (b - T) / f), 0, 1)
# ambience: high mountain wind always; rain during the storm; night crickets when dry
R0, R1 = S(1) - .1, E(4) + .5; rain = win(R0, R1, .6)
mix += bp(noise(n), 200, 900) * (1 + .5 * np.sin(2 * np.pi * .13 * T)) * .05
mix += (hp(noise(n), 2500) * .055 + lp(noise(n), 500) * .025) * rain
cr = np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 17 * T) > .6) * (np.sin(2 * np.pi * .6 * T) > 0) * .018; mix += cr * ((T < R0) | (T > R1))
def whoosh(t, g=.55): L = int(.5 * sr); add(bp(noise(L), 400, 3000) * np.hanning(L) * g, t - .25)
def ev(k, t, g):
    if k == 'whoosh': whoosh(t, .5 * g)
    elif k == 'thud': x = tt(.25); add((np.sin(2 * np.pi * (110 - 60 * x) * x) * np.exp(-x * 18) + bp(noise(len(x)), 300, 1500) * np.exp(-x * 35) * .4) * .55 * g, t)
    elif k == 'stone': x = tt(.3); add((np.sin(2 * np.pi * (80 - 30 * x) * x) * np.exp(-x * 14) + bp(noise(len(x)), 1200, 5000) * np.exp(-x * 25) * .5) * .6 * g, t)
    elif k == 'pop': x = tt(.12); add(np.sin(2 * np.pi * np.cumsum(500 + 1800 * x) / sr) * np.exp(-x * 30) * .35 * g, t)
    elif k == 'tick': x = tt(.05); add(bp(noise(len(x)), 1500, 6000) * np.exp(-x * 80) * .4 * g, t)
    elif k == 'dig': x = tt(.22); add((bp(noise(len(x)), 500, 3000) * np.exp(-x * 14) * .5 + np.sin(2 * np.pi * 1900 * x) * np.exp(-x * 60) * .15) * g, t)
    elif k == 'wind': L = 3.0; x = tt(L); add(bp(noise(len(x)), 250, 1400) * (1 + .4 * np.sin(2 * np.pi * .8 * x)) * np.clip(np.minimum(x / .6, (L - x) / .8), 0, 1) * .2 * g, t)
    elif k == 'drip':
        for o in (0, .45, .8, 1.3): x = tt(.25); add(np.sin(2 * np.pi * np.cumsum(1100 + 800 * np.exp(-x * 30)) / sr) * np.exp(-x * 20) * .3 * g, t + o)
    elif k == 'splash': x = tt(.6); add(bp(noise(len(x)), 600, 5000) * np.exp(-x * 6) * .5 * g, t)
    elif k == 'roll': L = 1.4; x = tt(L); add((lp(noise(len(x)), 220) * 1.3 + np.sin(2 * np.pi * 55 * x) * .3 * (1 + np.sin(2 * np.pi * 7 * x))) * np.clip(np.minimum(x / .15, (L - x) / .2), 0, 1) * .3 * g, t)
    elif k == 'rise': L = 1.4; x = tt(L); add(np.sin(2 * np.pi * np.cumsum(180 + 500 * x / L) / sr) * np.hanning(len(x)) * .12 * g + bp(noise(len(x)), 800, 4000) * np.hanning(len(x)) * .08 * g, t)
    elif k in ('cheer', 'crowd'): L = 2.2 if k == 'cheer' else 2.8; x = tt(L); c = sum(bp(noise(len(x)), 300 + 150 * k2, 1800 + 300 * k2) * (1 + .5 * np.sin(2 * np.pi * (2 + k2) * x)) for k2 in range(4)); add(c * np.clip(np.minimum(x / .2, (L - x) / .8), 0, 1) * (.16 if k == 'cheer' else .1) * g, t)
    elif k == 'boom': x = tt(.9); add((np.sin(2 * np.pi * (70 - 30 * x) * x) * np.exp(-x * 6) + bp(noise(len(x)), 1000, 6000) * np.exp(-x * 5) * .35) * .55 * g, t)
    elif k == 'thunder': x = tt(2.6); add((bp(noise(len(x)), 1500, 6000) * np.exp(-x * 9) * .5 + lp(noise(len(x)), 120) * 2.2 * np.exp(-x * 1.3) * (1 + .6 * np.sin(2 * np.pi * 3 * x))) * .5 * g, t)
    elif k == 'rumble': L = 2.2; x = tt(L); env = np.clip(np.minimum(x / .3, (L - x) / .6), 0, 1); add((lp(noise(len(x)), 90) * 2.5 + bp(noise(len(x)), 800, 3000) * .15 * (np.sin(2 * np.pi * 11 * x) > .3)) * env * .45 * g, t)
    elif k == 'stream': L = 3.0; x = tt(L); add(bp(noise(len(x)), 700, 4000) * (1 + .3 * np.sin(2 * np.pi * 5 * x)) * np.clip(np.minimum(x / .4, (L - x) / .8), 0, 1) * .14 * g, t)
    elif k == 'clink': x = tt(.6); add((np.sin(2 * np.pi * 2650 * x) + .6 * np.sin(2 * np.pi * 4130 * x) + .3 * np.sin(2 * np.pi * 6900 * x)) * np.exp(-x * 9) * .16 * g, t)
    elif k == 'hum': x = tt(.8); f = 330 + 40 * np.sin(2 * np.pi * 5 * x) - 60 * x; add((np.sin(2 * np.pi * np.cumsum(f) / sr) + .3 * np.sin(4 * np.pi * np.cumsum(f) / sr)) * np.hanning(len(x)) * .09 * g, t)
    else: print('unknown sfx', k)
for k, t, g in json.load(open(EP + 'sfx.json')): ev(k, t, g)
# voice on top; effects ducked hard under narration (voice clearly louder)
v, vsr = sf.read(EP + 'vo.wav'); vi = np.interp(np.arange(int(len(v) * sr / vsr)) / sr, np.arange(len(v)) / vsr, v); vi /= np.abs(vi).max()
env = np.zeros(n); e = lp(np.abs(vi), 6); env[:len(e)] = np.clip(e[:n] / (np.percentile(e, 95) + 1e-9), 0, 1)
mix *= .5 * (1 - .5 * env); add(vi * .95, 0)
sf.write(EP + 'mix.wav', np.tanh(mix * 1.05) * .9, sr); print(round(D, 2))
