
// ================= PREVIEW v2: rigged animation + continuous camera =================
const VO = await (await fetch('/ep/vo.json')).json(), WD = VO.words;
const ws = i => WD[i].s - .06;
const C1 = ws(8), C2 = ws(13), C3 = ws(23), C4 = ws(30), DUR = VO.dur + .5;
const S = i => VO.sents[i].s, E = i => VO.sents[i].e, T4 = S(4) - .15;
const wt = (si, w) => { const x = WD.find(o => o.si === si && o.w.toLowerCase().replace(/[^a-z0-9']/g, '') === w); if (!x) console.log('WT MISS', si, w); return x ? x.s : S(si); };
let REEDK = 1;

// ---- world (same as locked preview) ----
ground.geometry = new THREE.PlaneGeometry(60, 70); ground.position.set(21, 0, FACE_Z - 35);
face.position.x = 7; scene.add(face);
const swampFaceTex = tex(2048, 768, (g, w, h) => {
  const Y = y => -y / 12 * h;
  let gr = g.createLinearGradient(0, 0, 0, Y(-1)); gr.addColorStop(0, '#3f8f96'); gr.addColorStop(1, '#2a6470'); g.fillStyle = gr; g.fillRect(0, 0, w, Y(-1));
  gr = g.createLinearGradient(0, Y(-1), 0, Y(-4)); gr.addColorStop(0, '#5a4630'); gr.addColorStop(1, '#3e2e1e'); g.fillStyle = gr; g.fillRect(0, Y(-1), w, Y(-4) - Y(-1));
  gr = g.createLinearGradient(0, Y(-4), 0, h); gr.addColorStop(0, '#a88a6a'); gr.addColorStop(1, '#8a6a4e'); g.fillStyle = gr; g.fillRect(0, Y(-4), w, h - Y(-4));
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = rnd() * w, y = 8 + rnd() * (Y(-1) - 16); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 18, y - 5, x + 36, y); g.stroke(); }
  for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(20,12,6,.35)'; g.beginPath(); g.arc(rnd() * w, Y(-1) + rnd() * (Y(-4) - Y(-1)), 2 + rnd() * 6, 0, 7); g.fill(); }
  for (let i = 0; i < 40; i++) { const x = rnd() * w, y = Y(-4.3) + rnd() * (h - Y(-4.3)), r = 8 + rnd() * 16; g.fillStyle = ['#9c8a7a', '#b5a593', '#7d6c5e'][i % 3]; g.beginPath(); g.ellipse(x, y, r * 1.3, r, rnd() * 3, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 6; [Y(-1), Y(-4)].forEach(y => { g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 30) g.lineTo(x, y + Math.sin(x * .03) * 4); g.stroke(); });
  g.lineWidth = 8; g.beginPath(); g.moveTo(0, 4); g.lineTo(w, 4); g.stroke();
});
const swampFace = new THREE.Mesh(new THREE.PlaneGeometry(32, 12), toon({ map: swampFaceTex })); swampFace.position.set(-25, -6, FACE_Z); scene.add(swampFace);
const waterTop = new THREE.Mesh(new THREE.PlaneGeometry(32, 70), toon({ color: 0x2f7680 })); waterTop.rotation.x = -Math.PI / 2; waterTop.position.set(-25, -.12, FACE_Z - 35); waterTop.receiveShadow = true; scene.add(waterTop);
const padM = toon({ color: 0x5a8a3a }); for (let i = 0; i < 40; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(.25 + rnd() * .2, 10), padM); p.rotation.x = -Math.PI / 2; p.position.set(-10 - rnd() * 20, -.1, FACE_Z - .5 - rnd() * 14); scene.add(p); }
const reedGeo = new THREE.CylinderGeometry(.03, .05, 1, 5); reedGeo.translate(0, .5, 0);
const reeds = new THREE.InstancedMesh(reedGeo, toon({ color: 0x7a8a3a }), 500), reedD = [];
for (let i = 0; i < 500; i++) reedD.push([-9.6 - rnd() * 16, FACE_Z - 1.6 - rnd() * 16, .9 + rnd() * 1.5, rnd() * 6]);
reeds.castShadow = true; scene.add(reeds);
const RM = new THREE.Matrix4(), RQ = new THREE.Quaternion(), RE = new THREE.Euler();
function updateReeds(t) { reedD.forEach(([x, z, h, ph], i) => { RE.set(Math.sin(t * 1.6 + ph) * .07, 0, Math.sin(t * 2.1 + ph) * .07); RM.compose(new THREE.Vector3(x, -.12, z), RQ.setFromEuler(RE), new THREE.Vector3(1, h * REEDK + .001, 1)); reeds.setMatrixAt(i, RM); }); reeds.instanceMatrix.needsUpdate = true; }
village(false); [[-4.6, -1.6, 2.5], [3.0, -1.4, 2.4], [-2.6, -6.6, 3.1], [5.2, -7.2, 3.0]].forEach(([x, z, h]) => addFire(x, h + .25, z, 1.1));
const fill = new THREE.DirectionalLight(0xc8d4ff, 0); fill.position.set(-14, 3, FACE_Z + 20); fill.target.position.set(-14, -2, FACE_Z); scene.add(fill, fill.target);
const lantern = new THREE.PointLight(0xffb060, 0, 7, 1.3); scene.add(lantern);

// ---- actors ----
const riders = [horse3D(), horse3D(), horse3D()];
const fam = [person3D('farmer'), person3D('mother'), person3D('kid')], screamer = person3D('baker');
const watcher = person3D('farmer'), builder = person3D('farmer', { hammer: true });
const raft = new THREE.Mesh(new THREE.BoxGeometry(1.6, .14, 1.0), toon({ color: 0x8a5a30 })); scene.add(raft);
const raft2 = raft.clone(); scene.add(raft2);
const sinkHouse = house(-15, FACE_Z - .95, 2.2, 2.2, 2.0, { wins: [[.5, 1.3]] });
const POLE_X = [-15, -16.3, -13.7, -17.6, -12.4, -18.9, -11.1, -20.2, -9.8, -21.5];
const poles = POLE_X.map((x, i) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.1, .07, 5.4, 10), toon({ color: [0x9a6a3a, 0x8a5c30, 0xa47444][i % 3] })); p.castShadow = true; scene.add(p); return p; });
// "thousands": instanced pole tops behind the cut, revealed on the final pull-back
const tops = new THREE.InstancedMesh(new THREE.CylinderGeometry(.09, .09, .3, 8), toon({ color: 0x8a5c30 }), 600); const topD = [];
for (let i = 0; i < 600; i++) topD.push([-23 + (i % 30) * .5 + (rnd() - .5) * .15, FACE_Z - .6 - Math.floor(i / 30) * .5, rnd()]); scene.add(tops);
const HITS = []; for (let t = C4 + .45; t < T4 - .2; t += .42) HITS.push(t);
// FX schedule (deterministic)
for (let t = C2 + 1.2; t < C3 + .4; t += .12) spawn('bubble', -11.3 + (rnd() - .5) * 1.2, -1.4 - rnd() * 1.5, FACE_Z + .5, t, { vy: .9 + rnd() * .5, size: .12 + rnd() * .14, life: 1.2 });
splash(-9.4, -.05, FACE_Z + .6, C2 + .58, 16);
for (let t = C3 + .2; t < C4 - .2; t += .1) spawn('bubble', -15 + (rnd() - .5) * 2.4, -1.2 - rnd() * 1.6, FACE_Z + .5, t, { vy: .8 + rnd() * .5, size: .12 + rnd() * .15, life: 1.1 });
HITS.forEach(t => { splash(-15, .3, FACE_Z + .5, t, 6, 0xd8f0f0); for (let k = 0; k < 3; k++) spawn('bubble', -15 + (rnd() - .5) * .4, -1.3 - rnd() * 1.2, FACE_Z + .5, t + k * .05, { vy: 1, size: .1, life: .9 }); });

