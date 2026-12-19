// ================= PETRA: the rose-red city (episode 4) =================
// Spliced into the engine page (episodes/venice-preview/pv2.html) by build.py, replacing its PREVIEW section.
// Set built for the real place: banded rose-red sandstone, the Siq (a narrow slot canyon) with its carved water channel,
// the Bab as-Siq dam and the tunnel beside it, rock-cut tombs, the Treasury (Al-Khazneh) carved top-down into the cliff,
// underground cisterns, a desert caravan route outside, a Milky Way night sky and "Petra by Night" candle luminaries.
const VO = await (await fetch('/ep/vo.json')).json(), WD = VO.words, DUR = VO.dur + .6;
const S = i => VO.sents[i].s, E = i => VO.sents[i].e;
const wt = (si, w) => { const x = WD.find(o => o.si === si && o.w.toLowerCase().replace(/[^a-z0-9']/g, '') === w); if (!x) console.log('WT MISS', si, w); return x ? x.s : S(si); };
const FZ = FACE_Z, cl01 = k => Math.min(1, Math.max(0, k)), sm = k => { k = cl01(k); return k * k * (3 - 2 * k); };
const easeB = k => { const c = 1.7; k = cl01(k); return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const SFX = []; const sfx = (k, t, v = 1) => SFX.push([k, +t.toFixed(3), v]); window.SFX = SFX;
const yaw = (o, a) => o.rotation.y = a;
const glowM = c => new THREE.MeshBasicMaterial({ color: new THREE.Color(...c) });
function bx(w, h, d, mat, parent, x, y, z, r = .04) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, h / 3, w / 3, d / 3)), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
ground.visible = false; hills.visible = false;
scene.fog = new THREE.Fog(0x1c2148, 70, 200); camera.far = 400; camera.updateProjectionMatrix();

// ---------------- textures ----------------
const BANDS = ['#c65d43', '#d4714f', '#e08a62', '#b84e40', '#a5474a', '#d97e58', '#e9b48c', '#c2604a', '#9a4248', '#dc8a64'];
function rockCanvas(g, w, h, seedOff = 0) { g.fillStyle = '#c65d43'; g.fillRect(0, 0, w, h);
  // smooth wavy mineral bands (the famous swirling stripes of Petra sandstone); integer wave counts so it tiles sideways
  let y = -24, k = seedOff; while (y < h + 24) { const bh = 6 + rnd() * 22, col = BANDS[k++ % BANDS.length], a1 = rnd() * 6, a2 = rnd() * 6, f1 = 1 + Math.floor(rnd() * 2), f2 = 3 + Math.floor(rnd() * 2), am = 3 + rnd() * 8;
    g.fillStyle = col; g.beginPath(); g.moveTo(0, h + 40); for (let x = 0; x <= w; x += 4) g.lineTo(x, y + Math.sin(x / w * Math.PI * 2 * f1 + a1) * am + Math.sin(x / w * Math.PI * 2 * f2 + a2) * am * .3); g.lineTo(w, h + 40); g.closePath(); g.fill(); y += bh; }
  // desert-varnish streaks running down the rock
  for (let i = 0; i < 26; i++) { const x = rnd() * w, len = 60 + rnd() * 200, y0 = rnd() * h, gr = g.createLinearGradient(0, y0, 0, y0 + len); gr.addColorStop(0, 'rgba(60,20,25,.16)'); gr.addColorStop(1, 'rgba(60,20,25,0)'); g.fillStyle = gr; g.fillRect(x, y0, 4 + rnd() * 10, len); }
  for (let i = 0; i < 2200; i++) { g.fillStyle = i % 3 ? 'rgba(90,30,30,.16)' : 'rgba(255,230,200,.2)'; g.fillRect(rnd() * w, rnd() * h, 1.5 + rnd() * 2, 1.5 + rnd() * 2); }
  // honeycomb erosion pits
  for (let i = 0; i < 26; i++) { const x = rnd() * w, yy = rnd() * h, r = 3 + rnd() * 6; g.fillStyle = 'rgba(80,25,25,.3)'; g.beginPath(); g.ellipse(x, yy, r * 1.3, r, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,220,190,.2)'; g.beginPath(); g.ellipse(x - 1, yy - r * .6, r * 1.1, r * .35, 0, 0, 7); g.fill(); } }
const rockTex = tex(512, 512, (g, w, h) => rockCanvas(g, w, h, 0));
const rockTex2 = tex(512, 512, (g, w, h) => rockCanvas(g, w, h, 4));
const rockSoft = tex(512, 512, (g, w, h) => { rockCanvas(g, w, h, 2); g.fillStyle = 'rgba(236,150,112,.55)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { const x = rnd() * w, y0 = rnd() * h, len = 80 + rnd() * 200, gr = g.createLinearGradient(0, y0, 0, y0 + len); gr.addColorStop(0, 'rgba(70,25,25,.18)'); gr.addColorStop(1, 'rgba(70,25,25,0)'); g.fillStyle = gr; g.fillRect(x, y0, 5 + rnd() * 12, len); } });
const domeTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#c87058'; g.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { const v = rnd(); g.fillStyle = `rgba(${170 + v * 60},${80 + v * 50},${60 + v * 40},.5)`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 30, 6 + rnd() * 14, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? 'rgba(90,30,30,.2)' : 'rgba(255,225,200,.25)'; g.fillRect(rnd() * w, rnd() * h, 2, 2); } });
const carvedTex = tex(256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f2b496'); gr.addColorStop(1, '#e39a7c'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(${200 + rnd() * 40},${110 + rnd() * 30},${90 + rnd() * 20},.35)`; g.fillRect(0, rnd() * h, w, 6 + rnd() * 20); }
  for (let i = 0; i < 700; i++) { g.fillStyle = i % 2 ? 'rgba(120,50,40,.2)' : 'rgba(255,240,225,.3)'; g.fillRect(rnd() * w, rnd() * h, 2, 2); } });
const sandTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#d99a68'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { const v = rnd(); g.fillStyle = `rgba(${200 + v * 50},${130 + v * 50},${80 + v * 40},.45)`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 1.5); }
  g.strokeStyle = 'rgba(150,80,50,.12)'; g.lineWidth = 2; for (let y = 10; y < h; y += 26) { g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * .05 + y) * 5); g.stroke(); }
  for (let i = 0; i < 90; i++) { g.fillStyle = ['#a8604a', '#c0785a', '#8a4a3a'][i % 3]; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 3 + rnd() * 5, 2 + rnd() * 3, rnd() * 3, 0, 7); g.fill(); } }, [30, 30]);
const crackTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#c88a5a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a2e1c'; g.lineWidth = 3;
  for (let i = 0; i < 40; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rnd() - .5) * 60; y += (rnd() - .5) * 60; g.lineTo(x, y); } g.stroke(); } }, [6, 1]);
const glowTex = tex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const coinTex = tex(64, 64, g => { g.fillStyle = '#ffd040'; g.beginPath(); g.arc(32, 32, 26, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#a86a10'; g.stroke(); g.fillStyle = '#fff2a0'; g.beginPath(); g.arc(24, 24, 7, 0, 7); g.fill(); g.strokeStyle = '#c88a20'; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 14, 0, 7); g.stroke(); });
// night sky with the Milky Way
const skyT = tex(2048, 1024, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05081c'); gr.addColorStop(.3, '#0c1436'); gr.addColorStop(.47, '#26285a'); gr.addColorStop(.52, '#4a3a62'); gr.addColorStop(1, '#2a2040'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.save(); g.translate(w * .5, h * .25); g.rotate(-.35); for (let i = 0; i < 70; i++) { const x = (rnd() - .5) * w * 1.2, y = (rnd() - .5) * 90, r = 30 + rnd() * 90; const rg = g.createRadialGradient(x, y, 1, x, y, r); rg.addColorStop(0, `rgba(${170 + rnd() * 60},${160 + rnd() * 50},${220},.13)`); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(255,255,255,${.3 + rnd() * .6})`; g.fillRect((rnd() - .5) * w * 1.2, (rnd() - .5) * (rnd() * 130), 1.5, 1.5); }
  g.restore();
  for (let i = 0; i < 1400; i++) { const y = rnd() * h * .5, b = rnd(); g.fillStyle = `rgba(255,${235 + b * 20},${220 + b * 35},${.35 + b * .65})`; g.fillRect(rnd() * w, y, b > .93 ? 3 : 1.6, b > .93 ? 3 : 1.6); } });
skyT.wrapS = THREE.RepeatWrapping;
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(300, 48, 24), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false, depthWrite: false })); skyDome.position.set(0, -30, FZ); scene.add(skyDome); scene.background = new THREE.Color(0x05081c);
const rockM = toon({ map: rep(rockTex, 3, 3) }), rockTopM = toon({ map: rep(domeTex, 2, 2) }), sandM = toon({ map: sandTex }), carvedM = toon({ map: carvedTex }), carvedD = toon({ color: 0xc8785e });
const shadeY = (geo, h) => { const p = geo.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const k = p.getY(i) / h + .5; c.push(lerp(1.08, .55, k), lerp(.92, .54, k), lerp(.84, .78, k)); } geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return geo; };
const rockBox = (w, h, d, x, y, z, rx = w / 6, ry = h / 12) => { const m = new THREE.Mesh(shadeY(new THREE.BoxGeometry(w, h, d, 1, 4, 1), h), toon({ map: rep(rockSoft, rx, ry), vertexColors: true })); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };

// ---------------- layout ----------------
const BACKZ = FZ - 2.2, SQ0 = -9, SQ1 = 14, WALL1 = 21, TZ = FZ - 8, TX = -17.5, WALLH = 16;
// sand floor everywhere
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), sandM); m.rotation.x = -Math.PI / 2; m.position.set(40, 0, FZ - 150); m.receiveShadow = true; scene.add(m);
  const m2 = new THREE.Mesh(new THREE.PlaneGeometry(200, 80), sandM); m2.rotation.x = -Math.PI / 2; m2.position.set(124.5, 0, FZ + 40); m2.receiveShadow = true; scene.add(m2); }
// a wavy canyon wall: curtain with banded texture, displaced for erosion
function curtain(x0, x1, z, h, face = 1, amp = .3, seed0 = 0) { const w = x1 - x0, geo = new THREE.PlaneGeometry(w, h, Math.ceil(w * 2), Math.ceil(h * 1.5)), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) + h / 2; const d = Math.sin(x * .7 + seed0) * .5 + Math.sin(x * 1.9 + y * .4 + seed0) * .3 + Math.sin(y * 1.3 + x * .2) * .2; p.setZ(i, (d * amp + Math.max(0, (y - h * .8) / h) * -1.5) * 1); }
  geo.computeVertexNormals(); const cols = []; for (let i = 0; i < p.count; i++) { const k = (p.getY(i) + h / 2) / h, ao = Math.min(1, .75 + (p.getY(i) + h / 2) * .5); cols.push(lerp(1.05, .58, k) * ao, lerp(.9, .56, k) * ao, lerp(.82, .78, k) * ao); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); const m = new THREE.Mesh(geo, toon({ map: rep(face > 0 ? rockTex : rockTex2, w / 6, 1.1), vertexColors: true })); m.position.set((x0 + x1) / 2, h / 2, z); if (face < 0) m.rotation.y = Math.PI; m.receiveShadow = m.castShadow = true; scene.add(m); return m; }
// Siq back wall (seen from the cutaway), mountain mass and sandstone domes on top
curtain(SQ0, WALL1, BACKZ, WALLH, 1, .35, 1); rockBox(WALL1 - SQ0, WALLH, 14, (SQ0 + WALL1) / 2, WALLH / 2, BACKZ - .5 - 7);
// near wall: only shown when the camera is down inside the slot (the cutaway removes it otherwise)
const nearWall = curtain(SQ0, WALL1, FZ, WALLH - 1, -1, .35, 4); nearWall.castShadow = false;
const DOMES = [];
function dome(x, y, z, r, sy = .65) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), rockTopM); m.position.set(x, y, z); m.scale.set(1, sy, 1); m.castShadow = m.receiveShadow = true; scene.add(m); DOMES.push(m); return m; }
for (let i = 0; i < 16; i++) dome(SQ0 + 1 + i * 1.9 + rnd(), WALLH - .3, BACKZ - 3 - rnd() * 9, 2.6 + rnd() * 2.2, .5 + rnd() * .3);
[[-2, -24, 10, 8, 13], [13, -26, 8, 9, 11], [-15, -32, 9, 10, 15], [4, -36, 12, 7, 12], [24, -32, 7, 8, 9], [-28, -40, 10, 12, 17], [30, -22, 5, 6, 6], [-6, -46, 14, 8, 16]].forEach(([x, z, w, d, h]) => { rockBox(w, h, d, x, h / 2, FZ + z);
  for (let k = 0; k < 3; k++) dome(x - w / 2 + 1.5 + k * (w - 3) / 2, h - .3, FZ + z + (rnd() - .5) * d * .5, Math.min(w, d) * .32 + rnd(), .55); });
