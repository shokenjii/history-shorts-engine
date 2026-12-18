// ================= MACHU PICCHU: the city in the clouds (episode 3) =================
// Spliced into the engine page (episodes/venice-preview/pv2.html) by build.py, replacing its PREVIEW section.
// Set built for the real place: a granite saddle ridge high in the Andes, farming terraces stepping down the slope,
// granite houses with steep ichu-grass thatch and trapezoid doors, Huayna Picchu behind, cloud sea and the river below.
const VO = await (await fetch('/ep/vo.json')).json(), WD = VO.words, DUR = VO.dur + .5;
const S = i => VO.sents[i].s, E = i => VO.sents[i].e;
const wt = (si, w) => { const x = WD.find(o => o.si === si && o.w.toLowerCase().replace(/[^a-z0-9']/g, '') === w); if (!x) console.log('WT MISS', si, w); return x ? x.s : S(si); };
const FZ = FACE_Z, cl01 = k => Math.min(1, Math.max(0, k));
const easeB = k => { const c = 1.7; k = cl01(k); return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const SFX = []; const sfx = (k, t, v = 1) => SFX.push([k, +t.toFixed(3), v]); window.SFX = SFX;
const yaw = (o, a) => o.rotation.y = a;
const glowM = c => new THREE.MeshBasicMaterial({ color: new THREE.Color(...c) });
function bx(w, h, d, mat, parent, x, y, z, r = .04) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, h / 3, w / 3, d / 3)), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
ground.visible = false; hills.visible = false;
scene.fog = new THREE.Fog(0x22305a, 45, 150);

// ---------------- textures ----------------
const graniteTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#8a8780'; g.fillRect(0, 0, w, h); const rows = 5, rh = h / rows;
  for (let r = 0; r < rows; r++) { let x = -rnd() * 80; while (x < w) { const bw = 70 + rnd() * 90, v = rnd(); g.fillStyle = `rgb(${196 + v * 30},${192 + v * 28},${182 + v * 26})`;
    g.beginPath(); g.roundRect(x + 2, r * rh + 2, bw - 4, rh - 4, 12); g.fill(); g.strokeStyle = 'rgba(60,50,40,.6)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + 10, r * rh + 7, bw - 24, 5);
    for (let k = 0; k < 14; k++) { g.fillStyle = k % 2 ? 'rgba(60,55,50,.3)' : 'rgba(255,240,230,.35)'; g.beginPath(); g.arc(x + rnd() * bw, r * rh + rnd() * rh, 1 + rnd() * 2.5, 0, 7); g.fill(); } x += bw; } } });
const thatchTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#b8903e'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { const x = rnd() * w, y = rnd() * h, v = rnd(); g.strokeStyle = `rgba(${150 + v * 90},${110 + v * 70},${40 + v * 40},.8)`; g.lineWidth = 1.5 + rnd() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 6, y + 18 + rnd() * 20); g.stroke(); }
  for (let y = 0; y < h; y += 42) { g.strokeStyle = 'rgba(90,60,20,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + 3); g.stroke(); } });
const grassTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#4f8a3a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 700; i++) { g.fillStyle = rnd() < .5 ? 'rgba(120,180,80,.5)' : 'rgba(40,90,40,.5)'; g.fillRect(rnd() * w, rnd() * h, 2, 5 + rnd() * 5); } }, [4, 4]);
const cropTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#5a8a34'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) for (let i = 0; i < 10; i++) { g.fillStyle = (r + i) % 2 ? '#8ab848' : '#c8b040'; g.beginPath(); g.arc(i * 26 + 13 + (r % 2) * 13, r * 32 + 16, 9, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,60,20,.6)'; g.lineWidth = 2; g.stroke(); } }, [3, 3]);
const forestTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#2f5a34'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 160; i++) { const v = rnd(); g.fillStyle = `rgb(${40 + v * 40},${80 + v * 60},${44 + v * 30})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 8 + rnd() * 14, 0, 7); g.fill(); g.strokeStyle = 'rgba(20,40,20,.5)'; g.lineWidth = 2; g.stroke(); } }, [3, 3]);
const glowTex = tex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const cloudTex = tex(256, 128, (g, w, h) => { for (let i = 0; i < 14; i++) { const x = 40 + rnd() * 176, y = 50 + rnd() * 40, r = 22 + rnd() * 30; const gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } });
const grassM = toon({ map: grassTex }), cropM = toon({ map: cropTex }), rockM = toon({ color: 0x6e665e }), wallM = toon({ map: rep(graniteTex, 1, 1) }), forestM = toon({ map: forestTex }), slopeM = toon({ color: 0x3f6e36 });
const thatchM = toon({ map: thatchTex }), granM = toon({ color: 0xcac4b8 }), granD = toon({ color: 0x9a948a });

// ---------------- terrain layout ----------------
const PL0 = -2, PL1 = 9.5, SW = 1.6, SH = .95, NST = 7, LOW_X = PL0 - SW * NST, LOW_Y = -7.6, BOT = -20, DEPTH = 18;
const sx0 = i => PL0 - SW * (i + 1), sx1 = i => PL0 - SW * i, sy = i => -(i + 1) * SH, slopeY = x => -(PL0 - x) / SW * SH;
const RP = [[9.5, 0], [10.5, .4], [12, 1.6], [13.5, 2.8], [15, 4.4], [16.5, 5.6], [18, 6.2]];
const rpY = x => { for (let i = 0; i < RP.length - 1; i++) if (x <= RP[i + 1][0]) return lerp(RP[i][1], RP[i + 1][1], (x - RP[i][0]) / (RP[i + 1][0] - RP[i][0])); return RP[RP.length - 1][1]; };
const TER0 = wt(2, 'carve') - .1, carveT = i => TER0 + .25 + i * .33;
const carved = (i, t) => t >= carveT(i);
// plateau, terrace steps (always there under the uncut slope), slope slices that get carved away
const zc = FZ - DEPTH / 2;
{ const m = new THREE.Mesh(new THREE.BoxGeometry(PL1 - PL0, -BOT, DEPTH), [rockM, rockM, grassM, rockM, rockM, rockM]); m.position.set((PL0 + PL1) / 2, BOT / 2, zc); m.receiveShadow = true; scene.add(m); }
const STEPS = [], SLICES = [];
for (let i = 0; i < NST; i++) {
  const g = new THREE.Group(); g.position.set((sx0(i) + sx1(i)) / 2, 0, zc); scene.add(g);
  const b = new THREE.Mesh(new THREE.BoxGeometry(SW, sy(i) - BOT, DEPTH), [rockM, wallM.clone(), cropM, rockM, rockM, rockM]); b.position.y = (sy(i) + BOT) / 2; b.receiveShadow = b.castShadow = true;
  b.material[1].map = rep(graniteTex, DEPTH / 2.4, (sy(i) - BOT) / 1.2); g.add(b); STEPS.push(g);
  const sh = new THREE.Shape([new THREE.Vector2(sx0(i), sy(i)), new THREE.Vector2(sx1(i), sy(i)), new THREE.Vector2(sx1(i), sy(i) + SH)]);
  const sl = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: DEPTH, bevelEnabled: false }), [rockM, slopeM]); sl.position.z = FZ - DEPTH; sl.receiveShadow = true; scene.add(sl);
  const trees = []; for (let k = 0; k < 7; k++) { const x = lerp(sx0(i), sx1(i), .2 + rnd() * .6), z = FZ - .8 - rnd() * 14, s = .5 + rnd() * .4; const tr = new THREE.Group(); tr.position.set(x, slopeY(x), z);
    const tk = new THREE.Mesh(new THREE.CylinderGeometry(.05 * s, .08 * s, .6 * s), toon({ color: 0x5a3a22 })); tk.position.y = .3 * s; tr.add(tk);
    const cn = new THREE.Mesh(new THREE.SphereGeometry(.42 * s, 10, 8), toon({ color: [0x2f6a34, 0x3a7a3a, 0x285a2e][k % 3] })); cn.position.y = .85 * s; cn.scale.y = 1.2; cn.castShadow = true; tr.add(cn); scene.add(tr); trees.push(tr); }
  SLICES.push({ sl, trees });
}
{ const m = new THREE.Mesh(new THREE.BoxGeometry(LOW_X + 30, LOW_Y - BOT, DEPTH), [rockM, rockM, grassM, rockM, rockM, rockM]); m.position.set((LOW_X - 30) / 2, (LOW_Y + BOT) / 2, zc); scene.add(m); m.receiveShadow = true; }
{ const pts = [...RP, [18, BOT], [9.5, BOT]].map(([x, y]) => new THREE.Vector2(x, y)); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: DEPTH, bevelEnabled: false }), [rockM, forestM]); m.position.z = FZ - DEPTH; m.receiveShadow = true; scene.add(m);
  for (let k = 0; k < 26; k++) { const x = 10.4 + rnd() * 7.4, z = FZ - 2.5 - rnd() * 14, s = .6 + rnd() * .5; const cn = new THREE.Mesh(new THREE.SphereGeometry(.5 * s, 10, 8), toon({ color: [0x2f6a34, 0x3a7a3a, 0x285a2e][k % 3] })); cn.position.set(x, rpY(x) + .4 * s, z); cn.scale.y = 1.3; cn.castShadow = true; scene.add(cn); } }
// river Urubamba on the valley floor (left lowland) + valley behind
const river = new THREE.Mesh(new THREE.PlaneGeometry(17, 1.6), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0x3a7ab8, emissive: 0x0c2a50 })); river.rotation.x = -Math.PI / 2; river.position.set(-21.6, LOW_Y + .02, FZ - 5); scene.add(river);
{ const v = new THREE.Mesh(new THREE.PlaneGeometry(260, 160), toon({ color: 0x1e3a2a })); v.rotation.x = -Math.PI / 2; v.position.set(0, -14, FZ - 90); scene.add(v);
  const r2 = new THREE.Mesh(new THREE.PlaneGeometry(200, 3), new THREE.MeshBasicMaterial({ color: 0x4a7ab0 })); r2.rotation.x = -Math.PI / 2; r2.rotation.z = .25; r2.position.set(0, -13.9, FZ - 40); scene.add(r2); }