// ---- continuous camera path (catmull-rom through timed keys) ----
const KEYS = [
  [0, [-12, 11, 18], [0, 0, -4], 48], [C1 - .55, [-7, 6.2, 12.5], [-1.5, .3, -2.5], 48],
  [C1 + .15, [-1.6, 1.45, FACE_Z + 5], [-4.5, .9, FACE_Z - 1], 46],            // swoop down to street level
  [C2 - .55, [-8.2, 1.55, FACE_Z + 5.3], [-11, .8, FACE_Z - 1], 46],             // tracking the family
  [C2 + .3, [-10.8, .4, FACE_Z + 9.5], [-11.8, -.5, FACE_Z], 45],              // pull back + drop into the cut
  [C2 + 1.0, [-12.1, -.4, FACE_Z + 11], [-12, -.9, FACE_Z], 45],
  [C3 - .3, [-11.7, -.65, FACE_Z + 8.3], [-11.5, -1.0, FACE_Z], 44],            // slow push on the horse
  [C3 + .14, [-14.3, -.2, FACE_Z + 9.4], [-14.8, -.5, FACE_Z], 45],             // whip pan left
  [C4 - .5, [-14.4, -.45, FACE_Z + 8.4], [-14.6, -.75, FACE_Z], 45],
  [C4 - .02, [-14.9, -2.7, FACE_Z + 1.1], [-14.9, -2.7, FACE_Z], 45],           // zoom through the mud
  [C4 + .65, [-15.3, -1.1, FACE_Z + 7.2], [-15.3, -1.3, FACE_Z], 45],           // pull back out: builder revealed
  [T4 - .4, [-15.3, -1.5, FACE_Z + 9.6], [-15.3, -1.9, FACE_Z], 45],
  [S(4) + .5, [-15.7, -1.9, FACE_Z + 7.0], [-15.2, -2.4, FACE_Z], 44],
  [S(5) - .2, [-16.3, -2.3, FACE_Z + 5.4], [-15.4, -2.6, FACE_Z], 42],
  [S(6) - .4, [-14.3, -2.2, FACE_Z + 5.6], [-15, -2.4, FACE_Z], 42],
  [S(6) + .7, [-15.6, 1.2, FACE_Z + 11.5], [-15.6, -.8, FACE_Z - 1], 46],
  [S(7) - .3, [-14.6, 1.7, FACE_Z + 10.2], [-15.3, -.3, FACE_Z - 1], 46],
  [S(7) + .5, [-17.5, 2.0, FACE_Z + 9.0], [-16.8, 1.2, FACE_Z - 1.3], 46],
  [S(8) - .2, [-18.2, 2.2, FACE_Z + 8.5], [-17.2, 1.2, FACE_Z - 1.3], 46],
  [S(8) + 1.4, [-18.5, 9, FACE_Z + 12], [-23, 0, FACE_Z - 11], 48],
  [S(9) - .4, [-17, 13.5, FACE_Z + 14], [-24, 0, FACE_Z - 13], 48],
  [S(9) + .5, [-22.9, 1.35, FACE_Z + 2.6], [-21.3, .9, FACE_Z - .3], 44],
  [S(10) - .4, [-22.7, 1.25, FACE_Z + 2.2], [-21.3, .85, FACE_Z - .3], 42],
  [S(10) + .5, [-27.5, -.5, FACE_Z + 9.2], [-27.5, -1.2, FACE_Z], 46],
  [S(11), [-27.5, -.75, FACE_Z + 8.4], [-27.5, -1.3, FACE_Z], 46],
  [S(12) - .3, [-27.0, -.4, FACE_Z + 7.6], [-27.5, -1.0, FACE_Z], 46],
  [S(12) + .7, [-24, 9, FACE_Z + 4], [-26, 0, FACE_Z - 9], 48],
  [S(13), [-23, 10, FACE_Z + 2], [-26, 0, FACE_Z - 11], 48],
  [S(14) - .4, [-30, 8, FACE_Z - 1], [-27, 0, FACE_Z - 11], 48],
  [S(14) + .5, [-25.25, 1.5, FACE_Z - 2.0], [-25.25, .6, FACE_Z - 5.6], 46],
  [S(15) - .3, [-25.0, 1.8, FACE_Z - 1.6], [-25.25, .6, FACE_Z - 5.8], 46],
  [S(15) + 1.8, [-19, 13, FACE_Z + 13], [-24, 0, FACE_Z - 12], 48],
  [S(16) - .3, [-11, 22, FACE_Z + 22], [-24, 0, FACE_Z - 12], 50],
  [S(16) + .6, [-33.6, 1.4, FACE_Z + 14.5], [-33.6, .8, FACE_Z], 50],
  [S(17) - .3, [-33.6, 1.1, FACE_Z + 13.2], [-33.6, .6, FACE_Z], 50],
  [S(17) + .6, [-16.5, 3.4, FACE_Z + 11.5], [-18, 2.6, FACE_Z - 6], 50],
  [S(18) - .4, [-16, 4.4, FACE_Z + 13], [-18, 3.2, FACE_Z - 6], 50],
  [S(18) + .4, [-38.7, -.9, FACE_Z + 7.6], [-38.8, -1.0, FACE_Z], 44],
  [DUR, [-38.8, -1.0, FACE_Z + 6.4], [-38.8, -1.0, FACE_Z], 42]];           // big zoom-out reveal
