# Splice the episode script into the engine page and stage files under ~/vid (served on :8123).
import os, shutil
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); V = os.path.expanduser('~/vid')
os.makedirs(V + '/pv', exist_ok=True); os.makedirs(V + '/ep', exist_ok=True)
h = open(R + '/episodes/venice-preview/pv2.html').read().split('\n'); s = open(R + '/episodes/machu-picchu/machu.js').read()
a = next(i for i, l in enumerate(h) if l.startswith("// ================= PREVIEW v2")); b = next(i for i, l in enumerate(h) if l.startswith("window.ready = true;"))
open(V + '/pv/machu.html', 'w').write('\n'.join(h[:a] + [s] + h[b + 1:]))
for f in ('vo.json', 'vo.wav'): shutil.copy(R + '/episodes/machu-picchu/' + f, V + '/ep/' + f)
if not os.path.exists(V + '/node_modules'): os.symlink(R + '/node_modules', V + '/node_modules')
