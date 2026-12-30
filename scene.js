// 3D home: the floating neon town, its clickable billboard and the ink-outline look.
import * as T from 'three';
import { MODEL } from './data.js';
import { GLTFLoader } from './vendor/GLTFLoader.js';

const C = { ink: '#050505', white: '#f5f5f5', grey: '#b3b3b3', mid: '#5a5868', dark: '#26242f', indigo: '#4540e4', violet: '#b74be7', amber: '#ffb800', red: '#ff1b1c', green: '#1ecf6b' };

// Original material name -> site palette. A leading "*" means it glows (unlit).
const PAINT = {
  lambert18: C.dark, lambert19: C.ink, lambert8: C.dark, lambert17: C.mid, lambert25: C.mid,
  lambert42: C.indigo, lambert5: '*' + C.amber,                     // gas station
  lambert14: C.violet, lambert16: C.ink, lambert15: '*' + C.amber, lambert4: C.white, // hotel tower
  lambert12: C.amber, lambert31: C.white, lambert13: '*' + C.white, // general store
  lambert6: C.violet, lambert9: '*' + C.white,
  lambert20: C.grey, lambert24: C.mid, lambert41: C.white, lambert21: C.white, lambert22: '*' + C.violet, lambert58: '*' + C.amber,
  lambert30: '*' + C.green, lambert28: '*' + C.red, lambert29: '*' + C.amber, lambert23: '*' + C.amber,
  lambert1: C.dark, lambert40: C.amber, lambert59: C.mid, lambert39: C.dark, lambert46: C.mid, lambert45: '*' + C.white, lambert60: C.white, lambert44: C.dark, lambert43: C.dark,
  blinn1: C.white, lambert53: C.grey, lambert52: C.dark, lambert56: C.ink, lambert54: '*' + C.amber, lambert55: '*' + C.amber, lambert57: C.white, blinn2: C.violet,
  lambert48: C.indigo, lambert49: C.dark, Carboard_boxlambert2: C.amber, Carboard_boxlambert3: C.amber,
};

export const MENU = [
  { id: 'ai', label: 'AI flows', sub: 'ComfyUI + Hugging Face', fill: C.violet, ink: C.ink },
  { id: 'web3', label: 'Web3', sub: 'DeFi + games', fill: C.indigo, ink: C.white },
  { id: 'agents', label: 'Agents', sub: 'Talk, slides, VespR', fill: C.ink, ink: C.white },
  { id: 'contact', label: 'Contact', sub: 'Ko-fi commissions', fill: C.amber, ink: C.ink },
];

// Camera stops. `box` is the invisible click target over each building.
const STOPS = {
  ai: { pos: [24, 19, 52], at: [-17, 12, 22], box: [[-32, 3, 6], [-13, 28, 37]] },
  web3: { pos: [-6, 17, 42], at: [37, 11, -4], box: [[23, 1, -34], [58, 23, 24]] },
  agents: { pos: [5, 13, 44], at: [17, 9.6, 25], box: [[13, 6.5, 22], [19.5, 13, 28]] }, // the astronaut
  contact: { pos: [6, 15, 2], at: [-21, 9, -19], box: [[-27, 2, -30], [-12, 19, -9]] },
};