const cp = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[1])), false, 'centripetal');
const cl = new THREE.CatmullRomCurve3(KEYS.map(k => new THREE.Vector3(...k[2])), false, 'centripetal');
function camAt(t) { let i = KEYS.findIndex((k, j) => j < KEYS.length - 1 && t >= k[0] && t < KEYS[j + 1][0]); if (i < 0) i = KEYS.length - 2;
  const a = KEYS[i], b = KEYS[i + 1], f = (t - a[0]) / (b[0] - a[0]), u = (i + f) / (KEYS.length - 1);
  return { p: cp.getPoint(u), l: cl.getPoint(u), fov: lerp(a[3], b[3], f) }; }
function setCamT(t, shake = 0) { const c = camAt(t); camera.position.copy(c.p); camDrift(t, .03, shake); camera.lookAt(c.l); camera.fov = c.fov; camera.updateProjectionMatrix(); }

// ---- actor animation ----
const yaw = (o, a) => o.rotation.y = a;
function hideAll() { [...riders, ...fam, screamer, watcher, builder, raft, raft2, sinkHouse, ...poles, tops].forEach(o => o.visible = false); fill.intensity = 0; lantern.intensity = 0; }
function actors(t) {
  hideAll(); const sec = t < C2 + .2 ? 0 : 1;
  if (t < C2 + .3) { // village raid + flight
    riders.forEach((h, i) => { h.visible = true; const x = -9 + i * 3 + t * 3.2, z = 1.8 - i * 1.7; h.position.set(x, 0, z); yaw(h, 0); gallop(h, t + i * .23); });
    screamer.visible = true; screamer.position.set(-1.2, 0, 2.7); yaw(screamer, .4); applyPose(screamer, CLIP.panic(t), t);
    const rx = t < C1 ? -1.5 : lerp(-2.4, -11.4, (t - C1) / (C2 + .3 - C1));
    fam.forEach((p, i) => { p.visible = true; const x = t < C1 ? -1.6 - i * .9 + t * .2 : rx - i * .85; p.position.set(x, x < -9.2 ? -.12 : 0, FACE_Z - .8 - i * .35); yaw(p, -Math.PI / 2); applyPose(p, t < C1 ? CLIP.panic(t, i) : CLIP.run(t, i * 1.3, 1.05), t); });
    if (t > C1) { const h = riders[0]; h.position.set(rx + 4.6, 0, FACE_Z - 1.7); yaw(h, Math.PI); }
  }
  if (t >= C2 + .3 && t < C3 + .14) { // section: horse plunges in and sinks, struggling
    fill.intensity = 1.5; const k = (t - C2 - .3) / (C3 + .14 - C2 - .3);
    const h = riders[0]; h.visible = true; const hx = lerp(-8.6, -11.2, Math.min(1, k * 2.4)), into = Math.max(0, -9.2 - hx), sink = Math.min(1.9, into * 1.1 + Math.max(0, k - .35) * 2.6);
    h.position.set(hx, -sink, FACE_Z + .35); yaw(h, Math.PI); gallop(h, t, into > 0 ? .4 : 1, into > .3 ? 1 : 0);
    fam.forEach((p, i) => { p.visible = true; p.position.set(-16.6 - i * .8, -.12, FACE_Z - 2.2); yaw(p, .5); applyPose(p, CLIP.idle(t, i), t); });
  }
  if (t >= C3 + .14 - .25 && t < C4 + .05) { // section: house sinks, watcher shrugs
    fill.intensity = 1.5; lantern.intensity = 6; lantern.position.set(-11.6, 1.2, FACE_Z + .6); const k = Math.max(0, (t - C3 - .1) / (C4 - C3));
    sinkHouse.visible = true; const s = ease(Math.min(1, k * 1.25)); sinkHouse.position.y = -s * 1.55 + Math.sin(t * 6) * .02 * (1 - s); sinkHouse.rotation.z = s * .24 + Math.sin(t * 3) * .02;
    raft2.visible = true; raft2.position.set(-11.7, -.08 + Math.sin(t * 2.4) * .02, FACE_Z - .8); raft2.rotation.z = Math.sin(t * 1.9) * .03;
    watcher.visible = true; watcher.position.set(-11.7, Math.sin(t * 2.4) * .02, FACE_Z - .8); yaw(watcher, -.6); applyPose(watcher, k < .45 ? CLIP.idle(t) : CLIP.shrug(t, (k - .45) * 1.6), t);
  }
  if (t >= C4 - .05) { // section: hammering poles into the clay; reveal
    fill.intensity = 1.6; lantern.intensity = 6; lantern.position.set(-15, 1.4, FACE_Z + .8);
    raft.visible = true; raft.position.set(-15.65, -.08 + Math.sin(t * 2.2) * .015, FACE_Z - .1);
    builder.visible = true; builder.position.set(-15.95, Math.sin(t * 2.2) * .015, FACE_Z - .1); yaw(builder, Math.PI / 2 - .35);
    applyPose(builder, CLIP.hammer(t, ((t - HITS[0]) % .42 + .42) % .42), t);
    poles.forEach((p, i) => { const born = C4 + .1 + i * .3; if (t < born) return; p.visible = true;
      const n = i === 0 ? HITS.filter(h => h <= t).length : Math.floor((t - born) / .22), depth = Math.min(1, n / (i === 0 ? 14 : 7));
      const jit = i === 0 && HITS.some(h => t - h >= 0 && t - h < .1) ? (Math.sin(t * 90) * .03) : 0;
      p.position.set(POLE_X[i] + jit, lerp(2.5, -3.5, depth), FACE_Z + .2); });
    if (false) { tops.visible = true; const k = (t - (DUR - 1.8)) / 1.8; topD.forEach(([x, z, r], i) => { const on = k * 1.3 > r; RM.compose(new THREE.Vector3(x, on ? -.05 : -3, z), RQ.identity(), new THREE.Vector3(1, 1, 1)); tops.setMatrixAt(i, RM); }); tops.instanceMatrix.needsUpdate = true; }
  }
}
// ================= FULL EPISODE: scenes 4-18 =================
const FZ = FACE_Z, cl01 = k => Math.min(1, Math.max(0, k));
const easeB = k => { const c = 1.7; k = cl01(k); return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, .8, .3) });
const SFX = []; const sfx = (k, t, v = 1) => SFX.push([k, +t.toFixed(3), v]); window.SFX = SFX;
function bx(w, h, d, mat, parent, x, y, z) { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(.05, h / 3)), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
const G0 = () => { const g = new THREE.Group(); scene.add(g); return g; };
const say = (o, k) => o.visible = k;
// extra clips
CLIP.cheer = (t, s = 0) => { const q = P0(), c = t * 8 + s, j = Math.max(0, Math.sin(c)); q.y = j * .12; q.sq = 1 + (1 - j) * .05 - .02;
  q.aL = [0, 0, 2.6 + Math.sin(c * 2) * .25]; q.aR = [0, 0, -2.6 - Math.sin(c * 2 + 1) * .25]; q.eL = q.eR = -.25; q.lL = q.lR = -(1 - j) * .3; q.kL = q.kR = (1 - j) * .6; q.mouth = 1; q.brow = .2; q.hx = -.15; return q; };