// Huayna Picchu: the steep sugarloaf peak behind the city, plus Andes ranges
function peak(x, z, base, hgt, r, col, segs = 9, lean = 0) {
  const pts = []; for (let k = 0; k <= 12; k++) { const f = k / 12; pts.push(new THREE.Vector2(r * Math.pow(1 - f, .55) * (1 + Math.sin(k * 2.3) * .05) + .3 * (1 - f), f * hgt)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, segs), toon({ color: col })); m.position.set(x, base, z); m.rotation.z = lean; scene.add(m); return m; }
const huayna = peak(-1.5, FZ - 34, -14, 24, 7, 0x2f5a3a, 11, .04);
for (let k = 0; k < 4; k++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(1.6 - k * .3, .07, 6, 18), toon({ color: 0x9a948a })); ring.rotation.x = Math.PI / 2; ring.position.set(-1.5 + .9, 7.2 + k * .55, FZ - 34); scene.add(ring); }
[[-30, -70, 34, 14, 0x24403a], [-8, -85, 40, 18, 0x203a38], [22, -75, 36, 15, 0x24403a], [42, -60, 28, 12, 0x2a4a3e], [-48, -55, 26, 12, 0x2a4a3e], [10, -110, 48, 22, 0x1c3236], [-26, -115, 44, 20, 0x1c3236], [36, -105, 42, 18, 0x1c3236], [20, -45, 20, 9, 0x2a4a3a], [-22, -42, 18, 8, 0x2a4a3a]]
  .forEach(([x, z, h, r, c]) => { const p = peak(x, FZ + z, -14, h, r, c, 7, (rnd() - .5) * .1); const snow = new THREE.Mesh(new THREE.ConeGeometry(r * .22, h * .14, 7), toon({ color: 0xdfe6f0 })); snow.position.set(x, -14 + h * .93, FZ + z); if (h > 33) scene.add(snow); });
// moon + stars
{ const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(2.2, 2.2, 2), fog: false, depthWrite: false })); moon.scale.set(9, 9, 1); moon.position.set(-24, 30, FZ - 100); scene.add(moon);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(2.2, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.6, 1.45), fog: false })); disc.position.set(-24, 30, FZ - 99.5); scene.add(disc);
  const sp = []; for (let i = 0; i < 500; i++) { const a = rnd() * Math.PI * 2, e = .1 + rnd() * 1.2; sp.push(Math.cos(a) * Math.cos(e) * 140, Math.sin(e) * 140, Math.sin(a) * Math.cos(e) * 140 - 40); }
  const st = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)), new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false })); scene.add(st); }
// cloud sea below the ridge and around the peaks (drifts slowly); extra clouds that hide the city from the Spanish
const CLOUDS = [];
function cloud(x, y, z, s, op, hide = false) { const c = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, depthWrite: false, opacity: op, color: new THREE.Color(.75, .8, .95) })); c.scale.set(s * 2, s, 1); c.position.set(x, y, z); scene.add(c); CLOUDS.push({ c, x, op, hide, ph: rnd() * 9 }); }
for (let i = 0; i < 34; i++) cloud(-40 + rnd() * 80, -11 + rnd() * 5, FZ - 22 - rnd() * 50, 8 + rnd() * 8, .55);
for (let i = 0; i < 8; i++) cloud(-12 + rnd() * 20, 4 + rnd() * 6, FZ - 30 - rnd() * 10, 4 + rnd() * 3, .18);
for (let i = 0; i < 22; i++) cloud(-12 + rnd() * 15, -2 + rnd() * 6, FZ - 2 - rnd() * 8, 4 + rnd() * 3, .8, true);

// ---------------- the cut face (cross-section through the mountain) ----------------
const FX0 = -30, FX1 = 18, FY0 = 7.5, FY1 = BOT, PPU = 48;
const fcw = (FX1 - FX0) * PPU, fch = (FY0 - FY1) * PPU, cx = x => (x - FX0) * PPU, cy = y => (FY0 - y) * PPU;
const fBase = document.createElement('canvas'); fBase.width = fcw; fBase.height = fch;
{ const g = fBase.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, fch); gr.addColorStop(0, '#c9c0b4'); gr.addColorStop(1, '#857a72'); g.fillStyle = gr; g.fillRect(0, 0, fcw, fch);
  for (let i = 0; i < 9000; i++) { g.fillStyle = ['rgba(60,55,55,.45)', 'rgba(255,245,235,.5)', 'rgba(200,150,140,.4)'][i % 3]; g.fillRect(rnd() * fcw, rnd() * fch, 2 + rnd() * 3, 2 + rnd() * 3); }
  for (let i = 0; i < 40; i++) { const x = rnd() * fcw, y = rnd() * fch, r = 8 + rnd() * 14; g.fillStyle = ['#b0a89e', '#a39a90', '#bdb4a8'][i % 3]; g.beginPath(); g.ellipse(x, y, r * 1.5, r, rnd() * 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(58,36,18,.6)'; g.lineWidth = 2.5; g.stroke(); }
  g.strokeStyle = 'rgba(90,80,75,.35)'; g.lineWidth = 3; for (let i = 0; i < 30; i++) { let x = rnd() * fcw, y = rnd() * fch; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rnd() - .3) * 60; y += (rnd() - .5) * 40; g.lineTo(x, y); } g.stroke(); } }
const fc = document.createElement('canvas'); fc.width = fcw; fc.height = fch; const fg = fc.getContext('2d'); fg.lineJoin = fg.lineCap = 'round';
const faceT = new THREE.CanvasTexture(fc); faceT.colorSpace = THREE.SRGBColorSpace; faceT.anisotropy = 8;
const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(FX1 - FX0, FY0 - FY1), toon({ map: faceT, transparent: true, alphaTest: .5 })); faceMesh.position.set((FX0 + FX1) / 2, (FY0 + FY1) / 2, FZ + .01); faceMesh.receiveShadow = true; scene.add(faceMesh);
const FAULTS = [[-5.9, [[-5.9, BOT], [-5.4, -13], [-6.1, -9], [-5.5, -6], [-6.0, -4], [-5.9, -2.85]]], [10.2, [[10.6, BOT], [10.0, -13], [10.8, -8], [10.1, -4], [10.4, -1], [10.2, .3]]]];
const DRAINS = [-.8, 1.6, 4.2, 6.6, 8.6];
let faceKey = '';
function profile(t) { const p = [[FX0, LOW_Y], [LOW_X, LOW_Y]];
  for (let i = NST - 1; i >= 0; i--) { p.push([sx0(i), sy(i)]); if (carved(i, t)) p.push([sx1(i), sy(i)]); }
  p.push([PL0, 0], ...RP); return p; }
