import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'fs';
const [,, outDir, fps, dur, ...stills] = process.argv;
fs.mkdirSync(outDir, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log('CON', m.text()));
await p.goto('http://127.0.0.1:8123/pv/'+(process.env.PAGE||'index.html')+''); await p.waitForFunction(() => window.ready, null, { timeout: 60000 });
const times = stills.length ? stills.map(Number) : [...Array(Math.round(dur * fps)).keys()].map(i => i / fps);
const [pi, pn] = (process.env.PART || '0/1').split('/').map(Number);
let i = 0;
for (const t of times) {
  if (i % pn !== pi) { i++; continue; }
  const d = await p.evaluate(t => window.renderAt(t), t);
  fs.writeFileSync(`${outDir}/f${String(i++).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
}
await b.close(); console.log('frames', i);
