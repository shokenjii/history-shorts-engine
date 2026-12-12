import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const W = 720, H = 1280, DIR = +(new URLSearchParams(location.search).get('dir') || 1), SHOT = 4;
const NIGHT = DIR === 4, CLAY = DIR === 2;
let seed = 21; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const INK = '#3a2412';

// ---------- renderer / post ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
const scene = new THREE.Scene(); const camera = DIR === 3 ? new THREE.OrthographicCamera(-W / H * 12, W / H * 12, 12, -12, .3, 200) : new THREE.PerspectiveCamera(45, W / H, .3, 200);
const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
rt.depthTexture = new THREE.DepthTexture(W, H); rt.depthTexture.type = THREE.UnsignedIntType;
const composer = new EffectComposer(renderer, rt); composer.addPass(new RenderPass(scene, camera));
class OutlinePass extends ShaderPass { render(r, wb, rb, dt, m) { this.uniforms.tDepth.value = rb.depthTexture; super.render(r, wb, rb, dt, m); } }
composer.addPass(new OutlinePass({
  uniforms: { uStr: { value: CLAY ? 0 : .8 }, uOrtho: { value: DIR === 3 ? 1 : 0 }, tDiffuse: { value: null }, tDepth: { value: null }, res: { value: new THREE.Vector2(W, H) }, near: { value: .3 }, far: { value: 200 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uStr, uOrtho; uniform sampler2D tDiffuse,tDepth; uniform vec2 res; uniform float near,far; varying vec2 vUv;
  float lin(vec2 uv){ float zb=texture2D(tDepth,uv).x; if(uOrtho>.5) return near+zb*(far-near)+20.; float z=zb*2.-1.; return 2.*near*far/(far+near-z*(far-near)); }
  void main(){ vec4 c=texture2D(tDiffuse,vUv); vec2 px=1.3/res; float d=lin(vUv);
    float e=(abs(lin(vUv-vec2(px.x,0.))+lin(vUv+vec2(px.x,0.))-2.*d)+abs(lin(vUv+vec2(0.,px.y))+lin(vUv-vec2(0.,px.y))-2.*d))/d;
    c.rgb=mix(c.rgb,vec3(.16,.09,.04),smoothstep(.05,.14,e)*uStr);
    float l=dot(c.rgb,vec3(.3,.59,.11)); c.rgb=mix(vec3(l),c.rgb,1.08);
    vec2 q=vUv-.5; c.rgb*=1.-dot(q,q)*.35; gl_FragColor=c; }`
}));
if (DIR === 5) composer.addPass(new BokehPass(scene, camera, { focus: 5.6, aperture: .006, maxblur: .012 }));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), NIGHT ? .4 : .35, .4, NIGHT ? 1.1 : 1.05));
composer.addPass(new OutputPass());
const out = document.createElement('canvas'); out.width = W; out.height = H; document.body.appendChild(out);
const octx = out.getContext('2d');

// ---------- helpers ----------
function tex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.lineJoin = g.lineCap = 'round'; draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); } return t;
}
function shade(g, col, x, y, w, h) { const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]); return gr; }
const grad3 = (() => { const d = new Uint8Array([150, 205, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = o => CLAY ? new THREE.MeshStandardMaterial({ roughness: .62, metalness: 0, ...o }) : new THREE.MeshToonMaterial({ gradientMap: grad3, ...o });
const rep = (t, x, y) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ---------- textures ----------
const stoneTex = tex(512, 512, (g, w, h) => { // big sandstone blocks
  g.fillStyle = '#d8bf96'; g.fillRect(0, 0, w, h);
  const rows = 4, rh = h / rows;
  for (let r = 0; r < rows; r++) { let x = -(r % 2) * 60; while (x < w) { const bw = 90 + rnd() * 70, v = rnd();
    g.fillStyle = `rgb(${215 + v * 25},${188 + v * 22},${145 + v * 20})`; g.beginPath(); g.roundRect(x + 4, r * rh + 4, bw - 8, rh - 8, 10); g.fill();
    g.strokeStyle = 'rgba(120,85,45,.55)'; g.lineWidth = 3; g.stroke();
    g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x + 10, r * rh + 8, bw - 24, 6);
    for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(140,100,60,.18)'; g.beginPath(); g.arc(x + rnd() * bw, r * rh + rnd() * rh, 1 + rnd() * 3, 0, 7); g.fill(); }
    x += bw; } }
});
const plankTex = tex(256, 512, (g, w, h) => { g.fillStyle = '#9a6a3c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#8a5c32' : '#a47444'; g.fillRect(i * 64 + 3, 0, 58, h); g.strokeStyle = '#5a3a1e'; g.lineWidth = 4; g.strokeRect(i * 64 + 3, 0, 58, h); }
  g.fillStyle = '#4a3020'; g.beginPath(); g.arc(200, 260, 10, 0, 7); g.fill(); g.strokeStyle = '#5a3a1e'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); });
const groundTex = tex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#e4dccd'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2500; i++) { const v = rnd(); g.fillStyle = `rgba(${150 + v * 60},${135 + v * 55},${115 + v * 50},${.35 + rnd() * .35})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 3, rnd() * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(110,90,70,.45)'; g.lineWidth = 2.5;
  for (let i = 0; i < 160; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) { x += (rnd() - .5) * 24; y += (rnd() - .5) * 24; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 300; i++) { g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 2, 0, 7); g.fill(); }
}, [5, 5]);
const skyTex = tex(64, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); if (NIGHT) { gr.addColorStop(0, '#0b1230'); gr.addColorStop(.6, '#25305a'); gr.addColorStop(1, '#4a3a5a'); } else if (DIR === 5) { gr.addColorStop(0, '#7aa6e0'); gr.addColorStop(.5, '#ffc890'); gr.addColorStop(1, '#ffd9a8'); } else { gr.addColorStop(0, '#8fb8e6'); gr.addColorStop(.5, '#d9c8b4'); gr.addColorStop(1, '#f1dcc0'); } g.fillStyle = gr; g.fillRect(0, 0, w, h); });
scene.background = skyTex; scene.fog = new THREE.Fog(NIGHT ? 0x25305a : 0xe9d6bb, 40, 110);

// ---------- lights ----------
const sun = new THREE.DirectionalLight(NIGHT ? 0x8fa8ff : DIR === 5 ? 0xffc890 : 0xfff2dc, NIGHT ? .45 : DIR === 5 ? 1.8 : CLAY ? 2.2 : 1.35); sun.position.set(-12, 22, 16); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, far: 90 }); sun.shadow.bias = -.0004; sun.shadow.radius = 4;
const hemi = new THREE.HemisphereLight(NIGHT ? 0x5a6aa8 : 0xe8f0ff, NIGHT ? 0x2a2030 : 0xb89a74, NIGHT ? .35 : CLAY ? .9 : 1.15); scene.add(sun, hemi);
