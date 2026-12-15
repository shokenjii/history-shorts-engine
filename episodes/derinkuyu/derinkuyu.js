
// ================= DERINKUYU: the underground city (episode 2) =================
// Spliced into the engine page (episodes/venice-preview/pv2.html) by build.py, replacing its PREVIEW section.
const VO = await (await fetch('/ep/vo.json')).json(), WD = VO.words, DUR = VO.dur + .5;
const S = i => VO.sents[i].s, E = i => VO.sents[i].e;
const wt = (si, w) => { const x = WD.find(o => o.si === si && o.w.toLowerCase().replace(/[^a-z0-9']/g, '') === w); if (!x) console.log('WT MISS', si, w); return x ? x.s : S(si); };
const FZ = FACE_Z, cl01 = k => Math.min(1, Math.max(0, k));
const easeB = k => { const c = 1.7; k = cl01(k); return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const SFX = []; const sfx = (k, t, v = 1) => SFX.push([k, +t.toFixed(3), v]); window.SFX = SFX;
const G0 = () => { const g = new THREE.Group(); scene.add(g); return g; };
function bx(w, h, d, mat, parent, x, y, z) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(.05, h / 3, w / 3)), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
const yaw = (o, a) => o.rotation.y = a;
const glowM = c => new THREE.MeshBasicMaterial({ color: new THREE.Color(...c) });

// ---------------- surface world ----------------
village(false);
addFire(-2.6, 3.35, -6.6, 1.0); const raidFire = fires[fires.length - 1];
const fill = new THREE.DirectionalLight(0xc8d4ff, 0); fill.position.set(0, 2, FZ + 30); fill.target.position.set(0, -8, FZ); scene.add(fill, fill.target);
const lantern = new THREE.PointLight(0xffb060, 0, 7, 1.3); scene.add(lantern);
// front row of houses right on the cut edge
const HZ = FZ - 2.2;
house(-5, HZ, 3.2, 2.0, 2.5, { wins: [[.8, 1.6]], dx: -.7 });
house(0.4, HZ, 3.0, 2.0, 2.3, { wins: [[.7, 1.5]] });
house(5.4, HZ, 3.0, 2.0, 2.7, { wins: [[-.6, 1.7], [.7, 1.7]], dx: .1 });
house(-10.6, HZ, 2.8, 2.0, 2.4, { wins: [[.6, 1.5]] });
pot(-2.6, FZ - .6); pot(-2.3, FZ - .4, .8); hay(8.2, FZ - 1.4); pot(3.0, FZ - .5, .9);
// entrance hatch for raiders (right) — dark opening + frame
{ const h = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.3), new THREE.MeshBasicMaterial({ color: 0x120a06 })); h.rotation.x = -Math.PI / 2; h.position.set(10.4, .012, FZ - .65); scene.add(h);
  [[-.5, 0], [.5, 0]].forEach(([dx]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(.1, .12, 1.4), toon({ color: 0x7a4e26 })); b.position.set(10.4 + dx, .06, FZ - .65); scene.add(b); }); }

// ---------------- the cut face: dug rooms are holes cut into a canvas texture ----------------
const RMS = {}; const RL = [];
function room(id, x, y, w, h, t0, dur, dir = 'c', o = {}) { const r = { id, x, y, w, h, t0, dur, dir, ...o }; RMS[id] = r; RL.push(r); return r; }
const dug = (r, t) => r.t0 <= -50 ? 1 : (r.f0 || 0) + (1 - (r.f0 || 0)) * cl01((t - r.t0) / r.dur);
// level 1-3 (main story)
room('entry', -6.25, -.7, .75, 1.5, -99, 1);
const cellar = room('cellar', -5, -2.3, 3.4, 1.9, wt(2, 'dig') - .1, 1.1, 'l', { f0: .3, f1t: [S(1) + .4, S(2) - .2, .55] });
room('basement', -10.6, -2.3, 2.8, 1.9, -99, 1);
room('shaft2', -6.05, -3.6, .7, .9, wt(3, 'digging') - .3, .35, 'd');
room('deeper', -4.6, -5.0, 4.2, 1.9, wt(3, 'digging'), 1.1, 'l');
const NB = wt(4, 'neighbours');
room('r2', 0.4, -2.3, 3.2, 1.9, NB + .1, 1.0, 'c'); room('r3', 5.4, -2.3, 3.2, 1.9, NB + .3, 1.0, 'c');
room('r5', 1.7, -5.0, 4.4, 1.9, NB + .6, 1.0, 'c'); room('shaft25', 1.2, -3.6, .7, .9, NB + 1.2, .4, 'd');
const JN = wt(4, 'join');
room('t12', -2.25, -2.75, 2.3, .95, JN - .2, .7, 'l'); room('t23', 2.9, -2.75, 2.0, .95, JN, .7, 'l'); room('t45', -1.5, -5.35, 2.2, .95, JN + .25, .7, 'r');
const AIR = wt(6, 'cut');
room('air1', -1.9, -2.45, .4, 4.9, AIR, .9, 'u'); room('air2', 3.3, -2.05, .4, 4.1, AIR + .25, .9, 'u');
const WELL = wt(7, 'shaft');
room('well', 6.6, -6.4, .55, 6.3, WELL, 1.6, 'd'); room('pool', 6.6, -9.45, 1.5, .7, wt(7, 'groundwater'), .5, 'c');
room('vent', 0.9, -.65, .35, 1.4, S(8) + .2, .5, 'u');
const BEL = S(9) + .05;
room('r7', 4.0, -7.6, 4.4, 2.0, BEL, .8, 'c'); room('shaft57', 2.6, -6.27, .7, .75, BEL + .2, .3, 'd');
room('r6', -3.1, -7.6, 5.4, 2.2, BEL + .35, .9, 'c'); room('t67', 1.1, -8.05, 1.6, .95, BEL + .5, .5, 'r');
room('ramp', 10.4, -1.25, .9, 2.6, -99, 1); room('passage', 8.6, -2.65, 3.4, 1.2, -99, 1);
const BRK = wt(14, 'knocked') + .84;
room('break', -7.95, -2.75, 2.6, 1.0, BRK, .25, 'r');
// deep levels (revealed in the "eighteen floors" pull-back)
const REV = wt(12, 'eighteen') - .1, DEEP = [];
room('dshaft', -3.6, -9.6, .6, 1.9, REV - .3, .3, 'd');
for (let k = 0; k < 15; k++) { const y = -11 - k * 1.62, n = 3 + (k % 2); let x = -12.2 + rnd() * .8; const tb = REV + .15 + k * .2;
  for (let i = 0; i < n; i++) { const w = 2.2 + rnd() * 2.6; if (x + w > 12.4) break; const r = room('d' + k + '_' + i, x + w / 2, y, w, 1.2, tb + i * .04, .3, 'c', { deep: true, lv: k }); DEEP.push(r);
    const gap = .9 + rnd() * 1.2; if (i < n - 1 && x + w + gap < 12) room('dt' + k + '_' + i, x + w + gap / 2, y - .3, gap + .3, .6, tb + i * .04 + .1, .2, 'l', { deep: true, lv: k }); x += w + gap; }
  room('ds' + k, -9 + ((k * 7.3) % 18), y + .81, .5, .45, tb, .2, 'd', { deep: true, lv: k }); }
// face canvases
const tuffBase = (g, w, h, P) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, P.top); gr.addColorStop(1, P.bot); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const y0 = rnd() * h; g.strokeStyle = `rgba(${rnd() < .5 ? '255,236,206' : '150,96,60'},${.18 + rnd() * .2})`; g.lineWidth = 4 + rnd() * 14; g.beginPath(); for (let x = 0; x <= w; x += 40) g.lineTo(x, y0 + Math.sin(x * .004 + i) * 18 + Math.sin(x * .013 + i * 2) * 6); g.stroke(); }
  for (let i = 0; i < w * h / 9000; i++) { g.fillStyle = ['rgba(120,80,50,.35)', 'rgba(255,240,220,.35)', 'rgba(90,60,40,.3)'][i % 3]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 5, 0, 7); g.fill(); }
  for (let i = 0; i < w * h / 60000; i++) { const x = rnd() * w, y = rnd() * h, r = 8 + rnd() * 16; g.fillStyle = ['#c9a27a', '#b88f68', '#dcbc94'][i % 3]; g.beginPath(); g.ellipse(x, y, r * 1.4, r, rnd() * 3, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
};
function makeFace(x0, x1, y0, y1, ppu, P) {
  const cw = Math.round((x1 - x0) * ppu), ch = Math.round((y0 - y1) * ppu);
  const base = document.createElement('canvas'); base.width = cw; base.height = ch; const bg = base.getContext('2d'); tuffBase(bg, cw, ch, P);
  if (P.edge) { bg.fillStyle = '#7a5a3a'; bg.fillRect(0, 0, cw, 10); bg.strokeStyle = INK; bg.lineWidth = 8; bg.beginPath(); bg.moveTo(0, 4); bg.lineTo(cw, 4); bg.stroke(); }
  const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y0 - y1), toon({ map: t, transparent: true, alphaTest: .5 }));
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, FZ); m.receiveShadow = true; scene.add(m);
  return { x0, y0, ppu, base, c, g, t, key: '' };
}
const FACES = [makeFace(-14, 14, 0, -10, 100, { top: '#e2c49a', bot: '#c99a6c', edge: true }), makeFace(-14, 14, -10, -36, 40, { top: '#c99a6c', bot: '#9a6a44' })];
// side flanks so wide shots never see past the cut
[[-27, 26], [27, 26]].forEach(([x, w]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 36), toon({ color: 0xc09060 })); m.position.set(x, -18, FZ); scene.add(m); });
function rectOf(r, f) { let { x, y, w, h } = r;
  if (r.dir === 'l') { x = x - w / 2 + w * f / 2; w *= f; } else if (r.dir === 'r') { x = x + w / 2 - w * f / 2; w *= f; }
  else if (r.dir === 'd') { y = y + h / 2 - h * f / 2; h *= f; } else if (r.dir === 'u') { y = y - h / 2 + h * f / 2; h *= f; } else { w *= f; h *= f; }
  return [x, y, w, h]; }