CLIP.walk = (t, s = 0) => { const q = P0(), c = t * 7 + s, si = Math.sin(c); q.y = Math.abs(Math.cos(c)) * .02; q.lL = si * .45; q.kL = Math.max(0, -Math.sin(c - .9)) * .6 + .05; q.lR = -si * .45; q.kR = Math.max(0, Math.sin(c - .9)) * .6 + .05;
  q.aL = [-si * .4, 0, .14]; q.aR = [si * .4, 0, -.14]; q.eL = q.eR = -.3; q.hy = Math.sin(t * .8 + s) * .2; return q; };
CLIP.row = (t, s = 0) => { const q = CLIP.idle(t, s), c = Math.sin(t * 3 + s); q.aL = [-1.1 + c * .45, 0, .35]; q.aR = [-1.1 + c * .45, 0, -.35]; q.eL = q.eR = -.7; q.lean = .15 + c * .12; q.tLean = c * .08; return q; };

// ---- S4-S5: poles turn to stone ----
const poleBase = poles.map(p => p.material.color.getHex()), GREY = new THREE.Color(0x8e8e96);
// ---- S6: oak planks + stone layer ----
const plat = G0(), oak = toon({ color: 0x9a6a3a }), oakD = toon({ color: 0x7a4e28 }), slabM = toon({ map: rep(stoneTex, 1, .4) });
const PLX = -15.65, planks = [], slabs = [];
for (let i = 0; i < 8; i++) { const p = bx(1.42, .14, 2.7, i % 2 ? oak : oakD, plat, PLX - 5.25 + i * 1.5, -.75, FZ - 1.05); p.userData.tb = S(6) + .2 + i * .17; planks.push(p); splash(p.position.x, -.05, FZ + .5, p.userData.tb + .32, 5); sfx('thud', p.userData.tb + .32, .7); }
for (let i = 0; i < 8; i++) { const p = bx(1.46, .9, 2.7, slabM, plat, PLX - 5.25 + i * 1.5, -.25, FZ - 1.05); p.userData.tb = wt(6, 'stone') - .25 + i * .13; slabs.push(p); splash(p.position.x, .1, FZ + .5, p.userData.tb + .3, 6, 0xe0d8c8); sfx('stone', p.userData.tb + .3, .8); }
// ---- S7: house rises ----
const newHouse = house(-15, FZ - 1.4, 3.2, 2.0, 2.4, { wins: [[.8, 1.5]] }); newHouse.position.y = .2;
const H7 = S(7) + .1; for (let k = 0; k < 3; k++) { [-1.4, 0, 1.4].forEach(dx => dust(-15 + dx, .35, FZ - .2, H7 + k * .5)); sfx('build', H7 + k * .5, .8); }
// ---- S8: islands multiply ----
const isles = [], isleM = toon({ map: rep(stoneTex, 1.6, .3) });
function isle(x, z, w, d, born, houses = true) {
  const g = G0(); g.position.set(x, 0, z); bx(w, .6, d, isleM, g, 0, -.05, 0);
  if (houses) { const n = 2; for (let k = 0; k < n; k++) { const hw = 1.2 + rnd() * .5, hd = 1.2 + rnd() * .5, hh = 1.5 + rnd() * 1.4;
    const h = house(0, 0, hw, hd, hh, { wins: [[hw * .2, hh * .62]], dx: -hw * .2 }); scene.remove(h); g.add(h); h.position.set(k ? .82 : -.82, .25, (rnd() - .5) * .8 - .2); } }
  isles.push({ g, born }); splash(x, 0, z + d / 2 + .2, born, 6); sfx('pop', born, .5); return g; }
