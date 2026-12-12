
// ================= PREVIEW: Venice opening (style 4 night, locked) =================
const VO = await (await fetch('/pv/preview_vo.json')).json(), WD = VO.words;
const ws = i => WD[i].s - .06;
const CUTS = [0, ws(8), ws(13), ws(23), ws(30), VO.dur + .5];
const DUR = CUTS[5];

// ---- world: village on the right, swamp on the left ----
ground.geometry = new THREE.PlaneGeometry(60, 70); ground.position.set(21, 0, FACE_Z - 35);
face.position.x = 7; scene.add(face);
const swampFaceTex = tex(2048, 768, (g, w, h) => { // x -41..-9, y 0..-12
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
const reeds = new THREE.InstancedMesh(reedGeo, toon({ color: 0x7a8a3a }), 500), RM = new THREE.Matrix4();
for (let i = 0; i < 500; i++) { const x = -9.6 - rnd() * 16, z = FACE_Z - 1.6 - rnd() * 16; RM.compose(new THREE.Vector3(x, -.12, z), new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd() - .5) * .3, 0, (rnd() - .5) * .3)), new THREE.Vector3(1, .9 + rnd() * 1.5, 1)); reeds.setMatrixAt(i, RM); }
reeds.castShadow = true; scene.add(reeds);
village(true);

// ---- 3D horse + rider ----
function horse3D() {
  const g = new THREE.Group(), B = M(0x6a3a20), D = M(0x2a160a), add = (geo, m, x, y, z, p = g) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.castShadow = true; p.add(q); return q; };
  add(new THREE.CapsuleGeometry(.32, .9, 6, 14), B, 0, 1.05, 0).rotation.z = Math.PI / 2;
  const nk = add(new THREE.CylinderGeometry(.16, .24, .8, 12), B, .72, 1.45, 0); nk.rotation.z = -.7;
  const hd = add(new THREE.BoxGeometry(.55, .26, .26), B, 1.05, 1.72, 0); hd.rotation.z = -.35;
  add(new THREE.BoxGeometry(.5, .08, .06), D, .7, 1.6, 0).rotation.z = -.75;
  [-1, 1].forEach(s => add(new THREE.SphereGeometry(.035, 8, 6), M(0x111111), 1.12, 1.8, s * .13));
  add(new THREE.ConeGeometry(.1, .6, 8), D, -.72, 1.0, 0).rotation.z = -2.4;
  const legs = []; [[.45, .15], [.45, -.15], [-.45, .15], [-.45, -.15]].forEach(([x, z]) => { const L = new THREE.Group(); L.position.set(x, .9, z); g.add(L); const l = add(new THREE.CylinderGeometry(.07, .06, .8), B, 0, -.4, 0, L); add(new THREE.CylinderGeometry(.08, .08, .1), D, 0, -.8, 0, L); legs.push(L); });
  const rider = person3D('guard', { hat: 'helmet', torch: true, s: .82 }); g.add(rider); rider.position.set(-.05, 1.2, 0); rider.rotation.y = Math.PI / 2;
  rider.userData.legs.forEach((L, i) => L.rotation.x = -1.2); rider.userData.arms[1].rotation.z = 2.5;
  g.userData = { legs, rider }; scene.add(g); return g;
}
function gallop(h, t, speed = 1) { h.userData.legs.forEach((L, i) => L.rotation.z = Math.sin(t * 15 * speed + (i < 2 ? 0 : Math.PI) + (i % 2) * .6) * .6); h.children[0].position.y = 1.05 + Math.abs(Math.sin(t * 15 * speed)) * .06; const f = h.userData.rider.userData.flame; if (f) f.scale.set(.25 + Math.sin(t * 30) * .03, .45 + Math.sin(t * 23) * .06, 1); }
function run(p, t, sp = 1) { const u = p.userData; u.legs.forEach((L, i) => L.rotation.x = Math.sin(t * 14 * sp + i * Math.PI) * .75); u.arms.forEach((a, i) => a.rotation.x = Math.sin(t * 14 * sp + i * Math.PI + Math.PI) * .8); }
const yawTo = (o, dx) => o.rotation.y = Math.atan2(dx, 0); // face along +x (dx>0) or -x

// ---- actors ----
const riders = [horse3D(), horse3D(), horse3D()];
const fam = [person3D('farmer'), person3D('mother'), person3D('kid'), person3D('baker', { armsUp: true, panic: true })];
const builder = person3D('farmer', { hammer: true });
const raft = new THREE.Mesh(new THREE.BoxGeometry(1.6, .14, 1.0), toon({ color: 0x8a5a30 })); scene.add(raft);
const sinkHouse = house(-15, FACE_Z - .95, 2.2, 2.2, 2.0, { wins: [[.5, 1.3]] });
const poles = []; for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.1, .08, 5.4, 10), toon({ color: [0x9a6a3a, 0x8a5c30, 0xa47444][i % 3] })); p.castShadow = true; scene.add(p); poles.push(p); }
const POLE_X = [-15, -16.2, -13.8, -17.4, -12.6, -18.6, -11.4, -19.8, -10.2];
const HITS = []; for (let t = CUTS[4] + .35; t < DUR - .2; t += .42) HITS.push(t); window.HITS = HITS;