function cutAt(r, t) { let f = dug(r, t); if (r.f1t && t < r.t0) { const [a, b, v] = r.f1t; f = lerp(r.f0, v, ease(cl01((t - a) / (b - a)))); } if (r.f1t && t >= r.t0) f = lerp(r.f1t[2], 1, cl01((t - r.t0) / r.dur)); return f; }
function drawFaces(t) {
  for (const F of FACES) {
    const fs = RL.map(r => Math.round(cutAt(r, t) * 40)), key = fs.join(','); if (key === F.key) continue; F.key = key;
    const g = F.g, p = F.ppu; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, F.c.width, F.c.height); g.drawImage(F.base, 0, 0);
    const rr = RL.map((r, i) => fs[i] > 0 ? rectOf(r, fs[i] / 40) : null).map(a => a && [(a[0] - a[2] / 2 - F.x0) * p, (F.y0 - (a[1] + a[3] / 2)) * p, a[2] * p, a[3] * p]);
    const path = a => { g.beginPath(); g.roundRect(a[0], a[1], a[2], a[3], Math.max(1, Math.min(.42 * p, a[2] / 2, a[3] / 2))); };
    g.strokeStyle = '#6a3e1c'; g.lineWidth = .16 * p; rr.forEach(a => { if (a) { path(a); g.stroke(); } });
    g.strokeStyle = INK; g.lineWidth = .06 * p; rr.forEach(a => { if (a) { path(a); g.stroke(); } });
    g.globalCompositeOperation = 'destination-out'; rr.forEach(a => { if (a) { path(a); g.fill(); } }); g.globalCompositeOperation = 'source-over';
    F.t.needsUpdate = true;
  }
}
// interiors behind every hole
const inM = toon({ color: 0xd9904a, side: THREE.BackSide }), flM = toon({ color: 0xb87a40 }), wd = toon({ color: 0x7a4e26 });
const deepM = Array.from({ length: 15 }, (_, k) => toon({ color: 0xd9904a, side: THREE.BackSide, emissive: new THREE.Color(0x6a3008).multiplyScalar(1 - k * .03) }));
const flr = r => r.y - r.h / 2 + .12;
RL.forEach(r => { const d = r.deep ? 1.6 : r.w < .8 ? 1.4 : 2.2, rad = Math.min(.45, r.w / 2.2, r.h / 2.2);
  const b = new THREE.Mesh(new RoundedBoxGeometry(r.w, r.h, d, 3, rad), r.deep ? deepM[r.lv] : inM); b.position.set(r.x, r.y, FZ - d / 2); b.receiveShadow = !r.deep; scene.add(b);
  if (r.w > 1 && r.h > .8 && !r.deep) { const f = new THREE.Mesh(new THREE.BoxGeometry(r.w - .3, .12, d - .1), flM); f.position.set(r.x, r.y - r.h / 2 + .06, FZ - d / 2); f.receiveShadow = true; scene.add(f); }
  if (r.ladder !== false && r.w <= .95 && r.h > .8 && !/air|well|vent/.test(r.id)) { const L = r.h + .5; [-.2, .2].forEach(o => { const s = new THREE.Mesh(new THREE.BoxGeometry(.06, L, .06), wd); s.position.set(r.x + o, r.y - .2, FZ - .55); scene.add(s); });
    for (let k = 0; k < L / .3; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(.4, .045, .045), wd); s.position.set(r.x, r.y - r.h / 2 - .45 + k * .3, FZ - .55); scene.add(s); } } });
// water pool + well rope/bucket
const water = new THREE.Mesh(new THREE.BoxGeometry(1.3, .4, 1.2), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0x3a9ad8, emissive: 0x0a3050 })); water.position.set(6.6, -9.62, FZ - .65); scene.add(water);
const bucket = new THREE.Mesh(new THREE.CylinderGeometry(.13, .1, .2, 12), toon({ color: 0x7a5030 })); scene.add(bucket);
const rope = new THREE.Mesh(new THREE.BoxGeometry(.025, 1, .025), toon({ color: 0xd8c8a0 })); scene.add(rope);
// oil lamps in the main rooms
const LAMPS = ['cellar', 'r2', 'r3', 'deeper', 'r5', 'r6', 'r7'].map((id, i) => { const r = RMS[id], lx = r.x + r.w * .28, ly = r.y + r.h * .12;
  const niche = new THREE.Mesh(new THREE.BoxGeometry(.5, .45, .1), toon({ color: 0x7a4a24 })); niche.position.set(lx, ly - .05, FZ - 2.15); scene.add(niche);
  const fl = new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), glowM([3, 2, .8])); fl.position.set(lx, ly, FZ - 2.05); scene.add(fl);
  const L = new THREE.PointLight(0xffb060, 0, 6.5, 1.4); L.position.set(lx, ly + .1, FZ - 1.3); scene.add(L);
  const on = wt(5, 'lamps') - .55 + i * .14; sfx('ignite', on, .5); return { L, fl, on, ph: rnd() * 9 }; });
