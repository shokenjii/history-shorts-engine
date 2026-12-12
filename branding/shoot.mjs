import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'fs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const v of process.argv.slice(2)) {
  const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
  p.on('pageerror', e => console.log('ERR', v, e.message));
  await p.goto(`http://127.0.0.1:8124/pv/pfp.html?v=${v}`); await p.waitForFunction(() => window.ready, null, { timeout: 90000 });
  const d = await p.evaluate(() => window.renderAt()); fs.writeFileSync(`/tmp/pfp-${v}.png`, Buffer.from(d.split(',')[1], 'base64')); await p.close();
}
await b.close();
