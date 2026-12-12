
// ======================= RIGGED 3D CHARACTERS + PROCEDURAL ANIMATION =======================
const M = c => toon({ color: c });
const G = () => new THREE.Group();
function mesh(geo, mat, parent, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; parent.add(m); return m; }
function limb(parent, x, y, z, len1, len2, r, mat1, mat2, endGeo, endMat) {
  const j1 = G(); j1.position.set(x, y, z); parent.add(j1);
  mesh(new THREE.CapsuleGeometry(r, len1 - r, 4, 10), mat1, j1, 0, -len1 / 2);
  const j2 = G(); j2.position.y = -len1; j1.add(j2);
  mesh(new THREE.CapsuleGeometry(r * .92, len2 - r, 4, 10), mat2, j2, 0, -len2 / 2);
  const end = endGeo ? mesh(endGeo, endMat, j2, 0, -len2, 0) : null;
  return { j1, j2, end };
}
function person3D(k, o = {}) {
  const c = { ...CAST[k], ...o }, root = G(), skin = M(c.skin), shirt = M(c.shirt[0]), shirtD = M(c.shirt[1]), pants = M(c.pants || 0x4a4038);
  const HIP = .36, hips = G(); hips.position.y = HIP; root.add(hips);
  // legs (thigh + shin + shoe)
  const legs = [-1, 1].map(s => { const L = limb(hips, s * .1, 0, 0, .18, .18, .075, c.robe ? shirtD : pants, c.robe ? M(0x6a4a30) : pants, new THREE.SphereGeometry(.095, 12, 8), M(c.shoes || (c.robe ? 0x7a4a24 : 0xf2ead8))); L.end.scale.set(1, .55, 1.5); L.end.position.z = .05; return L; });
  // torso
  const torso = G(); hips.add(torso);
  const bodyH = .46; mesh(new THREE.CylinderGeometry(.2, .25, bodyH, 18), shirt, torso, 0, bodyH / 2);
  mesh(new THREE.SphereGeometry(.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), shirt, torso, 0, bodyH, 0, 1, .45, 1);
  if (c.robe) { const robe = mesh(new THREE.CylinderGeometry(.25, .32, .34, 18, 1, true), shirt, hips, 0, -.12); robe.material = robe.material.clone(); robe.material.side = THREE.DoubleSide; }
  if (c.belt) mesh(new THREE.TorusGeometry(.235, .03, 8, 24), M(c.belt), torso, 0, .08).rotation.x = Math.PI / 2;
  // arms (upper + forearm + hand)
  const arms = [-1, 1].map(s => { const A = limb(torso, s * .25, bodyH - .03, 0, .16, .15, .062, shirtD, shirtD, new THREE.SphereGeometry(.072, 12, 8), skin); return A; });
  if (c.hammer) { const h = G(); h.position.set(0, -.15, 0); arms[1].j2.add(h); mesh(new THREE.CylinderGeometry(.022, .022, .5), M(0x7a4e26), h, 0, -.02, .2).rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(.13, .13, .24), M(0x5a5a60), h, 0, -.02, .45); }
  let flame = null;
  if (c.torch) { const tc = mesh(new THREE.CylinderGeometry(.03, .025, .45), M(0x6a3e1e), arms[1].j2, 0, -.25, 0); flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, depthWrite: false, transparent: true, color: new THREE.Color(1.5, 1.3, 1.1) })); flame.scale.set(.25, .45, 1); flame.position.set(0, -.62, 0); arms[1].j2.add(flame); const tl = new THREE.PointLight(0xff8a3a, 4, 5); tl.position.copy(flame.position); arms[1].j2.add(tl); }
  // head
  const neck = G(); neck.position.y = bodyH + .02; torso.add(neck); const head = G(); head.position.y = .29; neck.add(head);
  const H = (geo, mat, x, y, z, sx, sy, sz) => mesh(geo, mat, head, x, y, z, sx, sy, sz);
  let veil = null;
  if (c.hat === 'scarf') { H(new THREE.SphereGeometry(.355, 20, 14), M(c.veil || 0x3a6ab8), 0, 0, -.06, 1, 1.05, 1); veil = G(); veil.position.set(0, -.1, -.1); head.add(veil); mesh(new THREE.ConeGeometry(.33, .62, 18, 1, true), M(c.veil || 0x3a6ab8), veil, 0, -.25, 0); H(new THREE.SphereGeometry(.33, 20, 14), M(0xf4f0e6), 0, .01, -.01); }
  H(new THREE.SphereGeometry(.3, 24, 16), skin, 0, 0, c.hat === 'scarf' ? .06 : 0, 1, 1.02, .95);
  H(new THREE.SphereGeometry(.075, 14, 10), M(c.nose || 0xf2876a), 0, -.03, .3, 1.15, 1, 1);
  const eyes = [-1, 1].map(s => { const e = G(); e.position.set(s * .085, .06, .255); head.add(e); mesh(new THREE.SphereGeometry(.06, 14, 10), M(0xffffff), e, 0, 0, 0, 1, 1.3, .6); mesh(new THREE.SphereGeometry(.026, 10, 8), M(0x111111), e, .01, -.005, .035); return e; });
  const brows = [-1, 1].map(s => { const b = H(new THREE.BoxGeometry(.11, .028, .03), M(c.brow || 0x2a1a10), s * .085, .15, .26); b.rotation.z = s * -.1; return b; });
  const mouth = H(new THREE.SphereGeometry(.05, 12, 8), M(0x7a2a1a), 0, -.15, .26, 1.3, .45, .5);
  if (c.beard) H(new THREE.SphereGeometry(.3, 20, 12, 0, Math.PI * 2, Math.PI * .52, Math.PI * .48), M(c.beard), 0, -.02, .05, 1.04, 1.18, 1.02);
  if (c.stache) [-1, 1].forEach(s => H(new THREE.CapsuleGeometry(.025, .07, 4, 8), M(c.stache), s * .05, -.09, .29).rotation.z = s * 1.2);
  if (c.hat === 'cap') { H(new THREE.SphereGeometry(.31, 20, 10, 0, Math.PI * 2, 0, Math.PI * .42), M(c.capC || 0x6a5a48), 0, .03, 0); H(new THREE.CylinderGeometry(.2, .2, .025, 18), M(c.capC || 0x6a5a48), 0, .12, .2, 1, 1, .8); }
  if (c.hat === 'helmet') { H(new THREE.SphereGeometry(.315, 20, 10, 0, Math.PI * 2, 0, Math.PI * .45), M(0x9aa0aa), 0, .03, 0); [-1, 1].forEach(s => H(new THREE.ConeGeometry(.05, .26, 10), M(0xf0ead8), s * .28, .22, 0).rotation.z = -s * .7); }
  if (c.hat === 'turban') { H(new THREE.TorusGeometry(.26, .08, 10, 24), M(c.capC || 0xf0e6d0), 0, .14, 0).rotation.x = Math.PI / 2; H(new THREE.SphereGeometry(.25, 16, 10), M(c.capC || 0xf0e6d0), 0, .2, 0, 1, .6, 1); }
  if (c.hat === 'curly') for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; H(new THREE.SphereGeometry(.09, 10, 8), M(0x2a1a10), Math.cos(a) * .22, .18 + Math.sin(i * 1.7) * .03, Math.sin(a) * .2 - .04); }
  if (c.hat === 'bald') [-1, 1].forEach(s => H(new THREE.SphereGeometry(.08, 10, 8), M(0xe8e2d6), s * .28, .02, -.05, .6, 1, 1));
  if (c.hat !== 'scarf') [-1, 1].forEach(s => H(new THREE.SphereGeometry(.06, 10, 8), skin, s * .29, 0, 0, .6, 1, 1));
  root.scale.setScalar((k === 'kid' ? .78 : 1.12) * (o.s || 1));
  root.userData = { hips, torso, neck, head, legs, arms, eyes, brows, mouth, veil, flame, HIP, seed: rnd() * 10 };
  scene.add(root); return root;
}
// ---- pose application ----
const P0 = () => ({ y: 0, lean: 0, twist: 0, sway: 0, tLean: 0, hx: 0, hy: 0, hz: 0, sq: 1,
  aL: [0, 0, .12], eL: 0, aR: [0, 0, -.12], eR: 0, lL: 0, kL: 0, lR: 0, kR: 0, brow: 0, mouth: 0 });
