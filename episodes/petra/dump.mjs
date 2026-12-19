import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'fs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); await p.goto('http://127.0.0.1:8123/pv/petra.html?dir=4'); await p.waitForFunction(() => window.ready, null, { timeout: 120000 });
fs.writeFileSync(process.env.HOME + '/vid/ep/sfx.json', JSON.stringify(await p.evaluate(() => window.SFX))); console.log('DUR', await p.evaluate(() => window.DUR)); await b.close();