const ROWZ = [0, 1, 2, 3, 4].map(r => FZ - 5.6 - r * 4.5), COLX = [0, 1, 2, 3, 4, 5].map(c => -36.5 + c * 4.5);
ROWZ.forEach((z, r) => COLX.forEach((x, c) => { if ((r * 7 + c * 3) % 11 === 5) return; isle(x, z, 3.4, 3.4, S(8) + .2 + Math.hypot(x + 15, z - FZ) * .045 + rnd() * .12); }));
const cisG = isle(-27.5, FZ - 1.6, 3.4, 3.0, S(8) + .3, false);
const churchG = isle(-33.7, FZ - 1.6, 7, 3.0, S(8) + .55, false);
// church
{ const marble = toon({ color: 0xece0c8 }), marbleD = toon({ color: 0xd2c2a2 }), domeM = toon({ color: 0x9aa6a0 }), spireM = toon({ color: 0x5f8f6f }), brick = toon({ color: 0xb4583a }), gold = toon({ color: 0xe8b84a });
  bx(4.2, 2.4, 2.0, marble, churchG, .6, 1.45, -.2); bx(4.4, .25, 2.2, marbleD, churchG, .6, 2.72, -.2);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(.95, .95, .55, 20), marbleD); drum.position.set(.6, 3.1, -.2); churchG.add(drum);
  const dm = new THREE.Mesh(new THREE.SphereGeometry(1.0, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), domeM); dm.position.set(.6, 3.37, -.2); dm.castShadow = true; churchG.add(dm);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), gold); ball.position.set(.6, 4.5, -.2); churchG.add(ball);
  [-.95, 2.15].forEach(dx => { const s = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), domeM); s.position.set(dx, 2.84, -.2); churchG.add(s); });
  [-.6, 1.8].forEach(dx => { const w = new THREE.Mesh(new THREE.BoxGeometry(.45, .85, .06), glow); w.position.set(dx, 1.85, .82); churchG.add(w); });
  const dr = new THREE.Mesh(new THREE.BoxGeometry(.7, 1.15, .06), glow); dr.position.set(.6, .83, .82); churchG.add(dr);
  bx(.9, 5.2, .9, brick, churchG, -2.7, 2.85, -.5); bx(1.05, .75, 1.05, marble, churchG, -2.7, 5.8, -.5);
  const bo = new THREE.Mesh(new THREE.BoxGeometry(.5, .45, .06), glow); bo.position.set(-2.7, 5.8, .04); churchG.add(bo);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(.78, 1.5, 4), spireM); sp.rotation.y = Math.PI / 4; sp.position.set(-2.7, 6.93, -.5); sp.castShadow = true; churchG.add(sp); }
const cpN = 96, cpoles = new THREE.InstancedMesh(new THREE.CylinderGeometry(.045, .035, 3.0, 6), toon({ color: 0x8e8e96 }), cpN), cpD = []; scene.add(cpoles); cpoles.frustumCulled = false;
for (let i = 0; i < cpN; i++) { const x = -37.0 + (i % 48) * .138; cpD.push([x, FZ + .12 + Math.floor(i / 48) * .14, S(16) + .25 + (x + 37) / 6.6 * .9 + rnd() * .1]); }
for (let k = 0; k < 8; k++) sfx('tick', S(16) + .3 + k * .11, .5);
// ---- S9: salt water ----
const drinker = person3D('baker'); const SP9 = S(9) + 2.35;
for (let i = 0; i < 16; i++) spawn('puff', -21.55, 1.08, FZ - .2, SP9 + i * .012, { vx: -2.2 - rnd() * 1.6, vy: .2 + rnd() * 1.0, grav: 4, size: .07 + rnd() * .07, life: .55, color: 0xcfefff });
sfx('spit', SP9, 1); sfx('slurp', S(9) + 1.35, .7);
function drinkPose(t) { const k = t - S(9), q0 = CLIP.idle(t);
  const bend = (() => { const q = CLIP.idle(t); q.lean = .7; q.tLean = .2; q.aR = [-.8, 0, -.1]; q.eR = -.2; q.aL = [-.3, 0, .3]; q.lL = q.lR = -.6; q.kL = q.kR = 1.0; q.y = -.1; return q; })();
  const sip = (() => { const q = CLIP.idle(t); q.aR = [-2.1, 0, -.35]; q.eR = -2.0; q.hx = .15; q.mouth = .15; return q; })();
  const puff = (() => { const q = CLIP.idle(t); q.mouth = .9; q.brow = .9; q.hx = .1; q.aR = [-.4, 0, -.2]; return q; })();
  const spit = (() => { const q = CLIP.idle(t); q.lean = .35; q.hx = -.2; q.mouth = 1; q.brow = 1; q.aL = [0, 0, .7]; q.aR = [0, 0, -.7]; return q; })();
  const yuck = (() => { const q = CLIP.idle(t); q.brow = 1; q.mouth = .5; q.hy = Math.sin(t * 20) * .45 * Math.max(0, 1 - (k - 2.7)); q.aL = [-.3, 0, 1.0]; q.aR = [-.3, 0, -1.0]; q.eL = q.eR = -1.4; return q; })();
  if (k < .5) return q0; if (k < .9) return mix(q0, bend, ease((k - .5) / .4)); if (k < 1.2) return bend; if (k < 1.5) return mix(bend, sip, ease((k - 1.2) / .3));
  if (k < 1.95) return sip; if (k < 2.1) return mix(sip, puff, (k - 1.95) / .15); if (k < 2.3) return puff; if (k < 2.45) return mix(puff, spit, (k - 2.3) / .15); if (k < 2.7) return spit; return mix(spit, yuck, ease((k - 2.7) / .25)); }
// ---- S10-S11: sand-filter well (cutaway) ----
const pitTex = tex(256, 512, (g, w, h) => { g.fillStyle = '#7d7468'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a5248'; g.lineWidth = 2; for (let y = 0; y < h; y += 22) for (let x = (y / 22 % 2) * 14; x < w; x += 28) g.strokeRect(x, y, 28, 22);
  g.fillStyle = '#8a4a2a'; g.fillRect(18, 0, w - 36, h - 14); g.fillStyle = '#2a1e16'; g.fillRect(30, 0, w - 60, h - 26); });
const sandTex = tex(256, 512, (g, w, h) => { g.fillStyle = '#e6c983'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = ['#c9a860', '#f3dca0', '#b8944e'][i % 3]; g.fillRect(rnd() * w, rnd() * h, 3, 3); }
  g.strokeStyle = 'rgba(120,90,40,.5)'; g.lineWidth = 3; for (let y = 60; y < h; y += 90) { g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * .08) * 4); g.stroke(); } });