export async function createScene(canvas, { onProgress, onPick, onHover, reduced }) {
  const r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  r.outputColorSpace = T.LinearSRGBColorSpace; // the final pass converts
  const scene = new T.Scene(), world = new T.Group(); scene.add(world);
  const cam = new T.PerspectiveCamera(38, 1, 2, 420);

  scene.add(new T.HemisphereLight('#ffffff', '#8b84d8', 1.5));
  const sun = new T.DirectionalLight('#ffffff', 2.6); sun.position.set(-40, 70, 60); scene.add(sun);
  const ramp = new T.DataTexture(new Uint8Array([90, 170, 255].flatMap(v => [v, v, v, 255])), 3, 1); ramp.needsUpdate = true;

  const buf = await download(MODEL.url, onProgress);
  const gltf = await new Promise((ok, no) => new GLTFLoader().parse(buf, '', ok, no));
  const lamps = {}, signs = { lambert33: ['AI FLOWS', C.violet, C.ink], lambert34: ['CONTACT', C.amber, C.ink] };
  [...gltf.scene.children].forEach(function visit(o) {
    if (!o.isMesh) return o.children.forEach(visit);
    const n = o.material.name;
    if (n === 'lambert32') { o.visible = false; return; } // the old GAS posters
    if (n === 'lambert36') { world.add(ribbon(o, 'WEB3', C.white, C.indigo)); o.visible = false; return; }
    if (signs[n]) { o.material = new T.MeshBasicMaterial({ map: signTexture(...signs[n]), side: T.DoubleSide }); return; }
    const p = PAINT[n] || C.mid, glow = p[0] === '*', color = p.replace('*', '');
    o.material = glow ? new T.MeshBasicMaterial({ color, side: T.DoubleSide }) : new T.MeshToonMaterial({ color, gradientMap: ramp, side: T.DoubleSide });
    if (['lambert28', 'lambert29', 'lambert30', 'lambert58'].includes(n)) lamps[n] = o.material;
    if (glow) o.material.userData.base = new T.Color(color);
  });
  world.add(gltf.scene);

  // ---- billboard: one drawn canvas shown on both hoardings
  const board = document.createElement('canvas'); board.width = board.height = 1024;
  const boardTex = new T.CanvasTexture(board); boardTex.colorSpace = T.SRGBColorSpace; boardTex.anisotropy = 8;
  const boards = [
    [[-27.9, 61.71], [-15.95, 62.51]],
    [[46.02, -46.6], [34.04, -46.78]],
  ].map(([a, b]) => {
    const m = new T.Mesh(new T.PlaneGeometry(12, 12), new T.MeshBasicMaterial({ map: boardTex }));
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    m.position.set((a[0] + b[0]) / 2 - dz / l * .12, 11.91, (a[1] + b[1]) / 2 + dx / l * .12);
    m.rotation.y = Math.atan2(-dz, dx); world.add(m); return m;
  });
  const rows = MENU.map((m, i) => ({ ...m, y: 246 + i * 190, h: 158 }));
  let hot = null;
  function drawBoard() {
    const g = board.getContext('2d'), F = 'VT323, "IBM Plex Mono", monospace';
    g.fillStyle = C.white; g.fillRect(0, 0, 1024, 1024);
    g.fillStyle = C.indigo; g.fillRect(0, 0, 1024, 112); g.fillStyle = C.ink; g.fillRect(0, 112, 1024, 10);
    g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = C.white; g.font = `96px ${F}`; g.fillText('jeeltcraft.exe', 36, 58, 700);
    [0, 1, 2].forEach(i => { g.fillStyle = [C.amber, C.white, C.violet][i]; g.fillRect(784 + i * 76, 28, 56, 56); g.lineWidth = 8; g.strokeStyle = C.ink; g.strokeRect(784 + i * 76, 28, 56, 56); });
    g.fillStyle = C.ink; g.font = `72px ${F}`; g.fillText('Where to?', 48, 182);
    for (const b of rows) {
      const on = hot === b.id, o = on ? 14 : 0;
      g.fillStyle = C.ink; g.fillRect(48 + 18, b.y + 18, 910, b.h);
      g.fillStyle = on ? b.ink : b.fill; g.fillRect(48 + o, b.y + o, 910, b.h);
      g.lineWidth = 12; g.strokeStyle = C.ink; g.strokeRect(48 + o, b.y + o, 910, b.h);
      g.fillStyle = on ? b.fill : b.ink; g.font = `124px ${F}`; g.fillText(b.label, 92 + o, b.y + 58 + o);
      g.font = `56px ${F}`; g.fillText(b.sub, 94 + o, b.y + 126 + o);
      g.font = `124px ${F}`; g.fillText('>', 870 + o, b.y + 76 + o);
    }
    boardTex.needsUpdate = true;
  }
  drawBoard(); document.fonts?.load('80px VT323').then(() => { drawBoard(); });

  // ---- click targets over buildings
  const targets = Object.entries(STOPS).map(([id, s]) => {
    const b = new T.Box3(new T.Vector3(...s.box[0]), new T.Vector3(...s.box[1])); b.id = id; return b;
  });

  // ---- purple-blue balls from the old home page, now drifting around the town
  const N = 90, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), siz = new Float32Array(N), seed = [];
  for (let i = 0; i < N; i++) {
    const a = Math.random() * 6.28, d = 45 + Math.random() * 90;
    pos.set([10 + Math.cos(a) * d, -30 + Math.random() * 85, 5 + Math.sin(a) * d], i * 3);
    new T.Color().setHSL((240 + Math.random() * 60) / 360, .75, .62).toArray(col, i * 3); siz[i] = .5 + Math.random() * 1.3; seed.push(Math.random() * 6.28);
  }
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pos, 3)); pg.setAttribute('color', new T.BufferAttribute(col, 3)); pg.setAttribute('size', new T.BufferAttribute(siz, 1));
  const pm = new T.ShaderMaterial({
    uniforms: { k: { value: 1 }, ring: { value: new T.Color(C.white) } },
    vertexShader: 'attribute float size;attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=size*k/-p.z;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 c;uniform vec3 ring;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(d>.38?ring:c,1.);}',
  });
  const balls = new T.Points(pg, pm); balls.frustumCulled = false; scene.add(balls);
  const grid = new T.GridHelper(400, 40); grid.position.y = -36; grid.material = new T.LineBasicMaterial({ color: '#3a3846' }); scene.add(grid);

  // ---- outline pass
  const mk = o => new T.WebGLRenderTarget(4, 4, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...o });
  const rtC = mk({ samples: 4, type: T.HalfFloatType }), rtN = mk({ minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  rtN.depthTexture = new T.DepthTexture(4, 4); rtN.depthTexture.type = T.UnsignedIntType;
  const normalMat = new T.MeshNormalMaterial({ side: T.DoubleSide });
  const post = new T.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { tC: { value: rtC.texture }, tN: { value: rtN.texture }, tD: { value: rtN.depthTexture }, px: { value: new T.Vector2() }, near: { value: cam.near }, far: { value: cam.far }, ink: { value: new T.Color() }, rim: { value: new T.Color() }, time: { value: 0 }, glitch: { value: 0 }, w: { value: 1 } },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 v;uniform sampler2D tC,tN,tD;uniform vec2 px;uniform float near,far,time,glitch,w;uniform vec3 ink,rim;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.54);}
      float z(vec2 u){float d=texture2D(tD,u).x;return near*far/(far-d*(far-near));}
      void main(){
        vec2 u=v;float st=floor(time*5.);
        vec2 q=v/px/26.;u+=(vec2(sin(q.y*2.1+st*1.7)+sin(q.y*5.3+st),cos(q.x*2.3+st*2.1)+sin(q.x*4.7+st)))*px*.42*w; // hand-drawn wobble
        float band=step(.93,h(vec2(floor(v.y*34.),st)))*glitch;u.x+=band*(h(vec2(st,2.))-.5)*.05;
        vec2 e=px*1.25*w;float c=z(u),far0=far*.97;
        float a=z(u+vec2(e.x,0)),b=z(u-vec2(e.x,0)),d=z(u+vec2(0,e.y)),f=z(u-vec2(0,e.y));
        float mx=max(max(a,b),max(d,f)),mn=min(min(a,b),min(d,f));
        vec3 n0=texture2D(tN,u+vec2(e.x,0)).xyz-texture2D(tN,u-vec2(e.x,0)).xyz,n1=texture2D(tN,u+vec2(0,e.y)).xyz-texture2D(tN,u-vec2(0,e.y)).xyz;
        float lap=abs(a+b+d+f-4.*c)/c;
        float edge=max(smoothstep(.03,.06,lap),smoothstep(.55,.9,length(n0)+length(n1)));
        float sil=step(far0,mx)*step(mn,far0);
        float s=(.0011+band*.006);vec3 col=vec3(texture2D(tC,u+vec2(s,0)).r,texture2D(tC,u).g,texture2D(tC,u-vec2(s,0)).b);
        col=mix(col,ink,edge*step(c,far0)*(1.-sil));col=mix(col,rim,sil);
        col=mix(col*12.92,1.055*pow(max(col,0.),vec3(1./2.4))-.055,step(.0031308,col));
        gl_FragColor=vec4(col,1.);}`,
  });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), post); quad.frustumCulled = false; const qs = new T.Scene().add(quad), qc = new T.Camera();

  // ---- camera rig
  const at = new T.Vector3(), cur = { yaw: 0, pit: 0 }, goal = { yaw: 0, pit: 0, zoom: 1 }, home = { p: new T.Vector3(), t: new T.Vector3() };
  let fly = null, stop = null, zoom = 1, width = 1, height = 1;
  const base = { p: new T.Vector3(), t: new T.Vector3() };
  function frameHome() {
    const asp = width / height;
    if (asp > 1.15) { home.t.set(asp > 1.5 ? 8 : 4, 5, 26); home.p.set(-8, 15, 26 + 100 * Math.max(1, 1.5 / asp)); }
    else { const d = 7.6 / (.344 * asp); home.t.set(-20.5, 8, 50); home.p.set(-23, 12.5, 62 + d); }
    if (!stop && !fly) { base.p.copy(home.p); base.t.copy(home.t); }
  }
  function goTo(id, ms = 1100) {
    stop = id ? STOPS[id] : null;
    const to = stop ? { p: new T.Vector3(...stop.pos), t: new T.Vector3(...stop.at) } : home;
    goal.yaw = goal.pit = 0; goal.zoom = 1;
    if (reduced) { base.p.copy(to.p); base.t.copy(to.t); return Promise.resolve(); }
    return new Promise(done => { fly = { t0: performance.now(), ms, p: base.p.clone(), t: base.t.clone(), to, done }; });
  }
  function resize() {
    width = canvas.clientWidth || 1; height = canvas.clientHeight || 1;
    const dpr = Math.min(devicePixelRatio || 1, width < 700 ? 2 : 1.75);
    r.setPixelRatio(dpr); r.setSize(width, height, false);
    const W = Math.round(width * dpr), H = Math.round(height * dpr);
    rtC.setSize(W, H); rtN.setSize(W, H); post.uniforms.px.value.set(1 / W, 1 / H); post.uniforms.w.value = dpr;
    cam.aspect = width / height; cam.updateProjectionMatrix(); pm.uniforms.k.value = H * 1.5; frameHome();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

  // ---- pointer
  const ray = new T.Raycaster(), m2 = new T.Vector2(); let down = null, moved = 0; const touches = new Map(); let pinch = 0;
  function pick(e) {
    const b = canvas.getBoundingClientRect(); m2.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(m2, cam);
    const hit = ray.intersectObjects(boards)[0];
    if (hit) { const y = (1 - hit.uv.y) * 1024, x = hit.uv.x * 1024, row = rows.find(q => y > q.y && y < q.y + q.h + 18 && x > 48 && x < 976); return row ? { id: row.id, on: 'board' } : null; }
    const inv = ray.ray.clone().applyMatrix4(world.matrixWorld.clone().invert()), v = new T.Vector3();
    const best = targets.map(t => inv.intersectBox(t, v) ? { id: t.id, d: v.distanceTo(inv.origin), on: 'house' } : null).filter(Boolean).sort((a, b) => a.d - b.d)[0];
    return best || null;
  }
  function hover(h, e) { const id = h?.id || null; if (id !== hot) { hot = id; drawBoard(); } canvas.style.cursor = h ? 'pointer' : down ? 'grabbing' : 'grab'; onHover?.(h, e); }
  canvas.addEventListener('pointerdown', e => { touches.set(e.pointerId, e); down = e; moved = 0; try { canvas.setPointerCapture(e.pointerId); } catch {} });
  canvas.addEventListener('pointermove', e => {
    if (touches.has(e.pointerId)) {
      const p = touches.get(e.pointerId), dx = e.clientX - p.clientX, dy = e.clientY - p.clientY; touches.set(e.pointerId, e); moved += Math.abs(dx) + Math.abs(dy);
      if (touches.size === 2) { const [a, b] = [...touches.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) goal.zoom = T.MathUtils.clamp(goal.zoom * pinch / d, .55, 1.5); pinch = d; return; }
      goal.yaw -= dx * .005; goal.pit = T.MathUtils.clamp(goal.pit + dy * .003, -.35, .75);
    } else hover(pick(e), e);
  });
  const up = e => { touches.delete(e.pointerId); pinch = 0; if (e.type === 'pointerup' && down && moved < 9) { const h = pick(e); if (h) onPick(h.id); } if (!touches.size) down = null; if (e.pointerType !== 'mouse') hover(null, e); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', e => hover(null, e));
  canvas.addEventListener('wheel', e => { e.preventDefault(); goal.zoom = T.MathUtils.clamp(goal.zoom * (1 + e.deltaY * .0008), .55, 1.5); }, { passive: false });

  // ---- loop
  const off = new T.Vector3(), sph = new T.Spherical(); let running = false, glitchUntil = 0, nextGlitch = 5000, raf = 0;
  function frame(now) {
    if (!running) return; raf = requestAnimationFrame(frame);
    const t = now / 1000;
    if (fly) { const k = Math.min((now - fly.t0) / fly.ms, 1), s = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2; base.p.lerpVectors(fly.p, fly.to.p, s); base.t.lerpVectors(fly.t, fly.to.t, s); if (k >= 1) { const f = fly; fly = null; f.done(); } }
    cur.yaw += (goal.yaw - cur.yaw) * .1; cur.pit += (goal.pit - cur.pit) * .1; zoom += (goal.zoom - zoom) * .1;
    off.subVectors(base.p, base.t); sph.setFromVector3(off); sph.theta += cur.yaw + (reduced ? 0 : Math.sin(t * .25) * .035); sph.phi = T.MathUtils.clamp(sph.phi - cur.pit, .35, 2); sph.radius *= zoom;
    cam.position.setFromSpherical(sph).add(base.t); cam.lookAt(base.t);
    if (!reduced) {
      world.position.y = Math.sin(t * .8) * .7; world.rotation.z = Math.sin(t * .55) * .006;
      for (let i = 0; i < N; i++) { pos[i * 3 + 1] += .018 + siz[i] * .008; pos[i * 3] += Math.sin(t * .5 + seed[i]) * .012; if (pos[i * 3 + 1] > 58) pos[i * 3 + 1] = -34; } pg.attributes.position.needsUpdate = true;
      const step = Math.floor(t / 1.6) % 3; ['lambert28', 'lambert29', 'lambert30'].forEach((n, i) => { const m = lamps[n]; if (m) m.color.copy(m.userData.base).multiplyScalar(i === [0, 2, 1][step] ? 1 : .18); });
      if (lamps.lambert58) lamps.lambert58.color.copy(lamps.lambert58.userData.base).multiplyScalar(.8 + .2 * Math.sin(t * 23) * Math.sin(t * 7));
      if (now > nextGlitch) { glitchUntil = now + 260; nextGlitch = now + 6000 + Math.random() * 7000; }
      post.uniforms.time.value = t; post.uniforms.glitch.value = now < glitchUntil ? 1 : 0;
    }
    render();
  }
  function render() {
    r.setRenderTarget(rtC); r.render(scene, cam);
    const bg = scene.background; scene.background = null; balls.visible = grid.visible = false; scene.overrideMaterial = normalMat; r.setClearColor('#8080ff', 1);
    r.setRenderTarget(rtN); r.clear(); r.render(scene, cam);
    scene.overrideMaterial = null; balls.visible = grid.visible = true; scene.background = bg;
    r.setRenderTarget(null); r.render(qs, qc);
  }
  return {
    goTo, render,
    start() { if (!running) { running = true; raf = requestAnimationFrame(frame); } },
    stop() { running = false; cancelAnimationFrame(raf); },
    setMode(day) {
      scene.background = new T.Color(day ? '#f5f5f5' : '#050505'); post.uniforms.ink.value.set(C.ink); post.uniforms.rim.value.set(day ? C.ink : C.white);
      pm.uniforms.ring.value.set(day ? C.ink : C.white); grid.material.color.set(day ? '#c9c7d6' : '#2b2938');
    },
  };
}

async function download(url, onProgress) {
  const res = await fetch(url); if (!res.ok) throw new Error('model ' + res.status);
  const rd = res.body.getReader(), parts = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onProgress?.(n); }
  const blob = new Blob(parts);
  // Some hosts refuse .glb files; the same model can be wrapped as { "glb": "<base64>" } in a .json file.
  if (url.endsWith('.json')) { const s = atob(JSON.parse(await blob.text()).glb), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer; }
  return blob.arrayBuffer();
}

// Neon bands on the buildings. The model's UVs read the image upside down, so it is drawn flipped.
function signTexture(text, bg, ink) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const t = new T.CanvasTexture(c); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8;
  const draw = () => { const g = c.getContext('2d'); g.setTransform(1, 0, 0, -1, 0, 512); g.fillStyle = bg; g.fillRect(0, 0, 512, 512); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${text.length > 5 ? 98 : 150}px "Space Grotesk", Arial, sans-serif`; g.fillText(text, 256, 240, 440); t.needsUpdate = true; };
  draw(); document.fonts?.load('700 98px "Space Grotesk"').then(draw); return t;
}