function applyPose(p, q, t) {
  const u = p.userData;
  u.hips.position.y = u.HIP + q.y; u.hips.rotation.set(q.lean, q.twist, q.sway); u.hips.scale.set(1 / Math.sqrt(q.sq), q.sq, 1 / Math.sqrt(q.sq));
  u.torso.rotation.set(q.tLean, -q.twist * .6, 0); u.neck.rotation.set(q.hx, q.hy, q.hz);
  u.arms[0].j1.rotation.set(...q.aL); u.arms[0].j2.rotation.x = q.eL; u.arms[1].j1.rotation.set(...q.aR); u.arms[1].j2.rotation.x = q.eR;
  u.legs[0].j1.rotation.x = q.lL; u.legs[0].j2.rotation.x = q.kL; u.legs[1].j1.rotation.x = q.lR; u.legs[1].j2.rotation.x = q.kR;
  // blink every ~2.7 s, brows, mouth
  const bl = ((t + u.seed) % 2.7) < .11 ? .12 : 1; u.eyes.forEach(e => e.scale.y = bl);
  u.brows.forEach((b, i) => { b.position.y = .15 + q.brow * .04; b.rotation.z = (i ? 1 : -1) * (-.1 + q.brow * .45); });
  u.mouth.scale.set(1.3 - q.mouth * .3, .45 + q.mouth * .9, .5);
  if (u.veil) u.veil.rotation.x = -q.lean * .8 + Math.sin(t * 5 + u.seed) * .05;
  if (u.flame) u.flame.scale.set(.25 + Math.sin(t * 31) * .03, .45 + Math.sin(t * 23) * .07, 1);
}
// ---- clips (all procedural, time-driven) ----
const CLIP = {
  idle(t, s = 0) { const q = P0(), b = Math.sin(t * 2.2 + s); q.y = b * .004; q.tLean = b * .02; q.hz = Math.sin(t * .9 + s) * .05; q.hy = Math.sin(t * .6 + s) * .15; q.aL = [b * .04, 0, .12 + b * .03]; q.aR = [-b * .04, 0, -.12 - b * .03]; q.eL = q.eR = -.15; return q; },
  run(t, s = 0, sp = 1) { const q = P0(), c = t * 11 * sp + s, si = Math.sin(c), co = Math.cos(c);
    q.y = Math.abs(co) * .055 - .02; q.lean = .22; q.tLean = .08; q.hx = -.18; q.twist = si * .18; q.sway = si * .04; q.sq = 1 + Math.abs(si) * .04 - .02;
    q.lL = si * .85; q.kL = Math.max(0, -Math.sin(c - .9)) * 1.5 + .15; q.lR = -si * .85; q.kR = Math.max(0, Math.sin(c - .9)) * 1.5 + .15;
    q.aL = [-si * .95, 0, .18]; q.eL = -1.25; q.aR = [si * .95, 0, -.18]; q.eR = -1.25; q.brow = .8; q.mouth = .8; return q; },
  panic(t, s = 0) { const q = P0(), c = t * 9 + s; q.y = Math.max(0, Math.sin(c * .5)) * .08; q.sq = 1 + Math.sin(c) * .03; q.hy = Math.sin(c * .7) * .45; q.hx = -.15;
    q.aL = [0, 0, 2.5 + Math.sin(c) * .35]; q.eL = -.4 + Math.sin(c + 1) * .4; q.aR = [0, 0, -2.5 - Math.sin(c + .8) * .35]; q.eR = -.4 + Math.sin(c + 2) * .4;
    q.lL = Math.max(0, Math.sin(c * .5)) * .5; q.kL = q.lL * 1.4; q.lR = Math.max(0, -Math.sin(c * .5)) * .5; q.kR = q.lR * 1.4; q.brow = 1; q.mouth = 1; return q; },
  shrug(t, k) { const q = CLIP.idle(t), e = Math.min(1, k * 3); q.aL = [-.5 * e, 0, .12 + .9 * e]; q.eL = -1.6 * e; q.aR = [-.5 * e, 0, -.12 - .9 * e]; q.eR = -1.6 * e; q.hz = .25 * e; q.y = .03 * e; q.brow = .9 * e; q.mouth = .3 * e; q.hx = -.1 * e; return q; },
  hammer(t, ph) { // ph = seconds since last hit; windup .0-.26 after recover
    const q = CLIP.idle(t), cyc = .42, f = (ph % cyc) / cyc; let arm, lean, knee;
    if (f < .2) { const e = f / .2; arm = lerp(-.25, -.35, e); lean = .38 - e * .05; knee = .5 - e * .3; }          // impact + settle
    else if (f < .8) { const e = ease((f - .2) / .6); arm = lerp(-.35, -2.9, e); lean = lerp(.33, -.12, e); knee = lerp(.2, .1, e); } // wind up
    else { const e = (f - .8) / .2; arm = lerp(-2.9, -.25, e * e); lean = lerp(-.12, .38, e * e); knee = lerp(.1, .5, e); }      // strike
    q.aR = [arm, 0, -.1]; q.eR = -.3; q.aL = [-.6 - lean * .6, 0, .35]; q.eL = -1.2; q.lean = lean; q.tLean = lean * .4; q.hx = -lean * .5;
    q.lL = -.15 - knee * .5; q.kL = knee; q.lR = .1 - knee * .5; q.kR = knee; q.y = -knee * .06; q.brow = .4; q.mouth = f > .8 ? .6 : .1; return q; },
};
const mix = (a, b, k) => { const q = P0(); for (const key in q) q[key] = Array.isArray(a[key]) ? a[key].map((v, i) => lerp(v, b[key][i], k)) : lerp(a[key], b[key], k); return q; };

