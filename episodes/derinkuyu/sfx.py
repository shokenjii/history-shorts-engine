# Derinkuyu episode sound: voice + sound effects only. NO MUSIC. Effects ducked well under the voice.
import json, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
J = json.load(open('/root/vid/ep/vo.json')); SN = J['sents']; S = lambda i: SN[i]['s']; E = lambda i: SN[i]['e']; D = J['dur'] + .5
sr = 48000; n = int(sr * D); rng = np.random.default_rng(7); mix = np.zeros(n); T = np.arange(n) / sr
bp = lambda x, lo, hi: lfilter(*butter(2, [lo / (sr / 2), hi / (sr / 2)], 'band'), x)
lp = lambda x, f: lfilter(*butter(2, f / (sr / 2)), x)
noise = lambda L: rng.standard_normal(int(L))
def add(sig, t, g=1.0):
    i = int(max(0, t) * sr); sig = sig[:max(0, n - i)]; mix[i:i + len(sig)] += sig * g
def tt(d): return np.arange(int(d * sr)) / sr
win = lambda a, b, f=.4: np.clip(np.minimum((T - a) / f, (b - T) / f), 0, 1)
# ambience: fire crackle + crickets on the surface, cave room-tone underground
cr = np.zeros(n); idx = rng.integers(0, n, 2600); cr[idx] = rng.uniform(-1, 1, 2600); fire = lp(noise(n), 300) * .25 + bp(cr, 1500, 6000) * 3
surf = np.maximum.reduce([win(-1, 3.8), win(S(3), S(3) + 1.8), win(S(10) + .5, S(10) + 2.6)])
mix += fire * surf * .25
mix += np.sin(2 * np.pi * 4200 * T) * (np.sin(2 * np.pi * 18 * T) > .6) * (np.sin(2 * np.pi * .7 * T) > 0) * .02 * surf
cave = lp(noise(n), 160) * .5 + bp(noise(n), 300, 900) * .05; mix += cave * win(3.6, D + 1, .8) * (1 - surf) * .35
# drips in the cave now and then
for t in np.arange(5, D - 1, 2.9) + rng.uniform(0, 1.2, len(np.arange(5, D - 1, 2.9))):
    x = tt(.25); add(np.sin(2 * np.pi * np.cumsum(1400 + 900 * np.exp(-x * 30)) / sr) * np.exp(-x * 22) * .1, t)
# gallops while riders are on screen
hit = lambda: (lambda x: np.sin(2 * np.pi * 90 * x) * np.exp(-x * 40) + bp(noise(len(x)), 200, 1200) * np.exp(-x * 50) * .5)(tt(.12))
for a, b in [(0, 3.9), (S(3) - .2, S(3) + 1.6)]:
    t = a
    while t < b:
        for o in (0, .09, .2): add(hit() * .3, t + o)
        t += .42