const dGlow = DEEP.map(r => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: emberTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(3, 1.9, .9) })); s.position.set(r.x + r.w * .3, r.y + .15, FZ - 1.2); s.scale.setScalar(.55); scene.add(s); return { s, r }; });
// depth ruler
const ruler = new THREE.Mesh(new THREE.BoxGeometry(.18, 1, .1), glowM([2.2, 1.7, .4])); ruler.geometry.translate(0, -.5, 0); ruler.position.set(12.9, 0, FZ + .1); scene.add(ruler);
const ticks = []; for (let k = 0; k <= 17; k++) { const tk = new THREE.Mesh(new THREE.BoxGeometry(.5, .07, .1), glowM([2.2, 1.7, .4])); tk.position.set(12.75, -k * 34.3 / 17, FZ + .1); scene.add(tk); ticks.push(tk); }

// ---------------- props ----------------
function goat3D(s = 1) { const g = new THREE.Group(), w = M(0xf6f2e8), b = M(0x3a2a1a), add = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.scale.set(sx, sy, sz); q.castShadow = true; g.add(q); return q; };
  add(new THREE.CapsuleGeometry(.17, .38, 6, 12), w, 0, .45, 0).rotation.z = Math.PI / 2; add(new THREE.SphereGeometry(.09, 10, 8), M(0xa0603a), -.05, .55, .12, 1.4, 1, .6);
  [[-.18, .1], [.18, .1], [-.18, -.1], [.18, -.1]].forEach(([x, z]) => add(new THREE.CylinderGeometry(.035, .03, .32), w, x, .17, z));
  const hd = new THREE.Group(); hd.position.set(.3, .62, 0); g.add(hd); const hadd = (geo, m, x, y, z) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); hd.add(q); return q; };
  hadd(new THREE.BoxGeometry(.18, .2, .16), w, .06, .04, 0).rotation.z = -.3; [-1, 1].forEach(s => hadd(new THREE.ConeGeometry(.025, .16, 8), M(0xc8b89a), .02, .2, s * .05).rotation.z = .5);
  [-1, 1].forEach(s => hadd(new THREE.SphereGeometry(.02, 6, 6), b, .15, .08, s * .06)); g.userData.head = hd; g.scale.setScalar(s); scene.add(g); return g; }
function chicken3D(s = 1) { const g = new THREE.Group(), add = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.scale.set(sx, sy, sz); q.castShadow = true; g.add(q); return q; };
  add(new THREE.SphereGeometry(.13, 14, 10), M(0xfbfaf4), 0, .2, 0, 1.2, 1, 1); add(new THREE.SphereGeometry(.08, 12, 8), M(0xfbfaf4), .12, .33, 0);
  add(new THREE.SphereGeometry(.035, 8, 6), M(0xe83a2a), .12, .42, 0); add(new THREE.ConeGeometry(.025, .07, 8), M(0xffb020), .21, .32, 0).rotation.z = -Math.PI / 2;
  [-1, 1].forEach(s => add(new THREE.CylinderGeometry(.01, .01, .1), M(0xe8a020), 0, .06, s * .05)); g.scale.setScalar(s); scene.add(g); return g; }
function addPick(p) { const h = G(); h.position.set(0, -.15, 0); p.userData.arms[1].j2.add(h);
  mesh(new THREE.CylinderGeometry(.022, .022, .55), M(0x7a4e26), h, 0, -.02, .22).rotation.x = Math.PI / 2;
  mesh(new THREE.ConeGeometry(.035, .24, 8), M(0x6a6a72), h, 0, .1, .47); mesh(new THREE.ConeGeometry(.035, .24, 8), M(0x6a6a72), h, 0, -.14, .47).rotation.x = Math.PI; return p; }
// food store (cellar)
const FOOD = []; [[-5.9, .9], [-5.5, .75], [-4.4, 1], [-4.0, .8], [-3.8, 1.1]].forEach(([x, s], i) => { const g = G0(); const p = new THREE.Mesh(new THREE.SphereGeometry(.26 * s, 14, 10), potMat); p.scale.y = 1.25; p.position.y = .3 * s; g.add(p);
  const n = new THREE.Mesh(new THREE.CylinderGeometry(.1 * s, .13 * s, .14 * s, 12), potMat); n.position.y = .63 * s; g.add(n); g.position.set(x, flr(cellar), FZ - 1.5 + (i % 2) * .3); FOOD.push({ g, tb: wt(2, 'food') - .5 + i * .1 }); sfx('pop', wt(2, 'food') - .5 + i * .1, .35); });
{ const sack = new THREE.Mesh(new THREE.SphereGeometry(.32, 12, 10), toon({ color: 0xd8c08a })); sack.scale.set(1, .8, .9); const g = G0(); g.add(sack); sack.position.y = .25; g.position.set(-4.8, flr(cellar), FZ - 1.7); FOOD.push({ g, tb: wt(2, 'food') - .15 }); }
// stable (r2)
const goats = [goat3D(.95), goat3D(.8)], chicks = [chicken3D(1.2), chicken3D(1.1), chicken3D(1.15)];
{ const h = new THREE.Mesh(new THREE.CylinderGeometry(.5, .52, .28, 16), hayMat); h.position.set(1.5, flr(RMS.r2) + .14, FZ - 1.6); scene.add(h); }
// kitchen + wine press (r7)
const r7 = RMS.r7, r6 = RMS.r6, r5 = RMS.r5;
addFire(r7.x - 1.2, flr(r7) + .05, FZ - 1.3, .3); const kFire = fires[fires.length - 1];
{ const pt = new THREE.Mesh(new THREE.SphereGeometry(.3, 14, 10, 0, Math.PI * 2, Math.PI * .35, Math.PI * .65), toon({ color: 0x3a3a40 })); pt.position.set(r7.x - 1.2, flr(r7) + .55, FZ - 1.3); scene.add(pt);
  const g = G0(); g.position.set(r7.x + 1.0, flr(r7), FZ - 1.3); bx(1.0, .5, .8, toon({ color: 0x8a5a30 }), g, 0, .25, 0); bx(.12, 1.1, .12, wd, g, -.4, .75, 0); bx(.12, 1.1, .12, wd, g, .4, .75, 0); bx(1.1, .12, .2, wd, g, 0, 1.3, 0);
  const grapes = new THREE.Mesh(new THREE.SphereGeometry(.38, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon({ color: 0x7a2a6a })); grapes.position.y = .5; grapes.scale.y = .5; g.add(grapes);
  [-.2, .25].forEach((dx, i) => { const j = new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 10), potMat); j.scale.y = 1.4; j.position.set(r7.x + 2.0 + dx * .8, flr(r7) + .28, FZ - 1.5 + i * .3); scene.add(j); }); }