// ======================= RIGGED HORSE =======================
function horse3D(riderOpts = {}) {
  const root = G(), body = G(); body.position.y = 1.05; root.add(body);
  const B = M(0x6a3a20), Bd = M(0x4a2612), D = M(0x2a160a);
  mesh(new THREE.CapsuleGeometry(.32, .9, 6, 14), B, body).rotation.z = Math.PI / 2;
  const neck = G(); neck.position.set(.55, .15, 0); body.add(neck); neck.rotation.z = -.75;
  mesh(new THREE.CylinderGeometry(.15, .23, .75, 12), B, neck, 0, .35); mesh(new THREE.BoxGeometry(.08, .62, .06), D, neck, -.13, .38);
  const head = G(); head.position.y = .72; neck.add(head); head.rotation.z = .4;
  mesh(new THREE.BoxGeometry(.24, .5, .25), B, head, .0, .2).rotation.z = 0; mesh(new THREE.BoxGeometry(.2, .2, .22), Bd, head, .05, .45);
  [-1, 1].forEach(s => { mesh(new THREE.SphereGeometry(.035, 8, 6), M(0x111111), head, -.04, .18, s * .13); mesh(new THREE.ConeGeometry(.05, .14, 6), B, head, -.08, .02, s * .08).rotation.z = .4; });
  head.rotation.order = 'ZXY';
  const tail = G(); tail.position.set(-.72, .1, 0); body.add(tail); mesh(new THREE.ConeGeometry(.1, .65, 8), D, tail, 0, -.3).rotation.z = Math.PI;
  const legs = [[.42, .15, 0], [.42, -.15, .12], [-.45, .15, .5], [-.45, -.15, .62]].map(([x, z, off]) => { const L = limb(body, x, -.12, z, .42, .4, .065, B, B, new THREE.CylinderGeometry(.075, .085, .1, 10), D); return { ...L, off, front: x > 0 }; });
  const rider = person3D('guard', { hat: 'helmet', torch: true, s: .82, ...riderOpts }); root.remove(rider); scene.remove(rider); body.add(rider);
  rider.position.set(-.05, .2, 0); rider.rotation.y = Math.PI / 2;
  root.userData = { body, neck, head, tail, legs, rider }; scene.add(root); return root;
}
function gallop(h, t, sp = 1, struggle = 0) {
  const u = h.userData, c = t * 9 * sp;
  u.legs.forEach(L => { const a = c + L.off * Math.PI * 2;
    if (struggle) { L.j1.rotation.z = (L.front ? 1 : -.4) * (Math.sin(t * 14 + L.off * 6) * .9 + (L.front ? .5 : 0)); L.j2.rotation.z = (L.front ? -1 : 1) * (Math.sin(t * 14 + L.off * 6 + 1) * .6 + .6); }
    else { L.j1.rotation.z = Math.sin(a) * .65; L.j2.rotation.z = (L.front ? -1 : 1) * Math.max(0, Math.sin(a + 1.2)) * 1.2; } });
  u.body.position.y = 1.05 + (struggle ? Math.sin(t * 7) * .05 : Math.abs(Math.sin(c)) * .1);
  u.body.rotation.z = struggle ? .28 + Math.sin(t * 6) * .1 : Math.sin(c) * .07;
  u.neck.rotation.z = -.75 + (struggle ? Math.sin(t * 9) * .3 - .3 : Math.sin(c + 1) * .12);
  u.head.rotation.x = struggle ? Math.sin(t * 11) * .35 : 0;
  u.tail.rotation.z = -.5 + Math.sin(c * .5) * .25 + (struggle ? Math.sin(t * 13) * .3 : 0);
  // rider: seated pose that rides the bounce
  const q = P0(); q.lL = q.lR = -1.35; q.kL = q.kR = 1.3; q.lean = struggle ? -.3 : .15 + Math.sin(c) * .06; q.hx = -.1;
  q.aR = [0, 0, -2.5 - Math.sin(t * (struggle ? 12 : 4)) * (struggle ? .6 : .25)]; q.eR = -.3; q.aL = struggle ? [0, 0, 2.3 + Math.sin(t * 12) * .5] : [-.9, 0, .2]; q.eL = -.9;
  q.y = -.02 - Math.abs(Math.sin(c + .4)) * .03; q.brow = struggle ? 1 : .6; q.mouth = struggle ? 1 : .3;
  applyPose(u.rider, q, t);
}

