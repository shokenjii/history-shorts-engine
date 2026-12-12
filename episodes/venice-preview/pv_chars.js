// ---------- fully 3D toon characters ----------
const M = c => toon({ color: c });
function person3D(k, o = {}) {
  const c = { ...CAST[k], ...o }, g = new THREE.Group(), add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; g.add(m); return m; };
  const skin = M(c.skin), shirt = M(c.shirt[0]), shirtD = M(c.shirt[1]);
  const legs = [], arms = []; if (!c.robe) [-1, 1].forEach(s => { const L = new THREE.Group(); L.position.set(s * .1, .34, 0); g.add(L); const a1 = new THREE.Mesh(new THREE.CapsuleGeometry(.085, .2, 4, 10), M(c.pants)); a1.position.y = -.14; a1.castShadow = true; L.add(a1); const sh = new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 8), M(c.shoes || 0xf2ead8)); sh.position.set(0, -.28, .05); sh.scale.set(1, .55, 1.4); L.add(sh); legs.push(L); });
  else [-1, 1].forEach(s => add(new THREE.SphereGeometry(.1, 12, 8), M(0x7a4a24), s * .1, .05, .06, 1, .5, 1.3));
  const bodyH = c.robe ? .72 : .48, bodyY = c.robe ? .4 : .55;
  add(new THREE.CylinderGeometry(.2, c.robe ? .3 : .25, bodyH, 18), shirt, 0, bodyY, 0);
  add(new THREE.SphereGeometry(.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), shirt, 0, bodyY + bodyH / 2, 0, 1, .45, 1);
  if (c.belt) add(new THREE.TorusGeometry(.235, .03, 8, 24), M(c.belt), 0, bodyY - .06, 0).rotation.x = Math.PI / 2;
  [-1, 1].forEach(s => { const a = new THREE.Group(); a.position.set(s * .25, bodyY + bodyH / 2 - .02, 0); g.add(a);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(.065, .26, 4, 10), shirtD); arm.position.y = -.17; arm.castShadow = true; a.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.075, 12, 8), skin); hand.position.y = -.36; a.add(hand);
    a.rotation.z = c.armsUp ? s * 2.6 : s * .12; arms.push(a);
    if (c.hammer && s > 0) { const hd = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .5), M(0x7a4e26)); hd.position.set(0, -.4, .2); hd.rotation.x = Math.PI / 2; a.add(hd); const hh = new THREE.Mesh(new THREE.BoxGeometry(.12, .12, .22), M(0x5a5a60)); hh.position.set(0, -.4, .45); a.add(hh); }
    if (c.torch && s > 0) { const tc = new THREE.Mesh(new THREE.CylinderGeometry(.03, .025, .45), M(0x6a3e1e)); tc.position.set(0, -.5, 0); a.add(tc); const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, depthWrite: false, transparent: true, color: new THREE.Color(1.6, 1.4, 1.2) })); fl.scale.set(.25, .45, 1); fl.position.set(0, -.85, 0); a.add(fl); const tl = new THREE.PointLight(0xff8a3a, 4, 5); tl.position.copy(fl.position); a.add(tl); g.userData.flame = fl; } });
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
  if (c.hat === 'helmet') { hadd(new THREE.SphereGeometry(.315, 20, 10, 0, Math.PI * 2, 0, Math.PI * .45), M(0x9aa0aa), 0, .03, 0); [-1, 1].forEach(s => hadd(new THREE.ConeGeometry(.05, .26, 10), M(0xf0ead8), s * .28, .22, 0).rotation.z = -s * .7); }
  if (c.hat === 'bald') [-1, 1].forEach(s => hadd(new THREE.SphereGeometry(.08, 10, 8), M(0xe8e2d6), s * .28, .02, -.05, .6, 1, 1));
  [-1, 1].forEach(s => { if (c.hat !== 'scarf') hadd(new THREE.SphereGeometry(.06, 10, 8), skin, s * .29, 0, 0, .6, 1, 1); });
  const sc = (k === 'kid' ? .78 : 1.12) * (o.s || 1); g.scale.setScalar(sc); g.userData.legs = legs; g.userData.arms = arms; g.userData.head = head; scene.add(g); return g;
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

