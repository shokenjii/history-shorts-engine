# Venice full episode sound: voice + sound effects only. NO MUSIC.
import json, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
J = json.load(open('/root/vid/ep/vo.json')); WD = J['words']; ws = lambda i: WD[i]['s'] - .06
CUTS = [0, ws(8), ws(13), ws(23), ws(30)]; T4 = J['sents'][4]['s'] - .15; D = J['dur'] + .5
sr = 48000; n = int(sr * D); rng = np.random.default_rng(5); mix = np.zeros(n); T = np.arange(n) / sr
bp = lambda x, lo, hi: lfilter(*butter(2, [lo / (sr / 2), hi / (sr / 2)], 'band'), x)
lp = lambda x, f: lfilter(*butter(2, f / (sr / 2)), x)
noise = lambda L: rng.standard_normal(int(L))
def add(sig, t, g=1.0):
    i = int(t * sr); sig = sig[:max(0, n - i)]; mix[i:i + len(sig)] += sig * g
def tt(d): return np.arange(int(d * sr)) / sr
# ambience: fire crackle in the village, then night swamp (crickets + soft water)
cr = np.zeros(n); idx = rng.integers(0, n, 2600); cr[idx] = rng.uniform(-1, 1, 2600); fire = lp(noise(n), 300) * .25 + bp(cr, 1500, 6000) * 3
mix += fire * np.clip((CUTS[2] + .3 - T) / .6, .12, 1) * .28
crick = np.sin(2 * np.pi * 4200 * T) * (np.sin(2 * np.pi * 18 * T) > .6) * (np.sin(2 * np.pi * .7 * T) > 0) * .025; mix += crick * (T > CUTS[2])
mix += lp(noise(n), 500) * (.5 + .5 * np.sin(2 * np.pi * .3 * T)) * .05 * (T > CUTS[2])
# preview section: whooshes, gallops, squelch, whinny, groan, hammer
def whoosh(t, g=.55): L = int(.5 * sr); add(bp(noise(L), 400, 3000) * np.hanning(L) * g, t)
for c in [CUTS[1] - .1, CUTS[2] + .1, CUTS[3] - .1, CUTS[4] - .4]: whoosh(c)
hit = lambda: (lambda x: np.sin(2 * np.pi * 90 * x) * np.exp(-x * 40) + bp(noise(len(x)), 200, 1200) * np.exp(-x * 50) * .5)(tt(.12))
t = .1
while t < CUTS[2] + 1.1:
    for o in (0, .09, .2): add(hit() * .3, t + o)
    t += .42
x = tt(.7); sq = bp(noise(len(x)), 150, 700) * np.exp(-x * 4) * np.sin(2 * np.pi * 6 * x) ** 2
add(sq * 1.4, CUTS[2] + .58); add(sq * 1.2, CUTS[3] + .3)
def neigh(t, g=.12): x = tt(.7); f = 700 + 250 * np.sin(2 * np.pi * 9 * x) - 300 * x; add(np.sin(2 * np.pi * np.cumsum(f) / sr) * np.hanning(len(x)) * g, t)
neigh(CUTS[2] + 1.0)
x = tt(1.4); add(np.sin(2 * np.pi * np.cumsum(60 - 15 * x) / sr) * np.hanning(len(x)) * .35, CUTS[3] + .4)
t = CUTS[4] + .45
while t < T4 - .2:
    x = tt(.15); add((np.sin(2 * np.pi * 180 * x) + .6 * bp(noise(len(x)), 800, 4000)) * np.exp(-x * 30) * .5, t); t += .42
# scheduled events from the scene
def ev(k, t, g):
    if k == 'whoosh': whoosh(t, .5 * g)
    elif k == 'thud': x = tt(.25); add((np.sin(2 * np.pi * (110 - 60 * x) * x) * np.exp(-x * 18) + bp(noise(len(x)), 300, 1500) * np.exp(-x * 35) * .4) * .55 * g, t)
    elif k == 'stone': x = tt(.3); add((np.sin(2 * np.pi * (80 - 30 * x) * x) * np.exp(-x * 14) + bp(noise(len(x)), 1200, 5000) * np.exp(-x * 25) * .5) * .6 * g, t)
    elif k == 'build': [ev('thud', t + o, g * .8) for o in (0, .12, .24)]
    elif k == 'pop': x = tt(.12); add(np.sin(2 * np.pi * np.cumsum(500 + 1800 * x) / sr) * np.exp(-x * 30) * .35 * g, t)
    elif k == 'tick': x = tt(.05); add(bp(noise(len(x)), 1500, 6000) * np.exp(-x * 80) * .4 * g, t)
    elif k == 'slurp': x = tt(.5); add(bp(noise(len(x)), 300, 1200) * np.sin(2 * np.pi * 7 * x) ** 2 * np.hanning(len(x)) * .5 * g, t)
    elif k == 'spit': x = tt(.35); add(bp(noise(len(x)), 1500, 7000) * np.exp(-x * 9) * .8 * g, t); x = tt(.3); add(np.sin(2 * np.pi * np.cumsum(260 - 120 * x) / sr) * np.hanning(len(x)) * .25 * g, t + .1)
    elif k == 'dig': x = tt(.22); add(bp(noise(len(x)), 500, 3000) * np.exp(-x * 14) * .5 * g, t)
    elif k == 'pour': x = tt(1.2); add(bp(noise(len(x)), 2500, 8000) * np.hanning(len(x)) * .25 * g, t)
    elif k == 'rain': L = 4.2; x = tt(L); r = np.zeros(len(x)); r[rng.integers(0, len(x), 3000)] = rng.uniform(-1, 1, 3000); add((bp(noise(len(x)), 3000, 9000) * .25 + bp(r, 2000, 8000) * 2) * np.clip(np.minimum(x / .4, (L - x) / .5), 0, 1) * .5 * g, t)
    elif k == 'cheer': L = 2.2; x = tt(L); c = sum(bp(noise(len(x)), 300 + 150 * k2, 1800 + 300 * k2) * (1 + .5 * np.sin(2 * np.pi * (2 + k2) * x)) for k2 in range(4)); add(c * np.clip(np.minimum(x / .2, (L - x) / .8), 0, 1) * .3 * g, t)
    elif k == 'boom': x = tt(.9); add((np.sin(2 * np.pi * (70 - 30 * x) * x) * np.exp(-x * 6) + bp(noise(len(x)), 1000, 6000) * np.exp(-x * 5) * .35) * .55 * g, t); x = tt(.5); add(bp(noise(len(x)), 2000, 6000) * np.hanning(len(x)) * .12 * g, t - .5)
    elif k == 'bubble': x = tt(.08); add(np.sin(2 * np.pi * np.cumsum(400 + 1500 * x / .08) / sr) * np.exp(-x * 40) * .4 * g, t)
    elif k == 'neigh': neigh(t, .14 * g)
for k, t, g in json.load(open('/root/vid/ep/sfx.json')): ev(k, t, g)
# voice on top, effects ducked
v, vsr = sf.read('/root/vid/ep/vo.wav'); vi = np.interp(np.arange(int(len(v) * sr / vsr)) / sr, np.arange(len(v)) / vsr, v); vi /= np.abs(vi).max()
mix *= .62; add(vi * .95, 0)
sf.write('/root/vid/ep/mix.wav', np.tanh(mix * 1.05) * .9, sr); print(round(D, 2))
