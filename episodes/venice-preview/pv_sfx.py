import json, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
J = json.load(open('/root/vid/pv/preview_vo.json')); WD = J['words']; ws = lambda i: WD[i]['s'] - .06
CUTS = [0, ws(8), ws(13), ws(23), ws(30), J['dur'] + .6]; D = CUTS[5]
sr = 48000; n = int(sr * D); rng = np.random.default_rng(5); mix = np.zeros(n)
bp = lambda x, lo, hi: lfilter(*butter(2, [lo / (sr / 2), hi / (sr / 2)], 'band'), x)
lp = lambda x, f: lfilter(*butter(2, f / (sr / 2)), x)
def add(sig, t, g=1.0):
    i = int(t * sr); sig = sig[:max(0, n - i)]; mix[i:i + len(sig)] += sig * g
T = np.arange(n) / sr
# fire bed (village shots), night swamp ambience (frogs/crickets) after
cr = np.zeros(n); idx = rng.integers(0, n, 1400); cr[idx] = rng.uniform(-1, 1, 1400); fire = lp(rng.standard_normal(n), 300) * .25 + bp(cr, 1500, 6000) * 3
env = np.clip((CUTS[2] + .3 - T) / .6, .15, 1); mix += fire * env * .3
crick = np.sin(2 * np.pi * 4200 * T) * (np.sin(2 * np.pi * 18 * T) > .6) * (np.sin(2 * np.pi * .7 * T) > 0) * .03; mix += crick * (T > CUTS[2])
# soft drum pulse music bed
beat = .5
for t in np.arange(0, D, beat):
    tt = np.arange(int(.4 * sr)) / sr; add(np.sin(2 * np.pi * (70 - 25 * tt) * tt) * np.exp(-tt * 9) * .35, t)
    if int(t / beat) % 2: add(bp(rng.standard_normal(int(.08 * sr)), 2000, 8000) * np.exp(-np.arange(int(.08 * sr)) / sr * 60) * .08, t)
# whooshes at cuts
for c in [CUTS[1] - .1, CUTS[2] + .1, CUTS[3] - .1, CUTS[4] - .4, D - 1.8]: L = int(.5 * sr); add(bp(rng.standard_normal(L), 400, 3000) * np.hanning(L) * .55, c)
# gallops
hit = lambda: (lambda tt: np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 40) + bp(rng.standard_normal(len(tt)), 200, 1200) * np.exp(-tt * 50) * .5)(np.arange(int(.12 * sr)) / sr)
t = .1
while t < CUTS[2] + 1.1:
    for o in (0, .09, .2): add(hit() * .3, t + o)
    t += .42
# squelch (horse into mud) + whinny, house sinking groan
L = int(.7 * sr); tt = np.arange(L) / sr; sq = bp(rng.standard_normal(L), 150, 700) * np.exp(-tt * 4) * np.sin(2 * np.pi * 6 * tt) ** 2
add(sq * 1.4, CUTS[2] + .58); add(sq * 1.2, CUTS[3] + .3)
L = int(.7 * sr); tt = np.arange(L) / sr; f = 700 + 250 * np.sin(2 * np.pi * 9 * tt) - 300 * tt; add(np.sin(2 * np.pi * np.cumsum(f) / sr) * np.hanning(L) * .12, CUTS[2] + 1.0)
L = int(1.4 * sr); tt = np.arange(L) / sr; add(np.sin(2 * np.pi * np.cumsum(60 - 15 * tt) / sr) * np.hanning(L) * .35, CUTS[3] + .4)
# hammer hits
t = CUTS[4] + .45
while t < D - .3:
    L = int(.15 * sr); tt = np.arange(L) / sr; add((np.sin(2 * np.pi * 180 * tt) + .6 * bp(rng.standard_normal(L), 800, 4000)) * np.exp(-tt * 30) * .5, t); t += .42
# voice on top, ducking bed
v, vsr = sf.read('/root/vid/pv/preview_vo.wav'); vi = np.interp(np.arange(int(len(v) * sr / vsr)) / sr, np.arange(len(v)) / vsr, v); vi /= np.abs(vi).max()
mix *= .7; add(vi * .95, 0)
sf.write('/tmp/pv_mix.wav', np.tanh(mix * 1.05) * .9, sr); print(round(D, 2))