const shaftTex = tex(64, 512, (g, w, h) => { g.fillStyle = '#9a9286'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a5248'; g.lineWidth = 2; for (let y = 0; y < h; y += 18) for (let x = (y / 18 % 2) * 8; x < w; x += 16) g.strokeRect(x, y, 16, 18); g.fillStyle = '#1c1612'; g.fillRect(12, 0, w - 24, h); });
const plane = (w, h, mat, anchorTop) => { const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, anchorTop ? -h / 2 : h / 2, 0); const m = new THREE.Mesh(geo, mat); scene.add(m); return m; };
const pit = plane(3.0, 3.2, toon({ map: pitTex }), true); pit.position.set(-27.5, .25, FZ + .04);
const sand = plane(2.52, 2.95, toon({ map: sandTex }), false); sand.position.set(-27.5, -2.82, FZ + .07);
const pool = plane(2.52, .6, new THREE.MeshBasicMaterial({ color: 0x2f8fc8, transparent: true, opacity: .8 }), false); pool.position.set(-27.5, -2.82, FZ + .1);
const shaft = plane(.62, 3.12, toon({ map: shaftTex }), true); shaft.position.set(-27.5, .27, FZ + .13);
const swater = plane(.38, 1.3, new THREE.MeshBasicMaterial({ color: 0x3aa8e8 }), false); swater.position.set(-27.5, -2.82, FZ + .16);
const wellG = G0(); { const st = toon({ color: 0xa89c8a }), wd = toon({ color: 0x7a5030 });
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(.42, .46, .5, 18, 1, true), st); ring.material.side = THREE.DoubleSide; ring.position.set(-27.5, .5, FZ - .5); ring.castShadow = true; wellG.add(ring);
  [-.5, .5].forEach(dx => bx(.09, 1.1, .09, wd, wellG, -27.5 + dx, .8, FZ - .5)); bx(1.1, .09, .09, wd, wellG, -27.5, 1.35, FZ - .5); }
const bucket = new THREE.Mesh(new THREE.CylinderGeometry(.13, .1, .2, 12), toon({ color: 0x7a5030 })); scene.add(bucket);
const rope = new THREE.Mesh(new THREE.BoxGeometry(.025, 1, .025), toon({ color: 0xd8c8a0 })); scene.add(rope);
const DIG = wt(10, 'dig'), FILL = wt(10, 'fill'), COL = wt(11, 'collects'), BK = E(11) - 1.3;
for (let t = DIG; t < DIG + 1; t += .12) { dust(-27.5 + (rnd() - .5) * 2, .4, FZ + .4, t, 0x8a6a4a); }
for (let k = 0; k < 4; k++) sfx('dig', DIG + k * .26, .7); sfx('pour', FILL, .8);
for (let t = S(11) - .2; t < S(12); t += .025) spawn('puff', -30 + rnd() * 5, 4.5, FZ + .5, t, { vy: -7, size: .05, life: .75, color: 0x9fd8ff });
for (let t = S(11) + .6; t < S(12); t += .07) { const x = -28.6 + rnd() * 2.2; if (Math.abs(x + 27.5) < .35) continue; spawn('puff', x, -.1, FZ + .3, t, { vy: -1.0, vx: (-27.5 - x) * .25, size: .07, life: 2.2, color: 0x7fd0ff }); }
sfx('rain', S(11) - .2, 1);
// ---- S12-S15: canals, boats, bridges ----
const hullM = toon({ color: 0x5a3418 }), hullT = toon({ color: 0x8a5a30 }), oarM = toon({ color: 0xc8a070 }), boats = [];
const CZ = [FZ - 3.5, FZ - 7.85, FZ - 12.35, FZ - 16.85], CX = [-34.25, -29.75, -25.25, -20.75, -16.25];
[['x', CZ[1], -39, -10, 1.5], ['x', CZ[2], -10, -39, 1.3], ['z', CX[2], FZ - 26, FZ - 3.6, 1.6], ['z', CX[1], FZ - 3.6, FZ - 26, 1.4], ['x', CZ[0], -39, -10, 1.2], ['z', CX[3], FZ - 26, FZ - 3.6, 1.5], ['x', CZ[3], -39, -10, 1.7]].forEach((b, i) => {
  const g = G0(); bx(1.15, .22, .5, hullM, g, 0, .02, 0); bx(1.0, .06, .4, hullT, g, 0, .14, 0);
  const prow = new THREE.Mesh(new THREE.ConeGeometry(.11, .45, 6), hullM); prow.rotation.z = -Math.PI / 2.6; prow.position.set(.62, .18, 0); g.add(prow);
  const r = person3D(['farmer', 'mother', 'kid', 'baker'][i % 4], { s: .62 }); scene.remove(r); g.add(r); r.position.set(-.3, .12, 0); r.rotation.y = Math.PI / 2;
  const oar = new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, 1.3, 5), oarM); g.add(oar);
  boats.push({ g, r, oar, b, ph: rnd() * 10 }); });
const brM = toon({ color: 0xe2d6bc }), bridges = [];
function bridge(cx, cz, axis, born) { const g = G0(), segs = []; g.position.set(cx, 0, cz); if (axis === 'z') g.rotation.y = Math.PI / 2;
  for (let i = 0; i <= 8; i++) { const u = i / 8, a = -1.0 + 2 * u, y = .25 + .42 * Math.sin(Math.PI * u), sl = Math.cos(Math.PI * u) * .42 * Math.PI / 2;
    const s = bx(.3, .12, .72, brM, g, a, y, 0); s.rotation.z = Math.atan(sl); s.userData.u = u; segs.push(s); }
  bridges.push({ g, segs, born }); sfx('pop', born + .3, .4); }
[[CX[2], ROWZ[0], 'x'], [CX[2], ROWZ[1], 'x'], [CX[1], ROWZ[0], 'x'], [-27.5, CZ[1], 'z'], [CX[3], ROWZ[0], 'x'], [-23, CZ[1], 'z'], [CX[1], ROWZ[1], 'x'], [-32, CZ[1], 'z'], [CX[2], ROWZ[2], 'x'], [-27.5, CZ[2], 'z'], [CX[3], ROWZ[1], 'x'], [-23, CZ[2], 'z']]
  .forEach(([x, z, a], i) => bridge(x, z, a, S(14) + .05 + i * .16));
const BRY = a => a < -1 || a > 1 ? .25 : .25 + .42 * Math.sin(Math.PI * (a + 1) / 2);
// ---- S15 / S17: fireworks ----
const FW = [0xff5a5a, 0xffd23f, 0x5ad0ff, 0x9aff6a, 0xff8ae0, 0xffffff];
for (let j = 0; j < 7; j++) { const t0 = S(17) - .1 + j * .4, x = -28 + (j * 3.7) % 14, y = 7 + (j % 3) * 1.3, z = FZ - 12;
  spawn('puff', x, 0, z, t0 - .5, { vy: y / .5, size: .12, life: .5, color: 0xffe0a0 });
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, sp = 2.2 + rnd() * .8; spawn('puff', x, y, z, t0, { vx: Math.cos(a) * sp, vy: Math.sin(a) * sp + .4, grav: 1.6, size: .3, life: 1.3, color: FW[j % 6] }); FX[FX.length - 1].s.material.color.multiplyScalar(2.4); }
  sfx('boom', t0, .9); }