// Treasury cliff (front at TZ) with a recess for the facade; plaza walls
const FW = 9.4, FH = 18.6, FL = TX - FW / 2, FR = TX + FW / 2, CLIFFH = 25;
rockBox(FL - (-30), CLIFFH, 18, (FL - 30) / 2, CLIFFH / 2, TZ - 9); rockBox(SQ0 + .5 - FR, CLIFFH, 18, (FR + SQ0 + .5) / 2, CLIFFH / 2, TZ - 9);
rockBox(FW, CLIFFH - FH, 18, TX, (CLIFFH + FH) / 2, TZ - 9); rockBox(FW, FH, 1, TX, FH / 2, TZ - 1.7, 1.6, 3);
rockBox(4, 21, 8, -30, 10.5, (TZ + FZ) / 2); // left plaza wall
for (let i = 0; i < 9; i++) dome(-29 + i * 2.6 + rnd(), CLIFFH - .3, TZ - 3 - rnd() * 12, 3 + rnd() * 2, .55);
for (let i = 0; i < 5; i++) dome(-31 + rnd() * 2, 20.7, TZ + 1 + i * 1.6, 2.2 + rnd(), .5);
// distant desert mountains
function peak(x, z, base, hgt, r, col, segs = 9) { const pts = []; for (let k = 0; k <= 12; k++) { const f = k / 12; pts.push(new THREE.Vector2(r * Math.pow(1 - f, .45) * (1 + Math.sin(k * 2.3) * .06) + .3 * (1 - f), f * hgt)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, segs), toon({ color: col })); m.position.set(x, base, z); scene.add(m); return m; }
[[-40, -60, 30, 16, 0x7a3a34], [-10, -70, 34, 18, 0x6a3236], [20, -64, 26, 15, 0x7a3a34], [44, -80, 22, 14, 0x5a3040], [70, -95, 18, 16, 0x4a2a3e], [-60, -40, 28, 14, 0x7a3a34], [-20, -100, 44, 24, 0x4a2a3e], [10, -120, 40, 26, 0x3e2638], [40, -40, 14, 8, 0x8a4a3a], [32, -30, 9, 6, 0x9a5240]]
  .forEach(([x, z, h, r, c]) => peak(x, FZ + z, -1, h, r, c, 8));
// desert dunes outside the canyon
const DUNES = [[30, -9, 7, 1.6], [38, -12, 9, 2.4], [47, -12, 8, 1.8], [52, -16, 11, 3], [27, -16, 6, 1.3], [60, -4, 9, 1.6], [30, 7, 7, 1.4], [40, 9, 8, 1.6], [26, 2.6, 3.2, 1.1], [64, -22, 12, 3.2]];
DUNES.forEach(([x, z, r, h]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon({ map: rep(sandTex, 2, 2), color: 0xf0d0b0 })); m.position.set(x, -.02, FZ + z); m.scale.y = h / r; m.receiveShadow = true; scene.add(m); });
const duneY = (x, z) => { let y = 0; DUNES.forEach(([dx, dz, r, h]) => { const d = Math.hypot(x - dx, z - (FZ + dz)) / r; if (d < 1) y = Math.max(y, h * Math.sqrt(1 - d * d)); }); return y; };
// the sea far away (the trade moves to ships)
const sea = new THREE.Mesh(new THREE.PlaneGeometry(200, 160), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0x1a3a6a, emissive: 0x0a1838 })); sea.rotation.x = -Math.PI / 2; sea.position.set(150, .05, FZ - 60); { const sh = new THREE.Mesh(new THREE.PlaneGeometry(200, 3), toon({ color: 0xe8c8a0 })); sh.rotation.x = -Math.PI / 2; sh.position.set(150, .04, FZ - 60); } scene.add(sea);
// moon
const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(2.2, 2.1, 1.9), fog: false, depthWrite: false })); moon.scale.set(18, 18, 1); moon.position.set(150, 48, FZ - 82); scene.add(moon);
{ const d = new THREE.Mesh(new THREE.CircleGeometry(3.6, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.65, 1.5), fog: false })); d.position.copy(moon.position).add(new THREE.Vector3(0, 0, .5)); d.lookAt(0, 0, FZ + 30); scene.add(d); }

// ---------------- cut face: the ground cross-section (cisterns + strata) ----------------
const FX0 = -32, FX1 = 24.5, FY0 = 0, FY1 = -9, PPU = 40;
const fcw = (FX1 - FX0) * PPU, fch = (FY0 - FY1) * PPU, cx = x => (x - FX0) * PPU, cy = y => (FY0 - y) * PPU;
const fBase = document.createElement('canvas'); fBase.width = fcw; fBase.height = fch;
{ const g = fBase.getContext('2d'); let y = 0, k = 2; while (y < fch) { const bh = 14 + rnd() * 30; g.fillStyle = BANDS[k++ % BANDS.length]; g.beginPath(); g.moveTo(0, fch); for (let x = 0; x <= fcw; x += 30) g.lineTo(x, y + Math.sin(x * .004 + k) * 10); g.lineTo(fcw, fch); g.closePath(); g.fill(); y += bh; }
  g.fillStyle = 'rgba(30,10,20,.25)'; g.fillRect(0, 0, fcw, fch);
  for (let i = 0; i < 6000; i++) { g.fillStyle = ['rgba(60,25,25,.4)', 'rgba(255,225,200,.35)'][i % 2]; g.fillRect(rnd() * fcw, rnd() * fch, 2 + rnd() * 3, 2 + rnd() * 3); }
  g.fillStyle = '#e0a070'; g.fillRect(0, 0, fcw, 14); }
const fc = document.createElement('canvas'); fc.width = fcw; fc.height = fch; const fg = fc.getContext('2d'); fg.lineJoin = fg.lineCap = 'round';
const faceT = new THREE.CanvasTexture(fc); faceT.colorSpace = THREE.SRGBColorSpace; faceT.anisotropy = 8;
const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(FX1 - FX0, FY0 - FY1), toon({ map: faceT })); faceMesh.position.set((FX0 + FX1) / 2, (FY0 + FY1) / 2, FZ + .01); scene.add(faceMesh);
const CIST = [[-24, 1.9, 3.6], [-17.5, 2.4, 4.4], [-11.5, 1.8, 3.4], [2.5, 1.6, 3.0], [9, 1.5, 3.2]]; // x, half width, depth
let faceKey = '';
function drawFace(st) { const key = [st.feed, st.fill, st.rain].map(v => Math.round(v * 40)).join(','); if (key === faceKey) return; faceKey = key;
  const g = fg; g.drawImage(fBase, 0, 0);
  CIST.forEach(([x, hw, d], i) => { const top = -.9, bot = top - d, neck = .35;
    const path = () => { g.beginPath(); g.moveTo(cx(x - neck), cy(top + .6)); g.lineTo(cx(x - neck), cy(top)); g.quadraticCurveTo(cx(x - hw), cy(top), cx(x - hw), cy(top - d * .4)); g.lineTo(cx(x - hw), cy(bot + .4)); g.quadraticCurveTo(cx(x - hw), cy(bot), cx(x - hw + .4), cy(bot));
      g.lineTo(cx(x + hw - .4), cy(bot)); g.quadraticCurveTo(cx(x + hw), cy(bot), cx(x + hw), cy(bot + .4)); g.lineTo(cx(x + hw), cy(top - d * .4)); g.quadraticCurveTo(cx(x + hw), cy(top), cx(x + neck), cy(top)); g.lineTo(cx(x + neck), cy(top + .6)); g.closePath(); };
    path(); g.fillStyle = '#2a1418'; g.fill(); g.save(); path(); g.clip();
    const lv = st.fill * (i < 3 ? 1 : .8); if (lv > 0) { const wy = bot + (d - .1) * lv; const gr = g.createLinearGradient(0, cy(wy), 0, cy(bot)); gr.addColorStop(0, '#5ac8ff'); gr.addColorStop(1, '#1a5ab0'); g.fillStyle = gr; g.fillRect(cx(x - hw), cy(wy), hw * 2 * PPU, (wy - bot) * PPU + 2);
      g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(cx(x - hw), cy(wy) - 2, hw * 2 * PPU, 5); }
    g.restore(); path(); g.lineWidth = 7; g.strokeStyle = '#e8b080'; g.stroke(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    // plaster lining marks
    g.strokeStyle = 'rgba(232,176,128,.5)'; g.lineWidth = 2; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(cx(x - hw + .1), cy(top - d * k / 4)); g.lineTo(cx(x + hw - .1), cy(top - d * k / 4)); g.stroke(); }
    // feeder channel from the surface + falling water
    if (st.feed > 0) { g.fillStyle = '#3a2024'; g.fillRect(cx(x - .18), cy(0), .36 * PPU, .9 * PPU); if (st.rain > 0) { g.fillStyle = `rgba(90,200,255,${st.rain})`; g.fillRect(cx(x - .08), cy(0), .16 * PPU, (top - bot + .9) * PPU * Math.min(1, .3 + .7 * (1 - st.fill))); } } });
  g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.moveTo(0, 3); g.lineTo(fcw, 3); g.stroke();
  faceT.needsUpdate = true; }
const fill = new THREE.DirectionalLight(0xb8c4ff, 1.0); fill.position.set(10, 8, FZ + 40); fill.target.position.set(0, 2, FZ); scene.add(fill, fill.target);

// ---------------- the Treasury (Al-Khazneh) facade ----------------
const TRE = new THREE.Group(); TRE.position.set(TX, 0, TZ - 1.2); scene.add(TRE);
const col = (x, y0, y1, r, z = .6) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.06, y1 - y0, 16), carvedM); c.position.set(x, (y0 + y1) / 2, z); c.castShadow = c.receiveShadow = true; TRE.add(c);
  bx(r * 2.6, .45, r * 2.6, carvedD, TRE, x, y1 + .22, z, .05); bx(r * 2.4, .25, r * 2.4, carvedD, TRE, x, y0 + .12, z, .04); return c; };
const tri = (w, h, d, x, y, z, half = 0) => { const pts = half ? [[0, 0], [w, 0], [half > 0 ? 0 : w, h]] : [[-w / 2, 0], [w / 2, 0], [0, h]]; const m = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p))), { depth: d, bevelEnabled: false }), carvedM); m.position.set(x, y, z); m.castShadow = true; TRE.add(m); return m; };
bx(FW, .5, 2.2, carvedD, TRE, 0, .25, .5); // podium step
[-3.9, -2.35, -.8, .8, 2.35, 3.9].forEach(x => col(x, .5, 7.3, .34, 1.05));
bx(FW - .2, .45, .8, carvedD, TRE, 0, 7.98, .95); bx(FW - .2, .55, .7, carvedM, TRE, 0, 8.45, .9); // entablature + frieze
for (let k = 0; k < 9; k++) bx(.5, .32, .1, carvedD, TRE, -3.6 + k * .9, 8.45, 1.27, .03);
tri(6.2, 1.7, .6, 0, 8.72, .65); bx(6.4, .16, .7, carvedD, TRE, 0, 8.76, .95, .03);
bx(FW - .3, .6, .7, carvedM, TRE, 0, 10.75, .45); // attic
// upper storey: central tholos (round kiosk) with conical roof and the urn; side pavilions with broken pediments
const thol = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 4.4, 24), carvedD); thol.position.set(0, 13.25, .2); TRE.add(thol);
for (let k = 0; k < 7; k++) { const a = Math.PI * (k / 6) ; col(Math.cos(a) * 1.55, 11.05, 15.0, .16, .2 + Math.sin(a) * 1.0); }
bx(3.6, .45, 2.4, carvedM, TRE, 0, 15.65, .2, .06);
{ const r = new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.2, 24), carvedM); r.position.set(0, 16.5, .2); r.castShadow = true; TRE.add(r); }
const URN_Y = 17.65; { const pts = [[0, 0], [.22, 0], [.18, .12], [.38, .35], [.42, .6], [.3, .9], [.18, 1.0], [.26, 1.1], [0, 1.2]].map(p => new THREE.Vector2(...p)); const u = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), carvedM); u.position.set(0, 17.1, .3); u.scale.setScalar(1.15); u.castShadow = true; TRE.add(u); }
const HOLES = []; for (let k = 0; k < 9; k++) { const a = -.9 + rnd() * 1.8, y = URN_Y - .15 + rnd() * .55, r = y > URN_Y + .1 ? .4 : .5; const h = new THREE.Mesh(new THREE.CircleGeometry(.05 + rnd() * .03, 10), glowM([.12, .05, .05])); h.position.set(Math.sin(a) * r, y, .3 + Math.cos(a) * r); h.rotation.y = a; TRE.add(h); h.visible = false; HOLES.push(h); }
[-1, 1].forEach(s => { const px = s * 3.35; col(px - .75, 11.05, 15.0, .2, .5); col(px + .75, 11.05, 15.0, .2, .5); bx(2.4, 3.9, .4, carvedD, TRE, px, 13.0, .1);
  bx(2.6, .35, .9, carvedD, TRE, px, 15.2, .5, .04); tri(1.4, 1.05, .7, s > 0 ? px + .1 : px - 1.5, 15.38, .15, s > 0 ? 1 : -1); });