// church (r6): arches, altar, candles
{ const ch = toon({ color: 0xc07a40 }), g = G0(); g.position.set(r6.x, 0, FZ - 2.15);
  [-1.8, -.6, .6, 1.8].forEach(dx => { const a = new THREE.Mesh(new THREE.TorusGeometry(.42, .09, 8, 18, Math.PI), ch); a.position.set(dx, flr(r6) + 1.2, .1); g.add(a); bx(.18, 1.2, .18, ch, g, dx - .42, flr(r6) + .6, .1); bx(.18, 1.2, .18, ch, g, dx + .42, flr(r6) + .6, .1); });
  bx(1.0, .55, .5, toon({ color: 0xe8dcc0 }), g, 0, flr(r6) + .28, .5); const cr = toon({ color: 0xe8b84a }); bx(.08, .5, .06, cr, g, 0, flr(r6) + .85, .45); bx(.3, .08, .06, cr, g, 0, flr(r6) + .95, .45);
  [-.35, .35].forEach(dx => { const c = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .2), toon({ color: 0xf4ecd8 })); c.position.set(dx, flr(r6) + .66, .5); g.add(c); const f = new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 6), glowM([3, 2.2, 1])); f.position.set(dx, flr(r6) + .8, .5); g.add(f); }); }
// school (r5): little benches + slate
{ const g = G0(); g.position.set(r5.x, flr(r5), FZ - 1.4); [-.7, .4].forEach(dx => bx(.8, .22, .3, wd, g, dx, .11, .3)); bx(1.0, .7, .06, toon({ color: 0x2a3a34 }), g, 1.3, 1.05, -.6); }
// round stone door at the passage
const door = new THREE.Group(); scene.add(door);
{ const st = toon({ color: 0xb8a48a }), dk = toon({ color: 0x8a7660 }); const d = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .24, 28), st); d.rotation.x = Math.PI / 2; d.castShadow = true; door.add(d);
  const hole = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .26, 14), dk); hole.rotation.x = Math.PI / 2; door.add(hole);
  for (let k = 0; k < 6; k++) { const n = new THREE.Mesh(new THREE.BoxGeometry(.06, .12, .26), dk); const a = k / 6 * Math.PI * 2; n.position.set(Math.cos(a) * .38, Math.sin(a) * .38, 0); n.rotation.z = a; door.add(n); } }
const DOOR0 = 6.15, DOOR1 = 7.15, DOORY = flr(RMS.passage) + .5;
const CARVE = wt(10, 'carve'), ROLL = wt(11, 'rolled') - .25;
// crowd for "twenty thousand people"
const CROWD = [], cN = 260, cBody = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.1, .2, 3, 8), toon({ color: 0xffffff }), cN), cHead = new THREE.InstancedMesh(new THREE.SphereGeometry(.1, 10, 8), toon({ color: 0xf0b890 }), cN);
cBody.frustumCulled = cHead.frustumCulled = false; scene.add(cBody, cHead);
const cCols = [0x3aa0b8, 0xc08648, 0x7ec05a, 0x8a72c8, 0xffc23a, 0xc84a3a, 0x3a6ab8].map(c => new THREE.Color(c));
const crowdRooms = [...DEEP, RMS.cellar, RMS.r2, RMS.r3, RMS.deeper, r5, r6, r7];
const TWEN = wt(12, 'twenty');
for (let i = 0; i < cN; i++) { const r = crowdRooms[i % crowdRooms.length]; CROWD.push([r.x + (rnd() - .5) * (r.w - .5), flr(r) - .1 + .02, FZ - .35 - rnd() * (r.deep ? .9 : 1.5), TWEN - .3 + rnd() * .9, rnd() * 9]); cBody.setColorAt(i, cCols[i % cCols.length]); }
const goatsDeep = [0, 2, 4, 7, 9, 12].map(k => { const r = DEEP.find(d => d.lv === k); const g = goat3D(.7); g.position.set(r.x - r.w * .25, flr(r) - .1, FZ - .8); return g; });

// ---------------- actors ----------------
const dad = addPick(person3D('farmer')), mom = person3D('mother'), kid = person3D('kid'), elder = person3D('elder');
const nb1 = addPick(person3D('baker')), nb2 = addPick(person3D('farmer', { shirt: ['#c84a3a', '#943024'], capC: 0x3a5a8a }));
const riders = [horse3D(), horse3D()], raider = person3D('guard', { hat: 'helmet', torch: true });
const man = person3D('baker', { hat: 'cap', capC: 0x3a3a44, shirt: ['#5a7ab8', '#3a5a8a'], beard: null, stache: '#2a1a10', hammer: true });
const ALL = [dad, mom, kid, elder, nb1, nb2, ...riders, raider, man, ...goats, ...chicks, door, bucket, rope];
const on = (p, x, y, z, a, q, t) => { p.visible = true; p.position.set(x, y, z); yaw(p, a); if (q) applyPose(p, q, t); };
CLIP.cheer = (t, s = 0) => { const q = P0(), c = t * 8 + s, j = Math.max(0, Math.sin(c)); q.y = j * .12; q.sq = 1 + (1 - j) * .05 - .02;
  q.aL = [0, 0, 2.6 + Math.sin(c * 2) * .25]; q.aR = [0, 0, -2.6 - Math.sin(c * 2 + 1) * .25]; q.eL = q.eR = -.25; q.lL = q.lR = -(1 - j) * .3; q.kL = q.kR = (1 - j) * .6; q.mouth = 1; q.brow = .2; q.hx = -.15; return q; };
CLIP.walk = (t, s = 0) => { const q = P0(), c = t * 7 + s, si = Math.sin(c); q.y = Math.abs(Math.cos(c)) * .02; q.lL = si * .45; q.kL = Math.max(0, -Math.sin(c - .9)) * .6 + .05; q.lR = -si * .45; q.kR = Math.max(0, Math.sin(c - .9)) * .6 + .05;
  q.aL = [-si * .4, 0, .14]; q.aR = [si * .4, 0, -.14]; q.eL = q.eR = -.3; q.hy = Math.sin(t * .8 + s) * .2; return q; };