// The canopy band has mirrored UVs in places, so it is rebuilt as a clean ribbon around the same outline.
function ribbon(o, text, bg, ink) {
  o.updateWorldMatrix(true, false); const p = o.geometry.attributes.position, v = new T.Vector3(), seen = new Map(); let lo = 1e9, hi = -1e9;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); seen.set(Math.round(v.x * 4) + ',' + Math.round(v.z * 4), [v.x, v.z]); }
  const pts = [...seen.values()], cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, cz = pts.reduce((a, q) => a + q[1], 0) / pts.length;
  pts.sort((a, b) => Math.atan2(b[1] - cz, b[0] - cx) - Math.atan2(a[1] - cz, a[0] - cx)); pts.push(pts[0]);
  const xyz = [], uv = [], idx = []; let len = 0; const total = pts.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0), reps = Math.round(total / 6);
  pts.forEach((q, i) => { if (i) len += Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]); const u = -len / total * reps; xyz.push(q[0], lo, q[1], q[0], hi, q[1]); uv.push(-u, 0, -u, 1); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const c = document.createElement('canvas'); c.width = 512; c.height = 80; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.anisotropy = 8;
  const draw = () => { const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, 512, 80); x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 76px "Space Grotesk", Arial, sans-serif'; x.fillText(text, 256, 44); t.needsUpdate = true; };
  draw(); document.fonts?.load('700 76px "Space Grotesk"').then(draw);
  return new T.Mesh(g, new T.MeshBasicMaterial({ map: t, side: T.DoubleSide }));
}