function drawFace(t, st) {
  const key = [NST, ...Array.from({ length: NST }, (_, i) => +carved(i, t)), ...Object.values(st).map(v => Math.round(v * 30))].join(','); if (key === faceKey) return; faceKey = key;
  const g = fg, pr = profile(t); g.clearRect(0, 0, fcw, fch); g.save(); g.beginPath(); pr.forEach(([x, y], i) => i ? g.lineTo(cx(x), cy(y)) : g.moveTo(cx(x), cy(y))); g.lineTo(fcw, fch); g.lineTo(0, fch); g.closePath(); g.clip();
  g.drawImage(fBase, 0, 0);
  // terrace fill: packed soil -> (wet) -> engineered layers; retaining walls
  for (let i = 0; i < NST; i++) { if (!carved(i, t)) continue; const x0 = sx0(i), x1 = sx1(i), y0 = sy(i), wx = .3, bul = st.bulge * (i < 4 ? 1 : .6);
    const L = (y, hh, col) => { g.fillStyle = col; g.fillRect(cx(x0), cy(y), cx(x1) - cx(x0), hh * PPU + 1); };
    L(y0, SH, '#7a5636');
    if (st.layers > 0) { const lk = st.layers * 4; const ly = [[.32, '#9a948c', 'stones'], [.3, '#b4aea4', 'gravel'], [.13, '#d9c08a', 'sand'], [.2, '#5a3a20', 'soil']]; let y = y0 - SH;
      ly.forEach(([hh, col, kind], k) => { const f = cl01(lk - k); if (f <= 0) { y += hh; return; } const top = y + hh * f; g.fillStyle = col; g.fillRect(cx(x0), cy(top), cx(x1) - cx(x0), (top - y) * PPU + 1);
        if (kind === 'stones') for (let s = 0; s < 6; s++) { const xx = cx(lerp(x0 + .45, x1 - .15, s / 5)), yy = cy(y + hh * .5 * f); g.fillStyle = '#bdb6aa'; g.beginPath(); g.ellipse(xx, yy, 13, 9 * f + 1, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); }
        if (kind === 'gravel') for (let s = 0; s < 40; s++) { g.fillStyle = s % 2 ? '#7a746c' : '#e0dad0'; g.beginPath(); g.arc(cx(x0 + .35 + rnd() * (SW - .4)), cy(y + rnd() * hh * f), 2.5, 0, 7); g.fill(); }
        y += hh; }); }
    if (st.wet > 0) { g.fillStyle = `rgba(70,140,230,${.5 * st.wet})`; g.fillRect(cx(x0), cy(y0), cx(x1) - cx(x0), SH * PPU); }
    // wall (bulges outward while wet)
    g.fillStyle = '#c8c2b6'; g.beginPath(); g.moveTo(cx(x0 - bul * .25), cy(y0)); g.lineTo(cx(x0 + wx - bul * .2), cy(y0)); g.lineTo(cx(x0 + wx), cy(y0 - SH)); g.lineTo(cx(x0), cy(y0 - SH)); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    for (let k = 1; k < 4; k++) { const yy = y0 - SH * k / 4, d = bul * .25 * (k / 4 < 1 ? 1 - k / 4 : 0); g.beginPath(); g.moveTo(cx(x0 - d), cy(yy)); g.lineTo(cx(x0 + wx - d), cy(yy)); g.stroke(); }
    if (bul > .3) { g.strokeStyle = '#2a1a10'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(cx(x0 + .5), cy(y0 - .1)); g.lineTo(cx(x0 + .7), cy(y0 - .35)); g.lineTo(cx(x0 + .6), cy(y0 - .55)); g.stroke(); } }
  // drainage channels cut into the surface
  if (st.drains > 0) DRAINS.forEach((x, k) => { if (st.drains * DRAINS.length < k + .5) return; g.fillStyle = '#3a3430'; g.fillRect(cx(x - .14), cy(0), .28 * PPU, .22 * PPU); g.fillStyle = '#5ab8ff'; g.fillRect(cx(x - .1), cy(-.1), .2 * PPU, .1 * PPU); });
  if (st.drains > 0) for (let i = 0; i < NST; i++) { const x = sx0(i) + .55; g.fillStyle = '#3a3430'; g.fillRect(cx(x - .12), cy(sy(i)), .24 * PPU, .2 * PPU); g.fillStyle = '#5ab8ff'; g.fillRect(cx(x - .08), cy(sy(i) - .09), .16 * PPU, .09 * PPU); }
  // fault lines glow up from the depths
  if (st.faults > 0) FAULTS.forEach(([, pts]) => { const n = Math.max(2, Math.ceil(st.faults * pts.length)); g.lineWidth = 22; g.strokeStyle = 'rgba(255,90,30,.35)'; g.beginPath(); pts.slice(0, n).forEach(([x, y], i) => i ? g.lineTo(cx(x), cy(y)) : g.moveTo(cx(x), cy(y))); g.stroke(); g.lineWidth = 9; g.strokeStyle = '#ff7a2a'; g.stroke(); g.lineWidth = 3; g.strokeStyle = '#ffe0a0'; g.stroke(); });
  g.restore();
  // soil + grass rim along the surface
  g.lineWidth = .3 * PPU; g.strokeStyle = '#5a3c24'; g.beginPath(); pr.forEach(([x, y], i) => i ? g.lineTo(cx(x), cy(y) + .12 * PPU) : g.moveTo(cx(x), cy(y) + .12 * PPU)); g.stroke();
  g.lineWidth = .1 * PPU; g.strokeStyle = '#5aa040'; g.beginPath(); pr.forEach(([x, y], i) => i ? g.lineTo(cx(x), cy(y) + .03 * PPU) : g.moveTo(cx(x), cy(y) + .03 * PPU)); g.stroke();
  g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); pr.forEach(([x, y], i) => i ? g.lineTo(cx(x), cy(y)) : g.moveTo(cx(x), cy(y))); g.stroke();
  faceT.needsUpdate = true;
}
const fill = new THREE.DirectionalLight(0xc8d4ff, 1.15); fill.position.set(0, 4, FZ + 30); fill.target.position.set(0, -4, FZ); scene.add(fill, fill.target);
const lantern = new THREE.PointLight(0xffb060, 0, 7, 1.3); scene.add(lantern);

// ---------------- buildings ----------------
const winM = glowM([1.7, 1.05, .45]), doorM = glowM([1.0, .55, .22]);
const trap = (bw, tw, h) => new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-bw / 2, 0), new THREE.Vector2(bw / 2, 0), new THREE.Vector2(tw / 2, h), new THREE.Vector2(-tw / 2, h)]));
const HOUSES = [];
function incaHouse(x, z, w, d, h, ry) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  const wm = toon({ map: rep(graniteTex, w / 1.6, h / 1.1) }); bx(w, h, d, wm, g, 0, h / 2, 0, .05);
  const rh = d * .8, half = d / 2, ang = Math.atan2(rh, half), sl = Math.hypot(rh, half) + .3;
  [-1, 1].forEach(s => { const gm = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-half, 0), new THREE.Vector2(half, 0), new THREE.Vector2(0, rh)]), { depth: .22, bevelEnabled: false }), wm);
    gm.rotation.y = Math.PI / 2; gm.position.set(s * (w / 2) - (s > 0 ? .22 : 0), h, 0); gm.castShadow = true; g.add(gm);
    const r = new THREE.Mesh(new THREE.BoxGeometry(w + .35, .16, sl), thatchM); r.position.set(0, h + rh / 2 + .02, s * (half / 2 + .04)); r.rotation.x = s * (Math.PI / 2 - ang); r.castShadow = true; g.add(r); });
  const dr = new THREE.Mesh(trap(.5, .36, .78), doorM); dr.position.set(-w * .18, .02, d / 2 + .012); g.add(dr);
  const wi = new THREE.Mesh(trap(.26, .19, .3), winM); wi.position.set(w * .22, h * .45, d / 2 + .012); g.add(wi);
  HOUSES.push(g); return g;
}
[[-.6, FZ - 4.2, 2.0, 1.6, 1.3, .05], [2.0, FZ - 5.6, 2.2, 1.7, 1.4, -.04], [4.8, FZ - 5.0, 2.0, 1.6, 1.3, .03], [7.6, FZ - 4.6, 2.2, 1.7, 1.4, -.05], [-.2, FZ - 7.8, 2.0, 1.6, 1.4, 0],
  [3.2, FZ - 8.8, 2.4, 1.8, 1.5, .04], [6.6, FZ - 8.2, 2.0, 1.6, 1.3, -.03], [8.4, FZ - 11.4, 2.0, 1.6, 1.3, 0], [1.8, FZ - 12.4, 2.2, 1.7, 1.4, .02], [5.4, FZ - 12.8, 2.0, 1.6, 1.3, -.02], [-1.0, FZ - 11.6, 1.8, 1.5, 1.3, 0]]
  .forEach(a => incaHouse(...a));
// Intihuatana: stepped platform with the carved hitching-post stone at the high point
{ const g = new THREE.Group(); g.position.set(4.2, 0, FZ - 15.8); scene.add(g); HOUSES.push(g); [[3.2, .4], [2.4, .4], [1.6, .4]].forEach(([s, h], k) => bx(s, h, s, wallM, g, 0, h / 2 + k * .4, 0));
  bx(.5, .6, .4, granM, g, 0, 1.5, 0); bx(.18, .5, .18, granM, g, .08, 1.95, 0); }
// torches on posts (always lit; torch-lit night)
const TORCH = [[-1.7, FZ - .5], [9.1, FZ - .5], [1.1, FZ - 3.0], [6.2, FZ - 3.0], [-4.6, FZ - 1.2]].map(([x, z], i) => { const y = i === 4 ? sy(1) : 0;
  const p = new THREE.Mesh(new THREE.CylinderGeometry(.04, .05, 1.2), toon({ color: 0x5a3a22 })); p.position.set(x, y + .6, z); scene.add(p); addFire(x, y + 1.15, z, .2); const f = fires[fires.length - 1]; f.k = .35; return { f, i }; });

// ---------------- props ----------------
const quarry = []; [[8.4, FZ - 1.7, .75], [9.1, FZ - 2.3, .6], [7.9, FZ - 2.5, .55], [8.9, FZ - 1.2, .4]].forEach(([x, z, r]) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), granM); m.position.set(x, r * .6, z); m.castShadow = true; scene.add(m); quarry.push(m); });
const splitBlock = bx(.55, .4, .45, granM, scene, 7.75, .2, FZ - 1.3);
const WALL_X = 3.4, WALL_Z = FZ - 2.2;
// ordinary mortar wall that collapses
const BRICKS = [], mortar = bx(2.4, 1.05, .34, toon({ color: 0x9a7a58 }), scene, WALL_X, .52, WALL_Z, .02);
for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const w = .36, x = WALL_X - 1.2 + .2 + c * .4 + (r % 2) * .1 - .05; if (x > WALL_X + 1.15) continue; const m = bx(w, .22, .4, toon({ color: [0xb08a62, 0xa07a54, 0xbc966c][(r + c) % 3] }), scene, x, .14 + r * .26, WALL_Z, .03);
  BRICKS.push({ m, x, y: .14 + r * .26, vx: (rnd() - .5) * 2.2, vy: 1 + rnd() * 1.5, vz: .8 + rnd() * 1.4, rz: (rnd() - .5) * 6 }); }
// interlocking granite wall (no mortar)
const BLOCKS = []; { const courses = [.42, .36, .32]; let y = 0; courses.forEach((hh, r) => { let x = WALL_X - 1.2; while (x < WALL_X + 1.19) { let w = .42 + rnd() * .4; if (x + w > WALL_X + 1.2 - .3) w = WALL_X + 1.2 - x; const v = rnd();
      const m = bx(w - .012, hh - .012, .5, toon({ color: new THREE.Color().setHSL(.58, .05, .56 + v * .08) }), scene, x + w / 2, y + hh / 2, WALL_Z, .05); BLOCKS.push({ m, x: x + w / 2, y: y + hh / 2, r, ph: rnd() * 6, w }); x += w; } y += hh; }); }
BLOCKS.forEach((b, i) => b.tb = wt(8, 'cut') - .25 + i * (wt(8, 'knife') - .5 - wt(8, 'cut')) / BLOCKS.length);
const SEAM = BLOCKS.find(b => b.r === 1 && b.x > WALL_X - .2) || BLOCKS[4];
const knife = new THREE.Group(); scene.add(knife);
{ const bl = new THREE.Mesh(new THREE.BoxGeometry(.02, .12, .6), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0xe8eef6, emissive: 0x667788 })); bl.position.z = -.3; knife.add(bl);
  const hd = new THREE.Mesh(new THREE.BoxGeometry(.05, .11, .3), toon({ color: 0x5a3a22 })); hd.position.z = .15; knife.add(hd); }