// doorway + inner glow, side niches with carved riders (Castor and Pollux, just as blocks)
const door = bx(1.6, 3.8, .2, glowM([.9, .45, .18]), TRE, 0, 2.4, .25, .02); bx(2.2, .35, .3, carvedD, TRE, 0, 4.45, .35, .03);
[-1, 1].forEach(s => { bx(1.1, 3.0, .15, glowM([.5, .22, .1]), TRE, s * 3.1, 2.3, .3, .02); bx(.5, 1.4, .35, carvedM, TRE, s * 3.1, 2.2, .45, .1); });
TRE.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
// the uncut rock block that covers the facade until it is carved from the top down
const COVER = new THREE.Mesh(new THREE.BoxGeometry(FW + .2, 1, 2.8), toon({ map: rep(rockSoft, 1.5, 3), color: 0xe0c0b0 })); COVER.position.set(TX, 0, TZ - 1.1); COVER.castShadow = COVER.receiveShadow = true; scene.add(COVER);
const COVER_TOP = FH + .1; function setCover(y) { COVER.visible = y > .05; COVER.scale.y = Math.max(.01, y); COVER.position.y = y / 2; COVER.material.map.repeat.set(1.5, Math.max(.05, y / 6)); }

// ---------------- rock-cut tombs along the Siq (crow-step facades) ----------------
function tomb(x, y, w, h, z = BACKZ + .12) { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); bx(w, h, .25, carvedM, g, 0, h / 2, 0, .03);
  const dr = bx(w * .3, h * .45, .1, glowM([.25, .1, .06]), g, 0, h * .23, .14, .02); for (let s = 0; s < 2; s++) for (let k = 0; k < 3 - s; k++) { [-1, 1].forEach(d => bx(w * .18, w * .16, .26, carvedM, g, d * (w * .42 - k * w * .19), h + w * .08 + s * w * .17, 0, .02)); }
  bx(w * 1.06, .14, .32, carvedD, g, 0, h, .03, .02); return g; }
tomb(-5.5, 2.5, 2.6, 3.2); tomb(4.8, 4.2, 2.2, 2.6); tomb(10.6, 1.0, 2.0, 2.5);
// Siq floor: paved path + the dry cracked patch
const crack = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.1), toon({ map: crackTex, transparent: true, opacity: 0 })); crack.rotation.x = -Math.PI / 2; crack.position.set(3, .02, FZ - 1.1); scene.add(crack);

// ---------------- dam + flood tunnel (Bab as-Siq) ----------------
const DAM_X = SQ1 + .3, PORTAL_X = 17.4;
const DAMB = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const h = .44, w = .48, z = BACKZ + .25 + c * .44 + (r % 2) * .1; if (z > FZ + .05) continue; DAMB.push({ m: bx(.6, h - .02, w - .02, toon({ color: [0xd9926a, 0xc88060, 0xe2a078][(r + c) % 3] }), scene, DAM_X, h / 2 + r * h, Math.min(z, FZ - .2), .05), y: h / 2 + r * h, k: r * 5 + c }); }
const portal = new THREE.Group(); portal.position.set(PORTAL_X, 0, BACKZ + .1); scene.add(portal);
{ const sh = new THREE.Shape(); sh.moveTo(-.9, 0); sh.lineTo(-.9, 1.3); sh.absarc(0, 1.3, .9, Math.PI, 0, true); sh.lineTo(.9, 0); sh.lineTo(-.9, 0);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0x120608 })); m.position.z = .03; portal.add(m);
  const ring = new THREE.Shape(); ring.moveTo(-1.2, 0); ring.lineTo(-1.2, 1.3); ring.absarc(0, 1.3, 1.2, Math.PI, 0, true); ring.lineTo(1.2, 0); ring.lineTo(.9, 0); ring.lineTo(.9, 1.3); ring.absarc(0, 1.3, .9, 0, Math.PI, false); ring.lineTo(-.9, 0);
  const r2 = new THREE.Mesh(new THREE.ExtrudeGeometry(ring, { depth: .25, bevelEnabled: false }), carvedM); portal.add(r2); }

// ---------------- water channel carved along the canyon wall + the spring ----------------
const CH_Y = 1.05, CH_Z = BACKZ + .2, SPRING = new THREE.Vector3(30, 0, FZ - 4.5);
const groove = new THREE.Mesh(new THREE.BoxGeometry(1, .26, .3), toon({ color: 0x6a2a24 })); groove.position.set(0, CH_Y, CH_Z); scene.add(groove);
const lip = new THREE.Mesh(new THREE.BoxGeometry(1, .1, .36), carvedD); scene.add(lip);
const chWater = new THREE.Mesh(new THREE.BoxGeometry(1, .12, .2), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0x5ac0ff, emissive: 0x1a6ab8 })); scene.add(chWater);
// open channel from the spring to the canyon mouth
const CH_PTS = [[SPRING.x - .6, SPRING.z + .6], [27, FZ - 2.6], [24, BACKZ + .35], [WALL1, CH_Z]].map(([x, z]) => new THREE.Vector3(x, .12, z));
const chOut = []; for (let i = 0; i < CH_PTS.length - 1; i++) { const a = CH_PTS[i], b = CH_PTS[i + 1], L = a.distanceTo(b), mid = a.clone().add(b).multiplyScalar(.5);
  const st = new THREE.Mesh(new THREE.BoxGeometry(.4, .16, L), carvedD); st.position.copy(mid); st.lookAt(b); scene.add(st);
  const wv = new THREE.Mesh(new THREE.BoxGeometry(.22, .17, 1), chWater.material); scene.add(wv); chOut.push({ a, b, L, wv }); }
const CHOUT_L = chOut.reduce((s, c) => s + c.L, 0);
// the spring: rock outcrop, pool, oasis palms and oleander
rockBox(4, 2.4, 3, SPRING.x + .6, 1.2, SPRING.z - 1.6, .8, .5); dome(SPRING.x + .5, 2.3, SPRING.z - 1.6, 2.2, .5);
const pool = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0x4ab0f0, emissive: 0x1a5aa0 })); pool.rotation.x = -Math.PI / 2; pool.position.set(SPRING.x, .05, SPRING.z); scene.add(pool);
bx(2.6, .2, .2, carvedD, scene, SPRING.x, .1, SPRING.z + 1.1); 
function palm(x, z, h = 3.2, lean = .1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.z = lean; scene.add(g);
  for (let k = 0; k < 8; k++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.11 - k * .005, .13 - k * .005, h / 8 + .02, 8), toon({ color: k % 2 ? 0x6a4a2a : 0x7a5632 })); s.position.y = (k + .5) * h / 8; g.add(s); }
  for (let k = 0; k < 9; k++) { const f = new THREE.Group(); f.position.y = h; f.rotation.y = k / 9 * Math.PI * 2; g.add(f); const leaf = new THREE.Mesh(new THREE.ConeGeometry(.2, 1.7, 4), toon({ color: [0x3a7a3a, 0x2e6a34, 0x4a8a40][k % 3] })); leaf.rotation.z = Math.PI / 2 + .55; leaf.position.set(.7, -.25, 0); leaf.scale.z = .25; leaf.castShadow = true; f.add(leaf); }
  for (let k = 0; k < 5; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 5), toon({ color: 0xc86a1a })); d.position.set(Math.cos(k) * .2, h - .25, Math.sin(k) * .2); g.add(d); } return g; }
palm(SPRING.x - 2.2, SPRING.z - .4, 3.6, .08); palm(SPRING.x + 2.6, SPRING.z + .2, 3.1, -.12); palm(SPRING.x - 1.2, SPRING.z - 2.6, 4.0, .04); palm(25.5, FZ - 6, 3.4, .1); palm(41, FZ + 6, 3.0, -.08);
function bush(x, z, s = 1) { for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(.35 * s, 10, 8), toon({ color: 0x3a6a3a })); b.position.set(x + (rnd() - .5) * .6 * s, .28 * s, z + (rnd() - .5) * .4 * s); b.castShadow = true; scene.add(b);
  for (let f = 0; f < 4; f++) { const fl = new THREE.Mesh(new THREE.SphereGeometry(.07 * s, 6, 5), toon({ color: 0xff7aa8 })); fl.position.set(b.position.x + (rnd() - .5) * .5 * s, b.position.y + .2 * s, b.position.z + (rnd() - .2) * .4 * s); scene.add(fl); } } }
bush(22.5, FZ - 3.2); bush(26, FZ - 5.2, .8); bush(32.2, FZ - 5.5); bush(-25, TZ + 1.2, .9); bush(-10.4, TZ + 1, .8);
// Bedouin goat-hair tents near the mouth of the canyon
function tent(x, z, ry) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); const blk = toon({ color: 0x2a2224 });
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 3.2, 3, 1, true, 0, Math.PI * 2), blk); roof.rotation.z = Math.PI / 2; roof.scale.set(1, 1, .5); roof.position.y = .9; roof.material.side = THREE.DoubleSide; g.add(roof);
  for (let k = 0; k < 5; k++) bx(.08, .4, .06, toon({ color: [0xc83a2a, 0xf0e0c0][k % 2] }), g, -1.4 + k * .7, .15, 1.15, .02); bx(.9, 1.0, .05, glowM([.8, .4, .15]), g, .6, .5, .7, .01); return g; }
tent(26.5, FZ - 9.5, .15); tent(35, FZ - 8, -.2);

// ---------------- candles ("Petra by Night"), torches, lamps ----------------
const CANDLES = []; { const geo = new THREE.BoxGeometry(.16, .22, .16), mat = glowM([1.25, .8, .4]); const cN = 150, im = new THREE.InstancedMesh(geo, mat, cN), m4 = new THREE.Matrix4(); let i = 0;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 25; c++) { const x = TX - 7 + c * .58 + (r % 2) * .29, z = TZ + 2.2 + r * .62; m4.makeTranslation(x, .11, z); im.setMatrixAt(i++, m4); CANDLES.push([x, z]); }
  im.count = i; scene.add(im); CANDLES.mesh = im; }
const candleGlow = []; for (let k = 0; k < 26; k++) { const [x, z] = CANDLES[Math.floor(rnd() * CANDLES.length)]; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(.6, .32, .12), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(.9); s.position.set(x, .3, z); scene.add(s); candleGlow.push(s); }
const treLight = new THREE.PointLight(0xffa050, 0, 20, 1.4); treLight.position.set(TX, 2.5, TZ + 4.5); scene.add(treLight);
const treLight2 = new THREE.PointLight(0xff8a40, 0, 18, 1.4); treLight2.position.set(TX, 10, TZ + 6); scene.add(treLight2);
const TORCH = [[-5, BACKZ + .4], [3, BACKZ + .4], [10, BACKZ + .4], [19.5, BACKZ + .4], [-13, TZ + 1.4], [-22, TZ + 1.4]].map(([x, z]) => { const y = x > -9 ? 1.7 : .0;
  if (x > -9) bx(.1, .1, .4, toon({ color: 0x3a2a1a }), scene, x, y - .1, z - .15); else { const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, 1.6), toon({ color: 0x5a3a22 })); p.position.set(x, .8, z); scene.add(p); }
  addFire(x, (x > -9 ? y : 1.55), z, .2); const f = fires[fires.length - 1]; f.k = .4; return f; });
const lantern = new THREE.PointLight(0xffb060, 0, 7, 1.3); scene.add(lantern);
const muzzle = new THREE.PointLight(0xffd080, 0, 10, 1.5); scene.add(muzzle);
const flashS = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(3, 2.4, 1.4), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); flashS.visible = false; scene.add(flashS);

