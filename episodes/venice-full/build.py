h = open('/root/vid/pv/pv2.html').read().split('\n'); s = open('/root/vid/ep/venice.js').read()
a = next(i for i, l in enumerate(h) if l.startswith("// ================= PREVIEW v2")); b = next(i for i, l in enumerate(h) if l.startswith("window.ready = true;"))
open('/root/vid/pv/venice.html', 'w').write('\n'.join(h[:a] + [s] + h[b + 1:]))
