import sys, numpy as np, soundfile as sf
def stats(path):
    a, sr = sf.read(path)
    if a.ndim > 1: a = a.mean(1)
    if sr != 16000:
        a = np.interp(np.arange(int(len(a)*16000/sr))/16000, np.arange(len(a))/sr, a); sr = 16000
    fr, hop = 640, 160; f0s = []; en = []
    for i in range(0, len(a)-fr, hop):
        x = a[i:i+fr] * np.hanning(fr); e = np.sqrt((x**2).mean()); en.append(e)
        if e < 0.02: continue
        c = np.correlate(x, x, 'full')[fr-1:]; lo, hi = sr//400, sr//70
        k = lo + np.argmax(c[lo:hi])
        if c[k] > 0.4*c[0]: f0s.append(sr/k)
    f0s = np.array(f0s); en = np.array(en)
    # syllable-ish rate: peaks in smoothed energy
    s = np.convolve(en, np.ones(5)/5, 'same'); thr = np.percentile(s, 60)
    peaks = ((s[1:-1] > s[:-2]) & (s[1:-1] > s[2:]) & (s[1:-1] > thr)).sum()
    voiced = (s > 0.02).mean() * len(a)/sr
    return np.median(f0s), np.percentile(f0s,90)-np.percentile(f0s,10), peaks/(len(a)/sr), voiced/(len(a)/sr)
for p in sys.argv[1:]:
    m, r, rate, vf = stats(p); print(f"{p.split('/')[-1]:28s} F0 {m:6.1f}Hz  range {r:5.1f}  peaks/s {rate:4.2f}  voiced {vf:.2f}")