// ---------------- cast (Nabataean robes, head cloths; raiders; the disguised explorer; Bedouin) ----------------
Object.assign(CAST, {
  trader: { skin: '#c68a5c', shirt: ['#2a6a9a', '#1e4e74'], pants: '#5a3a24', hat: 'turban', capC: 0xf0e0c0, robe: true, belt: '#e0a020', beard: '#2a1a10', shoes: '#6a4a2a', brow: '#1a1008' },
  w1: { skin: '#c4855a', shirt: ['#c8703a', '#9a5228'], pants: '#5a3a24', hat: 'turban', capC: 0xe8d8b8, robe: true, belt: '#7a3a1a', stache: '#1a1008', shoes: '#6a4a2a', brow: '#1a1008' },
  w2: { skin: '#b97c50', shirt: ['#7a8a4a', '#5a6a34'], pants: '#5a3a24', hat: 'turban', capC: 0xd8c8a8, robe: true, belt: '#c83a2a', beard: '#1a1008', shoes: '#6a4a2a', brow: '#1a1008' },
  w3: { skin: '#cc9064', shirt: ['#8a4a7a', '#6a345a'], pants: '#5a3a24', hat: 'turban', capC: 0xf0e8d8, robe: true, belt: '#f0c040', shoes: '#6a4a2a', brow: '#1a1008' },
  wom: { skin: '#c98e62', shirt: ['#b83a4a', '#8a2a38'], hat: 'scarf', veil: '#2a4a8a', robe: true, shoes: '#6a4a2a', brow: '#1a1008' },
  kidP: { skin: '#c4855a', shirt: ['#e8b040', '#c08a20'], pants: '#5a3a24', hat: 'none', robe: true, shoes: '#6a4a2a', brow: '#1a1008' },
  raider: { skin: '#a8724a', shirt: ['#2a2a30', '#1a1a20'], pants: '#2a2a2a', hat: 'scarf', veil: '#1a1a1e', robe: true, shoes: '#2a1a10', brow: '#0a0505' },
  expl: { skin: '#f0c4a0', shirt: ['#8a6a4a', '#6a4e34'], pants: '#5a4a3a', hat: 'turban', capC: 0xf4f0e6, robe: true, beard: '#6a4424', belt: '#3a2a1a', shoes: '#3a2414' },
  bed: { skin: '#a8703e', shirt: ['#e8e0d0', '#c8c0b0'], pants: '#4a3a2a', hat: 'scarf', veil: '#c83a3a', robe: true, stache: '#1a1008', shoes: '#4a3020', brow: '#1a1008' },
});
function addPick(p) { const h = G(); h.position.set(0, -.15, 0); p.userData.arms[1].j2.add(h); mesh(new THREE.CylinderGeometry(.022, .022, .55), M(0x7a4e26), h, 0, -.02, .22).rotation.x = Math.PI / 2;
  mesh(new THREE.ConeGeometry(.035, .24, 8), M(0x8a8a90), h, 0, .1, .47); mesh(new THREE.ConeGeometry(.035, .24, 8), M(0x8a8a90), h, 0, -.14, .47).rotation.x = Math.PI; return p; }
function addJar(p, arm = 0) { const g = G(); g.position.set(0, -.18, .05); p.userData.arms[arm].j2.add(g); const pts = [[0, 0], [.1, 0], [.14, .1], [.12, .22], [.06, .28], [.07, .33], [0, .33]].map(q => new THREE.Vector2(...q)); mesh(new THREE.LatheGeometry(pts, 12), M(0xb8643a), g, 0, -.2, 0); p.userData.jar = g; return p; }
function addGun(p) { const g = G(); g.position.set(0, -.15, 0); p.userData.arms[1].j2.add(g); mesh(new THREE.CylinderGeometry(.025, .025, 1.1), M(0x3a3a40), g, 0, -.05, .45).rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(.07, .12, .4), M(0x6a3e1e), g, 0, -.07, -.05); p.userData.gun = g; return p; }
function addBundle(p) { mesh(new THREE.SphereGeometry(.22, 10, 8), M(0xd8c8a0), p.userData.torso, 0, .3, -.28); return p; }
const trader = person3D('trader'), w1 = addPick(person3D('w1')), w2 = addPick(person3D('w2')), w3 = person3D('w3', { hammer: true });
const wom = addJar(person3D('wom')), kid = addJar(person3D('kidP', { s: .72 }), 1), expl = person3D('expl'), bed = person3D('bed', { torch: true }), shooter = addGun(person3D('bed', { veil: '#8a2a2a', shirt: ['#d8ccb8', '#b8ac98'] }));
const leavers = [0, 1, 2].map(i => addBundle(person3D(['w2', 'wom', 'w3'][i])));
// camels: rigged legs, long neck, hump, saddle bags of incense
function camel3D(col = 0xc8925a, opt = {}) { const g = G(), body = G(); body.position.y = 1.22; g.add(body); const m = M(col), d = M(0x5a3a22), A = (geo, mat, p, x, y, z, sx = 1, sy = 1, sz = 1) => mesh(geo, mat, p, x, y, z, sx, sy, sz);
  A(new THREE.CapsuleGeometry(.27, .62, 6, 14), m, body, 0, 0, 0).rotation.z = Math.PI / 2; A(new THREE.SphereGeometry(.3, 14, 10), m, body, -.05, .2, 0, 1.1, 1, .85);
  const neck = G(); neck.position.set(.42, .05, 0); body.add(neck); neck.rotation.z = -.55; A(new THREE.CapsuleGeometry(.1, .55, 4, 10), m, neck, .05, .32, 0);
  const head = G(); head.position.set(.08, .68, 0); neck.add(head); head.rotation.z = .9; A(new THREE.CapsuleGeometry(.1, .2, 4, 10), m, head, .06, .05, 0).rotation.z = Math.PI / 2; A(new THREE.SphereGeometry(.09, 10, 8), m, head, .25, .02, 0, 1, .85, .9);
  [-1, 1].forEach(z => { A(new THREE.SphereGeometry(.025, 8, 6), M(0x111111), head, .08, .1, z * .085); A(new THREE.ConeGeometry(.03, .08, 6), m, head, -.05, .15, z * .06); });
  A(new THREE.BoxGeometry(.6, .06, .62), M(opt.blanket ?? 0xc83a2a), body, -.05, .3, 0);
  if (opt.bags !== false) [-1, 1].forEach(z => { A(new THREE.BoxGeometry(.36, .3, .16), M(0x8a5a2a), body, -.05, .02, z * .33); A(new THREE.BoxGeometry(.36, .05, .17), M(0xe0b040), body, -.05, .1, z * .33); });
  const legs = [[.32, .13, 0], [.32, -.13, .5], [-.32, .13, .5], [-.32, -.13, 0]].map(([x, z, off]) => { const L = limb(body, x, -.12, z, .5, .5, .055, m, m, new THREE.SphereGeometry(.07, 8, 6), d); L.end.scale.set(1.4, .5, 1.2); return { ...L, off, front: x > 0 }; });
  const tail = G(); tail.position.set(-.45, .05, 0); body.add(tail); A(new THREE.CylinderGeometry(.02, .03, .35), d, tail, 0, -.17, 0);
  if (opt.lamp) { const l = A(new THREE.SphereGeometry(.06, 8, 6), glowM([1.8, 1.1, .45]), neck, .1, .2, .14); }
  let rider = null; if (opt.rider) { rider = person3D(opt.rider, opt.riderO || {}); scene.remove(rider); body.add(rider); rider.position.set(-.08, .2, 0); rider.rotation.y = Math.PI / 2; rider.scale.multiplyScalar(.9); }
  g.userData = { body, neck, head, legs, tail, rider }; scene.add(g); return g; }
function camelAnim(c, t, walk = 1, s = 0) { const u = c.userData, cyc = t * 6 + s;
  u.legs.forEach(L => { const a = cyc + L.off * Math.PI * 2; L.j1.rotation.z = walk ? Math.sin(a) * .42 : 0; L.j2.rotation.z = walk ? (L.front ? -1 : 1) * Math.max(0, Math.sin(a + 1.3)) * .7 : 0; });
  u.body.position.y = 1.22 + (walk ? Math.abs(Math.sin(cyc)) * .04 : 0); u.body.rotation.z = walk ? Math.sin(cyc) * .03 : 0; u.neck.rotation.z = -.55 + Math.sin(cyc * (walk ? 1 : .3) + 1) * (walk ? .1 : .05); u.tail.rotation.z = Math.sin(t * 3 + s) * .3;
  if (u.rider) { const q = P0(); q.lL = q.lR = -1.4; q.kL = q.kR = 1.4; q.lean = .1 + Math.sin(cyc) * .04; q.y = -.04; q.aR = u.rider.userData.flame ? [-.4, 0, -2.0 + Math.sin(t * 3 + s) * .2] : [-.9, 0, -.2]; q.eR = -.4; q.aL = [-.9, 0, .2]; q.eL = -.9; q.brow = .9; q.hx = -.05; applyPose(u.rider, q, t); } }
const caravan = [0, 1, 2, 3].map(i => camel3D([0xc8925a, 0xd8a670, 0xb88050, 0xd09a62][i], { blanket: [0xc83a2a, 0x2a6ab8, 0xe0a020, 0x2a8a5a][i], lamp: i === 0 }));
const raiders = [0, 1, 2].map(i => camel3D(0x9a6a40, { bags: false, blanket: 0x1a1a1e, rider: 'raider', riderO: { torch: true } }));
const shipG = G(); { const hull = new THREE.Mesh(new THREE.CylinderGeometry(.9, .5, 6, 10, 1, false, 0, Math.PI), toon({ color: 0x6a3e1e })); hull.rotation.set(0, 0, Math.PI / 2); hull.rotation.x = Math.PI; hull.position.y = .6; shipG.add(hull);
  mesh(new THREE.CylinderGeometry(.08, .1, 5.2), M(0x5a3a22), shipG, 0, 3.1, 0); mesh(new THREE.BoxGeometry(.06, 3.0, 3.4), M(0xf0e6cc), shipG, .15, 3.6, 0); mesh(new THREE.BoxGeometry(.08, .2, 3.8), M(0x5a3a22), shipG, .15, 5.1, 0); shipG.scale.setScalar(1.2); scene.add(shipG); }
// walk / gesture clips
CLIP.walk = (t, s = 0) => { const q = P0(), c = t * 7 + s, si = Math.sin(c); q.y = Math.abs(Math.cos(c)) * .02; q.lL = si * .45; q.kL = Math.max(0, -Math.sin(c - .9)) * .6 + .05; q.lR = -si * .45; q.kR = Math.max(0, Math.sin(c - .9)) * .6 + .05;
  q.aL = [-si * .4, 0, .14]; q.aR = [si * .4, 0, -.14]; q.eL = q.eR = -.3; q.hy = Math.sin(t * .8 + s) * .2; return q; };
CLIP.cheer = (t, s = 0) => { const q = P0(), c = t * 8 + s, j = Math.max(0, Math.sin(c)); q.y = j * .12; q.sq = 1 + (1 - j) * .05 - .02; q.aL = [0, 0, 2.6 + Math.sin(c * 2) * .25]; q.aR = [0, 0, -2.6 - Math.sin(c * 2 + 1) * .25]; q.eL = q.eR = -.25; q.lL = q.lR = -(1 - j) * .3; q.kL = q.kR = (1 - j) * .6; q.mouth = 1; q.brow = .2; q.hx = -.15; return q; };
CLIP.point = (t, s = 0) => { const q = CLIP.idle(t, s); q.aR = [-1.45 + Math.sin(t * 2) * .05, 0, -.25]; q.eR = -.05; q.hx = -.12; q.mouth = .35 + .3 * Math.sin(t * 9); q.brow = .3; return q; };
CLIP.lookUp = (t, s = 0, k = 1) => { const q = CLIP.idle(t, s); q.hx = -.6 * k; q.hy = Math.sin(t * .9 + s) * .2; q.brow = .8 * k; q.mouth = .7 * k; q.aL = [-.3 * k, 0, .5 * k]; q.aR = [-.3 * k, 0, -.5 * k]; return q; };
CLIP.wave = (t, s = 0) => { const q = CLIP.idle(t, s); q.aR = [0, 0, -2.5 - Math.sin(t * 9 + s) * .35]; q.eR = -.3 - Math.sin(t * 9 + s) * .3; q.mouth = .8; q.brow = .3; return q; };
CLIP.swept = (t, s = 0) => { const q = CLIP.panic(t, s); q.lL = Math.sin(t * 12 + s) * .9; q.lR = -q.lL; q.kL = q.kR = .8; return q; };
CLIP.tilt = (t, k) => { const q = CLIP.idle(t); q.aL = [-1.4 - k * .9, 0, .3]; q.eL = -.6; q.hx = -.35 * k; q.brow = .9; q.mouth = .5; return q; };
CLIP.aim = (t, k = 1) => { const q = CLIP.idle(t); q.aR = [-2.25 * k, 0, -.15]; q.eR = -.15; q.aL = [-2.3 * k, 0, .45]; q.eL = -.35; q.hx = -.55 * k; q.tLean = -.12 * k; q.brow = .9; return q; };
CLIP.thirst = (t, s = 0) => { const q = CLIP.idle(t, s); q.tLean = .25; q.hx = .2; q.aL = [-.3, 0, .2]; q.aR = [-.3, 0, -.2]; q.mouth = .9; q.brow = .7; q.y = -.02; return q; };
CLIP.drink = (t, s = 0) => { const q = CLIP.idle(t, s); q.aL = [-1.9, 0, .35]; q.eL = -1.6; q.aR = [-1.9, 0, -.35]; q.eR = -1.6; q.hx = .25; q.mouth = .3; return q; };