CLIP.push = (t, k) => { const q = CLIP.walk(t * .5); q.lean = .45; q.tLean = .15; q.aL = [-1.5, 0, .2]; q.aR = [-1.5, 0, -.2]; q.eL = q.eR = -.25; q.brow = .9; q.mouth = .6 * k; q.hx = -.3; return q; };
CLIP.climb = (t, s = 0) => { const q = P0(), c = Math.sin(t * 6 + s); q.aL = [-2.6 + c * .3, 0, .2]; q.aR = [-2.6 - c * .3, 0, -.2]; q.eL = q.eR = -.5; q.lL = -.6 + c * .5; q.kL = .9 + c * .4; q.lR = -.6 - c * .5; q.kR = .9 - c * .4; return q; };
CLIP.stir = (t) => { const q = CLIP.idle(t), c = t * 4; q.aR = [-1.1 + Math.sin(c) * .2, Math.cos(c) * .3, -.3]; q.eR = -.9; q.lean = .15; return q; };
CLIP.teach = (t) => { const q = CLIP.idle(t), c = Math.sin(t * 3); q.aR = [-.4, 0, -1.7 - c * .25]; q.eR = -.5 + c * .3; q.mouth = .5 + .5 * Math.sin(t * 9); q.hy = .3; return q; };
CLIP.pray = (t) => { const q = CLIP.idle(t); q.aL = [-1.2, 0, -.35]; q.aR = [-1.2, 0, .35]; q.eL = q.eR = -1.3; q.hx = .25; q.lL = q.lR = -1.3; q.kL = q.kR = 2.2; q.y = -.22; return q; };
CLIP.bang = (t, ph) => { const q = CLIP.hammer(t, ph); q.brow = 1; q.mouth = .9; return q; };
// dig hits (pick swings) for a digger at room r between t0..t1
const HITS = [];
function digSched(who, t0, t1, x, y) { for (let t = t0; t < t1; t += .42) { HITS.push({ who, t, t0 }); dust(x + (rnd() - .5) * .3, y, FZ - .5, t + .04, 0xe8cca0); spawn('puff', x, y, FZ - .4, t + .04, { vx: (rnd() - .5) * 1.5, vy: 1.2, grav: 7, size: .08, life: .5, color: 0xc9a27a }); sfx('dig', t + .04, .55); } }
const D1a = S(1) + .3, D1b = E(2) - .3, D3a = wt(3, 'digging') - .3, D3b = E(3) + .2, D4a = NB - .1, D4b = E(4);
digSched(dad, D1a, D1b, -4.6, flr(cellar) + 1.0); digSched(dad, D3a, D3b, -4.8, flr(RMS.deeper) + 1.0);
digSched(nb1, D4a, D4b, .9, flr(RMS.r2) + 1.0); digSched(nb2, D4a + .2, D4b, 5.8, flr(RMS.r3) + 1.0);
const HIT63 = [BRK - .89, BRK - .47, BRK - .05];
HIT63.forEach((t, i) => { sfx(i === 2 ? 'boom' : 'thud', t, i === 2 ? .8 : .9); for (let k = 0; k < (i === 2 ? 22 : 5); k++) spawn('puff', -9.2, -2.6 + rnd() * .6, FZ - .5, t + k * .01, { vx: (i === 2 ? 2.5 : .5) * rnd() + .2, vy: rnd() * 1.6, grav: 4, size: .12 + rnd() * .2, life: .9, color: 0xd8b88a }); });
const phase = (list, t) => { let last = null; for (const h of list) if (h.t <= t) last = h; return last ? ((t - last.t) % .42 + .42) % .42 : .5; };
const swing = (who, t, a, b) => (t >= a && t < b) ? CLIP.hammer(t, phase(HITS.filter(h => h.who === who), t)) : CLIP.idle(t);
// air flow, smell, rain of sparks etc. (deterministic FX schedule)
for (let t = AIR + .9; t < E(6) + .6; t += .07) { [-1.9, 3.3].forEach(x => spawn('puff', x + (rnd() - .5) * .15, -.1, FZ - .3, t, { vy: -2.4, size: .12, life: 1.8, color: 0xdff4ff })); }
for (let t = S(8) + .7; t < E(8) + .3; t += .09) { const warm = rnd() < .5; spawn('puff', RMS.r2.x + (rnd() - .5) * 2.4, flr(RMS.r2) + .6, FZ - .5, t, { vx: (.9 - RMS.r2.x) * .1, vy: 1.3, size: .2, life: 1.6, color: warm ? 0xffa050 : 0x9ad04a }); }
for (let t = wt(7, 'groundwater') + .3; t < E(7); t += .12) spawn('bubble', 6.6 + (rnd() - .5) * .9, -9.6, FZ - .1, t, { vy: .5, size: .08, life: .6 });
for (let t = wt(14, 'forgotten'); t < BRK; t += .05) spawn('puff', -12 + rnd() * 24, -1 - rnd() * 8, FZ + .2, t, { vy: -.2, vx: .1, size: .05, life: 2.5, color: 0xd8c8b0 });
sfx('wind', AIR + .8, 1); sfx('drip', wt(7, 'groundwater') + .4, 1); sfx('splash', wt(7, 'well') - .1, .8);
sfx('bleat', S(8) + .8, .8); sfx('cluck', S(8) + 1.3, .8); sfx('bleat', S(8) + 2.6, .6);
sfx('roll', ROLL, 1); sfx('thud', ROLL + 1.35, .8);
const BANG = [ROLL + 1.6, ROLL + 2.02]; BANG.forEach(t => sfx('thud', t + .05, .9));
sfx('cheer', S(13) - .1, 1); sfx('cheer', E(11) - .3, .5);
for (let k = 0; k < 15; k++) sfx('tick', REV + .15 + k * .2, .6);
sfx('rise', wt(12, 'around'), .8); sfx('crowd', TWEN - .2, .7); sfx('stone', CARVE + .2, .8); sfx('stone', CARVE + .55, .6);
sfx('ignite', wt(14, 'entire'), .7);
// whooshes on big camera moves
[3.3, S(2) + .3, S(4) + .2, S(6) + .2, S(7), wt(7, 'groundwater') - .3, S(8), S(9) + .5, S(10) + .5, S(12) + .1, S(13) + .1, S(14) + .1, wt(14, '1963'), wt(14, 'found')].forEach(t => sfx('whoosh', t, .8));

// ---------------- camera ----------------
const KEYS = [
  [0, [6.5, 7.5, FZ + 12], [1, 1, FZ - 3], 46], [1.6, [1.5, 3.6, FZ + 8.5], [-3, 1, FZ - 1.5], 46],
  [2.9, [-4.2, 2.2, FZ + 6.8], [-5.6, .9, FZ - 1], 45], [3.75, [-5.3, -1.4, FZ + 6.2], [-5.3, -1.9, FZ], 45],
  [S(1) + .6, [-5.2, -1.9, FZ + 6.6], [-5.2, -2.3, FZ], 44], [S(2) - .3, [-5.0, -2.1, FZ + 6.0], [-4.9, -2.4, FZ], 44],
  [S(2) + .6, [-5.0, -.9, FZ + 8.6], [-5, -1.6, FZ], 45], [S(3) - .2, [-4.8, -.6, FZ + 9.4], [-5, -1.4, FZ], 45],
  [S(3) + .5, [-3, .8, FZ + 11], [-4, -1.2, FZ], 46], [wt(3, 'digging'), [-4.8, -2.8, FZ + 9.5], [-4.8, -3.6, FZ], 45],
  [S(4) - .2, [-4.6, -3.3, FZ + 9.0], [-4.6, -4.0, FZ], 45], [S(4) + 1.0, [0.6, -3.0, FZ + 22], [0.6, -3.3, FZ], 46],
  [E(4), [0.6, -3.3, FZ + 20], [0.6, -3.5, FZ], 46], [S(5) + .6, [-1.5, -3.6, FZ + 13], [-1.5, -3.8, FZ], 45],
  [E(5) + .2, [-.8, -3.4, FZ + 14.5], [-.8, -3.6, FZ], 45], [S(6) + .7, [-1.9, -1.6, FZ + 9.5], [-1.9, -2.2, FZ], 45],
  [E(6) - .2, [.6, -1.3, FZ + 11.5], [.7, -2.0, FZ], 45], [S(7) + .4, [6.2, -3.0, FZ + 8], [6.3, -3.6, FZ], 45],
  [wt(7, 'groundwater'), [6.6, -8.2, FZ + 7.5], [6.6, -8.8, FZ], 45], [E(7), [6.4, -5.2, FZ + 9], [6.4, -5.6, FZ], 45],
  [S(8) + .3, [.6, -2.2, FZ + 7], [.6, -2.5, FZ], 44], [E(8), [.7, -1.0, FZ + 8.5], [.7, -1.6, FZ], 44],
  [wt(9, 'kitchens') - .2, [4.0, -7.3, FZ + 7.2], [4, -7.8, FZ], 44], [wt(9, 'schools') - .2, [1.7, -4.7, FZ + 7], [1.7, -5.2, FZ], 44],
  [wt(9, 'church') - .25, [-3.1, -7.2, FZ + 7.6], [-3.1, -7.7, FZ], 44], [S(10), [-3.1, -7.3, FZ + 7.0], [-3.1, -7.8, FZ], 44],
  [S(10) + .8, [9.2, .4, FZ + 8.5], [9.2, -1.1, FZ], 46], [CARVE, [7.9, -2.2, FZ + 6.4], [7.9, -2.7, FZ], 44],
  [E(10), [7.6, -2.4, FZ + 6], [7.6, -2.8, FZ], 44], [E(11), [7.4, -2.5, FZ + 5.4], [7.4, -2.8, FZ], 43],
  [S(12) + .6, [0, -8, FZ + 30], [0, -10, FZ], 48], [wt(12, 'deep'), [0, -17, FZ + 42], [0, -17.5, FZ], 50],
  [E(12), [0, -16, FZ + 41], [0, -16.5, FZ], 50], [S(13) + .5, [1.7, -4.5, FZ + 8], [1.7, -5.0, FZ], 44],
  [E(13), [1.7, -4.6, FZ + 7], [1.7, -5.0, FZ], 43], [S(14) + .5, [-3, -3, FZ + 15], [-3, -3.3, FZ], 46],
  [wt(14, 'until'), [-3.5, -2.8, FZ + 14], [-3.5, -3.1, FZ], 46], [wt(14, '1963') + .3, [-10.3, -2.2, FZ + 6], [-10.3, -2.6, FZ], 44],
  [wt(14, 'wall'), [-9.6, -2.3, FZ + 5.6], [-9.4, -2.7, FZ], 44], [wt(14, 'found'), [-8.2, -2.6, FZ + 3.2], [-7.2, -2.7, FZ - 1], 44],
  [DUR, [0, -14, FZ + 40], [0, -15, FZ], 50]];