// ======================= FX: particles =======================
const FX = [];
const puffTex = tex(64, 64, g => { const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
const bubbleTex = tex(64, 64, g => { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 5; g.beginPath(); g.arc(32, 32, 24, 0, 7); g.stroke(); g.fillStyle = 'rgba(255,255,255,.35)'; g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(24, 24, 5, 0, 7); g.fill(); });
function spawn(kind, x, y, z, t0, o = {}) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: kind === 'bubble' ? bubbleTex : puffTex, transparent: true, depthWrite: false, color: new THREE.Color(o.color ?? 0xffffff) })); s.visible = false; scene.add(s); FX.push({ s, kind, x, y, z, t0, life: o.life ?? .8, vx: o.vx ?? 0, vy: o.vy ?? 0, size: o.size ?? .3, grav: o.grav ?? 0 }); }
function updateFX(t) { FX.forEach(f => { const a = t - f.t0; f.s.visible = a >= 0 && a < f.life; if (!f.s.visible) return; const k = a / f.life;
  f.s.position.set(f.x + f.vx * a, f.y + f.vy * a - f.grav * a * a * .5, f.z); const sc = f.kind === 'bubble' ? f.size * (1 - k * .3) : f.size * (.6 + k * 1.4); f.s.scale.set(sc, sc, 1); f.s.material.opacity = f.kind === 'bubble' ? (k > .85 ? (1 - k) / .15 : 1) : (1 - k) * .8; }); }
function splash(x, y, z, t0, n = 10, col = 0xd8f0f0) { for (let i = 0; i < n; i++) spawn('puff', x, y, z, t0 + i * .01, { vx: (rnd() - .5) * 2.4, vy: 1.5 + rnd() * 2, grav: 9, size: .12 + rnd() * .12, life: .5 + rnd() * .2, color: col }); }
function dust(x, y, z, t0, col = 0xe8d8b8) { spawn('puff', x, y, z, t0, { vx: (rnd() - .5) * .4, vy: .3 + rnd() * .3, size: .35 + rnd() * .25, life: .7, color: col }); }
// camera drift (handheld feel) + impact shake
function camDrift(t, amp = .035, shake = 0) { camera.position.x += Math.sin(t * 1.3) * amp + Math.sin(t * 2.9) * amp * .4 + (rnd() - .5) * shake; camera.position.y += Math.sin(t * 1.7 + 1) * amp * .7 + (rnd() - .5) * shake; }
