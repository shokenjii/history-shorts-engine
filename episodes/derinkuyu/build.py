# Splice the episode script into the engine page and stage files under /root/vid (served on :8123).
import shutil
h = open('/root/hse/episodes/venice-preview/pv2.html').read().split('\n'); s = open('/root/hse/episodes/derinkuyu/derinkuyu.js').read()
a = next(i for i, l in enumerate(h) if l.startswith("// ================= PREVIEW v2")); b = next(i for i, l in enumerate(h) if l.startswith("window.ready = true;"))
open('/root/vid/pv/derinkuyu.html', 'w').write('\n'.join(h[:a] + [s] + h[b + 1:]))
shutil.copy('/root/hse/episodes/derinkuyu/vo.json', '/root/vid/ep/vo.json'); shutil.copy('/root/hse/episodes/derinkuyu/vo.wav', '/root/vid/ep/vo.wav')