def whoosh(t, g=.55): L = int(.5 * sr); add(bp(noise(L), 400, 3000) * np.hanning(L) * g, t - .25)
def neigh(t, g=.12): x = tt(.7); f = 700 + 250 * np.sin(2 * np.pi * 9 * x) - 300 * x; add(np.sin(2 * np.pi * np.cumsum(f) / sr) * np.hanning(len(x)) * g, t)
neigh(1.2, .1)
def ev(k, t, g):
    if k == 'whoosh': whoosh(t, .5 * g)
    elif k == 'thud': x = tt(.25); add((np.sin(2 * np.pi * (110 - 60 * x) * x) * np.exp(-x * 18) + bp(noise(len(x)), 300, 1500) * np.exp(-x * 35) * .4) * .55 * g, t)
    elif k == 'stone': x = tt(.3); add((np.sin(2 * np.pi * (80 - 30 * x) * x) * np.exp(-x * 14) + bp(noise(len(x)), 1200, 5000) * np.exp(-x * 25) * .5) * .6 * g, t)
    elif k == 'pop': x = tt(.12); add(np.sin(2 * np.pi * np.cumsum(500 + 1800 * x) / sr) * np.exp(-x * 30) * .35 * g, t)
    elif k == 'tick': x = tt(.05); add(bp(noise(len(x)), 1500, 6000) * np.exp(-x * 80) * .4 * g, t)
    elif k == 'dig': x = tt(.22); add((bp(noise(len(x)), 500, 3000) * np.exp(-x * 14) * .5 + np.sin(2 * np.pi * 1900 * x) * np.exp(-x * 60) * .15) * g, t)
    elif k == 'ignite': x = tt(.45); add(lp(noise(len(x)), 900) * np.sin(np.pi * np.minimum(1, x / .45)) * np.exp(-x * 3) * .9 * g, t)
    elif k == 'wind': L = 3.0; x = tt(L); add(bp(noise(len(x)), 250, 1400) * (1 + .4 * np.sin(2 * np.pi * .8 * x)) * np.clip(np.minimum(x / .6, (L - x) / .8), 0, 1) * .2 * g, t)
    elif k == 'drip':
        for o in (0, .45, .8, 1.3): x = tt(.25); add(np.sin(2 * np.pi * np.cumsum(1100 + 800 * np.exp(-x * 30)) / sr) * np.exp(-x * 20) * .3 * g, t + o)
    elif k == 'splash': x = tt(.6); add(bp(noise(len(x)), 600, 5000) * np.exp(-x * 6) * .5 * g, t)
    elif k == 'bleat': x = tt(.6); f = 520 + 60 * np.sin(2 * np.pi * 26 * x); ph = np.cumsum(f) / sr; add((np.sin(2 * np.pi * ph) + .5 * np.sin(4 * np.pi * ph) + .3 * np.sin(6 * np.pi * ph)) * np.hanning(len(x)) * .12 * g, t)
    elif k == 'cluck':
        for o in (0, .14, .26, .5): x = tt(.07); add(bp(noise(len(x)), 900, 2500) * np.exp(-x * 40) * .9 * g + np.sin(2 * np.pi * 700 * x) * np.exp(-x * 50) * .2 * g, t + o)
    elif k == 'roll': L = 1.4; x = tt(L); add((lp(noise(len(x)), 220) * 1.3 + np.sin(2 * np.pi * 55 * x) * .3 * (1 + np.sin(2 * np.pi * 7 * x))) * np.clip(np.minimum(x / .15, (L - x) / .2), 0, 1) * .3 * g, t)
    elif k == 'rise': L = 1.4; x = tt(L); add(np.sin(2 * np.pi * np.cumsum(180 + 500 * x / L) / sr) * np.hanning(len(x)) * .12 * g + bp(noise(len(x)), 800, 4000) * np.hanning(len(x)) * .08 * g, t)
    elif k in ('cheer', 'crowd'): L = 2.2 if k == 'cheer' else 2.8; x = tt(L); c = sum(bp(noise(len(x)), 300 + 150 * k2, 1800 + 300 * k2) * (1 + .5 * np.sin(2 * np.pi * (2 + k2) * x)) for k2 in range(4)); add(c * np.clip(np.minimum(x / .2, (L - x) / .8), 0, 1) * (.16 if k == 'cheer' else .1) * g, t)
    elif k == 'boom': x = tt(.9); add((np.sin(2 * np.pi * (70 - 30 * x) * x) * np.exp(-x * 6) + bp(noise(len(x)), 1000, 6000) * np.exp(-x * 5) * .35) * .55 * g, t)
    elif k == 'bubble': x = tt(.08); add(np.sin(2 * np.pi * np.cumsum(400 + 1500 * x / .08) / sr) * np.exp(-x * 40) * .4 * g, t)
    else: print('unknown sfx', k)
for k, t, g in json.load(open('/root/vid/ep/sfx.json')): ev(k, t, g)
# voice on top; effects ducked hard under narration (voice clearly louder)
v, vsr = sf.read('/root/vid/ep/vo.wav'); vi = np.interp(np.arange(int(len(v) * sr / vsr)) / sr, np.arange(len(v)) / vsr, v); vi /= np.abs(vi).max()
env = np.zeros(n); e = lp(np.abs(vi), 6); env[:len(e)] = np.clip(e[:n] / (np.percentile(e, 95) + 1e-9), 0, 1)
mix *= .5 * (1 - .5 * env); add(vi * .95, 0)
sf.write('/root/vid/ep/mix.wav', np.tanh(mix * 1.05) * .9, sr); print(round(D, 2))
