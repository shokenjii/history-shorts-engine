import numpy as np, soundfile as sf, sys
from scipy.signal import butter, lfilter
sr=48000; D=5.0; n=int(sr*D); rng=np.random.default_rng(3); mix=np.zeros(n)
def bp(x,lo,hi): b,a=butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return lfilter(b,a,x)
def lp(x,f): b,a=butter(2,f/(sr/2)); return lfilter(b,a,x)
def add(sig,t,g=1.0):
    i=int(t*sr); sig=sig[:n-i]; mix[i:i+len(sig)]+=sig*g
# fire bed: rumble + crackles
bed=lp(rng.standard_normal(n),300)*0.25
cr=np.zeros(n); idx=rng.integers(0,n,900); cr[idx]=rng.uniform(-1,1,900); cr=bp(cr,1500,6000)*3
env=np.ones(n); env[int(3.0*sr):]=np.linspace(1,0.35,n-int(3.0*sr))  # quieter in swamp
mix+= (bed+cr)*env*0.35
# boom at start
tt=np.arange(int(1.2*sr))/sr; add(np.sin(2*np.pi*(55-20*tt)*tt)*np.exp(-tt*3)*0.9,0.0)
# whooshes at cuts
for c in (1.5,3.0):
    L=int(0.5*sr); w=bp(rng.standard_normal(L),400,3000)*np.hanning(L)*0.6; add(w,c-0.3)
# gallop in shot 1 and drone shot
gal=np.zeros(int(0.12*sr)); g_t=np.arange(len(gal))/sr; hit=np.sin(2*np.pi*90*g_t)*np.exp(-g_t*40)+bp(rng.standard_normal(len(gal)),200,1200)*np.exp(-g_t*50)*0.5
t=0.1
while t<2.9:
    for o in (0,0.09,0.2): add(hit*0.35,t+o)
    t+=0.42
# squelch when horse hits mud (~4.1s)
L=int(0.6*sr); tt=np.arange(L)/sr; sq=bp(rng.standard_normal(L),150,700)*np.exp(-tt*5)*np.sin(2*np.pi*6*tt)**2; add(sq*1.2,4.05)
# horse neigh-ish whinny
L=int(0.7*sr); tt=np.arange(L)/sr; f=700+250*np.sin(2*np.pi*9*tt)-300*tt; ne=np.sin(2*np.pi*np.cumsum(f)/sr)*np.hanning(L)*0.15; add(ne,4.25)
# voice
v,vsr=sf.read(sys.argv[1]); 
import math
vi=np.interp(np.arange(int(len(v)*sr/vsr))/sr, np.arange(len(v))/vsr, v); add(vi/np.max(np.abs(vi))*0.9,0.25)
mix=np.tanh(mix*1.1)*0.9
sf.write(sys.argv[2],mix,sr)