// drainage channels on the plateau + terraces
const CHANS = DRAINS.map((x, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(.26, .06, 15), toon({ color: 0x5a544c })); m.position.set(x, .03, FZ - 7.6); scene.add(m);
  const wv = new THREE.Mesh(new THREE.BoxGeometry(.16, .065, 15), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0x4aa8f0, emissive: 0x1a5a9a })); wv.position.set(x, .035, FZ - 7.6); scene.add(wv); return { m, wv, k }; });
// canal from the mountain spring + sixteen fountains
const CANAL_PTS = [[13.5, FZ - 1.3], [12.4, FZ - 1.15], [11, FZ - 1.0], [9.8, FZ - .7], [9.2, FZ - .45]].map(([x, z]) => new THREE.Vector3(x, (x > PL1 ? rpY(x) : 0) + .06, z));
const canalSeg = []; for (let i = 0; i < CANAL_PTS.length - 1; i++) { const a = CANAL_PTS[i], b = CANAL_PTS[i + 1], L = a.distanceTo(b), mid = a.clone().add(b).multiplyScalar(.5);
  const st = new THREE.Mesh(new THREE.BoxGeometry(.3, .12, L), granD); st.position.copy(mid); st.lookAt(b); scene.add(st);
  const wv = new THREE.Mesh(new THREE.BoxGeometry(.17, .13, 1), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0x5ab8ff, emissive: 0x1a6ab0 })); scene.add(wv); canalSeg.push({ a, b, L, wv }); }
const CANAL_L = canalSeg.reduce((s, c) => s + c.L, 0);
const spring = bx(.5, .4, .4, granD, scene, 13.6, rpY(13.6) + .15, FZ - 1.45);
const FOUNT = Array.from({ length: 16 }, (_, k) => { const x = 8.8 - k * .6, g = new THREE.Group(); g.position.set(x, 0, FZ - .45); scene.add(g); bx(.42, .16, .34, granD, g, 0, .08, 0);
  const sp = bx(.08, .32, .08, granM, g, 0, .2, -.13); const w = new THREE.Mesh(new THREE.BoxGeometry(.3, .02, .22), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0x5ab8ff, emissive: 0x1a6ab0 })); w.position.y = .165; g.add(w);
  return { g, w, x }; });
// llamas
function llama3D(col = 0xf2ece0, s = 1) { const g = new THREE.Group(), m = M(col), d = M(0x3a2a1a), add = (geo, mat, p, x, y, z, sx = 1, sy = 1, sz = 1) => { const q = new THREE.Mesh(geo, mat); q.position.set(x, y, z); q.scale.set(sx, sy, sz); q.castShadow = true; p.add(q); return q; };
  add(new THREE.CapsuleGeometry(.2, .42, 6, 12), m, g, 0, .62, 0).rotation.z = Math.PI / 2;
  const neck = new THREE.Group(); neck.position.set(.28, .7, 0); g.add(neck); add(new THREE.CapsuleGeometry(.09, .42, 4, 10), m, neck, 0, .26, 0);
  const hd = new THREE.Group(); hd.position.set(.04, .56, 0); neck.add(hd); add(new THREE.SphereGeometry(.12, 12, 10), m, hd, 0, 0, 0, 1.1, 1, .9); add(new THREE.SphereGeometry(.07, 10, 8), m, hd, .12, -.03, 0, 1.3, .9, .9);
  [-1, 1].forEach(z => { add(new THREE.ConeGeometry(.035, .16, 8), m, hd, -.03, .15, z * .06); add(new THREE.SphereGeometry(.022, 8, 6), d, hd, .07, .04, z * .075); });
  add(new THREE.BoxGeometry(.32, .04, .46), M(0xc84a3a), g, 0, .83, 0); // woven blanket
  const legs = [[.2, .1], [.2, -.1], [-.2, .1], [-.2, -.1]].map(([x, z]) => { const L = new THREE.Group(); L.position.set(x, .5, z); g.add(L); add(new THREE.CylinderGeometry(.045, .035, .5), m, L, 0, -.25, 0); return L; });
  add(new THREE.SphereGeometry(.07, 8, 6), m, g, -.34, .7, 0); g.userData = { neck, hd, legs }; g.scale.setScalar(s); scene.add(g); return g; }
function llamaAnim(l, t, walk) { const u = l.userData; u.legs.forEach((L, i) => L.rotation.z = walk ? Math.sin(t * 8 + (i === 0 || i === 3 ? 0 : Math.PI)) * .45 : 0); u.neck.rotation.z = Math.sin(t * 1.3) * .08 - .05; u.hd.rotation.z = Math.sin(t * 2.1 + 1) * .12; }

// ---------------- cast (Inca dress: tunics with woven belts, black bowl haircuts, llautu headbands) ----------------
Object.assign(CAST, {
  emp: { skin: '#c68a5c', shirt: ['#d8a020', '#a8761a'], pants: '#5a3a24', hat: 'none', robe: true, belt: '#c83a2a', shoes: '#7a4a24', brow: '#1a1008' },
  w1: { skin: '#c4855a', shirt: ['#c84a3a', '#943024'], pants: '#5a3a24', hat: 'none', robe: true, belt: '#f0c040', shoes: '#6a4a2a', brow: '#1a1008' },
  w2: { skin: '#b97c50', shirt: ['#3a6ab8', '#284e8a'], pants: '#5a3a24', hat: 'none', robe: true, belt: '#e8e0d0', shoes: '#6a4a2a', brow: '#1a1008' },
  w3: { skin: '#cc9064', shirt: ['#7a5a9a', '#58407a'], pants: '#5a3a24', hat: 'none', robe: true, belt: '#f0c040', shoes: '#6a4a2a', brow: '#1a1008' },
  wom: { skin: '#c98e62', shirt: ['#2a8a7a', '#1e6a5e'], hat: 'scarf', veil: '#c83a4a', robe: true, shoes: '#6a4a2a', brow: '#1a1008' },
  kidI: { skin: '#c4855a', shirt: ['#e8a020', '#c07a10'], pants: '#5a3a24', hat: 'none', robe: true, shoes: '#6a4a2a', brow: '#1a1008' },
  conq: { skin: '#f0c0a0', shirt: ['#a8b0ba', '#707a88'], pants: '#5a2a2a', hat: 'none', beard: '#3a2414', belt: '#5a3a1c', shoes: '#2a1a10' },
  expl: { skin: '#f2c6a2', shirt: ['#c8b48a', '#a8946a'], pants: '#8a7a5a', hat: 'none', stache: '#5a3a20', belt: '#5a3a1c', shoes: '#4a2a18' },
  guide: { skin: '#b97c50', shirt: ['#a83a4a', '#7a2a38'], pants: '#3a3030', hat: 'none', shoes: '#4a3020', brow: '#1a1008' },
  fam: { skin: '#c4855a', shirt: ['#3a8a4a', '#2a6a38'], pants: '#3a3030', hat: 'cap', capC: 0x5a3a2a, shoes: '#4a3020', stache: '#1a1008' },
});
function incaHair(p, band = 0xc83a2a) { const h = p.userData.head; mesh(new THREE.SphereGeometry(.315, 20, 12, 0, Math.PI * 2, 0, Math.PI * .47), M(0x15100c), h, 0, .02, -.02);
  mesh(new THREE.SphereGeometry(.31, 16, 10, Math.PI * .15, Math.PI * .7, Math.PI * .3, Math.PI * .45), M(0x15100c), h, 0, -.02, -.04).rotation.y = Math.PI;
  mesh(new THREE.TorusGeometry(.305, .035, 8, 26), M(band), h, 0, .11, 0).rotation.x = Math.PI / 2; return p; }
function addPick(p) { const h = G(); h.position.set(0, -.15, 0); p.userData.arms[1].j2.add(h);
  mesh(new THREE.CylinderGeometry(.022, .022, .55), M(0x7a4e26), h, 0, -.02, .22).rotation.x = Math.PI / 2;
  mesh(new THREE.ConeGeometry(.035, .24, 8), M(0x8a8a90), h, 0, .1, .47); mesh(new THREE.ConeGeometry(.035, .24, 8), M(0x8a8a90), h, 0, -.14, .47).rotation.x = Math.PI; return p; }
const emp = incaHair(person3D('emp'), 0xd8a020); { const h = emp.userData.head; [-1, 1].forEach(s => mesh(new THREE.CylinderGeometry(.09, .09, .03, 16), M(0xf0c030), h, s * .3, -.02, 0).rotation.z = Math.PI / 2);
  for (let k = 0; k < 7; k++) mesh(new THREE.BoxGeometry(.03, .08, .02), M(0xd8282a), h, -.12 + k * .04, .2, .27); [-1, 0, 1].forEach(s => mesh(new THREE.ConeGeometry(.03, .3, 6), M(s ? 0xf0f0e8 : 0x2a2a2a), h, s * .07, .45, -.05).rotation.z = -s * .25); }
const w1 = addPick(incaHair(person3D('w1'))), w2 = addPick(incaHair(person3D('w2'), 0xf0c040)), w3 = incaHair(person3D('w3', { hammer: true }));
const wom = person3D('wom'), kid = incaHair(person3D('kidI', { s: .72 }), 0x3a6ab8);
const cq = [0, 1].map(i => { const p = person3D('conq', { torch: i === 0 }), h = p.userData.head, st = M(0xb8c0ca);
  mesh(new THREE.SphereGeometry(.33, 18, 10, 0, Math.PI * 2, 0, Math.PI * .5), st, h, 0, .06, 0); mesh(new THREE.CylinderGeometry(.5, .5, .03, 22), st, h, 0, .08, 0, 1, 1, .75);
  mesh(new THREE.TorusGeometry(.26, .03, 6, 18, Math.PI), st, h, 0, .3, 0).rotation.y = Math.PI / 2; return p; });
