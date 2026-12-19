# Petra episode sound: voice + sound effects only. NO MUSIC. Effects ducked well under the voice.
import json, os, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
EP = os.path.expanduser('~/vid/ep/')
J = json.load(open(EP + 'vo.json')); wt_sweep = next(w['s'] for w in J['words'] if w['si'] == 2 and w['w'].lower() == 'sweep'); SN = J['sents']; S = lambda i: SN[i]['s']; E = lambda i: SN[i]['e']; D = J['dur'] + .6
sr = 48000; n = int(sr * D); rng = np.random.default_rng(11); mix = np.zeros(n); T = np.arange(n) / sr
bp = lambda x, lo, hi: lfilter(*butter(2, [lo / (sr / 2), hi / (sr / 2)], 'band'), x)
lp = lambda x, f: lfilter(*butter(2, f / (sr / 2)), x)
hp = lambda x, f: lfilter(*butter(2, f / (sr / 2), 'high'), x)
noise = lambda L: rng.standard_normal(int(L))
def add(sig, t, g=1.0):
    i = int(max(0, t) * sr); sig = sig[:max(0, n - i)]; mix[i:i + len(sig)] += sig * g
def tt(d): return np.arange(int(d * sr)) / sr
win = lambda a, b, f=.4: np.clip(np.minimum((T - a) / f, (b - T) / f), 0, 1)
# ambience: desert night wind always; rain during the storm and the cistern rain; night crickets when dry
rain = np.clip(win(S(2) - .2, wt_sweep + .8, .5) + win(S(6) - .3, E(6) + .5, .5), 0, 1)
mix += bp(noise(n), 200, 900) * (1 + .5 * np.sin(2 * np.pi * .11 * T)) * .045
mix += (hp(noise(n), 2500) * .05 + lp(noise(n), 500) * .022) * rain
cr = np.sin(2 * np.pi * 4100 * T) * (np.sin(2 * np.pi * 15 * T) > .6) * (np.sin(2 * np.pi * .5 * T) > 0) * .014; mix += cr * (1 - rain)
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
    elif k == 'gun': x = tt(1.2); add((bp(noise(len(x)), 300, 6000) * np.exp(-x * 30) * 1.2 + lp(noise(len(x)), 200) * 2 * np.exp(-x * 6) + bp(noise(len(x)), 500, 2000) * .25 * np.exp(-x * 2.5) * (x > .25)) * .6 * g, t)
    elif k == 'flood': L = 3.4; x = tt(L); env = np.clip(np.minimum(x / .5, (L - x) / 1.0), 0, 1); add((lp(noise(len(x)), 300) * 2.2 + bp(noise(len(x)), 600, 4000) * .5 * (1 + .4 * np.sin(2 * np.pi * 6 * x))) * env * .32 * g, t)
    elif k == 'camel': x = tt(.9); f = 120 + 30 * np.sin(2 * np.pi * 3 * x); add((np.sign(np.sin(2 * np.pi * np.cumsum(f) / sr)) * .3 + bp(noise(len(x)), 200, 900) * .6) * np.hanning(len(x)) * .12 * g, t)
    elif k == 'bells':
        for o in (0, .35, .7, 1.05): x = tt(.5); add((np.sin(2 * np.pi * 1320 * x) + .5 * np.sin(2 * np.pi * 2210 * x)) * np.exp(-x * 7) * .07 * g, t + o)
    elif k == 'coin': x = tt(.35); add((np.sin(2 * np.pi * 3200 * x) + .7 * np.sin(2 * np.pi * 4800 * x)) * np.exp(-x * 14) * .1 * g, t)
    elif k == 'horn': L = 1.3; x = tt(L); add((np.sin(2 * np.pi * 220 * x) + .5 * np.sin(2 * np.pi * 440 * x) + .25 * np.sin(2 * np.pi * 660 * x)) * np.clip(np.minimum(x / .1, (L - x) / .4), 0, 1) * .09 * g, t)
    elif k == 'hooves':
        for o in np.arange(0, 2.0, .16): x = tt(.08); add(bp(noise(len(x)), 150, 900) * np.exp(-x * 50) * .35 * g, t + o + rng.uniform(0, .04))
    elif k == 'wave': L = 2.5; x = tt(L); add(bp(noise(len(x)), 300, 2500) * np.sin(np.pi * x / L) ** 2 * .22 * g, t)
    elif k == 'steps':
        for o in np.arange(0, 2.2, .3): x = tt(.1); add(bp(noise(len(x)), 300, 2500) * np.exp(-x * 40) * .3 * g, t + o)
    elif k == 'click': x = tt(.15); add(bp(noise(len(x)), 1500, 6000) * np.exp(-x * 60) * .5 * g, t); add(bp(noise(len(x)), 800, 4000) * np.exp(-x * 60) * .4 * g, t + .12)
    else: print('unknown sfx', k)
for k, t, g in json.load(open(EP + 'sfx.json')): ev(k, t, g)
# voice on top; effects ducked hard under narration (voice clearly louder)
v, vsr = sf.read(EP + 'vo.wav'); vi = np.interp(np.arange(int(len(v) * sr / vsr)) / sr, np.arange(len(v)) / vsr, v); vi /= np.abs(vi).max()
env = np.zeros(n); e = lp(np.abs(vi), 6); env[:len(e)] = np.clip(e[:n] / (np.percentile(e, 95) + 1e-9), 0, 1)
mix *= .5 * (1 - .5 * env); add(vi * .95, 0)
sf.write(EP + 'mix.wav', np.tanh(mix * 1.05) * .9, sr); print(round(D, 2))