sfx('cheer', S(17) - .2, 1); sfx('cheer', S(7) + .4, .6);
// ---- S18: still stuck ----
for (let t = S(18); t < DUR; t += .35) spawn('bubble', -38.6 + (rnd() - .5) * 1.2, -1.2 - rnd(), FZ + .55, t, { vy: .8, size: .12 + rnd() * .1, life: 1.0 });
sfx('bubble', S(18) + .9, .8); sfx('bubble', S(18) + 1.9, .8); sfx('neigh', S(18) + .4, .7);
// whooshes on big camera moves
[S(6) + .1, S(8) + .3, S(9) + .05, S(10) + .1, S(12) + .2, S(15) + .4, S(16) + .1, S(17) + .1, S(18) + .05].forEach(t => sfx('whoosh', t, .8));
// ---- labels ----
const LABELS = []; const lab = (text, t0, t1, y = .2, o = {}) => LABELS.push({ text, t0, t1, y, ...o });
lab('NO OXYGEN', wt(4, 'oxygen'), E(5) + .3, .17); lab('NO ROT', wt(4, 'rots'), E(5) + .3, .25, { bg: '#7fe0a0', rot: .04 });
lab('HARD AS STONE', wt(5, 'stone'), E(5) + .3, .33, { bg: '#d8d8e0' });
lab('OAK', wt(6, 'oak'), E(6) + .2, .2, { bg: '#e0a060' }); lab('STONE', wt(6, 'stone'), E(6) + .2, .28, { bg: '#d8d8e0', rot: .04 });
lab('SALTY!', SP9, S(10) - .1, .22, { bg: '#ff6a5a', size: 64 });
lab('SAND FILTER', wt(10, 'sand'), S(12) - .2, .17, { bg: '#ffd23f' }); lab('FRESH WATER', COL, S(12) - .2, .25, { bg: '#7fd0ff', rot: .04 });
lab('118 ISLANDS', wt(15, 'islands'), S(16) - .1, .16); lab('400+ BRIDGES', wt(15, 'bridges'), S(16) - .1, .24, { bg: '#ffffff', rot: .04 });
lab('MILLIONS OF POLES', wt(15, 'poles'), S(16) - .1, .32, { bg: '#e0a060' });
lab('1,000,000+ POLES', wt(16, 'million'), S(17) - .1, .18, { bg: '#ffd23f', size: 60 });
lab('VENICE', wt(17, 'venice'), S(18) - .05, .22, { title: true, size: 130 });
function drawLabels(t) { LABELS.forEach(L => { if (t < L.t0 || t > L.t1) return; const sz = L.size || 54, sc = easeB((t - L.t0) / .3), fade = Math.min(1, (L.t1 - t) / .2);
  octx.save(); octx.globalAlpha = fade; octx.translate(W / 2, H * L.y); octx.rotate(L.rot ?? -.04); octx.scale(sc, sc);
  octx.font = `900 ${sz}px "Inter Display", Inter, sans-serif`; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  if (L.title) { octx.lineWidth = 22; octx.strokeStyle = '#000'; octx.strokeText(L.text, 0, 6); const gr = octx.createLinearGradient(0, -sz / 2, 0, sz / 2); gr.addColorStop(0, '#fff2b0'); gr.addColorStop(1, '#f0a020'); octx.fillStyle = gr; octx.fillText(L.text, 0, 0); octx.restore(); return; }
  const tw = octx.measureText(L.text).width, ph = sz * .5;
  octx.fillStyle = '#000'; octx.beginPath(); octx.roundRect(-tw / 2 - 26 + 6, -ph - 16 + 8, tw + 52, ph * 2 + 32, 18); octx.fill();
  octx.fillStyle = L.bg || '#ffd23f'; octx.beginPath(); octx.roundRect(-tw / 2 - 26, -ph - 16, tw + 52, ph * 2 + 32, 18); octx.fill(); octx.lineWidth = 6; octx.strokeStyle = '#000'; octx.stroke();
  octx.fillStyle = L.fg || '#111'; octx.fillText(L.text, 0, 4); octx.restore(); }); }