// ---------------- timings ----------------
const RICH = wt(0, 'rich'), RAID = wt(1, 'raiders'), MAZE = wt(1, 'maze'), NARROW = wt(1, 'narrow');
const FL0 = wt(2, 'flash') - .3, SWEEP = wt(2, 'sweep'), xF1 = t => lerp(46, -14, cl01((t - FL0) / 2.7));
const DAM0 = wt(3, 'dam') - .1, DAM1 = wt(3, 'entrance') + .4, DIG0 = wt(3, 'dig') - .2, DIG1 = wt(3, 'mountain'), F2 = wt(3, 'send') - .2, xF2 = t => lerp(46, DAM_X + .35, cl01((t - F2) / 1.1));
const DRY = S(4) - .2, NOTH = wt(4, 'nothing');
const CARVE0 = wt(5, 'carve') - .1, CARVE1 = wt(5, 'walls') + .3, WATER0 = wt(5, 'carrying'), WATER1 = E(5) + .2;
const RAIN2 = S(6) - .3, FILL0 = wt(6, 'runs'), FILL1 = E(6) + .3;
const TEMP = S(7), STUN = wt(7, 'stunned'), FORTY = wt(7, 'forty') - .15;
const TOP0 = wt(8, 'carve') - .1, cutY = t => t < TOP0 ? COVER_TOP : t < S(9) ? lerp(COVER_TOP, 14.6, sm((t - TOP0) / (S(9) - TOP0))) : lerp(14.6, 0, cl01((t - S(9)) / (E(9) - S(9) + .2)));
const CONG = S(10), PETRA = wt(10, 'petra');
const SHIPS = wt(11, 'ships'), QUAKE = wt(11, 'earthquake') - .1, LEFT0 = wt(11, 'people') - .3;
const CENT = S(12) - .1, Y1812 = wt(12, 'eighteen'), SWISS = wt(12, 'swiss'), PILG = wt(12, 'pilgrim');
const BEDU = S(13), URN = wt(13, 'urn'), SHOTS = [wt(13, 'shot') - .05, wt(13, 'shot') + .45, wt(13, 'it') + .3], HOLE_T = wt(13, 'bullet');
const quake = t => t > QUAKE && t < QUAKE + 2.2 ? 1 - cl01((t - QUAKE - 1.4) / .8) : 0;
const FLASH = [S(2) - .1, FL0 + .2, RAIN2 + .1, wt(6, 'drop')];
// ---------------- particles + sound ----------------
const COINS = []; for (let k = 0; k < 26; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: coinTex, transparent: true, depthWrite: false })); s.visible = false; scene.add(s); COINS.push({ s, t0: RICH - .1 + k * .045, vx: (rnd() - .5) * 2, vy: 3 + rnd() * 2.5, ph: rnd() * 6 }); }
// flood fronts throw spray
for (let t = FL0; t < FL0 + 2.7; t += .02) { const x = xF1(t); for (let k = 0; k < 3; k++) spawn('puff', x, 1.3 + rnd() * .9, BACKZ + .3 + rnd() * 1.8, t, { vx: -6 - rnd() * 3, vy: 1 + rnd() * 2, grav: 5, size: .5 + rnd() * .5, life: .7, color: 0xd8c4a8 }); }
for (let t = F2; t < E(3) + .4; t += .04) { const x = xF2(t); spawn('puff', x, 1.2 + rnd() * .6, BACKZ + .3 + rnd() * 1.8, t, { vx: -1 - rnd() * 2, vy: 1.5 + rnd() * 2, grav: 6, size: .4 + rnd() * .4, life: .6, color: 0xd8c4a8 });
  if (t > F2 + 1) spawn('puff', PORTAL_X + (rnd() - .5) * 1.2, .6 + rnd() * 1.2, BACKZ + .6 + rnd() * .5, t, { vx: (rnd() - .5) * .5, vy: .2, size: .5, life: .5, color: 0xb8a890 }); }
// carving dust: dam, tunnel, channel, treasury
const HITS = []; const phase = (who, t) => { let last = null; for (const h of HITS) if (h.who === who && h.t <= t) last = h; return last ? ((t - last.t) % .42 + .42) % .42 : .5; };
const swing = (who, t, a, b) => (t >= a && t < b) ? CLIP.hammer(t, phase(who, t)) : CLIP.idle(t);
function hits(who, a, b, x, y, z, col = 0xf0b890, snd = 'dig', vol = .45) { for (let t = a; t < b; t += .42) { HITS.push({ who, t }); dust(x, y, z, t + .04, col); sfx(snd, t + .04, vol); } }
hits(w1, DIG0, DIG1 + .5, PORTAL_X - .3, .8, BACKZ + .5, 0xe8a078, 'stone'); hits(w2, DIG0 + .2, DIG1 + .5, PORTAL_X + .5, 1.2, BACKZ + .5, 0xe8a078, 'stone');
hits(w1, CARVE0 - .3, CARVE1 + .4, 13.4, CH_Y, CH_Z + .3); hits(w2, CARVE0 - .1, CARVE1 + .4, 10.8, CH_Y, CH_Z + .3);
hits(w1, TOP0 - .2, E(9) - .2, 0, 0, 0, 0xf0b090, 'stone', .4); hits(w2, TOP0, E(9) - .2, 0, 0, 0, 0xf0b090, 'stone', .4); hits(w3, TOP0 + .1, E(9) - .2, 0, 0, 0, 0xf0b090, 'dig', .35);
for (let i = FX.length - 1; i >= 0; i--) if (FX[i].x === 0 && FX[i].y === 0 && FX[i].z === 0) { scene.remove(FX[i].s); FX.splice(i, 1); }
for (let t = TOP0; t < E(9); t += .07) { const y = cutY(t); spawn('puff', TX + (rnd() - .5) * FW, y + .1, TZ + .3, t, { vx: (rnd() - .5) * 1.5, vy: .4 + rnd(), size: .5 + rnd() * .4, life: .8, color: 0xf0b090 });
  if (rnd() < .4) spawn('puff', TX + (rnd() - .5) * FW, y - .2, TZ + .5, t, { vx: (rnd() - .5), vy: -.5, grav: 8, size: .18, life: .6, color: 0xd8805a }); }
// dam blocks thud in
DAMB.forEach(b => b.tb = DAM0 + b.k / DAMB.length * (DAM1 - DAM0));
DAMB.forEach((b, i) => { if (i % 3 === 0) sfx('stone', b.tb + .2, .5); dust(DAM_X, b.y, FZ - 1, b.tb + .22, 0xe8a078); });
// rain into cisterns, sand blowing in the empty centuries, quake rocks, gun smoke
for (let t = FILL0; t < FILL1; t += .05) CIST.slice(0, 3).forEach(([x]) => rnd() < .5 && spawn('puff', x + (rnd() - .5) * .6, .1, FZ - .5, t, { vy: .3, size: .15, life: .3, color: 0x9ad8ff }));
for (let t = CENT + .2; t < Y1812 - .2; t += .05) spawn('puff', TX + 12 - rnd() * 3, .4 + rnd() * 1.5, FZ - 1 - rnd() * 6, t, { vx: -5 - rnd() * 3, vy: (rnd() - .5) * .5, size: .4 + rnd() * .5, life: 1.2, color: 0xd8a070 });
const ROCKS = []; for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(.35 + rnd() * .35, 0), rockTopM); m.castShadow = true; scene.add(m); ROCKS.push({ m, x: [-27, -25.5, -8.5, -10, -24, -11, -9.4][k], z: TZ + .5 + rnd() * 5, y0: 18 + rnd() * 5, t0: QUAKE + .2 + k * .18, r: rnd() * 6 }); }
ROCKS.forEach(r => { const tg = r.t0 + Math.sqrt(2 * r.y0 / 9.8); sfx('thud', tg, .7); for (let k = 0; k < 8; k++) spawn('puff', r.x, .3, r.z, tg + k * .01, { vx: (rnd() - .5) * 2, vy: .5 + rnd(), size: .5 + rnd() * .4, life: .9, color: 0xc8805a }); });
SHOTS.forEach(t => { for (let k = 0; k < 6; k++) spawn('puff', TX + 1.5 + .2, 2.5 + k * .05, TZ + 5.2, t + k * .02, { vx: (rnd() - .5) * .6, vy: .6 + rnd() * .5, size: .4 + rnd() * .3, life: 1.2, color: 0xe0e0e0 });
  for (let k = 0; k < 8; k++) spawn('puff', TX + (rnd() - .5) * .8, URN_Y + (rnd() - .5) * .6, TZ - .6, t + .12 + k * .01, { vx: (rnd() - .5) * 2, vy: (rnd() - .5) * 2, grav: 4, size: .25 + rnd() * .2, life: .7, color: 0xf0b090 }); sfx('gun', t, 1); sfx('stone', t + .12, .6); });
for (let t = CONG + .1; t < E(10) + .3; t += .04) spawn('puff', TX + (rnd() - .5) * 12, .3, TZ + 2 + rnd() * 6, t, { vy: 2 + rnd() * 2, grav: 1, size: .12, life: 1.2, color: [0xffd040, 0xff7a3a, 0xffffff][Math.floor(rnd() * 3)] });
// sound design (voice + effects only, no music)
sfx('wind', .1, 1); sfx('camel', 1.4, .8); sfx('bells', .6, .7); sfx('bells', 2.6, .6); [0, .2, .4, .55, .7, .85, 1.0].forEach(o => sfx('coin', RICH + o, .6));
sfx('horn', RAID - .25, .8); sfx('hooves', RAID - .3, .9); sfx('wind', MAZE - .3, 1.1); sfx('whoosh', NARROW - .4, 1.2);
sfx('thunder', S(2) - .1, 1.1); sfx('flood', FL0 + .3, 1.2); sfx('thunder', FL0 + .2, .7);
sfx('flood', F2 + .2, .9); sfx('stream', F2 + 1.0, 1); sfx('dig', DIG0, .5);
sfx('wind', DRY + .2, .7); sfx('pop', NOTH + .2, .7); sfx('drip', SPRING_T(), .7); sfx('stream', WATER0, .9); sfx('stream', WATER0 + 2.2, .8); sfx('splash', WATER1 - .4, .5);
sfx('thunder', RAIN2 + .1, .9); sfx('drip', FILL0, .9); sfx('stream', FILL0 + .3, .6);
sfx('camel', TEMP + .5, .7); sfx('bells', TEMP + .2, .6); sfx('rise', FORTY - .2, .8);
sfx('cheer', CONG - .1, 1); sfx('crowd', CONG + .5, .8); sfx('rise', PETRA - .4, .8);
sfx('wave', SHIPS - .2, .8); sfx('rumble', QUAKE, 1.2); sfx('boom', QUAKE + .3, .6); sfx('wind', LEFT0, .8);
sfx('wind', CENT, 1.2); sfx('wind', CENT + 2, 1); sfx('steps', Y1812 + .3, .7); sfx('hum', PILG + .2, .6); sfx('rise', E(12) - .7, .6);
sfx('click', BEDU + .6, .8); sfx('tick', HOLE_T + .1, .9); sfx('tick', HOLE_T + .3, .7);
['jordan', 'incense'].forEach(w => sfx('pop', wt(0, w), .6));
[S(1) + .1, MAZE - .4, S(2) - .2, S(3) + .2, S(4) + .1, S(5) + .2, S(6) + .1, S(7) + .1, S(8) + .1, S(9), S(11) + .1, QUAKE - .2, S(12) + .1, Y1812 + .1, S(13) + .1, E(13) - .4].forEach(t => sfx('whoosh', t, .8));
function SPRING_T() { return S(5) + .2; }