const expl = person3D('expl'); { const h = expl.userData.head, hm = M(0x8a6a40); mesh(new THREE.CylinderGeometry(.48, .48, .03, 22), hm, h, 0, .15, 0); mesh(new THREE.CylinderGeometry(.25, .29, .22, 18), hm, h, 0, .26, 0); }
const guide = person3D('guide', { torch: true }); { const h = guide.userData.head; mesh(new THREE.ConeGeometry(.32, .45, 16), M(0xc83a2a), h, 0, .25, -.02); [-1, 1].forEach(s => mesh(new THREE.BoxGeometry(.05, .22, .14), M(0xc83a2a), h, s * .29, -.08, 0)); mesh(new THREE.SphereGeometry(.05, 8, 6), M(0xf0c040), h, 0, .5, -.04); }
const fam = person3D('fam'), wom2 = person3D('wom', { shirt: ['#8a3a8a', '#5e2a5e'], veil: '#2a6ab8' }), kid2 = person3D('kid', { s: .7 });
const ll1 = llama3D(0xf2ece0), ll2 = llama3D(0x8a5a3a, .9);
CLIP.walk = (t, s = 0) => { const q = P0(), c = t * 7 + s, si = Math.sin(c); q.y = Math.abs(Math.cos(c)) * .02; q.lL = si * .45; q.kL = Math.max(0, -Math.sin(c - .9)) * .6 + .05; q.lR = -si * .45; q.kR = Math.max(0, Math.sin(c - .9)) * .6 + .05;
  q.aL = [-si * .4, 0, .14]; q.aR = [si * .4, 0, -.14]; q.eL = q.eR = -.3; q.hy = Math.sin(t * .8 + s) * .2; return q; };
CLIP.cheer = (t, s = 0) => { const q = P0(), c = t * 8 + s, j = Math.max(0, Math.sin(c)); q.y = j * .12; q.sq = 1 + (1 - j) * .05 - .02;
  q.aL = [0, 0, 2.6 + Math.sin(c * 2) * .25]; q.aR = [0, 0, -2.6 - Math.sin(c * 2 + 1) * .25]; q.eL = q.eR = -.25; q.lL = q.lR = -(1 - j) * .3; q.kL = q.kR = (1 - j) * .6; q.mouth = 1; q.brow = .2; q.hx = -.15; return q; };
CLIP.push = (t, k = 1) => { const q = CLIP.walk(t * .5); q.lean = .45; q.tLean = .15; q.aL = [-1.5, 0, .2]; q.aR = [-1.5, 0, -.2]; q.eL = q.eR = -.25; q.brow = .9; q.mouth = .6 * k; q.hx = -.3; return q; };
CLIP.point = (t, s = 0) => { const q = CLIP.idle(t, s); q.aR = [-1.45 + Math.sin(t * 2) * .05, 0, -.25]; q.eR = -.05; q.hx = -.12; q.mouth = .35 + .3 * Math.sin(t * 9); q.brow = .3; return q; };
CLIP.carry = (t, s = 0) => { const q = CLIP.walk(t, s); q.aL = [-1.1, 0, .35]; q.aR = [-1.1, 0, -.35]; q.eL = q.eR = -.9; return q; };
CLIP.lookUp = (t, s = 0) => { const q = CLIP.idle(t, s); q.hx = -.45; q.hy = Math.sin(t * .9 + s) * .5; q.brow = .7; return q; };
CLIP.wave = (t, s = 0) => { const q = CLIP.idle(t, s); q.aR = [0, 0, -2.5 - Math.sin(t * 9 + s) * .35]; q.eR = -.3 - Math.sin(t * 9 + s) * .3; q.mouth = .8; q.brow = .3; return q; };
CLIP.hop = (t, k) => { const q = CLIP.climb ? null : null; const j = Math.sin(Math.PI * cl01(k)); const r = CLIP.walk(t * 1.4); r.y = j * .1; r.aL = [-.9 * j, 0, .3]; r.aR = [-.9 * j, 0, -.3]; return r; };

// ---------------- dig / hammer schedules ----------------
const HITS = [];
const phase = (who, t) => { let last = null; for (const h of HITS) if (h.who === who && h.t <= t) last = h; return last ? ((t - last.t) % .42 + .42) % .42 : .5; };
const swing = (who, t, a, b) => (t >= a && t < b) ? CLIP.hammer(t, phase(who, t)) : CLIP.idle(t);
function hits(who, a, b, x, y, z, col = 0xd8c8b0, snd = 'dig') { for (let t = a; t < b; t += .42) { HITS.push({ who, t }); dust(x, y, z, t + .04, col); sfx(snd, t + .04, .45); } }

// ---------------- timings ----------------
const RAIN0 = S(1) - .1, RAIN1 = E(4) + .5, SLIDE = wt(1, 'sliding') - .3;
const BUL0 = wt(3, 'soaks'), FIX = wt(3, 'fill'), LAY1 = wt(3, 'drain') + .4;
const RUSH = wt(4, 'rushes') - .3, CUT = wt(4, 'cut'), GRAN = wt(5, 'granite');
const FLT = wt(6, 'fault') - .2, QK1 = wt(6, 'earthquake'), APART = wt(6, 'apart') - .15;
const KN = wt(8, 'knife'), QK2 = wt(9, 'earthquake') - .1, SETTLE = wt(9, 'settle'), CITY = E(8) + .1;
const CAN0 = wt(10, 'canal') - .2, FT0 = wt(10, 'sixteen') - .4, FT1 = wt(10, 'fountains') + .5;
const CONG = S(11), SPAN = S(12), Y1911 = S(13), FAMS = wt(13, 'families');
const quake = t => { const a = t > QK1 && t < APART + .9 ? 1 : 0, b = t > QK2 && t < SETTLE + .2 ? 1 - cl01((t - SETTLE + .5) / .7) : 0; return Math.max(a, b); };
// carve dust + sfx per step
for (let i = 0; i < NST; i++) { const x = (sx0(i) + sx1(i)) / 2, t = carveT(i); for (let k = 0; k < 6; k++) spawn('puff', x + (rnd() - .5) * SW, sy(i) + .3, FZ - .3 - rnd(), t + k * .015, { vx: (rnd() - .5) * 1.5, vy: .6 + rnd(), size: .35 + rnd() * .3, life: .8, color: 0x9a7a5a }); sfx('thud', t, .55); sfx('dig', t - .1, .5); }
hits(w1, TER0 - .2, carveT(2), -4.6, sy(1) + .7, FZ - .5); hits(w2, TER0, carveT(5), -8.2, sy(3) + .7, FZ - .5);
hits(w3, GRAN - 1.3, GRAN + .1, 7.9, .7, FZ - 1.3, 0xd8d4cc, 'stone');
hits(w1, CUT - .1, E(4), .3, .3, FZ - 1.5); hits(w2, CUT + .1, E(4), -1.0, .3, FZ - 1.5);
for (let k = 0; k < 10; k++) spawn('puff', 7.75, .35, FZ - 1.3, GRAN + .1 + k * .01, { vx: (rnd() - .5) * 2, vy: .5 + rnd() * 1.4, grav: 3, size: .2 + rnd() * .2, life: .7, color: 0xd8d4cc });
// mudslide: mud puffs stream down the slope
for (let t = SLIDE; t < E(1) + .2; t += .03) { const f = rnd(), x = lerp(-2.5, -12.5, f); spawn('puff', x, slopeY(x) + .15, FZ - .2 - rnd() * 3, t, { vx: -1.6, vy: -1.0, size: .3 + rnd() * .3, life: .9, color: 0x6a4a2a }); }
// rain soaking in; water draining down through the gravel; water rushing; channels
for (let t = BUL0; t < FIX; t += .05) { const i = Math.floor(rnd() * 4), x = lerp(sx0(i) + .4, sx1(i) - .1, rnd()); spawn('puff', x, sy(i) - .05, FZ + .08, t, { vy: -.35, size: .07, life: .9, color: 0x5ab8ff }); }
for (let t = FIX + 1; t < E(3) + .3; t += .04) { const i = Math.floor(rnd() * 4), x = lerp(sx0(i) + .4, sx1(i) - .1, rnd()); spawn('puff', x, sy(i) - .1, FZ + .08, t, { vy: -1.5, size: .07, life: .55, color: 0x5ab8ff }); }
for (let t = RUSH; t < CUT + .4; t += .025) { const x0 = 9 - rnd() * 11; spawn('puff', x0, .15, FZ - 1 - rnd() * 12, t, { vx: -4.5, size: .25, life: .9, color: 0x7ac8ff }); const i = Math.floor(rnd() * NST); spawn('puff', sx0(i) + .1, sy(i) + .1, FZ - .3 - rnd() * 10, t, { vx: -.6, vy: -.4, grav: 6, size: .22, life: .6, color: 0x9ad8ff }); }
for (let t = CUT + .6; t < E(4) + .4; t += .05) DRAINS.forEach(x => { if (rnd() < .5) spawn('puff', x, .12, FZ - 1, t, { vy: 0, vx: 0, size: .12, life: .3, color: 0x7ac8ff }); });
// bricks crumble
for (let k = 0; k < 24; k++) spawn('puff', WALL_X + (rnd() - .5) * 2.4, .3 + rnd() * .8, WALL_Z + .3, APART + rnd() * .3, { vx: (rnd() - .5) * 1.5, vy: .4 + rnd(), size: .4 + rnd() * .3, life: 1.0, color: 0xb89a78 });
// fountains splash
for (let t = FT0; t < E(10) + .6; t += .06) FOUNT.forEach((f, k) => { if (t > FT0 + k * .13 && rnd() < .25) spawn('puff', f.x, .26, FZ - .4, t, { vx: (rnd() - .5) * .4, vy: .8, grav: 6, size: .06, life: .35, color: 0xbfe8ff }); });
// sound design
sfx('thunder', RAIN0 + .1, 1); sfx('thunder', wt(3, 'pushes') - .2, .8); sfx('roll', SLIDE, .9); sfx('roll', SLIDE + 1.2, .7); sfx('stone', BUL0 + .9, .6); sfx('stone', BUL0 + 1.7, .7);
sfx('stream', RUSH, 1.1); sfx('stream', CUT + .6, .8); sfx('stone', GRAN + .1, 1); sfx('thud', GRAN + .2, .6);
sfx('rumble', QK1, 1); BRICKS.forEach((b, i) => i % 4 === 0 && sfx('thud', APART + .2 + i * .02, .7)); sfx('boom', APART + .1, .6);
BLOCKS.forEach(b => sfx('stone', b.tb + .28, .55)); sfx('clink', KN + .55, 1); sfx('clink', KN + .75, .5);
sfx('rumble', QK2, 1.2); [0, .25, .5, .75, 1.0, 1.3, 1.6].forEach(o => sfx('tick', QK2 + .4 + o, .9)); sfx('thud', SETTLE + .1, .8);
sfx('drip', S(10) + .2, .8); sfx('stream', CAN0 + .2, .9); FOUNT.forEach((f, k) => k % 2 === 0 && sfx('pop', FT0 + k * .13, .45)); sfx('splash', FT0 + .2, .6);
sfx('cheer', CONG - .1, 1); sfx('rise', wt(11, 'machu') - .3, .8); sfx('crowd', CONG + .4, .7);
sfx('hum', S(0) + 2.2, .7); sfx('hum', FAMS + .3, .6); sfx('wind', SPAN - .2, 1.2); sfx('wind', SPAN + 1.4, .8);
[0, .45, .9, 1.35, 1.8].forEach(o => sfx('tick', SPAN + o, .5));
sfx('pop', wt(0, 'peru') + .05, .6); sfx('pop', wt(2, 'terraces'), .7); sfx('pop', wt(3, 'gravel'), .7); sfx('pop', wt(4, 'channels'), .7); sfx('pop', GRAN, .7); sfx('pop', FLT + .3, .7); sfx('pop', wt(7, 'mortar'), .7); sfx('pop', wt(13, 'nineteen'), .7);
[S(1), S(2) + .2, S(3) + .3, S(4) + .3, S(5) + .2, S(6) + .4, wt(6, 'earthquake') - .2, S(10) + .1, wt(10, 'sixteen') - .3, E(11) - .9, S(12) + .1, S(13) + .2, FAMS - .3, E(13) - .3].forEach(t => sfx('whoosh', t, .8));
// light flashes (lightning)
const FLASH = [RAIN0 + .1, wt(3, 'pushes') - .2];