const cp = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[1])), false, 'centripetal');
const cl = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[2])), false, 'centripetal');
function camAt(t) { let i = KEYS.findIndex((k, j) => j < KEYS.length - 1 && t >= k[0] && t < KEYS[j + 1][0]); if (i < 0) i = KEYS.length - 2;
  const a = KEYS[i], b = KEYS[i + 1], f = cl01((t - a[0]) / (b[0] - a[0])), u = (i + f) / (KEYS.length - 1);
  return { p: cp.getPoint(u), l: cl.getPoint(u), fov: lerp(a[3], b[3], f) }; }
const SHAKES = [...HIT63, ROLL + 1.35, ...BANG];
function setCamT(t) { const c = camAt(t); camera.position.copy(c.p); const sh = SHAKES.some(h => t - h >= 0 && t - h < .1) ? .05 : 0; camDrift(t, .03, sh); camera.lookAt(c.l); camera.fov = c.fov; camera.updateProjectionMatrix(); }

// ---------------- per-frame state ----------------
function lampK(t) { if (t < wt(14, 'forgotten')) return 1; if (t < wt(14, 'entire')) return Math.max(.08, 1 - (t - wt(14, 'forgotten')) / .9); return Math.min(1, .08 + (t - wt(14, 'entire')) / .8); }
const RM = new THREE.Matrix4(), RQ = new THREE.Quaternion(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3();
function actors(t) {
  ALL.forEach(o => o.visible = false); lantern.intensity = 0;
  const lk = lampK(t);
  // fires: the raid fire only during the raid scenes
  const raidOn = t < S(4) + .5; raidFire.flames.forEach(s => s.visible = raidOn); raidFire.smokes.forEach(s => s.visible = raidOn); raidFire.embers.forEach(s => s.visible = raidOn); if (!raidOn) raidFire.light.intensity = 0;
  const kOn = t > BEL + .5; [...kFire.flames, ...kFire.embers, ...kFire.smokes].forEach(s => s.visible = kOn); kFire.light.intensity = kOn ? kFire.light.intensity * .35 * lk : 0;
  LAMPS.forEach(L => { const k = cl01((t - L.on) / .25) * lk; L.L.intensity = k * (6 + Math.sin(t * 13 + L.ph) * .5); L.fl.visible = k > .05; });
  fill.intensity = t < 3.4 ? 0 : t < S(5) ? 1.3 : 1.0 + .3 * lk;
  dGlow.forEach(({ s, r }) => { s.visible = t > r.t0 + .2; s.material.opacity = lk; });
  // ruler
  const rk = ease(cl01((t - wt(12, 'around')) / 1.3)); ruler.visible = rk > 0 && t < E(12) + .3; ruler.scale.y = Math.max(.01, rk * 34.3); ticks.forEach((tk, i) => tk.visible = ruler.visible && i / 17 <= rk);
  // crowd
  const cv = t > TWEN - .4 && t < wt(14, 'forgotten') + .6; cBody.visible = cHead.visible = cv;
  if (cv) { const fade = 1 - cl01((t - wt(14, 'forgotten')) / .5); CROWD.forEach(([x, y, z, tb, ph], i) => { const s = easeB((t - tb) / .35) * fade, j = Math.abs(Math.sin(t * 6 + ph)) * .05;
      RM.compose(V1.set(x, y + .2 + j, z), RQ.identity(), V2.set(s, s, s) .addScalar(.0001)); cBody.setMatrixAt(i, RM); RM.compose(V1.set(x, y + .52 + j, z), RQ.identity(), V2.set(s, s, s).addScalar(.0001)); cHead.setMatrixAt(i, RM); });
    cBody.instanceMatrix.needsUpdate = cHead.instanceMatrix.needsUpdate = true; if (cBody.instanceColor) cBody.instanceColor.needsUpdate = true; }
  goatsDeep.forEach(g => g.visible = t > wt(12, 'animals') - .2 && t < wt(14, 'forgotten') + .3);
  FOOD.forEach(({ g, tb }) => { g.visible = t >= tb; g.scale.setScalar(Math.max(.01, easeB((t - tb) / .3))); });
  const fl1 = flr(cellar), fl2 = flr(RMS.r2), fl3 = flr(RMS.r3), flD = flr(RMS.deeper), fl5 = flr(r5);

  // S0: raid on the village, family runs home
  if (t < S(1) - .2) {
    riders.forEach((h, i) => { h.visible = true; h.position.set(5.2 - t * 3.6 + i * 1.8, 0, FZ - .45 - i * .05); yaw(h, Math.PI); gallop(h, t + i * .23); });
    const run = (p, i) => { const x = 1.5 + i * .7 - t * 3.0; if (x > -5.7) { on(p, x, 0, FZ - .45, -Math.PI / 2, CLIP.run(t, i * 1.3, 1.05), t); } else { const k = (-5.7 - x) / 1.5; if (k < 1) on(p, -5.7, 0, FZ - .45 - k * 1.2, Math.PI, CLIP.run(t, i), t); } };
    [dad, mom, kid].forEach(run);
    on(elder, -1.6, 0, FZ - .9, .5, CLIP.panic(t), t);
  }
  // S1-S3: cellar digging
  if (t >= S(1) - .2 && t < S(4) - .1) {
    lantern.intensity = 5; lantern.position.set(-5.8, -1.6, FZ - .4);
    const deep = t >= D3a - .4, fx = deep ? flD : fl1;
    const ex1 = Math.max(-6.2, -6.7 + 3.4 * cutAt(cellar, t) - .55), ex2 = Math.max(-6.0, -6.7 + 4.2 * cutAt(RMS.deeper, t) - .55);
    if (!deep) on(dad, ex1, fl1, FZ - .8, Math.PI / 2 - .3, swing(dad, t, D1a, D1b), t);
    else { const k = cl01((t - (D3a - .4)) / .4); on(dad, lerp(-6.05, ex2, k), lerp(fl1, flD, k), FZ - .8, Math.PI / 2 - .3, k < 1 ? CLIP.climb(t) : swing(dad, t, D3a, D3b), t); lantern.position.set(-5.2, -4.4, FZ - .4); }
    if (t > S(2) - .2) { on(mom, -6.3, fl1, FZ - 1.5, .5, CLIP.idle(t, 1), t); on(kid, -5.9, fl1, FZ - 1.1, .3, t > S(2) + .8 ? CLIP.cheer(t, 2) : CLIP.idle(t, 2), t); }
    if (t > S(3) - .2 && t < S(3) + 1.6) riders.forEach((h, i) => { h.visible = true; h.position.set(2 - (t - S(3)) * 5 + i * 1.8, 0, FZ - .45); yaw(h, Math.PI); gallop(h, t + i * .3); });
    if (t > S(3) - .2 && t < S(3) + 1.6) { [mom, kid].forEach((p, i) => applyPose(p, CLIP.panic(t, i), t)); }
  }
  // S4: neighbours dig and everything joins up
  if (t >= S(4) - .1 && t < S(5) + .2) {
    on(dad, -4.0, flD, FZ - .8, Math.PI / 2 - .3, t < D3b ? swing(dad, t, D3a, D3b) : CLIP.idle(t), t);
    on(nb1, 1.6, fl2, FZ - .8, -Math.PI / 2 + .3, swing(nb1, t, D4a, D4b), t); on(nb2, 6.4, fl3, FZ - .8, -Math.PI / 2 + .3, swing(nb2, t, D4a + .2, D4b), t);
    on(mom, -5.9, fl1, FZ - 1.1, .4, CLIP.idle(t, 1), t); on(kid, -5.2, fl1, FZ - .6, .3, t > JN + .6 ? CLIP.cheer(t, 2) : CLIP.idle(t, 2), t);
    lantern.intensity = t < wt(5, 'lamps') - .4 ? 4 : 0; lantern.position.set(.5, -3.5, FZ - .2);
  }
  // S5-S7: lamps, air, water
  if (t >= S(5) + .2 && t < S(8) - .1) {
    on(mom, -5.6, fl1, FZ - .9, .4, CLIP.idle(t, 1), t); on(dad, -4.0, flD, FZ - .8, .2, CLIP.idle(t, 3), t); on(nb1, .0, fl2, FZ - .8, .3, CLIP.idle(t, 4), t);
    const breath = t > AIR + 1.2 && t < S(7); on(kid, -2.3, flr(RMS.t12) , FZ - .6, .2, breath ? CLIP.cheer(t, 2) : CLIP.idle(t, 2), t);
    on(nb2, 6.0, fl3, FZ - .8, -.4, t > wt(7, 'well') - .6 ? (() => { const q = CLIP.idle(t); q.aR = [-1.8, 0, -.3]; q.eR = -1.2 - Math.sin(t * 5) * .3; q.aL = [-1.6, 0, .3]; q.eL = -1.2 + Math.sin(t * 5) * .3; return q; })() : CLIP.idle(t, 5), t);
    const bk = wt(7, 'well') - .5, by = t < bk ? -9.35 : lerp(-9.35, -2.4, ease(cl01((t - bk) / 1.4)));
    if (t > wt(7, 'groundwater') + .2) { bucket.visible = rope.visible = true; bucket.position.set(6.6, by, FZ - .5); rope.scale.y = Math.max(.01, -1.6 - by); rope.position.set(6.6, (-1.6 + by) / 2, FZ - .5); }
  }
  // S8: animals in the top-floor stable
  if (t >= S(8) - .1 && t < S(10) + .4) {
    const r2 = RMS.r2, ga = t - S(8);
    goats.forEach((g, i) => { g.visible = t > S(8) + .3 + i * .2; const s = easeB((t - S(8) - .3 - i * .2) / .35); g.scale.setScalar(Math.max(.01, s) * (i ? .8 : .95)); g.position.set(r2.x - .9 + i * .9, fl2 - .1, FZ - .9 - i * .3); g.rotation.y = i ? .5 : -.3; g.userData.head.rotation.z = Math.sin(t * 3 + i) * .2 - .2; });
    chicks.forEach((c, i) => { c.visible = t > S(8) + .6 + i * .15; const hop = Math.max(0, Math.sin(t * 7 + i * 2)) * .08; c.position.set(r2.x + .5 + i * .35, fl2 - .1 + hop, FZ - .4 - (i % 2) * .3); c.rotation.y = Math.sin(t * 2 + i) * 1.2; c.scale.setScalar(Math.max(.01, easeB((t - S(8) - .6 - i * .15) / .3)) * 1.1); });
    on(nb1, r2.x + 1.2, fl2, FZ - 1.2, -.6, CLIP.idle(t, 4), t);
  }
  // S9: kitchen, wine press, school, church
  if (t >= S(9) - .1 && t < S(10) + .3) {
    on(mom, r7.x - .6, flr(r7), FZ - .8, -Math.PI / 2 + .4, CLIP.stir(t), t);
    on(nb2, r7.x + 1.0, flr(r7) + .5 + Math.abs(Math.sin(t * 5)) * .06, FZ - 1.3, .2, (() => { const q = CLIP.walk(t * 1.6); q.y = Math.abs(Math.sin(t * 5)) * .05; q.aL = [0, 0, .5]; q.aR = [0, 0, -.5]; return q; })(), t);
    on(elder, r5.x + 1.0, fl5, FZ - .9, -.5, CLIP.teach(t), t); on(kid, r5.x - .7, fl5 + .12, FZ - .8, .4, CLIP.idle(t, 2), t); on(nb1, r5.x + .3, fl5 + .12, FZ - .8, .2, CLIP.idle(t, 4), t);
    on(dad, r6.x - .3, flr(r6), FZ - 1.1, Math.PI, CLIP.pray(t), t);
  }
  // S10-S11: raider + the stone door
  const pas = RMS.passage, flp = flr(pas);
  if (t >= S(10) + .3 && t < S(12) + .5) {
    const a = S(10) + .3, k1 = cl01((t - a) / 1.4), k2 = cl01((t - a - 1.4) / 2.6);
    if (k1 < 1) on(raider, 10.4, lerp(0, flp, k1), FZ - .7, Math.PI, CLIP.climb(t), t);
    else { const x = lerp(10.2, 8.0, ease(k2)); const near = t > ROLL + 1.3; on(raider, near ? 8.0 : x, flp, FZ - .7, -Math.PI / 2, near ? CLIP.bang(t, ((t - BANG[0]) % .42 + .42) % .42) : CLIP.walk(t), t); }
    const h = riders[0]; on(h, 11.6, 0, FZ - 1.2, Math.PI * .8); gallop(h, t * .15, .2);
    door.visible = t > CARVE + .2; const ds = easeB((t - CARVE - .2) / .4), dk = ease(cl01((t - ROLL) / 1.3)), dx = lerp(DOOR0, DOOR1, dk);
    door.scale.setScalar(Math.max(.01, ds)); door.position.set(dx, DOORY, FZ - .9); door.rotation.z = -(dx - DOOR0) / .5;
    on(nb2, dx - .65, fl3, FZ - .9, Math.PI / 2, t > ROLL - .4 && t < ROLL + 1.4 ? CLIP.push(t, 1) : t > ROLL + 1.4 ? CLIP.cheer(t, 1) : CLIP.idle(t, 5), t);
    on(mom, 4.6, fl3, FZ - 1.2, .5, t > ROLL + 1.4 ? CLIP.cheer(t, 2) : CLIP.panic(t, 1), t); on(kid, 5.2, fl3, FZ - .6, .3, t > ROLL + 1.4 ? CLIP.cheer(t, 3) : CLIP.panic(t, 2), t);
  }
  // S13: everyone cheers in the big hall
  if (t >= S(13) - .3 && t < S(14) + .3) [dad, mom, kid, elder, nb1, nb2].forEach((p, i) => on(p, r5.x - 1.6 + i * .64, fl5, FZ - .7 - (i % 2) * .4, (i - 2.5) * .12, CLIP.cheer(t, i * 1.7), t));
  // S14: forgotten; 1963 basement wall
  if (t >= wt(14, '1963') - .6) {
    const b = RMS.basement, p = HIT63;
    const ph = ((t - p[0]) % .42 + .42) % .42;
    on(man, b.x + .3, flr(b), FZ - .8, Math.PI / 2, t < p[0] - .5 ? CLIP.idle(t) : t < BRK + .6 ? CLIP.hammer(t, ph) : CLIP.idle(t), t);
    lantern.intensity = 5; lantern.position.set(b.x - .6, flr(b) + 1.2, FZ - .5);
  }
  // deep door stays shut after the scene
  if (t >= S(12) + .5 && t < S(14)) { door.visible = true; door.scale.setScalar(1); door.position.set(DOOR1, DOORY, FZ - .9); door.rotation.z = -(DOOR1 - DOOR0) / .5; }
}

const PLS = []; scene.traverse(o => { if (o.isPointLight) PLS.push(o); });
// ---------------- labels ----------------
const LABELS = []; const lab = (text, t0, t1, y = .2, o = {}) => LABELS.push({ text, t0, t1, y, ...o });
lab('SOFT VOLCANIC ROCK', wt(1, 'soft'), E(1) + .2, .2, { bg: '#f0d8b0' });
lab('FOOD STORE', wt(2, 'food') - .3, E(2) + .3, .2, { bg: '#ffd23f' });
lab('TUNNEL NETWORK', wt(4, 'tunnel'), E(4) + .3, .2, { bg: '#ffd23f' });
lab('OIL LAMPS', wt(5, 'lamps') - .2, E(5) + .3, .2, { bg: '#ffb060' });
lab('AIR SHAFTS', wt(6, 'shafts'), E(6) + .2, .2, { bg: '#bfe8ff' });
lab('WELL', wt(7, 'well') - .1, E(7) + .3, .2, { bg: '#7fd0ff', size: 64 });
lab('STABLES', wt(8, 'animals'), E(8) + .2, .17, { bg: '#e0a060' }); lab('WARMTH', wt(8, 'warmth'), E(8) + .2, .25, { bg: '#ff9a50', rot: .04 }); lab('SMELL', wt(8, 'smell'), E(8) + .2, .33, { bg: '#9ad04a' });
lab('KITCHEN', wt(9, 'kitchens'), wt(9, 'schools') - .1, .17, { bg: '#ffb060' }); lab('WINE PRESS', wt(9, 'wine'), wt(9, 'schools') - .1, .25, { bg: '#d07ac0', rot: .04 });
lab('SCHOOL', wt(9, 'schools'), wt(9, 'church') - .15, .2, { bg: '#7fe0a0' }); lab('CHURCH', wt(9, 'church'), E(9) + .35, .2, { bg: '#ffffff' });
lab('~500 KG', wt(10, 'heavy'), E(10) + .2, .2, { bg: '#d8d8e0', size: 64 });
lab('LOCKS FROM INSIDE', wt(11, 'only'), E(11) + .2, .2, { bg: '#ffd23f' });
lab('18 FLOORS', wt(12, 'eighteen'), E(12), .12, { bg: '#ffd23f' }); lab('85 M DEEP', wt(12, 'eighty'), E(12), .2, { bg: '#ffffff', rot: .04 });
lab('20,000 PEOPLE', wt(12, 'twenty'), E(12), .28, { bg: '#7fe0a0' });
lab('DERINKUYU', wt(13, 'derinkuyu'), S(14) - .05, .22, { title: true, size: 118 });
lab('1963', wt(14, '1963'), wt(14, 'found'), .2, { bg: '#ffffff', size: 72 });
function drawLabels(t) { LABELS.forEach(L => { if (t < L.t0 || t > L.t1) return; const sz = L.size || 54, sc = easeB((t - L.t0) / .3), fade = Math.min(1, (L.t1 - t) / .2);
  octx.save(); octx.globalAlpha = fade; octx.translate(W / 2, H * L.y); octx.rotate(L.rot ?? -.04); octx.scale(sc, sc);
  octx.font = `900 ${sz}px "Inter Display", Inter, sans-serif`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  if (L.title) { octx.lineWidth = 22; octx.strokeStyle = '#000'; octx.strokeText(L.text, 0, 6); const gr = octx.createLinearGradient(0, -sz / 2, 0, sz / 2); gr.addColorStop(0, '#fff2b0'); gr.addColorStop(1, '#f0a020'); octx.fillStyle = gr; octx.fillText(L.text, 0, 0); octx.restore(); return; }
  const tw = octx.measureText(L.text).width, ph = sz * .5;
  octx.fillStyle = '#000'; octx.beginPath(); octx.roundRect(-tw / 2 - 26 + 6, -ph - 16 + 8, tw + 52, ph * 2 + 32, 18); octx.fill();
  octx.fillStyle = L.bg || '#ffd23f'; octx.beginPath(); octx.roundRect(-tw / 2 - 26, -ph - 16, tw + 52, ph * 2 + 32, 18); octx.fill(); octx.lineWidth = 6; octx.strokeStyle = '#000'; octx.stroke();
  octx.fillStyle = L.fg || '#111'; octx.fillText(L.text, 0, 4); octx.restore(); }); }
// ---- captions (one word at a time) ----
function caption(t) {
  const w0 = WD.find(x => t >= x.s && t < x.e + .04); if (!w0) return; const w = w0.w.replace(/[,.!?]/g, '');
  const pop = Math.min(1, (t - w0.s) / .07), sc = .8 + .2 * pop;
  octx.save(); octx.translate(W / 2, H * .7); octx.scale(sc, sc);
  octx.font = '900 84px "Inter Display", Inter, sans-serif'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  octx.lineWidth = 16; octx.strokeStyle = '#000'; octx.strokeText(w, 0, 4); octx.strokeText(w, 0, 0); octx.fillStyle = '#fff'; octx.fillText(w, 0, 0); octx.restore();
}
// ---- render with motion blur on fast camera moves ----
function drawState(t) { updateFires(t); updateFX(t); drawFaces(t); actors(t); PLS.forEach(l => l.visible = l.intensity > .01); setCamT(t); composer.render(); }
window.DUR = DUR;
window.renderAt = (t) => {
  const a = camAt(t), b = camAt(t + 1 / 30), sp = a.p.distanceTo(b.p) + a.l.distanceTo(b.l) * .6;
  const N = sp > .22 ? 5 : 1;
  octx.globalAlpha = 1;
  for (let i = 0; i < N; i++) { drawState(t + (i / N - .5) / 30 * .9 * (N > 1 ? 1 : 0)); octx.globalAlpha = 1 / (i + 1); octx.drawImage(renderer.domElement, 0, 0); }
  octx.globalAlpha = 1; drawLabels(t); caption(t);
  return out.toDataURL('image/jpeg', .92);
};
window.ready = true;