// ---------------- flood water ----------------
const waterT = tex(256, 256, (g, w, h) => { g.fillStyle = '#8a6444'; g.fillRect(0, 0, w, h); g.lineWidth = 5; for (let i = 0; i < 26; i++) { g.strokeStyle = i % 3 ? 'rgba(220,190,150,.55)' : 'rgba(60,35,20,.4)'; const y = rnd() * h; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * .05 + i) * 8); g.stroke(); } }, [4, 2]);
const waterM = new THREE.MeshToonMaterial({ gradientMap: grad3, map: waterT, emissive: 0x1a0e06 });
const WAVE = (() => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-.15, .7); sh.quadraticCurveTo(-.25, 1.5, .4, 1.6); sh.quadraticCurveTo(1.0, 1.6, 1.7, 1.1); sh.lineTo(3, .9); sh.lineTo(60, .85); sh.lineTo(60, 0); sh.lineTo(0, 0);
  const g = new THREE.ExtrudeGeometry(sh, { depth: FZ - BACKZ - .1, bevelEnabled: false, curveSegments: 8 }); g.translate(0, 0, BACKZ + .05); return g; })();
const flood = new THREE.Mesh(WAVE, waterM); scene.add(flood);
const crest = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, FZ - BACKZ - .1, 10), new THREE.MeshToonMaterial({ gradientMap: grad3, color: 0xf2e2c8, emissive: 0x403020 })); crest.rotation.x = Math.PI / 2; scene.add(crest);
function setFlood(x0, x1, h) { flood.visible = crest.visible = h > .02 && x1 > x0; if (!flood.visible) return; flood.scale.set(1, h, 1); flood.position.set(x0, 0, 0); crest.position.set(x0 + .3, 1.55 * h, (FZ + BACKZ) / 2); }
// ---------------- rain ----------------
const RN = 700, rainM = new THREE.InstancedMesh(new THREE.BoxGeometry(.014, .5, .014), new THREE.MeshBasicMaterial({ color: 0xaac8ff, transparent: true, opacity: .5 }), RN), rainD = [];
rainM.frustumCulled = false; scene.add(rainM); for (let i = 0; i < RN; i++) rainD.push([(rnd() - .5) * 26, rnd() * 18, (rnd() - .5) * 18, rnd()]);
const RMt = new THREE.Matrix4(), RQt = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, .12)), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(1, 1, 1), QI = new THREE.Quaternion();
function updateRain(t, cx0, cz0) { const on = (t > S(2) - .2 && t < SWEEP + .8) || (t > RAIN2 && t < FILL1 + .2); rainM.visible = on; if (!on) return; rainD.forEach(([x, y, z, ph], i) => { const yy = 12 - ((t * 14 + ph * 18 + y) % 18); RMt.compose(V1.set(cx0 + x - yy * .12, yy, cz0 + z), RQt, V2); rainM.setMatrixAt(i, RMt); }); rainM.instanceMatrix.needsUpdate = true; }
// ---------------- crowd for the reveal ----------------
const cN = 140, cBody = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.12, .26, 3, 8), toon({ color: 0xffffff }), cN), cHead = new THREE.InstancedMesh(new THREE.SphereGeometry(.12, 10, 8), toon({ color: 0xc4855a }), cN);
cBody.frustumCulled = cHead.frustumCulled = false; scene.add(cBody, cHead); const CROWD = []; const cCols = [0xc84a3a, 0x2a6a9a, 0xd8a020, 0x2a8a7a, 0x8a4a7a, 0xe8e0d0].map(c => new THREE.Color(c));
for (let i = 0; i < cN; i++) { const x = TX - 7.5 + rnd() * 15, z = TZ + 6.2 + rnd() * (FZ - TZ - 6.6); CROWD.push([x, z, CONG - .2 + rnd() * .7, rnd() * 9]); cBody.setColorAt(i, cCols[i % cCols.length]); }
const RM4 = new THREE.Matrix4();
// sand drifts that pile up in the forgotten centuries
const DRIFTS = [[-23.5, TZ + 3, 2.4], [-26, FZ - 1.8, 1.8], [-21, TZ + 1.6, 1.4]].map(([x, z, r]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon({ color: 0xb87858 })); m.position.set(x, 0, z); m.scale.x = .8; scene.add(m); return m; });

// ---------------- camera: shots with hard cuts (cut=1) and continuous moves inside a shot ----------------
const K = (t, p, l, f = 46, cut = 0) => ({ t, p: new THREE.Vector3(...p), l: new THREE.Vector3(...l), f, cut });
const KEYS = [
  K(0, [27.5, 1.5, FZ + 3.2], [38, 3.0, FZ - 5], 44), K(2.8, [27.2, 1.6, FZ + 2.8], [35, 2.4, FZ - 3], 42), K(RICH + .4, [26.8, 1.9, FZ + 3.2], [31, 2.3, FZ - 1.5], 42),
  K(S(1) + .1, [30, 2.4, FZ + 4], [37, 3.4, FZ - 11], 44, 1), K(MAZE - .5, [29, 2.8, FZ + 3.5], [36, 3.6, FZ - 11], 44),
  K(MAZE - .1, [46, 30, FZ + 10], [6, 5, FZ - 4], 48, 1), K(NARROW - .9, [33, 20, FZ + 2], [14, 5, FZ - 1.1], 50), K(NARROW - .2, [24.5, 12.5, FZ - 1.1], [12, 3.5, FZ - 1.1], 50), K(NARROW + .3, [20, 2.6, FZ - 1.1], [8, 2.6, FZ - 1.2], 50), K(E(1) + .2, [12, 1.8, FZ - 1.0], [0, 2.4, FZ - 1.3], 50),
  K(S(2) - .15, [-3, 1.4, FZ - .9], [12, 2.6, FZ - 1.3], 50, 1), K(FL0 + 1.7, [-5, 1.7, FZ - .9], [10, 1.6, FZ - 1.3], 52),
  K(SWEEP - .1, [0, 3.6, FZ + 13], [0, 1.2, FZ - 1], 46, 1), K(E(2) + .2, [-6, 3.8, FZ + 12], [-7, 1.2, FZ - 2], 46),
  K(S(3) + .1, [13.2, 3.2, FZ + 9], [14.3, 1.2, FZ - 1.2], 46, 1), K(DAM1, [13.6, 3.0, FZ + 8.4], [14.6, 1.2, FZ - 1.2], 45), K(DIG0 + .4, [16.4, 2.7, FZ + 8], [17, 1.3, FZ - 2], 45), K(F2 + .5, [21, 4.8, FZ + 11.5], [19, 1, FZ - 2], 46), K(E(3) + .2, [20, 4.3, FZ + 10.5], [18, 1, FZ - 2], 46),
  K(S(4) - .1, [3.5, 1.9, FZ + 5.8], [3, 1.0, FZ - 1.2], 44, 1), K(E(4) + .2, [2.6, 1.5, FZ + 4.6], [2.6, .95, FZ - 1.3], 43),
  K(S(5) - .1, [12.5, 2.6, FZ + 6.5], [12.2, 1.2, FZ - 2], 48, 1), K(WATER0 - .35, [11.5, 2.4, FZ + 6], [10.5, 1.2, FZ - 2], 48), K(WATER0 - .25, [29.2, 2.6, FZ + 3.6], [29, .8, FZ - 3.5], 44, 1), K(WATER0 + .6, [27, 2.4, FZ + 4.4], [25, 1, FZ - 2.5], 45), K(wt(5, 'miles') + .3, [16, 2.3, FZ + 4.8], [13, 1.1, FZ - 2], 46), K(E(5) + .2, [-6, 2.4, FZ + 5], [-9, 1.0, FZ - 2], 46),
  K(S(6) - .1, [-17, .5, FZ + 10], [-17, -2.3, FZ], 46, 1), K(E(6) + .2, [-15.5, .7, FZ + 9.5], [-16, -2, FZ], 46),
  K(S(7) - .1, [-10.5, 1.7, FZ + 5], [-15, 2.6, TZ], 46, 1), K(FORTY - .3, [-13, 1.5, FZ + 9], [-17.5, 6, TZ], 48), K(FORTY + .6, [-17.5, 1.3, FZ + 13], [-17.5, 11, TZ], 52), K(E(7) + .2, [-17.5, 1.4, FZ + 13.6], [-17.5, 11.2, TZ], 52),
  K(S(8) - .1, [-15.5, 20.5, TZ + 11], [-17.5, 18.2, TZ], 46, 1), K(E(8) + .2, [-15.8, 19, TZ + 12], [-17.5, 16.4, TZ], 46),
  K(S(9) + .1, [-17.5, 12.5, FZ + 14], [-17.5, 11, TZ], 50, 1), K(E(9) + .1, [-17.5, 5.5, FZ + 15], [-17.5, 8.6, TZ], 52),
  K(CONG + .2, [-17.5, 2.6, FZ + 9.5], [-17.5, 7.5, TZ], 50, 1), K(E(10) + .3, [-17.5, 9, FZ + 19], [-17.5, 8.5, TZ], 52),
  K(S(11) + .1, [56, 3.2, FZ + 4], [74, 2.6, FZ - 22], 46, 1), K(QUAKE - .3, [57, 3.6, FZ + 3], [72, 2.6, FZ - 22], 46), K(QUAKE + .1, [-12, 5, FZ + 16], [-17.5, 6, TZ], 50, 1), K(LEFT0 + .4, [-8, 3.4, FZ + 11], [-3, 1, FZ - 1], 48), K(E(11) + .2, [-4, 3, FZ + 10], [2, 1, FZ - 1], 48),
  K(S(12) - .1, [-17.5, 11, FZ + 21], [-17.5, 9, TZ], 52, 1), K(Y1812 - .2, [-17.5, 9, FZ + 19], [-17.5, 8, TZ], 52), K(Y1812 + .1, [-8.6, 2.0, FZ + 7.2], [-11.5, 1.2, FZ - 1], 46, 1), K(PILG - .2, [-12.2, 1.6, FZ + 5], [-12.6, 1.3, FZ - 1], 44), K(E(12) + .2, [-12, 1.1, FZ + 3.2], [-17.5, 9, TZ], 50),
  K(S(13) - .1, [-14.4, 1.2, FZ + 9.4], [-17.2, 8, TZ], 54, 1), K(SHOTS[0] + .1, [-14.8, 1.3, FZ + 8.6], [-17.3, 8.4, TZ], 53), K(SHOTS[1] + .2, [-17.2, 16.9, TZ + 4.4], [-17.5, 17.4, TZ - 1], 40, 1), K(HOLE_T + .3, [-17.4, 17.1, TZ + 3.6], [-17.5, 17.5, TZ - 1], 38),
  K(E(13) - .3, [-17.5, 14, FZ + 8], [-17.5, 12, TZ], 48), K(DUR, [-17.5, 9.5, FZ + 20], [-17.5, 9, TZ], 52)];
for (let i = 1; i < KEYS.length; i++) if (KEYS[i].t <= KEYS[i - 1].t) console.log('KEY ORDER', i, KEYS[i].t, KEYS[i - 1].t);
const SHOTL = []; KEYS.forEach((k, i) => { if (i === 0 || k.cut) SHOTL.push([]); SHOTL[SHOTL.length - 1].push(k); });
SHOTL.forEach(sh => { if (sh.length === 1) sh.push({ ...sh[0], t: sh[0].t + 99 }); sh.cp = new THREE.CatmullRomCurve3(sh.map(k => k.p), false, 'centripetal'); sh.cl = new THREE.CatmullRomCurve3(sh.map(k => k.l), false, 'centripetal'); });
const shotOf = t => { let s = SHOTL[0]; SHOTL.forEach(x => { if (t >= x[0].t) s = x; }); return s; };
function camAt(t) { const sh = shotOf(t); let i = sh.findIndex((k, j) => j < sh.length - 1 && t >= k.t && t < sh[j + 1].t); if (i < 0) i = t < sh[0].t ? 0 : sh.length - 2;
  const a = sh[i], b = sh[i + 1], f = sm(cl01((t - a.t) / (b.t - a.t))) * .5 + cl01((t - a.t) / (b.t - a.t)) * .5, u = (i + f) / (sh.length - 1);
  return { p: sh.cp.getPoint(u), l: sh.cl.getPoint(u), fov: lerp(a.f, b.f, f), sh }; }