// ---------------- rain ----------------
const RN = 700, rainM = new THREE.InstancedMesh(new THREE.BoxGeometry(.012, .45, .012), new THREE.MeshBasicMaterial({ color: 0xaac8ff, transparent: true, opacity: .45 }), RN), rainD = [];
rainM.frustumCulled = false; scene.add(rainM); for (let i = 0; i < RN; i++) rainD.push([-16 + rnd() * 30, rnd() * 18, FZ - 12 + rnd() * 18, rnd()]);
const RMt = new THREE.Matrix4(), RQt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, .15)), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(1, 1, 1);
function updateRain(t) { const on = t > RAIN0 && t < RAIN1; rainM.visible = on; if (!on) return; rainD.forEach(([x, y, z, ph], i) => { const yy = 9 - ((t * 13 + ph * 18 + y) % 18); RMt.compose(V1.set(x - yy * .15, yy, z), RQt, V2); rainM.setMatrixAt(i, RMt); }); rainM.instanceMatrix.needsUpdate = true; }

// ---------------- crowd for the reveal ----------------
const cN = 150, cBody = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.1, .2, 3, 8), toon({ color: 0xffffff }), cN), cHead = new THREE.InstancedMesh(new THREE.SphereGeometry(.1, 10, 8), toon({ color: 0xc4855a }), cN);
cBody.frustumCulled = cHead.frustumCulled = false; scene.add(cBody, cHead); const CROWD = [];
const cCols = [0xc84a3a, 0x3a6ab8, 0xd8a020, 0x2a8a7a, 0x7a5a9a, 0xe8a020].map(c => new THREE.Color(c));
for (let i = 0; i < cN; i++) { let x, y, z; if (i < 60) { const s = i % NST; x = lerp(sx0(s) + .3, sx1(s) - .3, rnd()); y = sy(s); z = FZ - .8 - rnd() * 10; } else { x = -1.5 + rnd() * 10.5; y = 0; z = FZ - 1 - rnd() * 14; }
  CROWD.push([x, y, z, CONG - .2 + rnd() * .8, rnd() * 9]); cBody.setColorAt(i, cCols[i % cCols.length]); }
const RM = new THREE.Matrix4();

// ---------------- camera ----------------
const KEYS = [
  [0, [-7, 10, FZ + 34], [2, -1, FZ - 8], 46], [2.4, [1.5, 3.2, FZ + 12], [3, .5, FZ - 3], 45], [S(1) - .5, [3.4, 1.5, FZ + 5.8], [3.6, 1.0, FZ - 1], 44],
  [S(1) + .5, [-4, 1.5, FZ + 13], [-6, -2.8, FZ - 1], 46], [E(1), [-6, .5, FZ + 11], [-7, -3.3, FZ - 1], 46],
  [S(2) + .5, [-6.5, 1.5, FZ + 15], [-7.2, -3.5, FZ - 1.5], 46], [E(2) + .1, [-5.5, 2.5, FZ + 14], [-7, -3.5, FZ - 2], 46],
  [S(3) + .6, [-5.0, -1.7, FZ + 6.8], [-5.0, -2.3, FZ], 44], [E(3), [-5.6, -2.1, FZ + 6.2], [-5.6, -2.5, FZ], 44],
  [S(4) + .5, [0, 4, FZ + 16], [-2.5, -1.5, FZ - 4], 46], [wt(4, 'channels'), [-1, 5.5, FZ + 12], [-1, -.5, FZ - 5], 46], [E(4), [-2.5, 3.5, FZ + 13], [-3, -1.5, FZ - 3], 46],
  [S(5) + .4, [7.9, 1.4, FZ + 5.2], [8.0, .7, FZ - 1.6], 44], [E(5), [7.5, 1.2, FZ + 4.6], [7.8, .7, FZ - 1.6], 43],
  [S(6) + .5, [2.2, .5, FZ + 35], [2.2, -2.5, FZ], 48], [QK1 - .3, [2.2, .2, FZ + 33], [2.2, -2.5, FZ], 48], [QK1 + .5, [3.4, 1.3, FZ + 6], [3.4, .6, WALL_Z], 44], [E(6), [3.4, 1.2, FZ + 5.4], [3.4, .6, WALL_Z], 44],
  [S(7) + .3, [3.4, 1.5, FZ + 6], [3.4, .6, WALL_Z], 44], [S(8) + .2, [3.2, 1.0, FZ + 4.4], [3.4, .55, WALL_Z], 43],
  [KN - .1, [SEAM.x + 1.5, SEAM.y + .35, WALL_Z + 1.4], [SEAM.x, SEAM.y, WALL_Z + .3], 40], [E(8), [SEAM.x + 1.4, SEAM.y + .4, WALL_Z + 1.6], [SEAM.x, SEAM.y, WALL_Z + .3], 40],
  [S(9) + .3, [3.4, 1.4, FZ + 5], [3.4, .6, WALL_Z], 44], [SETTLE, [4, 4, FZ + 14], [4, 0, FZ - 6], 46], [E(9), [5, 4.5, FZ + 13], [6, .5, FZ - 5], 46],
  [S(10) + .3, [13.0, 3.8, FZ + 4.2], [13.4, 2.8, FZ - 1.3], 44], [CAN0 + 1.2, [10.4, 2.2, FZ + 4.6], [10.2, .7, FZ - 1], 44],
  [FT0 + .3, [4.3, 3.6, FZ + 17], [4.3, .2, FZ - .8], 45], [E(10), [4.3, 3.2, FZ + 15.5], [4.3, .2, FZ - .8], 45],
  [CONG + .3, [3.5, 1.8, FZ + 7], [3.5, .8, FZ - 2], 44], [E(11) - .2, [-6, 9, FZ + 28], [2, -1, FZ - 10], 47],
  [SPAN + .4, [-17.5, -5.4, FZ + 8], [-19.8, -6.5, FZ - 1], 44], [E(12), [-17, -4.6, FZ + 8.5], [-16, -3.6, FZ - 2], 45],
  [Y1911 + .5, [-12.5, -5, FZ + 7], [-12.5, -6.3, FZ - 1], 44], [FAMS, [-8, -1.8, FZ + 9], [-8, -3.2, FZ - 1], 45], [E(13), [-5, 5, FZ + 22], [1, -1.5, FZ - 6], 46],
  [DUR, [-6.5, 9, FZ + 31], [2, -1, FZ - 8], 46]];
const cp = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[1])), false, 'centripetal');
const cl = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[2])), false, 'centripetal');
function camAt(t) { let i = KEYS.findIndex((k, j) => j < KEYS.length - 1 && t >= k[0] && t < KEYS[j + 1][0]); if (i < 0) i = KEYS.length - 2;
  const a = KEYS[i], b = KEYS[i + 1], f = cl01((t - a[0]) / (b[0] - a[0])), u = (i + f) / (KEYS.length - 1);
  return { p: cp.getPoint(u), l: cl.getPoint(u), fov: lerp(a[3], b[3], f) }; }
function setCamT(t) { const c = camAt(t); camera.position.copy(c.p); const q = quake(t); camDrift(t, .03, q * .14); camera.lookAt(c.l); camera.fov = c.fov; camera.updateProjectionMatrix(); }

