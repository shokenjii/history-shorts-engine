
// ================= PREVIEW v2: rigged animation + continuous camera =================
const VO = await (await fetch('/pv/preview_vo.json')).json(), WD = VO.words;
const ws = i => WD[i].s - .06;
const C1 = ws(8), C2 = ws(13), C3 = ws(23), C4 = ws(30), DUR = VO.dur + .6;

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
function updateReeds(t) { reedD.forEach(([x, z, h, ph], i) => { RE.set(Math.sin(t * 1.6 + ph) * .07, 0, Math.sin(t * 2.1 + ph) * .07); RM.compose(new THREE.Vector3(x, -.12, z), RQ.setFromEuler(RE), new THREE.Vector3(1, h, 1)); reeds.setMatrixAt(i, RM); }); reeds.instanceMatrix.needsUpdate = true; }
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
const HITS = []; for (let t = C4 + .45; t < DUR - .3; t += .42) HITS.push(t);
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
  [DUR - 1.7, [-15.3, -1.5, FACE_Z + 9.6], [-15.3, -1.9, FACE_Z], 45],
  [DUR, [-15.5, 3.2, FACE_Z + 25], [-15.5, -2.4, FACE_Z - 3], 48]];           // big zoom-out reveal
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
    if (t > DUR - 1.8) { tops.visible = true; const k = (t - (DUR - 1.8)) / 1.8; topD.forEach(([x, z, r], i) => { const on = k * 1.3 > r; RM.compose(new THREE.Vector3(x, on ? -.05 : -3, z), RQ.identity(), new THREE.Vector3(1, 1, 1)); tops.setMatrixAt(i, RM); }); tops.instanceMatrix.needsUpdate = true; }
  }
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
function drawState(t) { updateFires(t); updateReeds(t); updateFX(t); actors(t); const shake = HITS.some(h => t - h >= 0 && t - h < .08) ? .06 : 0; setCamT(t, shake); composer.render(); }
window.DUR = DUR;
window.renderAt = (t) => {
  const a = camAt(t), b = camAt(t + 1 / 30), sp = a.p.distanceTo(b.p) + a.l.distanceTo(b.l) * .6;
  const N = sp > .22 ? 6 : 1;
  octx.globalAlpha = 1;
  for (let i = 0; i < N; i++) { drawState(t + (i / N - .5) / 30 * .9 * (N > 1 ? 1 : 0)); octx.globalAlpha = 1 / (i + 1); octx.drawImage(renderer.domElement, 0, 0); }
  octx.globalAlpha = 1; caption(t);
  return out.toDataURL('image/jpeg', .92);
};
window.ready = true;