// ---- per-frame state for scenes 4-18 ----
function light(f, lx, ly, lz, li) { fill.intensity = f; lantern.intensity = li; if (li) lantern.position.set(lx, ly, lz); }
function actors2(t) {
  if (t > T4) { applyPose(builder, CLIP.idle(t), t); if (t >= S(6)) { builder.visible = false; raft.visible = false; } }
  poles.forEach((p, i) => p.material.color.setHex(poleBase[i]).lerp(GREY, cl01((t - S(5) - .3) / 2.6)));
  planks.forEach(p => { const f = cl01((t - p.userData.tb) / .32); p.visible = t >= p.userData.tb; p.position.y = lerp(3, -.75, f * f); });
  slabs.forEach(p => { const f = cl01((t - p.userData.tb) / .3); p.visible = t >= p.userData.tb; p.position.y = lerp(3.4, -.25, f * f); });
  newHouse.visible = t >= H7; { const st = cl01((t - H7) / 1.5) * 3, s = st >= 3 ? 1 : (Math.floor(st) + easeB(cl01((st % 1) * 1.8))) / 3; newHouse.scale.set(1, Math.max(.01, s), 1); }
  isles.forEach(o => { o.g.visible = t >= o.born; const s = easeB((t - o.born) / .4); o.g.scale.setScalar(Math.max(.01, s)); });
  for (let i = 0; i < cpN; i++) { const [x, z, tb] = cpD[i], f = cl01((t - tb) / .25); RM.compose(new THREE.Vector3(x, t < tb ? -40 : lerp(2.5, -1.85, f * f), z), RQ.identity(), new THREE.Vector3(1, 1, 1)); cpoles.setMatrixAt(i, RM); } cpoles.instanceMatrix.needsUpdate = true;
  // well cutaway
  const dg = ease(cl01((t - DIG) / 1.0)), fl = ease(cl01((t - FILL) / 1.2)), cw = ease(cl01((t - COL + .4) / 1.6));
  pit.visible = dg > .01; pit.scale.y = Math.max(.01, dg); sand.visible = fl > .01; sand.scale.y = Math.max(.01, fl);
  shaft.visible = t > FILL - .2; shaft.scale.y = Math.max(.01, ease(cl01((t - FILL + .2) / .4))); pool.visible = swater.visible = cw > .01; pool.scale.y = Math.max(.01, cw * .5); swater.scale.y = Math.max(.01, cw);
  const by = t < BK ? -2.4 : lerp(-2.4, .95, ease(cl01((t - BK) / 1.2))); bucket.visible = rope.visible = t > COL && t < S(12) + .5; bucket.position.set(-27.5, by, FZ + .25); rope.scale.y = Math.max(.01, 1.35 - by); rope.position.set(-27.5, (1.35 + by) / 2, FZ + .25);
  // boats
  boats.forEach(({ g, r, oar, b, ph }) => { const [ax, c, a0, a1, sp] = b, L = Math.abs(a1 - a0), d = Math.sign(a1 - a0), s = a0 + d * ((t * sp + ph) % L);
    g.visible = t > S(12) - .3; g.position.set(ax === 'x' ? s : c, -.1 + Math.sin(t * 2.3 + ph) * .02, ax === 'x' ? c : s); g.rotation.y = ax === 'x' ? (d > 0 ? 0 : Math.PI) : (d > 0 ? -Math.PI / 2 : Math.PI / 2);
    applyPose(r, CLIP.row(t, ph), t); const sw = Math.sin(t * 3 + ph); oar.position.set(-.1 + sw * .15, .3, .32); oar.rotation.set(.5, 0, .7 + sw * .25); });
  bridges.forEach(({ g, segs, born }) => { const f = cl01((t - born) / .5); g.visible = t >= born; segs.forEach(s => s.visible = Math.abs(2 * s.userData.u - 1) >= 1 - f - .01); });
  // characters per scene
  drinker.visible = false;
  if (t >= S(7) && t < S(8) + .3) fam.forEach((p, i) => { p.visible = true; p.position.set(-17.5 - i * .75, .2, FZ - .2); yaw(p, .35); applyPose(p, t > H7 + 1.2 ? CLIP.cheer(t, i * 1.3) : CLIP.idle(t, i), t); });
  if (t >= S(9) - .3 && t < S(10) + .2) { drinker.visible = true; drinker.position.set(-21.2, .2, FZ - .3); yaw(drinker, -Math.PI / 2); applyPose(drinker, drinkPose(t), t); }
  if (t >= S(14) && t < S(16)) fam.forEach((p, i) => { const a = -1.9 + (t - S(14) - .9 - i * .7) * .85; p.visible = a > -1.9 && a < 1.9; p.position.set(CX[2] + a, BRY(a), ROWZ[0] + (i - 1) * .15); yaw(p, Math.PI / 2); applyPose(p, CLIP.walk(t, i), t); });
  if (t >= S(17) - .3 && t < S(18) + .2) [...fam, screamer, watcher, drinker, builder].forEach((p, i) => { p.visible = true; p.position.set(-20.6 + i * 1.05 + (i > 2 ? 2.2 : 0), .2, FZ - .05 - (i % 2) * .25); yaw(p, (i % 3 - 1) * .2); applyPose(p, CLIP.cheer(t, i * 1.7), t); });
  if (t >= S(18) - .3) { const h = riders[1]; h.visible = true; h.position.set(-38.8, -2.6 + Math.sin(t * 2) * .03, FZ + .35); yaw(h, Math.PI); gallop(h, t, .25, 1); const q = CLIP.idle(t); q.brow = 1; q.mouth = .25; q.hx = .2; applyPose(h.userData.rider, q, t); }
  // lighting per scene
  if (t >= T4) { if (t < S(6) + .5) light(1.6, -15.5, -1.0, FZ + 1.6, 5); else if (t < S(8)) light(1.2, -15.5, 2.2, FZ + 1.4, 6); else if (t < S(9)) light(.9, 0, 0, 0, 0);
    else if (t < S(10) + .3) light(1.0, -20.4, 1.8, FZ + .9, 5); else if (t < S(12)) light(1.6, -27.5, .2, FZ + 1.7, 5); else if (t < S(16)) light(1.0, -26, 2.5, FZ - 6, 8);
    else if (t < S(17)) light(1.6, -33.7, .3, FZ + 2, 6); else if (t < S(18)) light(1.1, -17, 2.6, FZ + 1.6, 7); else light(1.6, -38.8, .2, FZ + 1.7, 5); }
}

// ---- captions ----
function caption(t) {
  const w0 = WD.find(x => t >= x.s && t < x.e + .04); if (!w0) return; const w = w0.w.replace(/[,.!?]/g, '');
  const pop = Math.min(1, (t - w0.s) / .07), sc = .8 + .2 * pop;
  octx.save(); octx.translate(W / 2, H * .7); octx.scale(sc, sc);
  octx.font = '900 84px "Inter Display", Inter, sans-serif'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  octx.lineWidth = 16; octx.strokeStyle = '#000'; octx.strokeText(w, 0, 4); octx.strokeText(w, 0, 0); octx.fillStyle = '#fff'; octx.fillText(w, 0, 0); octx.restore();
}
// ---- render with motion blur on fast camera moves ----
function drawState(t) { REEDK = 1 - cl01((t - S(8)) / 1.2); updateFires(t); updateReeds(t); updateFX(t); actors(t); actors2(t); const shake = HITS.some(h => t - h >= 0 && t - h < .08) ? .06 : 0; setCamT(t, shake); composer.render(); }
window.DUR = DUR;
window.renderAt = (t) => {
  const a = camAt(t), b = camAt(t + 1 / 30), sp = a.p.distanceTo(b.p) + a.l.distanceTo(b.l) * .6;
  const N = sp > .22 ? 6 : 1;
  octx.globalAlpha = 1;
  for (let i = 0; i < N; i++) { drawState(t + (i / N - .5) / 30 * .9 * (N > 1 ? 1 : 0)); octx.globalAlpha = 1 / (i + 1); octx.drawImage(renderer.domElement, 0, 0); }
  octx.globalAlpha = 1; drawLabels(t); caption(t);
  return out.toDataURL('image/jpeg', .92);
};
window.ready = true;