// ---------------- per-frame state ----------------
const ALL = [emp, w1, w2, w3, wom, kid, ...cq, expl, guide, fam, wom2, kid2, ll1, ll2, knife];
const on = (p, x, y, z, a, q, t) => { p.visible = true; p.position.set(x, y, z); yaw(p, a); if (q) applyPose(p, q, t); };
function actors(t) {
  ALL.forEach(o => o.visible = false); lantern.intensity = 0;
  TORCH.forEach(({ f }) => f.light.intensity *= f.k);
  // lightning + rain darkening
  const fl = FLASH.some(f => t > f && t < f + .12) ? 1 : 0, rainy = t > RAIN0 && t < RAIN1;
  hemi.intensity = .35 + fl * 2.5 - (rainy ? .08 : 0); sun.intensity = .45 + fl * 2;
  // terrain state: slices carved, bulging steps
  SLICES.forEach((s, i) => { const c = carved(i, t); s.sl.visible = !c; s.trees.forEach((tr, k) => { tr.visible = !c; const sk = cl01((t - SLIDE - k * .1) / 2.2) * (k % 2 ? 1 : .6); tr.position.x = tr.userData.x0 ?? (tr.userData.x0 = tr.position.x);
      tr.position.x = tr.userData.x0 - sk * 1.6; tr.position.y = slopeY(tr.position.x); tr.rotation.z = sk * .7; }); });
  const bulge = t > BUL0 && t < FIX + .6 ? cl01((t - BUL0) / 1.6) * (1 - cl01((t - FIX) / .6)) : 0;
  STEPS.forEach((g, i) => { g.position.x = (sx0(i) + sx1(i)) / 2 - bulge * .12 * (i < 4 ? 1 : .5) + (bulge > .2 ? Math.sin(t * 30 + i) * .01 : 0); });
  drawFace(t, { wet: t > BUL0 && t < FIX + 1.5 ? cl01((t - BUL0) / 1.2) * (1 - cl01((t - FIX - .5) / 1)) : 0, bulge, layers: cl01((t - FIX) / (LAY1 - FIX)), drains: cl01((t - CUT) / 1.4), faults: t > FLT && t < S(7) ? cl01((t - FLT) / 1.2) : 0 });
  // channels on top
  CHANS.forEach(({ m, wv, k }) => { const s = cl01((t - CUT - k * .25) / .5); m.visible = s > 0; m.scale.z = Math.max(.01, s); wv.visible = s > 0 && t > CUT + .5; wv.scale.z = Math.max(.01, s); });
  // canal + fountains
  let rem = CAN0 > t ? 0 : cl01((t - CAN0) / (FT0 - CAN0)) * CANAL_L; canalSeg.forEach(c => { const f = cl01(rem / c.L); rem -= c.L; c.wv.visible = f > 0; if (f > 0) { const e = c.a.clone().lerp(c.b, f); c.wv.position.copy(c.a.clone().add(e).multiplyScalar(.5)).add(new THREE.Vector3(0, .01, 0)); c.wv.lookAt(e.x, e.y + .01, e.z); c.wv.scale.z = Math.max(.01, c.L * f); } });
  FOUNT.forEach((f, k) => { f.g.visible = t > CITY; f.w.visible = t > FT0 + k * .13; });
  // houses (built after the wall lesson), bounce in the quake and settle
  HOUSES.forEach((h, i) => { h.visible = t > CITY; const b = t > QK2 && t < SETTLE + .4 ? Math.abs(Math.sin(t * 13 + i * 1.7)) * .12 * (1 - cl01((t - SETTLE + .3) / .7)) : 0; h.position.y = b; });
  // quarry block splits off
  { const k = ease(cl01((t - GRAN - .05) / .5)); splitBlock.visible = t < CITY; splitBlock.position.set(7.75 - k * .5, .2 + Math.sin(Math.PI * k) * .2, FZ - 1.3 + k * .3); splitBlock.rotation.z = k * .3; }
  // ordinary wall: stands, shakes, collapses; then cleared
  { const vis = t > S(6) - .3 && t < S(7) + .1, a = t - APART; mortar.visible = vis && a < .05; BRICKS.forEach(b => { b.m.visible = vis; if (!vis) return;
      if (a < 0) { const sh = quake(t) ? Math.sin(t * 40 + b.x * 9) * .03 : 0; b.m.position.set(b.x + sh, b.y, WALL_Z); b.m.rotation.set(0, 0, 0); }
      else { const y = Math.max(.11, b.y + b.vy * a - 4.9 * a * a); b.m.position.set(b.x + b.vx * a * .5, y, WALL_Z + Math.min(b.vz * a, 1.2)); b.m.rotation.z = y > .12 ? b.rz * a : b.rz * .3; } }); }
  // interlocking granite blocks
  BLOCKS.forEach((b, i) => { const k = cl01((t - b.tb) / .3); b.m.visible = t > b.tb && t > S(7); let y = b.y + (1 - easeB(k)) * 1.4;
    if (t > QK2 && t < SETTLE + .4) { const amp = (1 - cl01((t - SETTLE + .3) / .7)) * .1; y += Math.abs(Math.sin(t * 14 + b.ph)) * amp * (1 + b.r * .5); b.m.rotation.z = Math.sin(t * 17 + b.ph) * amp * .5; } else b.m.rotation.z = 0;
    b.m.position.set(b.x, y, WALL_Z); });
  // knife tries to slide into a joint and stops dead
  if (t > KN - .3 && t < E(8) + .2) { const k = ease(cl01((t - KN + .1) / .55)), bump = t > KN + .45 ? Math.sin(cl01((t - KN - .45) / .25) * Math.PI) * .05 : 0;
    const jx = SEAM.x + SEAM.w / 2 - .006; knife.visible = true; knife.position.set(jx, SEAM.y, WALL_Z + .25 + .6 + (1 - k) * .7 + bump); knife.rotation.set(0, 0, 0); }
  // clouds
  CLOUDS.forEach(c => { c.c.position.x = c.x + Math.sin(t * .07 + c.ph) * 1.2; if (c.hide) { const k = cl01((t - SPAN + .2) / 1.0) * (1 - cl01((t - Y1911 - .2) / .8)); c.c.visible = k > .01; c.c.material.opacity = c.op * k; } });
  // crowd
  const cv = t > CONG - .3 && t < E(11) + .3; cBody.visible = cHead.visible = cv;
  if (cv) { CROWD.forEach(([x, y, z, tb, ph], i) => { const s = easeB((t - tb) / .35), j = Math.abs(Math.sin(t * 7 + ph)) * .1; RM.compose(V1.set(x, y + .2 + j, z), RQt.clone().identity(), V2.set(s, s, s).addScalar(.0001)); cBody.setMatrixAt(i, RM);
      RM.compose(V1.set(x, y + .52 + j, z), RQt.clone().identity(), V2.set(s, s, s).addScalar(.0001)); cHead.setMatrixAt(i, RM); }); cBody.instanceMatrix.needsUpdate = cHead.instanceMatrix.needsUpdate = true; if (cBody.instanceColor) cBody.instanceColor.needsUpdate = true; }
  V2.set(1, 1, 1);

  // S0: the emperor points at the bare ridge
  if (t < S(1) - .2) { on(emp, 4.0, 0, FZ - 1.2, .25, t > .8 ? CLIP.point(t) : CLIP.idle(t), t); on(w1, 2.7, 0, FZ - 1.5, .5, CLIP.idle(t, 1), t); on(wom, 5.3, 0, FZ - 1.9, -.4, CLIP.idle(t, 2), t);
    on(ll1, 6.0 - Math.min(t, 2.6) * .3, 0, FZ - 1.4, Math.PI * .95); llamaAnim(ll1, t, t < 2.6); on(kid, 5.0, 0, FZ - 1.0, -.2, CLIP.cheer(t, 2), t); }
  // S1: rain; the slope slides away with a worker on it
  if (t >= S(1) - .2 && t < S(2) - .1) { const k = cl01((t - SLIDE) / 2.5), x = lerp(-5.2, -9.0, ease(k)); on(w1, x, slopeY(x), FZ - .9, -Math.PI / 2 + .3, k > 0 && k < 1 ? CLIP.panic(t) : CLIP.idle(t), t);
    on(w2, -1.3, 0, FZ - .9, -.6, t > SLIDE ? CLIP.panic(t, 1) : CLIP.idle(t, 1), t); on(emp, 1.0, 0, FZ - 1.4, -.5, CLIP.idle(t, 3), t); }
  // S2: carving the terraces
  if (t >= S(2) - .1 && t < S(3) - .2) { const pos = (p, x, i, w, a, b) => on(p, x, carved(i, t) ? sy(i) : slopeY(x), FZ - .8, -Math.PI / 2 + .35, swing(p, t, a, b), t);
    pos(w1, -3.6 - .25, 1, w1, TER0 - .2, carveT(2)); pos(w2, -7.0, 3, w2, TER0, carveT(5)); on(w3, -1.3, 0, FZ - .9, -.7, t > carveT(6) ? CLIP.cheer(t) : CLIP.idle(t), t); }
  // S3: wet soil pushes the walls out; fill with gravel
  if (t >= S(3) - .2 && t < S(4) - .1) { const wet = t > BUL0 + .6 && t < FIX + .4;
    on(w2, sx0(1) - .32, sy(2), FZ - .8, Math.PI / 2, wet ? CLIP.push(t, 1) : t > LAY1 - .8 ? CLIP.cheer(t) : CLIP.idle(t), t);
    on(w3, sx0(0) - .7, sy(1), FZ - .9, -.3, t > FIX ? CLIP.carry(t * .3) : wet ? CLIP.panic(t, 1) : CLIP.idle(t), t); }
  // S4: water rushes, channels get cut
  if (t >= S(4) - .1 && t < S(5) - .1) { on(w1, .3 + .35, 0, FZ - 1.5, -Math.PI / 2 + .3, t < CUT - .1 ? CLIP.panic(t) : swing(w1, t, CUT - .1, E(4)), t);
    on(w2, -1.0 + .35, 0, FZ - 1.5, -Math.PI / 2 + .3, t < CUT ? CLIP.panic(t, 1) : swing(w2, t, CUT + .1, E(4)), t); on(emp, 3.0, 0, FZ - 2.5, -.4, CLIP.idle(t, 2), t); }
  // S5: granite quarry
  if (t >= S(5) - .1 && t < S(6) + .3) { on(w3, 7.15, 0, FZ - 1.3, Math.PI / 2, swing(w3, t, GRAN - 1.3, GRAN + .1), t); on(w1, 6.4, 0, FZ - 1.6, .6, t > GRAN + .3 ? CLIP.cheer(t) : CLIP.idle(t, 1), t); }
  // S6: the ordinary wall shakes apart
  if (t >= QK1 - .3 && t < S(7) - .1) { on(w2, WALL_X - 1.8, 0, FZ - 1.4, .4, quake(t) ? CLIP.panic(t, 1) : CLIP.idle(t), t); on(w1, WALL_X + 1.8, 0, FZ - 1.3, -.4, quake(t) ? CLIP.panic(t) : CLIP.idle(t, 1), t); }
  // S7-S8: building with interlocking blocks
  if (t >= S(7) - .1 && t < S(9) - .1) { on(w2, WALL_X - 1.75, 0, FZ - 1.5, .5, t < S(8) ? CLIP.shrug(t, t - S(7)) : CLIP.idle(t), t); on(w3, WALL_X + 1.75, 0, FZ - 1.5, -.5, CLIP.idle(t, 1), t); }
  // S9: the quake hits; the stones bounce and settle
  if (t >= S(9) - .1 && t < S(10) - .1) { const q = quake(t) > .2; on(w2, WALL_X - 1.6, 0, FZ - 1.3, .4, q ? CLIP.panic(t, 1) : t > SETTLE ? CLIP.cheer(t, 1) : CLIP.idle(t), t);
    on(w3, WALL_X + 1.6, 0, FZ - 1.3, -.4, q ? CLIP.panic(t) : t > SETTLE ? CLIP.cheer(t) : CLIP.idle(t), t); on(kid, WALL_X - .5, 0, FZ - 1.0, .1, q ? CLIP.panic(t, 2) : CLIP.cheer(t, 2), t); on(wom, WALL_X + .6, 0, FZ - 1.2, -.2, q ? CLIP.panic(t, 3) : CLIP.idle(t, 3), t); }
  // S10: spring, canal and fountains
  if (t >= S(10) - .1 && t < S(11) - .2) { on(wom, 3.3, 0, FZ - 1.1, .1, CLIP.idle(t, 3), t); on(kid, 2.7, 0, FZ - .95, .2, t > FT0 + 1 ? CLIP.cheer(t, 2) : CLIP.idle(t, 2), t);
    on(w1, 12.6, rpY(12.6), FZ - 1.9, .3, t > CAN0 ? CLIP.point(t) : CLIP.idle(t), t); const lx = lerp(7.5, 5.6, cl01((t - FT0) / 2.5)); on(ll1, lx, 0, FZ - 1.3, Math.PI, null, t); llamaAnim(ll1, t, t > FT0 && t < FT0 + 2.5); }
  // S11: everyone celebrates
  if (t >= S(11) - .2 && t < S(12) - .1) { [emp, w1, w2, w3, wom, kid].forEach((p, i) => on(p, 1.7 + i * .7, 0, FZ - 1.1 - (i % 2) * .4, (i - 2.5) * .12, CLIP.cheer(t, i * 1.7), t)); on(ll1, 6.6, 0, FZ - 1.7, -.6); llamaAnim(ll1, t, false); }
  // S12: Spanish soldiers search the valley; clouds hide the city
  if (t >= S(12) - .1 && t < S(13) - .1) cq.forEach((p, i) => { const a = SPAN - .2, x = lerp(-24.5 - i * 1.1, -19.6 - i * 1.1, cl01((t - a) / 1.3)); on(p, x, LOW_Y, FZ - 1.4 - i * .4, t < a + 1.3 ? Math.PI / 2 : .3 - i * .4, t < a + 1.3 ? CLIP.walk(t, i) : t < a + 2.0 ? CLIP.lookUp(t, i) : CLIP.shrug(t, t - a - 2.0), t); });
  // S13: 1911 — farmers lead the explorer up; families already live on the terraces
  if (t >= S(13) - .1) {
    const climb = (p, t0) => { const hop = .5, k = (t - t0) / hop; if (k < 0) { on(p, -15.2, LOW_Y, FZ - .8, Math.PI / 2, CLIP.walk(t), t); return; }
      const n = Math.min(NST, Math.floor(k)), f = k - Math.floor(k), lev = i => i < 0 ? [-14.6, LOW_Y] : [sx0(NST - 1 - i) + .6, sy(NST - 1 - i)];
      if (n >= NST - 2) { const [x, y] = lev(NST - 3); on(p, x, y, FZ - .8, .4, t > FAMS + .3 ? CLIP.wave(t) : CLIP.idle(t), t); return; }
      const [ax, ay] = lev(n - 1), [bx2, by] = lev(n); const e = ease(f); on(p, lerp(ax, bx2, e), lerp(ay, by, e) + Math.sin(Math.PI * f) * .35, FZ - .8, Math.PI / 2, CLIP.hop(t, f), t); };
    climb(guide, Y1911 + .2); climb(expl, Y1911 + .55); if (expl.visible) expl.position.z = FZ - 1.3;
    on(fam, sx0(1) + .5, sy(1), FZ - 1.2, -.6, t > FAMS ? CLIP.wave(t, 1) : CLIP.idle(t, 1), t); on(wom2, sx0(0) + .7, sy(0), FZ - 1.4, -.5, t > FAMS ? CLIP.wave(t, 2) : CLIP.idle(t, 2), t);
    on(kid2, sx0(1) + 1.1, sy(1), FZ - .8, -.3, t > FAMS ? CLIP.cheer(t, 3) : CLIP.idle(t, 3), t); on(ll2, sx0(2) + .8, sy(2), FZ - 1.6, -.5); llamaAnim(ll2, t, false);
    lantern.intensity = 4; lantern.position.set(sx0(1) + .8, sy(1) + 1, FZ - .6); }
}
const PLS = []; scene.traverse(o => { if (o.isPointLight) PLS.push(o); });