function setCamT(t) { const c = camAt(t); camera.position.copy(c.p); camDrift(t, .025, quake(t) * .16 + (t > FL0 + .6 && t < FL0 + 2 ? .03 : 0)); camera.lookAt(c.l); camera.fov = c.fov; camera.updateProjectionMatrix();
  nearWall.visible = (camera.position.z < FZ - .05 || camera.position.y > 12) && camera.position.x > SQ0 - 1; }

// ---------------- per-frame state ----------------
const ALL = [trader, w1, w2, w3, wom, kid, expl, bed, shooter, ...leavers, ...caravan, ...raiders];
const on = (p, x, y, z, a, q, t) => { p.visible = true; p.position.set(x, y, z); yaw(p, a); if (q) applyPose(p, q, t); };
const camelAt = (c, x, z, a, t, walk = 1, s = 0) => { c.visible = true; c.position.set(x, duneY(x, z), z); c.rotation.y = a; camelAnim(c, t, walk, s); };
function actors(t) {
  ALL.forEach(o => o.visible = false); lantern.intensity = 0; muzzle.intensity = 0; flashS.visible = false;
  const lightsOut = t > QUAKE + .6 ? cl01((t - QUAKE - .6) / 2.5) : 0, dark12 = t > CENT && t < S(13) - .2;
  TORCH.forEach((f, i) => { f.light.intensity *= f.k * (1 - lightsOut); const vis = lightsOut < 1 - i * .12; f.flames.forEach(s => s.visible = vis || t > Y1812); f.embers.forEach(s => s.visible = vis); f.smokes.forEach(s => s.visible = vis); });
  if (t > Y1812 - .3) TORCH.forEach((f, i) => { const v = i === 4; f.flames.forEach(s => s.visible = v); f.embers.forEach(s => s.visible = v); f.smokes.forEach(s => s.visible = false); f.light.intensity = v ? 4 : 0; });
  const fl = FLASH.some(f => t > f && t < f + .12) ? 1 : 0; hemi.intensity = .42 + fl * 2.6; sun.intensity = .5 + fl * 2; fill.intensity = 1.0 - (dark12 ? .25 : 0);
  // candles: lit for the city's life, out after the people leave
  const cOn = t > S(7) - .3 && t < QUAKE + 1.5, cK = cOn ? 1 : 0; CANDLES.mesh.visible = cOn; candleGlow.forEach(s => s.visible = cOn);
  treLight.intensity = cK * 5 + (t > CONG && t < S(11) ? 2 : 0); treLight2.intensity = (t > S(8) - .2 && t < QUAKE + 1.5 ? 3 : 1) * (t > S(12) && t < BEDU - .2 ? 0 : 1);
  if (t > BEDU - .2) { treLight.intensity = 2.5; treLight2.intensity = 2; }
  // facade: covered until carved from the top down
  setCover(cutY(t)); HOLES.forEach((h, i) => h.visible = t > SHOTS[Math.min(2, Math.floor(i / 3))] + .12);
  // coins
  COINS.forEach(c => { const a = t - c.t0; c.s.visible = a > 0 && a < 1.6; if (!c.s.visible) return; c.s.position.set(30 - (c.t0 - RICH) * 1.1 + c.vx * a, 2.4 + c.vy * a - 4.9 * a * a * .9, FZ - .6); c.s.scale.set(.32 * Math.abs(Math.cos(t * 9 + c.ph)) + .03, .32, 1); c.s.material.opacity = 1 - cl01((a - 1.2) / .4); });
  // dry cracks
  crack.material.opacity = t > DRY && t < CARVE0 + .5 ? .9 : 0;
  // flood 1 sweeps the canyon; flood 2 is stopped by the dam and goes into the tunnel
  if (t > FL0 && t < S(3) - .1) { const h = 1.25 * (1 - cl01((t - SWEEP - 1.6) / 1.2)); setFlood(xF1(t), 46, h); }
  else if (t > F2 && t < S(4) - .1) { const h = lerp(1.2, 1.75, cl01((t - F2 - 1.1) / .8)) * (1 - cl01((t - E(3) - .4) / .6)); setFlood(xF2(t), 46, h); }
  else setFlood(0, 0, 0);
  DAMB.forEach(b => { const k = cl01((t - b.tb) / .3); b.m.visible = t > b.tb; b.m.position.y = b.y + (1 - easeB(k)) * 1.2; });
  portal.visible = t > DIG1 - .1; portal.scale.setScalar(t > DIG1 + .3 ? 1 : .2 + .8 * cl01((t - DIG1 + .1) / .4));
  // channel along the wall: groove carved right to left, then water follows
  const gx = lerp(WALL1, SQ0 - 1, cl01((t - CARVE0) / (CARVE1 - CARVE0))), gv = t > CARVE0;
  groove.visible = lip.visible = gv; if (gv) { groove.scale.x = WALL1 - gx; groove.position.x = (WALL1 + gx) / 2; lip.scale.x = WALL1 - gx; lip.position.set((WALL1 + gx) / 2, CH_Y - .17, CH_Z + .02); }
  let rem = cl01((t - WATER0) / (WATER1 - WATER0)) * (CHOUT_L + WALL1 - SQ0 + 1);
  chOut.forEach(c => { const f = cl01(rem / c.L); rem -= c.L; c.wv.visible = f > 0; if (f > 0) { const e = c.a.clone().lerp(c.b, f); c.wv.position.copy(c.a.clone().add(e).multiplyScalar(.5)).add(V1.set(0, .01, 0)); c.wv.lookAt(e.x, e.y + .01, e.z); c.wv.scale.z = Math.max(.01, c.L * f); } });
  const wx = WALL1 - Math.max(0, rem); chWater.visible = rem > 0; if (rem > 0) { chWater.scale.x = WALL1 - wx; chWater.position.set((WALL1 + wx) / 2, CH_Y + .02, CH_Z + .02); }
  pool.material.emissive.setHex(t > SPRING_T() ? 0x2a7ad0 : 0x1a5aa0);
  // cut face: cisterns fill in the rain
  drawFace({ feed: t > S(6) - .5 ? 1 : 0, fill: cl01((t - FILL0) / (FILL1 - FILL0)) * (t > CENT ? .6 : 1), rain: t > FILL0 && t < FILL1 ? 1 : 0 });
  // crowd
  const cv = t > CONG - .3 && t < S(11) + .1; cBody.visible = cHead.visible = cv;
  if (cv) { CROWD.forEach(([x, z, tb, ph], i) => { const s = easeB((t - tb) / .35) + .0001, j = Math.abs(Math.sin(t * 7 + ph)) * .12; RM4.compose(V1.set(x, .25 + j, z), QI, V2.set(s, s, s)); cBody.setMatrixAt(i, RM4); RM4.compose(V1.set(x, .62 + j, z), QI, V2.set(s, s, s)); cHead.setMatrixAt(i, RM4); });
    cBody.instanceMatrix.needsUpdate = cHead.instanceMatrix.needsUpdate = true; if (cBody.instanceColor) cBody.instanceColor.needsUpdate = true; } V2.set(1, 1, 1);
  // sand drifts and the sky wheeling through the centuries
  const cent = cl01((t - CENT) / (Y1812 - CENT)); DRIFTS.forEach((d, i) => { d.visible = t > CENT; d.scale.set(1, .05 + cent * .45, 1); });
  skyDome.rotation.y = t < CENT ? t * .003 : CENT * .003 + (t < Y1812 ? (t - CENT) ** 2 * .12 : (Y1812 - CENT) ** 2 * .12);
  // ship sails the sea; quake rocks fall
  shipG.visible = t > S(11) - .2 && t < QUAKE + .2; shipG.position.set(78 - (t - S(11)) * 2.2, .2, FZ - 24); shipG.rotation.z = Math.sin(t * 1.5) * .05; shipG.rotation.y = Math.PI;
  ROCKS.forEach(r => { const a = t - r.t0, tg = Math.sqrt(2 * r.y0 / 9.8); r.m.visible = a > 0 && t < S(12); if (!r.m.visible) return; const y = Math.max(.3, r.y0 - 4.9 * a * a); r.m.position.set(r.x + (a > tg ? Math.min(a - tg, .5) * 1.2 : 0), y, r.z); r.m.rotation.set(a * r.r, a * 2, 0); });

  // S0: caravan crosses the desert; coins
  if (t < S(1) + .1) { caravan.forEach((c, i) => camelAt(c, 34 - t * 1.1 + i * 1.6, FZ - 1.1 - (i % 2) * .15, Math.PI, t, 1, i * 1.3)); on(trader, 32.6 - t * 1.1, 0, FZ - 2.0, -Math.PI / 2, t > RICH - .2 ? CLIP.cheer(t) : CLIP.walk(t), t);
    lantern.intensity = 3; lantern.position.set(33 - t * 1.1, 2.4, FZ - .2); }
  // S1: raiders on the dune crest; the city tucked into the cliffs
  if (t >= S(1) - .1 && t < S(2) - .2) { raiders.forEach((c, i) => camelAt(c, 39.5 - (t - S(1)) * .9 + i * 1.5, FZ - 11.5 + i * .6, Math.PI * .92, t, 1, i)); caravan.forEach((c, i) => camelAt(c, 27.5 - (t - S(1)) * 1.8 + i * 1.6, FZ - 1.1, Math.PI, t * 1.4, 1, i));
    on(trader, 26.3 - (t - S(1)) * 1.8, 0, FZ - .8, -Math.PI / 2, t > RAID + .3 ? CLIP.run(t, 0, .7) : CLIP.walk(t), t); }
  // S2: storm; a flash flood sweeps through the canyon
  if (t >= S(2) - .2 && t < S(3) - .1) { [[w1, 4.5, 0], [wom, 6.2, 1], [kid, 7.4, 2]].forEach(([p, x0, i]) => { const xf = xF1(t); if (xf > x0 + .4) on(p, x0 + (t - S(2)) * .6, 0, FZ - 1.0 - i * .25, Math.PI / 2, t > FL0 + 1 ? CLIP.panic(t, i) : CLIP.walk(t, i), t);
      else { const x = xf + .5 + i * .5; on(p, x, .55 + Math.sin(t * 6 + i) * .12, FZ - 1.0 - i * .25, Math.PI / 2 + t * 4 + i, CLIP.swept(t, i), t); p.rotation.z = Math.sin(t * 5 + i) * .8; } }); }
  else [w1, wom, kid].forEach(p => p.rotation.z = 0);
  // S3: dam built, tunnel dug; the next flood turns into the tunnel
  if (t >= S(3) - .1 && t < S(4) - .2) { on(w3, DAM_X - .9, 0, FZ - .6, Math.PI / 2 + .3, t < DAM1 ? CLIP.hammer(t, (t * 2.4) % .42) : CLIP.cheer(t), t);
    on(w1, PORTAL_X - 1.0, 0, BACKZ + 1.0, Math.PI * .85, swing(w1, t, DIG0, DIG1 + .5), t); on(w2, PORTAL_X + 1.0, 0, BACKZ + 1.0, -Math.PI * .85, swing(w2, t, DIG0 + .2, DIG1 + .5), t);
    if (t > F2 + .3) { on(w1, DAM_X - 2.0, 0, FZ - .8, Math.PI / 2, CLIP.cheer(t), t); on(w2, DAM_X - 2.8, 0, FZ - 1.2, Math.PI / 2, CLIP.point(t), t); } }
  // S4: safe but bone dry; empty jars
  if (t >= S(4) - .2 && t < S(5) - .1) { const k = cl01((t - S(4) - .4) / .8); on(wom, 2.0, 0, FZ - 1.1, .35, CLIP.tilt(t, k), t); wom.userData.jar.rotation.x = -k * 1.6;
    on(kid, 3.4, 0, FZ - .9, -.3, t > NOTH ? CLIP.thirst(t, 2) : CLIP.idle(t, 2), t); on(trader, 4.6, 0, FZ - 1.3, -.4, CLIP.shrug(t, t - S(4) - .8), t); }
  else wom.userData.jar.rotation.x = 0;
  // S5: channels carved along the wall bring spring water into the city
  if (t >= S(5) - .1 && t < S(6) - .2) { on(w1, 13.6, 0, CH_Z + .9, Math.PI * .9, swing(w1, t, CARVE0 - .3, CARVE1 + .4), t); on(w2, 11.0, 0, CH_Z + .9, -Math.PI * .9, swing(w2, t, CARVE0 - .1, CARVE1 + .4), t);
    on(trader, SPRING.x - 1.6, 0, SPRING.z + 1.6, .6, CLIP.point(t), t); on(kid, -7.6, 0, CH_Z + .8, Math.PI * .9, t > WATER1 - .6 ? CLIP.drink(t) : CLIP.idle(t, 2), t); on(wom, -6.4, 0, FZ - .8, -.4, t > WATER1 - .4 ? CLIP.cheer(t, 1) : CLIP.idle(t, 1), t); }
  // S6: rain fills the cisterns
  if (t >= S(6) - .2 && t < S(7) - .2) { on(kid, -16.5, 0, FZ - .9, .1, CLIP.cheer(t, 2), t); on(wom, -18.6, 0, FZ - 1.4, .3, CLIP.wave(t, 1), t); on(trader, -14.6, 0, FZ - 1.6, -.3, CLIP.lookUp(t, 0, .6), t); }
  // S7: the caravan arrives at the blank cliff; forty metres of rock
  if (t >= S(7) - .2 && t < S(8) - .1) { caravan.forEach((c, i) => camelAt(c, -9.6 - (t - S(7)) * 1.0 + i * 1.6, FZ - 1.2, Math.PI, t, t < STUN + .2 ? 1 : 0, i)); on(trader, -11 - Math.min(t - S(7), 2.2) * 1.0, 0, FZ - .8, t < S(7) + 2.2 ? -Math.PI / 2 : Math.PI * .9, t < S(7) + 2.2 ? CLIP.walk(t) : CLIP.lookUp(t), t);
    on(w1, TX - 1.2, 0, TZ + 4.6, Math.PI, CLIP.lookUp(t, 1), t); on(w2, TX + 1.4, 0, TZ + 4.2, Math.PI * .9, CLIP.lookUp(t, 2), t); }
  // S8-S9: carving from the top down, standing on the uncut rock
  if (t >= S(8) - .1 && t < S(10) - .2) { const y = cutY(t); on(w1, TX - 1.7, y, TZ + .12, .15, swing(w1, t, TOP0 - .2, E(9) - .2), t); on(w2, TX + 1.7, y, TZ + .12, -.15, swing(w2, t, TOP0, E(9) - .2), t); on(w3, TX + 4.2, y, TZ - .2, -.3, swing(w3, t, TOP0 + .1, E(9) - .2), t); }
  // S10: everyone celebrates in front of the finished Treasury
  if (t >= S(10) - .2 && t < S(11) - .1) { [trader, w1, w2, w3, wom, kid].forEach((p, i) => on(p, TX - 3 + i * 1.2, 0, TZ + 5.6 - (i % 2) * .5, (i - 2.5) * .1, CLIP.cheer(t, i * 1.7), t)); }
  // S11: the trade moves to ships; earthquake; the people leave through the Siq
  if (t >= S(11) - .1 && t < S(12) - .2) { caravan.slice(0, 3).forEach((c, i) => camelAt(c, 30 + (t - S(11)) * 1.6 + i * 1.6, FZ - 1.1, 0, t, 1, i)); [trader, w1, kid].forEach((p, i) => on(p, TX - 2 + i * 2, 0, TZ + 5.5, 0, quake(t) > .2 ? CLIP.panic(t, i) : CLIP.idle(t, i), t));
    if (t > LEFT0 - .5) { [trader, w1, kid].forEach(p => p.visible = false); leavers.forEach((p, i) => on(p, -7 + (t - LEFT0) * 1.4 + i * 1.3, 0, FZ - 1.0 - (i % 2) * .3, Math.PI / 2, CLIP.walk(t, i), t)); } }
  // S12: forgotten; 1812, the explorer in disguise and his guide
  if (t >= S(12) - .2 && t < S(13) - .1) { const k = cl01((t - Y1812 - .1) / 2.4), xg = lerp(-8.4, -13.2, k), xe = lerp(-7.4, -12.0, k);
    if (t > Y1812 - .1) { on(bed, xg, 0, FZ - 1.15, k < 1 ? -Math.PI / 2 : Math.PI * .85, k < 1 ? CLIP.walk(t) : CLIP.point(t), t); on(expl, xe, 0, FZ - .7, k < 1 ? -Math.PI / 2 : Math.PI * .95, k < 1 ? CLIP.walk(t, 1) : CLIP.lookUp(t, 1), t);
      lantern.intensity = 1.6; lantern.position.set(xg, 1.8, FZ - .5); } }
  // S13: a Bedouin fires at the urn; the bullet holes stay
  if (t >= S(13) - .2) { const k = cl01((t - BEDU - .3) / .6); on(shooter, TX + 1.5, 0, TZ + 5.4, Math.PI * .97, CLIP.aim(t, k), t); on(bed, TX + 3.2, 0, TZ + 5.9, Math.PI * .9, CLIP.lookUp(t, 1), t);
    on(expl, TX + 4.4, 0, TZ + 6.4, Math.PI * .85, t > HOLE_T ? CLIP.shrug(t, t - HOLE_T) : CLIP.lookUp(t, 2), t);
    const sh = SHOTS.find(s => t > s && t < s + .1); if (sh) { muzzle.intensity = 30; muzzle.position.set(TX + 1.6, 2.6, TZ + 4.9); flashS.visible = true; flashS.position.set(TX + 1.6, 2.7, TZ + 4.7); flashS.scale.setScalar(1.2); shooter.position.z += .05; } }
}
const PLS = []; scene.traverse(o => { if (o.isPointLight) PLS.push(o); });

