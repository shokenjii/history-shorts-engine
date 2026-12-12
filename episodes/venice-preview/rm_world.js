
// ---------- ground + diorama cut face (with cave rooms) ----------
const FACE_Z = 4;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 70), toon({ map: groundTex }));
ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, FACE_Z - 35); ground.receiveShadow = true; scene.add(ground);
const ROOMS = DIR !== 5 ? [[-2.3, -2.0, 3.6, 1.9], [2.3, -2.1, 3.4, 1.9], [-.4, -4.9, 5.8, 2.1], [2.4, -7.8, 3.4, 1.9], [-2.6, -7.9, 3.2, 1.9]] : [];
const SHAFTS = DIR !== 5 ? [[0.05, -1.95, .7, 3.9], [2.4, -6.4, .7, 1.3], [-2.6, -6.4, .7, 1.4]] : [];
const faceTex = tex(2048, 1024, (g, w, h) => { // covers x -16..16, y -12..0
  const X = x => (x + 16) / 32 * w, Y = y => -y / 12 * h;
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#c58a4c'); gr.addColorStop(.5, '#a86c38'); gr.addColorStop(1, '#7a4a24'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#d8b88a'; g.fillRect(0, 0, w, 18);
  g.strokeStyle = '#f0d6a8'; g.lineWidth = 4;
  for (let i = 0; i < 80; i++) { let x = rnd() * w, y = 16; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (rnd() - .5) * 40; y += 8 + rnd() * 18; g.lineTo(x, y); if (rnd() < .3) { g.moveTo(x, y); } } g.stroke(); }
  for (let i = 0; i < 70; i++) { const x = rnd() * w, y = 60 + rnd() * (h - 60), r = 7 + rnd() * 16; g.fillStyle = ['#b49c86', '#9c8672', '#c8b6a0'][i % 3]; g.beginPath(); g.ellipse(x, y, r * 1.4, r, rnd() * 3, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  for (let i = 0; i < 6; i++) { g.save(); g.translate(rnd() * w, 100 + rnd() * (h - 150)); g.rotate(rnd() * 3); g.fillStyle = '#f2ead8'; g.beginPath(); g.roundRect(-26, -5, 52, 10, 5); g.arc(-26, -6, 7, 0, 7); g.arc(-26, 6, 7, 0, 7); g.arc(26, -6, 7, 0, 7); g.arc(26, 6, 7, 0, 7); g.fill(); g.restore(); }
  // cut-outs (rooms + shafts) become transparent with a darker rim
  g.lineWidth = 16; g.strokeStyle = '#6a3e1c';
  [...ROOMS, ...SHAFTS].forEach(([x, y, rw, rh]) => { g.beginPath(); g.roundRect(X(x - rw / 2), Y(y + rh / 2), rw / 32 * w, rh / 12 * h, 26); g.stroke(); });
  g.globalCompositeOperation = 'destination-out';
  [...ROOMS, ...SHAFTS].forEach(([x, y, rw, rh]) => { g.beginPath(); g.roundRect(X(x - rw / 2), Y(y + rh / 2), rw / 32 * w, rh / 12 * h, 26); g.fill(); });
  g.globalCompositeOperation = 'source-over';
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 4); g.lineTo(w, 4); g.stroke();
});
const face = new THREE.Mesh(new THREE.PlaneGeometry(32, 12), toon({ map: faceTex, transparent: true, alphaTest: .5 }));
face.position.set(0, -6, FACE_Z); face.receiveShadow = true; scene.add(face);
const sideFill = new THREE.Mesh(new THREE.PlaneGeometry(60, 12), toon({ color: 0x9a6232 })); sideFill.position.set(0, -6, FACE_Z - .02); if (!ROOMS.length) scene.add(sideFill);
const roomMat = toon({ color: 0xd9904a, side: THREE.BackSide });
const roomFloor = toon({ color: 0xb87a40 });
ROOMS.forEach(([x, y, rw, rh]) => {
  const box = new THREE.Mesh(new RoundedBoxGeometry(rw, rh, 2.2, 4, .5), roomMat); box.position.set(x, y, FACE_Z - 1.1); box.receiveShadow = true; scene.add(box);
  const fl = new THREE.Mesh(new THREE.BoxGeometry(rw - .3, .12, 2), roomFloor); fl.position.set(x, y - rh / 2 + .12, FACE_Z - 1.1); fl.receiveShadow = true; scene.add(fl);
  const lamp = new THREE.PointLight(0xffb060, NIGHT ? 6 : 9, 6, 1.4); lamp.position.set(x + rw * .25, y + rh * .25, FACE_Z - 1.4); scene.add(lamp);
  const niche = new THREE.Mesh(new THREE.BoxGeometry(.5, .45, .1), toon({ color: 0x7a4a24 })); niche.position.set(x + rw * .25, y + rh * .12, FACE_Z - 2.15); scene.add(niche);
  const fl2 = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, .8) })); fl2.position.set(x + rw * .25, y + rh * .17, FACE_Z - 2.05); scene.add(fl2);
});
SHAFTS.forEach(([x, y, sw, sh]) => {
  const box = new THREE.Mesh(new THREE.BoxGeometry(sw, sh, 1.4), roomMat); box.position.set(x, y, FACE_Z - .7); scene.add(box);
  // ladder
  const wood = toon({ color: 0x7a4e26 });
  [-.22, .22].forEach(o => { const r = new THREE.Mesh(new THREE.BoxGeometry(.07, sh + .4, .07), wood); r.position.set(x + o, y, FACE_Z - .6); scene.add(r); });
  for (let k = 0; k < sh / .32; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.44, .05, .05), wood); r.position.set(x, y - sh / 2 + .15 + k * .32, FACE_Z - .6); scene.add(r); }
});
// rocks + rubble walls
const rockMat = toon({ color: 0xd2c4ae });
function rubble(x0, z0, x1, z1, n) { for (let i = 0; i < n; i++) { const k = i / (n - 1), r = .28 + rnd() * .14; const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), rockMat); m.position.set(lerp(x0, x1, k) + (rnd() - .5) * .1, r * .6 + (i % 3 === 0 ? r * .9 : 0), lerp(z0, z1, k) + (rnd() - .5) * .15); m.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); m.scale.y = .75; m.castShadow = m.receiveShadow = true; scene.add(m); } }
const lerp = (a, b, k) => a + (b - a) * k, ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