// ---------------- labels ----------------
const LABELS = []; const lab = (text, t0, t1, y = .2, o = {}) => LABELS.push({ text, t0, t1, y, ...o });
lab('PERU', wt(0, 'peru'), S(0) + 2.6, .2, { bg: '#ffffff' });
lab('TERRACES', wt(2, 'terraces'), E(2) + .3);
lab('GRAVEL', wt(3, 'gravel'), E(3) + .2, .2, { bg: '#e0dad0' });
lab('100+ CHANNELS', wt(4, 'channels'), E(4) + .3, .2, { bg: '#8ad0ff' });
lab('GRANITE', GRAN, E(5) + .2, .2, { bg: '#e0dad0' });
lab('2 FAULT LINES', FLT + .3, QK1 - .1, .2, { bg: '#ff8a4a' });
lab('NO MORTAR', wt(7, 'mortar') - .2, S(8) + 1.2);
lab('16 FOUNTAINS', wt(10, 'fountains') - .1, E(10) + .3, .2, { bg: '#8ad0ff' });
lab('MACHU PICCHU', wt(11, 'machu'), S(12) - .05, .22, { title: true, size: 86 });
lab('1911', wt(13, 'nineteen'), wt(13, 'explorer') + .4, .2, { bg: '#ffffff', size: 72 });
function drawLabels(t) { LABELS.forEach(L => { if (t < L.t0 || t > L.t1) return; let txt = L.text; if (txt === '16 FOUNTAINS') txt = Math.min(16, 1 + Math.floor((t - FT0) / .13)) + ' FOUNTAINS';
  const sz = L.size || 54, sc = easeB((t - L.t0) / .3), fade = Math.min(1, (L.t1 - t) / .2);
  octx.save(); octx.globalAlpha = fade; octx.translate(W / 2, H * L.y); octx.rotate(L.rot ?? -.04); octx.scale(sc, sc);
  octx.font = `900 ${sz}px "Inter Display", Inter, sans-serif`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  if (L.title) { octx.lineWidth = 22; octx.strokeStyle = '#000'; octx.strokeText(txt, 0, 6); const gr = octx.createLinearGradient(0, -sz / 2, 0, sz / 2); gr.addColorStop(0, '#fff2b0'); gr.addColorStop(1, '#f0a020'); octx.fillStyle = gr; octx.fillText(txt, 0, 0); octx.restore(); return; }
  const tw = octx.measureText(txt).width, ph = sz * .5;
  octx.fillStyle = '#000'; octx.beginPath(); octx.roundRect(-tw / 2 - 26 + 6, -ph - 16 + 8, tw + 52, ph * 2 + 32, 18); octx.fill();
  octx.fillStyle = L.bg || '#ffd23f'; octx.beginPath(); octx.roundRect(-tw / 2 - 26, -ph - 16, tw + 52, ph * 2 + 32, 18); octx.fill(); octx.lineWidth = 6; octx.strokeStyle = '#000'; octx.stroke();
  octx.fillStyle = L.fg || '#111'; octx.fillText(txt, 0, 4); octx.restore(); }); }
// ---- captions (one word at a time) ----
function caption(t) {
  const w0 = WD.find(x => t >= x.s && t < x.e + .04); if (!w0) return; const w = w0.w.replace(/[,.!?]/g, '');
  const pop = Math.min(1, (t - w0.s) / .07), sc = .8 + .2 * pop;
  octx.save(); octx.translate(W / 2, H * .7); octx.scale(sc, sc);
  octx.font = '900 84px "Inter Display", Inter, sans-serif'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  octx.lineWidth = 16; octx.strokeStyle = '#000'; octx.strokeText(w, 0, 4); octx.strokeText(w, 0, 0); octx.fillStyle = '#fff'; octx.fillText(w, 0, 0); octx.restore();
}
// ---- render with motion blur on fast camera moves ----
function drawState(t) { updateFires(t); updateFX(t); updateRain(t); actors(t); PLS.forEach(l => l.visible = l.intensity > .01); setCamT(t); composer.render(); }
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