// ---------------- labels, measure line, captions ----------------
const LABELS = []; const lab = (text, t0, t1, y = .2, o = {}) => LABELS.push({ text, t0, t1, y, ...o });
lab('JORDAN', wt(0, 'jordan'), wt(0, 'caravan') + .3, .2, { bg: '#ffffff' }); lab('INCENSE', wt(0, 'incense'), RICH - .1, .2, { bg: '#ffd23f' }); lab('$$$', RICH, E(0) + .3, .2, { bg: '#9af07a', size: 70 });
lab('RAIDERS!', RAID - .05, MAZE - .3, .2, { bg: '#ff5a4a', fg: '#fff' }); lab('ONE WAY IN', NARROW, E(1) + .2, .2);
lab('FLASH FLOOD', wt(2, 'flash') - .05, E(2) + .3, .2, { bg: '#c8a070' }); lab('DAM', DAM0 + .2, DIG0 - .05, .2, { bg: '#ffffff' }); lab('TUNNEL', wt(3, 'tunnel'), E(3) + .3, .2, { bg: '#ffffff' });
lab('NO WATER', NOTH - .05, E(4) + .3, .2, { bg: '#ff8a4a' }); lab('WATER CHANNELS', wt(5, 'channels'), E(5) + .2, .2, { bg: '#8ad0ff' }); lab('CISTERNS', wt(6, 'cisterns') - .05, E(6) + .3, .2, { bg: '#8ad0ff' });
lab('TOP ▸ DOWN', wt(8, 'down') - .1, E(8) + .3, .2, { bg: '#ffffff' }); lab('NO SCAFFOLDING', wt(9, 'scaffolding') - .15, E(9) + .2, .2);
lab('PETRA', PETRA, S(11) - .05, .2, { title: true, size: 120 }); lab('SEA ROUTES', SHIPS, QUAKE, .2, { bg: '#8ad0ff' }); lab('EARTHQUAKE', QUAKE + .1, LEFT0 + .6, .2, { bg: '#ff8a4a' });
lab('1812', Y1812, PILG - .1, .2, { bg: '#ffffff', size: 72 }); lab('DISGUISED', PILG - .05, E(12) + .3, .2, { bg: '#ffd23f' }); lab('BULLET HOLES', HOLE_T - .05, E(13) + .3, .2, { bg: '#ff5a4a', fg: '#fff' });
function drawLabels(t) { LABELS.forEach(L => { if (t < L.t0 || t > L.t1) return; const txt = L.text;
  const sz = L.size || 54, sc = easeB((t - L.t0) / .3), fade = Math.min(1, (L.t1 - t) / .2);
  octx.save(); octx.globalAlpha = fade; octx.translate(W / 2, H * L.y); octx.rotate(L.rot ?? -.04); octx.scale(sc, sc);
  octx.font = `900 ${sz}px "Inter Display", Inter, sans-serif`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  if (L.title) { octx.lineWidth = 24; octx.strokeStyle = '#000'; octx.strokeText(txt, 0, 6); const gr = octx.createLinearGradient(0, -sz / 2, 0, sz / 2); gr.addColorStop(0, '#ffe0c0'); gr.addColorStop(1, '#f06a3a'); octx.fillStyle = gr; octx.fillText(txt, 0, 0); octx.restore(); return; }
  const tw = octx.measureText(txt).width, ph = sz * .5;
  octx.fillStyle = '#000'; octx.beginPath(); octx.roundRect(-tw / 2 - 26 + 6, -ph - 16 + 8, tw + 52, ph * 2 + 32, 18); octx.fill();
  octx.fillStyle = L.bg || '#ffd23f'; octx.beginPath(); octx.roundRect(-tw / 2 - 26, -ph - 16, tw + 52, ph * 2 + 32, 18); octx.fill(); octx.lineWidth = 6; octx.strokeStyle = '#000'; octx.stroke();
  octx.fillStyle = L.fg || '#111'; octx.fillText(txt, 0, 4); octx.restore(); }); }
const PV = new THREE.Vector3(), scr = (x, y, z) => { PV.set(x, y, z).project(camera); return [(PV.x + 1) / 2 * W, (1 - PV.y) / 2 * H]; };
function measure(t) { if (t < FORTY || t > E(7) + .2) return; const k = cl01((t - FORTY) / .7), a = scr(TX + 6, 0, TZ + .5), b = scr(TX + 6, FH, TZ + .5), y = lerp(a[1], b[1], ease(k)), fade = Math.min(1, (E(7) + .2 - t) / .2);
  octx.save(); octx.globalAlpha = fade; octx.lineCap = 'round'; [[14, '#000'], [7, '#ffd23f']].forEach(([lw, c]) => { octx.strokeStyle = c; octx.lineWidth = lw; octx.beginPath(); octx.moveTo(a[0], a[1]); octx.lineTo(b[0], y); octx.moveTo(a[0] - 22, a[1]); octx.lineTo(a[0] + 22, a[1]); if (k > .98) { octx.moveTo(b[0] - 22, b[1]); octx.lineTo(b[0] + 22, b[1]); } octx.stroke(); });
  if (k > .5) { const n = Math.round(40 * cl01((k - .5) / .45)), txt = n + ' M'; octx.translate(a[0] - 40, (a[1] + b[1]) / 2); octx.rotate(-.04); octx.font = '900 64px "Inter Display", Inter, sans-serif'; octx.textAlign = 'right'; octx.textBaseline = 'middle'; octx.lineJoin = 'round'; octx.lineWidth = 14; octx.strokeStyle = '#000'; octx.strokeText(txt, 0, 0); octx.fillStyle = '#ffd23f'; octx.fillText(txt, 0, 0); }
  octx.restore(); }
function caption(t) {
  const w0 = WD.find(x => t >= x.s && t < x.e + .04); if (!w0) return; const w = w0.w.replace(/[,.!?]/g, '');
  const pop = Math.min(1, (t - w0.s) / .07), sc = .8 + .2 * pop;
  octx.save(); octx.translate(W / 2, H * .7); octx.scale(sc, sc);
  octx.font = '900 84px "Inter Display", Inter, sans-serif'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  octx.lineWidth = 16; octx.strokeStyle = '#000'; octx.strokeText(w, 0, 4); octx.strokeText(w, 0, 0); octx.fillStyle = '#fff'; octx.fillText(w, 0, 0); octx.restore();
}
// ---- render (motion blur on fast moves inside a shot, never across a cut) ----
const _fwd = new THREE.Vector3();
function drawState(t) { updateFires(t); updateFX(t); actors(t); PLS.forEach(l => l.visible = l.intensity > .01); setCamT(t); camera.getWorldDirection(_fwd); updateRain(t, camera.position.x + _fwd.x * 8, camera.position.z + _fwd.z * 8); composer.render(); }
window.DUR = DUR;
window.renderAt = (t) => {
  const a = camAt(t), b = camAt(t + 1 / 30), sp = a.sh === b.sh ? a.p.distanceTo(b.p) + a.l.distanceTo(b.l) * .6 : 0;
  const N = sp > .22 ? 5 : 1; octx.globalAlpha = 1; octx.fillStyle = '#000'; octx.fillRect(0, 0, W, H);
  for (let i = 0; i < N; i++) { drawState(t + (i / N - .5) / 30 * .9 * (N > 1 ? 1 : 0)); octx.globalAlpha = 1 / (i + 1); octx.drawImage(renderer.domElement, 0, 0); }
  octx.globalAlpha = 1; measure(t); drawLabels(t); caption(t);
  return out.toDataURL('image/jpeg', .92);
};
window.ready = true;