function hideAll() { [...riders, ...fam, builder, raft, sinkHouse, ...poles].forEach(o => o.visible = false); }
function setCam(p, l, fov = 45) { camera.fov = fov; camera.position.set(...p); camera.lookAt(...l); camera.updateProjectionMatrix(); }
function shot(t) {
  hideAll(); const sh = CUTS.findIndex((c, i) => t >= c && t < CUTS[i + 1]), k = (t - CUTS[sh]) / (CUTS[sh + 1] - CUTS[sh]);
  if (sh === 0) { // raid over the burning village
    setCam([lerp(-11, -6, ease(k)), lerp(9.5, 7.5, k), lerp(17, 15, k)], [0, 0, -4], 48); sinkHouse.visible = false;
    riders.forEach((h, i) => { h.visible = true; const x = lerp(-8 + i * 3, 2 + i * 3, k) , z = 1.8 - i * 1.6; h.position.set(x, 0, z); yawTo(h, 1); gallop(h, t + i * .2); });
    fam[3].visible = true; fam[3].position.set(-1.5 + Math.sin(t * 9) * .05, 0, 2.6); faceCam(fam[3]);
  } else if (sh === 1) { // family runs to the swamp, raider chasing
    const rx = lerp(-3, -11.5, k); setCam([rx + 2.8, 1.5, FACE_Z + 6.8], [rx - 1.2, .9, FACE_Z - 1], 45);
    fam.slice(0, 3).forEach((p, i) => { p.visible = true; const x = rx - i * .9; p.position.set(x, (x < -9 ? -.12 : 0) + Math.abs(Math.sin(t * 14 + i)) * .05, FACE_Z - .7 - i * .35); yawTo(p, -1); run(p, t + i * .3); });
    const h = riders[0]; h.visible = true; h.position.set(rx + 4.2, 0, FACE_Z - 1.6); yawTo(h, -1); gallop(h, t);
  } else if (sh === 2) { // cross-section: horse sinks in the mud
    setCam([-12.5, -.4, FACE_Z + 11], [-12.5, -.9, FACE_Z], 45);
    const h = riders[0]; h.visible = true; const hx = lerp(-6.5, -11.6, Math.min(1, k * 1.6)), into = Math.max(0, -9.2 - hx), sink = Math.min(1.5, into * 1.4 + Math.max(0, k - .6) * 1.2);
    h.position.set(hx, -sink, FACE_Z + .35); yawTo(h, -1); h.rotation.x = into > 0 ? Math.sin(t * 9) * .06 : 0; gallop(h, t, into > 0 ? .25 : 1);
    fam.slice(0, 3).forEach((p, i) => { p.visible = true; p.position.set(-17 - i * .8, -.12, FACE_Z - 2.2); faceCam(p); p.userData.arms.forEach(a => a.rotation.x = 0); p.userData.legs.forEach(L => L.rotation.x = 0); });
  } else if (sh === 3) { // cross-section: house sinks into the mud
    setCam([-14.2, -.2, FACE_Z + 9.5], [-14.2, -.5, FACE_Z], 45);
    sinkHouse.visible = true; const s = ease(Math.min(1, k * 1.3)); sinkHouse.position.y = -s * 1.5; sinkHouse.rotation.z = s * .22;
    raft.visible = true; raft.position.set(-11.6, -.08, FACE_Z - .8); const b = fam[0]; b.visible = true; b.position.set(-11.6, 0, FACE_Z - .8); faceCam(b);
    b.userData.arms.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * lerp(.12, 1.9, Math.min(1, k * 2))); b.userData.legs.forEach(L => L.rotation.x = 0);
  } else { // cross-section: hammering poles deep into the clay
    setCam([lerp(-15, -15, k), lerp(-1.6, -2.3, k), lerp(FACE_Z + 11.5, FACE_Z + 13, k)], [-15, -2.6, FACE_Z], 45);
    raft.visible = true; raft.position.set(-15.6, -.08, FACE_Z - .1); builder.visible = true; builder.position.set(-15.9, 0, FACE_Z - .1); yawTo(builder, 1);
    const last = HITS.filter(h => h <= t).length, ph = t - (HITS[last - 1] ?? t);
    builder.userData.arms[1].rotation.z = 0; builder.userData.arms[1].rotation.x = ph < .12 ? lerp(-2.4, -.4, ph / .12) : lerp(-.4, -2.4, Math.min(1, (ph - .12) / .25));
    poles.forEach((p, i) => { const born = CUTS[4] + i * .28; if (t < born) return; p.visible = true;
      const hitsOn = i === 0 ? last : Math.floor((t - born) / .2), depth = Math.min(1, hitsOn / (i === 0 ? 12 : 7));
      p.position.set(POLE_X[i], lerp(2.4, -3.4, ease(depth)), FACE_Z + .2); });
  }
}
// captions
function caption(t) {
  const w = WD.find(x => t >= x.s && t < x.e + .04); if (!w) return;
  const pop = Math.min(1, (t - w.s) / .07), sc = .8 + .2 * pop;
  octx.save(); octx.translate(W / 2, H * .7); octx.scale(sc, sc);
  octx.font = '900 84px "Inter Display", Inter, sans-serif'; octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.lineJoin = 'round';
  octx.lineWidth = 16; octx.strokeStyle = '#000'; octx.strokeText(w.w, 0, 4); octx.strokeText(w.w, 0, 0); octx.fillStyle = '#fff'; octx.fillText(w.w, 0, 0); octx.restore();
}
window.DUR = DUR;
window.renderAt = (t) => { updateFires(t); shot(t); composer.render(); octx.drawImage(renderer.domElement, 0, 0); caption(t); return out.toDataURL('image/jpeg', .92); };
window.ready = true;
