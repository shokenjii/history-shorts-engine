
// ---------- village ----------
function village(fire) {
  const HS = [[-4.6, -1.6, 3.0, 2.6, 2.5, { wins: [[.7, 1.6]] }], [-.9, -2.2, 3.4, 2.8, 2.9, { wins: [[.9, 1.9], [-.3, 1.9]], dx: -1.05 }], [3.0, -1.4, 2.8, 2.6, 2.4, {}],
    [6.4, -2.6, 2.6, 2.6, 2.7, {}], [-7.6, -3.4, 2.6, 2.4, 2.3, {}], [-2.6, -6.6, 3.2, 2.8, 3.1, {}], [1.6, -6.2, 2.8, 2.6, 2.6, {}], [5.2, -7.2, 3.0, 2.8, 3.0, {}],
    [-6.4, -7.8, 2.8, 2.6, 2.7, {}], [8.8, -6, 2.6, 2.4, 2.3, {}], [-.4, -10.6, 3.2, 2.8, 2.8, {}], [4.2, -11.2, 2.8, 2.6, 2.5, {}]];
  HS.forEach((a, i) => house(a[0], a[1], a[2], a[3], a[4], { ...a[5], ry: (rnd() - .5) * .12, fire: fire && i % 4 !== 3 }));
  rubble(-6.2, .9, -2.4, 1.2, 12); rubble(1.6, .8, 4.8, .5, 10);
  pot(-3.2, -.05); pot(-2.8, .1, .8); pot(4.5, .2); hay(-5.6, 1.9); tree(8.6, .4); tree(-9.2, .6, .9); tree(9.6, -9.6, 1.1);
  [[-14, -26, 9, 2.2], [-8, -30, 11, 2.6], [-2, -34, 8, 2], [6, -29, 12, 2.8], [13, -24, 9, 2.2], [19, -33, 13, 3], [-20, -33, 12, 2.8], [2, -24, 6.5, 1.7]].forEach(c => chimney(...c));
  if (NIGHT) [[-3.1, 1.6, .9], [1.0, 1.9, .7], [4.4, 1.5, .5]].forEach(([x, y, z]) => addFire(x, y, z, .25));
}
// ---------- fully 3D toon characters ----------
const M = c => toon({ color: c });
function person3D(k, o = {}) {
  const c = { ...CAST[k], ...o }, g = new THREE.Group(), add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; g.add(m); return m; };
  const skin = M(c.skin), shirt = M(c.shirt[0]), shirtD = M(c.shirt[1]);
  if (!c.robe) { [-1, 1].forEach(s => { add(new THREE.CapsuleGeometry(.085, .2, 4, 10), M(c.pants), s * .1, .2, 0); add(new THREE.SphereGeometry(.1, 12, 8), M(c.shoes || 0xf2ead8), s * .1, .06, .05, 1, .55, 1.4); }); }
  else [-1, 1].forEach(s => add(new THREE.SphereGeometry(.1, 12, 8), M(0x7a4a24), s * .1, .05, .06, 1, .5, 1.3));
  const bodyH = c.robe ? .72 : .48, bodyY = c.robe ? .4 : .55;
  add(new THREE.CylinderGeometry(.2, c.robe ? .3 : .25, bodyH, 18), shirt, 0, bodyY, 0);
  add(new THREE.SphereGeometry(.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), shirt, 0, bodyY + bodyH / 2, 0, 1, .45, 1);
  if (c.belt) add(new THREE.TorusGeometry(.235, .03, 8, 24), M(c.belt), 0, bodyY - .06, 0).rotation.x = Math.PI / 2;
  [-1, 1].forEach(s => { const a = new THREE.Group(); a.position.set(s * .25, bodyY + bodyH / 2 - .02, 0); g.add(a);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.065, .26, 4, 10), shirtD); arm.position.y = -.17; arm.castShadow = true; a.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.075, 12, 8), skin); hand.position.y = -.36; a.add(hand);
    a.rotation.z = c.armsUp ? s * 2.6 : s * .12; });
  const hy = bodyY + bodyH / 2 + .3, head = new THREE.Group(); head.position.y = hy; g.add(head);
  const hadd = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; head.add(m); return m; };
  if (c.hat === 'scarf') { hadd(new THREE.SphereGeometry(.355, 20, 14), M(c.veil || 0x3a6ab8), 0, .0, -.06, 1, 1.05, 1); add(new THREE.ConeGeometry(.34, .6, 18, 1, true), M(c.veil || 0x3a6ab8), 0, hy - .32, -.08); hadd(new THREE.SphereGeometry(.33, 20, 14), M(0xf4f0e6), 0, .01, -.01); }
  hadd(new THREE.SphereGeometry(.3, 24, 16), skin, 0, 0, c.hat === 'scarf' ? .06 : 0, 1, 1.02, .95);
  hadd(new THREE.SphereGeometry(.075, 14, 10), M(c.nose || 0xf2876a), 0, -.03, .3, 1.15, 1, 1);
  [-1, 1].forEach(s => { hadd(new THREE.SphereGeometry(.06, 14, 10), M(0xffffff), s * .085, .06, .255, 1, 1.3, .6); hadd(new THREE.SphereGeometry(.026, 10, 8), M(0x111111), s * .085 + .01, .055, .29);
    hadd(new THREE.BoxGeometry(.11, .028, .03), M(c.brow || 0x2a1a10), s * .085, .15 + (c.panic ? .03 : 0), .26).rotation.z = s * (c.panic ? .35 : -.1); });
  hadd(new THREE.SphereGeometry(.05, 12, 8), M(0x7a2a1a), 0, -.15, .26, c.panic ? 1 : 1.3, c.panic ? 1.3 : .45, .5);
  if (c.beard) hadd(new THREE.SphereGeometry(.3, 20, 12, 0, Math.PI * 2, Math.PI * .52, Math.PI * .48), M(c.beard), 0, -.02, .05, 1.04, 1.18, 1.02);
  if (c.stache) [-1, 1].forEach(s => hadd(new THREE.CapsuleGeometry(.025, .07, 4, 8), M(c.stache), s * .05, -.09, .29).rotation.z = s * 1.2);
  if (c.hat === 'cap') { hadd(new THREE.SphereGeometry(.31, 20, 10, 0, Math.PI * 2, 0, Math.PI * .42), M(c.capC || 0x6a5a48), 0, .03, 0); hadd(new THREE.CylinderGeometry(.2, .2, .025, 18), M(c.capC || 0x6a5a48), 0, .12, .2, 1, 1, .8); }
  if (c.hat === 'turban') { hadd(new THREE.TorusGeometry(.26, .08, 10, 24), M(c.capC || 0xf0e6d0), 0, .14, 0).rotation.x = Math.PI / 2; hadd(new THREE.SphereGeometry(.25, 16, 10), M(c.capC || 0xf0e6d0), 0, .2, 0, 1, .6, 1); }
  if (c.hat === 'curly') for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; hadd(new THREE.SphereGeometry(.09, 10, 8), M(0x2a1a10), Math.cos(a) * .22, .18 + Math.sin(i * 1.7) * .03, Math.sin(a) * .2 - .04); }
  if (c.hat === 'bald') [-1, 1].forEach(s => hadd(new THREE.SphereGeometry(.08, 10, 8), M(0xe8e2d6), s * .28, .02, -.05, .6, 1, 1));
  [-1, 1].forEach(s => { if (c.hat !== 'scarf') hadd(new THREE.SphereGeometry(.06, 10, 8), skin, s * .29, 0, 0, .6, 1, 1); });
  const sc = (k === 'kid' ? .78 : 1.12) * (o.s || 1); g.scale.setScalar(sc); scene.add(g); return g;
}
function goat3D(s = 1) { const g = new THREE.Group(), w = M(0xf6f2e8), b = M(0x3a2a1a), add = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.scale.set(sx, sy, sz); q.castShadow = true; g.add(q); return q; };
  add(new THREE.CapsuleGeometry(.17, .38, 6, 12), w, 0, .45, 0).rotation.z = Math.PI / 2; add(new THREE.SphereGeometry(.09, 10, 8), M(0xa0603a), -.05, .55, .12, 1.4, 1, .6);
  [[-.18, .1], [.18, .1], [-.18, -.1], [.18, -.1]].forEach(([x, z]) => add(new THREE.CylinderGeometry(.035, .03, .32), w, x, .17, z));
  add(new THREE.BoxGeometry(.18, .2, .16), w, .36, .66, 0).rotation.z = -.3; [-1, 1].forEach(s => add(new THREE.ConeGeometry(.025, .16, 8), M(0xc8b89a), .32, .82, s * .05).rotation.z = .5);
  [-1, 1].forEach(s => add(new THREE.SphereGeometry(.02, 6, 6), b, .45, .7, s * .06)); g.scale.setScalar(s); scene.add(g); return g; }