// ---------- houses ----------
const wood = toon({ color: 0x8a5a30 }), woodEnd = toon({ color: 0x5a3a1c }), dark = NIGHT ? new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, .8, .3) }) : toon({ color: 0x2a1a10 });
const doorMat = toon({ map: plankTex });
const fires = [];
function house(x, z, w, d, h, o = {}) {
  const g = new THREE.Group();
  const m = toon({ map: rep(stoneTex, w / 2.4, h / 1.6) }), mTop = toon({ color: 0xcdb08a });
  const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, .07), [m, m, mTop, m, m, m]); b.position.y = h / 2; b.castShadow = b.receiveShadow = true; g.add(b);
  const par = new THREE.Mesh(new RoundedBoxGeometry(w + .12, .28, d + .12, 2, .05), toon({ color: 0xd6bc94 })); par.position.y = h + .1; par.castShadow = true; g.add(par);
  // beam ends under roof (front)
  for (let i = 0; i < Math.floor(w / .55); i++) { const be = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, .22, 10), woodEnd); be.rotation.x = Math.PI / 2; be.position.set(-w / 2 + .35 + i * .55, h - .32, d / 2 + .06); g.add(be); }
  // door with frame
  if (o.door !== false) { const dx = o.dx ?? -w * .22;
    const fr = new THREE.Mesh(new THREE.BoxGeometry(.98, 1.62, .1), wood); fr.position.set(dx, .81, d / 2 + .02); g.add(fr);
    const dr = new THREE.Mesh(new THREE.BoxGeometry(.8, 1.5, .12), doorMat); dr.position.set(dx, .76, d / 2 + .04); g.add(dr); }
  // windows with frame + bars
  (o.wins || [[w * .24, h * .62]]).forEach(([wx, wy]) => {
    const fr = new THREE.Mesh(new THREE.BoxGeometry(.72, .62, .1), wood); fr.position.set(wx, wy, d / 2 + .02); g.add(fr);
    const in_ = new THREE.Mesh(new THREE.BoxGeometry(.56, .46, .12), dark); in_.position.set(wx, wy, d / 2 + .03); g.add(in_);
    for (let k = -1; k <= 1; k++) { const bar = new THREE.Mesh(new THREE.BoxGeometry(.04, .46, .14), wood); bar.position.set(wx + k * .16, wy, d / 2 + .04); g.add(bar); }
    const sill = new THREE.Mesh(new THREE.BoxGeometry(.86, .08, .2), wood); sill.position.set(wx, wy - .34, d / 2 + .06); g.add(sill);
  });
  g.position.set(x, 0, z); g.rotation.y = o.ry || 0; scene.add(g);
  if (o.fire) addFire(x, h + .25, z, Math.min(w, d) * .5);
  return g;
}
// fairy chimneys (Cappadocia-style rock cones) for backdrop
function chimney(x, z, h, r) {
  const pts = []; for (let i = 0; i <= 12; i++) { const k = i / 12; pts.push(new THREE.Vector2(r * (1 - k * .72) * (1 + Math.sin(k * 20) * .025), k * h)); }
  const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), toon({ map: tex(64, 256, (g, w, hh) => { g.fillStyle = '#efe4d2'; g.fillRect(0, 0, w, hh); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(150,120,90,${.15 + rnd() * .2})`; g.fillRect(0, rnd() * hh, w, 2 + rnd() * 4); } }) }));
  m.position.set(x, 0, z); m.castShadow = true; scene.add(m);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(r * .62, 16, 10), toon({ color: 0x8a6448 })); cap.scale.y = .5; cap.position.set(x, h + r * .1, z); cap.castShadow = true; scene.add(cap);
}
const hills = new THREE.Mesh(new THREE.PlaneGeometry(260, 46), new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .5, fog: false, map: tex(2048, 400, (g, w, h) => {
  const layer = (col, base, amp, f) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, base - Math.sin(x * f) * amp - Math.sin(x * f * 2.3 + 1) * amp * .5); g.lineTo(w, h); g.fill(); };
  layer('#c9a98a', 170, 55, .004); layer('#b88e6a', 240, 40, .006); layer('#d9c2a2', 320, 18, .01);
}) })); hills.position.set(0, 13, -80); scene.add(hills);
// props
const potMat = toon({ color: 0xc0643a }), hayMat = toon({ color: 0xd8b25a }), basketMat = toon({ color: 0xb0864a });
function pot(x, z, s = 1) { const p = new THREE.Mesh(new THREE.SphereGeometry(.26 * s, 14, 10), potMat); p.scale.y = 1.2; p.position.set(x, .3 * s, z); const n = new THREE.Mesh(new THREE.CylinderGeometry(.1 * s, .13 * s, .14 * s, 12), potMat); n.position.set(x, .62 * s, z); p.castShadow = n.castShadow = true; scene.add(p, n); }
function hay(x, z) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.6, .62, .3, 18), hayMat); h.position.set(x, .15, z); h.castShadow = true; scene.add(h); }
function tree(x, z, s = 1) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.12 * s, .18 * s, 1.5 * s), toon({ color: 0x7a5030 })); t.position.set(x, .75 * s, z); const l = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05 * s, 1), toon({ color: 0x86b04a })); l.position.set(x, 2.2 * s, z); t.castShadow = l.castShadow = true; scene.add(t, l); }

// ---------- characters (remodel: big round heads, short bodies, 3/4 faces) ----------
function sprite(frames, hgt, draw, aspect, cw = 512) {
  const texs = frames.map(o => tex(cw, Math.round(cw / aspect), (g, w, h) => draw(g, w, h, o)));
  const mat = new THREE.MeshToonMaterial({ gradientMap: grad3, map: texs[0], transparent: true, alphaTest: .5, side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(hgt * aspect, hgt), mat); m.geometry.translate(0, hgt / 2, 0);
  m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: texs[0], alphaTest: .5 });
  m.setFrame = i => { mat.map = texs[((i % texs.length) + texs.length) % texs.length]; m.customDepthMaterial.map = mat.map; };
  scene.add(m); return m;
}
function drawPerson(g, w, h, o) {
  const cx = w / 2, L = 6; g.strokeStyle = INK; g.lineWidth = L; g.lineJoin = g.lineCap = 'round';
  const dir = o.dir ?? 1, hy = h * .29, hr = w * .3, by = h * .5, bb = h * .78;
  const fill = (c) => { g.fillStyle = c; g.fill(); g.stroke(); };
  // legs + shoes
  if (!o.robe) [-1, 1].forEach(s => { g.beginPath(); g.roundRect(cx + s * 34 - 20, bb - 10, 40, h * .15, 8); fill(o.pants);
    g.beginPath(); g.ellipse(cx + s * 34 + dir * 8, h * .945, 34, 16, 0, 0, 7); fill(o.shoes || '#f2ead8'); });
  else [-1, 1].forEach(s => { g.beginPath(); g.ellipse(cx + s * 30 + dir * 8, h * .945, 32, 15, 0, 0, 7); fill('#7a4a24'); });
  // back veil (scarf)
  if (o.hat === 'scarf') { g.beginPath(); g.moveTo(cx - hr * 1.05, hy - hr * .2); g.quadraticCurveTo(cx - hr * 1.25, by + 40, cx - hr * .9, by + 90); g.lineTo(cx + hr * .9, by + 90); g.quadraticCurveTo(cx + hr * 1.25, by + 40, cx + hr * 1.05, hy - hr * .2); g.closePath(); fill(o.veil || '#3a6ab8'); }
  // arms
  const armA = o.armsUp ? -2.55 : .12;
  [-1, 1].forEach(s => { g.save(); g.translate(cx + s * (w * .2), by + 18); g.rotate(s * armA + (o.armsUp ? Math.sin((o.wave || 0) + s) * .3 : 0));
    const sg = g.createLinearGradient(-20, 0, 20, 0); sg.addColorStop(0, o.shirt[0]); sg.addColorStop(1, o.shirt[1]);
    g.beginPath(); g.roundRect(-20, 0, 40, h * .21, 16); g.fillStyle = sg; g.fill(); g.stroke();
    g.beginPath(); g.arc(0, h * .225, 19, 0, 7); fill(o.skin); g.restore(); });
  // body (tunic or robe)
  const bg = g.createLinearGradient(cx - w * .25, 0, cx + w * .25, 0); bg.addColorStop(0, o.shirt[0]); bg.addColorStop(1, o.shirt[1]);
  const hem = o.robe ? h * .93 : bb + 14;
  g.beginPath(); g.moveTo(cx - w * .2, by); g.quadraticCurveTo(cx, by - 18, cx + w * .2, by); g.lineTo(cx + w * (o.robe ? .27 : .23), hem); g.quadraticCurveTo(cx, hem + 10, cx - w * (o.robe ? .27 : .23), hem); g.closePath(); g.fillStyle = bg; g.fill(); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx + dir * 4, by + 6); g.lineTo(cx + dir * 4, hem - 30); g.stroke(); g.strokeStyle = INK; g.lineWidth = L;
  if (o.belt) { g.beginPath(); g.roundRect(cx - w * .215, by + h * .15, w * .43, 14, 4); fill(o.belt); g.beginPath(); g.roundRect(cx - 9, by + h * .15 - 2, 18, 18, 3); fill('#d8b040'); }
  // head
  if (o.hat === 'scarf') { g.beginPath(); g.ellipse(cx, hy + 6, hr * 1.12, hr * 1.18, 0, 0, 7); fill('#f4f0e6'); }
  g.beginPath(); g.ellipse(cx + dir * 4, hy + 4, hr, hr * 1.02, 0, 0, 7);
  const hg = g.createRadialGradient(cx - dir * 30, hy - 30, 10, cx, hy, hr * 1.1); hg.addColorStop(0, o.skin); hg.addColorStop(1, o.skinD); g.fillStyle = hg;
  if (o.hat === 'scarf') { g.save(); g.beginPath(); g.ellipse(cx + dir * 6, hy + 14, hr * .82, hr * .86, 0, 0, 7); g.fillStyle = hg; g.fill(); g.stroke(); g.restore(); }
  else { g.fill(); g.stroke(); g.beginPath(); g.ellipse(cx - dir * (hr - 4), hy + 10, 16, 24, 0, 0, 7); fill(o.skinD); }
  const fx = cx + dir * 22; // face centre (3/4 view)
  if (o.hat === 'cap') { g.beginPath(); g.moveTo(cx - hr * 1.02, hy - hr * .35); g.quadraticCurveTo(cx, hy - hr * 1.25, cx + hr * 1.02, hy - hr * .35); g.lineTo(cx + dir * hr * 1.25, hy - hr * .3); g.quadraticCurveTo(cx, hy - hr * .45, cx - hr * 1.02, hy - hr * .35); g.closePath(); fill(o.capC || '#6a5a48'); }
  if (o.hat === 'turban') { g.beginPath(); g.ellipse(cx, hy - hr * .55, hr * 1.02, hr * .5, 0, Math.PI, 0); g.lineTo(cx - hr * 1.02, hy - hr * .5); g.closePath(); fill(o.capC || '#c03a2a'); }
  if (o.hat === 'curly') { g.fillStyle = '#2a1a10'; for (let a = 0; a < 11; a++) { const an = Math.PI * 1.05 + a * Math.PI * .09; g.beginPath(); g.arc(cx + Math.cos(an) * hr * .92, hy + Math.sin(an) * hr * .9, 22, 0, 7); g.fill(); g.stroke(); } }
  if (o.hat === 'bald') { g.fillStyle = '#e8e2d6'; [-1, 1].forEach(s => { g.beginPath(); g.ellipse(cx + s * hr * .88, hy + 2, 18, 30, 0, 0, 7); g.fill(); }); }
  // beard
  if (o.beard) { g.beginPath(); g.moveTo(cx - hr * .9, hy + 4); g.quadraticCurveTo(cx - hr * .7, hy + hr * 1.35, fx, hy + hr * 1.25); g.quadraticCurveTo(cx + hr * .95, hy + hr * 1.2, cx + hr * .92, hy + 4); g.quadraticCurveTo(fx, hy + hr * .5, cx - hr * .9, hy + 4); fill(o.beard); }
  // eyes (close together, look sideways)
  const er = 13, look = (o.look ?? 1) * 4;
  [-20, 20].forEach(dx => { g.beginPath(); g.ellipse(fx + dx, hy - 10, er, er * 1.35, 0, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.arc(fx + dx + look, hy - 6 + (o.panic ? -4 : 0), o.panic ? 4 : 6, 0, 7); g.fill(); });
  g.lineWidth = 8; g.strokeStyle = o.brow || '#2a1a10'; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(fx + s * 34, hy - (o.panic ? 44 : 34)); g.quadraticCurveTo(fx + s * 20, hy - (o.panic ? 50 : 40), fx + s * 8, hy - (o.panic ? 40 : 34)); g.stroke(); });
  g.strokeStyle = INK; g.lineWidth = 5;
  // big round nose
  g.beginPath(); g.ellipse(fx + dir * 6, hy + 18, 22, 18, 0, 0, 7); g.fillStyle = o.nose || '#f2876a'; g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(fx + dir * 2, hy + 12, 6, 4, 0, 0, 7); g.fill();
  // moustache + mouth
  if (o.stache) { g.fillStyle = o.stache; g.beginPath(); g.ellipse(fx - 8, hy + 38, 20, 8, .25, 0, 7); g.ellipse(fx + 20, hy + 38, 20, 8, -.25, 0, 7); g.fill(); }
  g.fillStyle = '#7a2a1a'; g.beginPath(); if (o.panic) g.ellipse(fx + 6, hy + 52, 12, 15, 0, 0, 7); else g.ellipse(fx + 6, hy + 46, 12, 6, 0, 0, Math.PI); g.fill(); g.stroke();
}
const CAST = {
  baker: { skin: '#f0b07e', skinD: '#d68c5a', shirt: ['#3aa0b8', '#22708a'], pants: '#5a4e44', hat: 'bald', beard: '#1e1610', belt: '#7a4a22', dir: 1 },
  farmer: { skin: '#e8a46e', skinD: '#c8804a', shirt: ['#c08648', '#94602c'], pants: '#4a4038', hat: 'cap', stache: '#3a2214', belt: '#5a3a1c', dir: 1, look: -1 },
  mother: { skin: '#f3c09a', skinD: '#d89a70', shirt: ['#7ec05a', '#4e8c38'], hat: 'scarf', veil: '#3a6ab8', robe: true, dir: -1, look: -1 },
  elder: { skin: '#f0b890', skinD: '#d09068', shirt: ['#8a72c8', '#5e4a9a'], pants: '#4a4038', hat: 'bald', stache: '#e8e2d6', brow: '#e8e2d6', belt: '#4a3020', dir: 1 },
  kid: { skin: '#c88a5a', skinD: '#a86a3c', shirt: ['#ffc23a', '#e0921a'], pants: '#6a4a2a', hat: 'curly', dir: -1, look: -1 },
  guard: { skin: '#e8a46e', skinD: '#c8804a', shirt: ['#c84a3a', '#943024'], pants: '#3a3430', hat: 'turban', capC: '#f0e6d0', beard: '#2a1a10', belt: '#3a2412', dir: -1, look: -1 },
};
const person = (k, extra = {}, hgt) => sprite([{ ...CAST[k], ...extra }, { ...CAST[k], ...extra, wave: 1.6 }], hgt || (k === 'kid' ? 1.25 : 1.75), drawPerson, .667);