function chicken3D(s = 1) { const g = new THREE.Group(), add = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.scale.set(sx, sy, sz); q.castShadow = true; g.add(q); return q; };
  add(new THREE.SphereGeometry(.13, 14, 10), M(0xfbfaf4), 0, .2, 0, 1.2, 1, 1); add(new THREE.SphereGeometry(.08, 12, 8), M(0xfbfaf4), .12, .33, 0);
  add(new THREE.SphereGeometry(.035, 8, 6), M(0xe83a2a), .12, .42, 0); add(new THREE.ConeGeometry(.025, .07, 8), M(0xffb020), .21, .32, 0).rotation.z = -Math.PI / 2;
  [-1, 1].forEach(s => add(new THREE.CylinderGeometry(.01, .01, .1), M(0xe8a020), 0, .06, s * .05)); g.scale.setScalar(s); scene.add(g); return g; }
const faceCam = g => { g.rotation.y = Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z); return g; };
const at = (g, x, y, z) => { g.position.set(x, y, z); return faceCam(g); };

// ---------- compositions ----------
const anim = [];
function aim(pos, look) { camera.position.set(...pos); camera.lookAt(...look); if (camera.isOrthographicCamera) camera.updateProjectionMatrix(); else camera.updateProjectionMatrix(); }
function cutawayCast(hp = .82) {
  const R = ROOMS, fl = r => r[1] - r[3] / 2 + .18, z = FACE_Z - 1.0;
  at(person3D('baker', { s: hp }), R[0][0] - .8, fl(R[0]), z); at(person3D('kid', { s: hp }), R[0][0] + .4, fl(R[0]), z);
  at(goat3D(.8), R[1][0] - .7, fl(R[1]), z); at(goat3D(.8), R[1][0] + .2, fl(R[1]), z - .4); at(person3D('farmer', { s: hp }), R[1][0] + 1.1, fl(R[1]), z + .1);
  ['mother', 'elder', 'guard'].forEach((k, i) => at(person3D(k, { s: hp }), R[2][0] - 1.7 + i * 1.4, fl(R[2]), z));
  [-.5, .1, .7].forEach(dx => pot(R[3][0] + dx - .6, z, .55)); at(person3D('elder', { s: hp }), R[3][0] + .9, fl(R[3]), z);
  at(person3D('mother', { s: hp, veil: 0xb83a5a }), R[4][0] - .4, fl(R[4]), z); at(person3D('kid', { s: hp }), R[4][0] + .7, fl(R[4]), z);
  at(person3D('farmer'), -2.6, 0, 2.6); at(person3D('guard'), 2.2, 0, 2.3); at(chicken3D(1.2), -1.4, 0, 3.2); at(goat3D(1), 3.6, 0, 2.8);
}
if (DIR === 1 || DIR === 2 || DIR === 4) { village(false); camera.fov = 45; aim([6.5, -1.2, FACE_Z + 21], [0, -2.9, FACE_Z]); cutawayCast(); }
if (DIR === 3) { // isometric floating diorama
  village(false); scene.remove(hills); scene.fog = null;
  const sideM = toon({ color: 0x9a6232 }), invis = new THREE.MeshBasicMaterial({ visible: false });
  const blk = new THREE.Mesh(new THREE.BoxGeometry(32, 12, 22), [sideM, sideM, invis, sideM, invis, sideM]); blk.position.set(0, -6.02, FACE_Z - 11); scene.add(blk);
  ground.geometry = new THREE.PlaneGeometry(32, 22); ground.position.set(0, 0, FACE_Z - 11);
  camera.zoom = 1.25; aim([22, 16, FACE_Z + 26], [0, -3.2, -3]); cutawayCast();
}
if (DIR === 5) { // cinematic close-up, depth of field, golden hour
  village(false); camera.fov = 38; aim([-.4, 1.05, 8.2], [.2, 1.0, 2.4]);
  [['farmer', -1.15, 2.6], ['mother', -.05, 2.3], ['baker', 1.05, 2.7], ['kid', .55, 3.3]].forEach(([k, x, z]) => at(person3D(k), x, 0, z));
  at(goat3D(1.1), 1.9, 0, 2.0); at(chicken3D(1.3), -1.9, 0, 3.4);
}
window.renderAt = (t) => { updateFires(t); composer.render(); octx.drawImage(renderer.domElement, 0, 0); anim.forEach(f => f(t)); return out.toDataURL('image/jpeg', .93); };
window.ready = true;
