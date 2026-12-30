// Draws a ComfyUI workflow file (the normal "Save" format) on a canvas, with drag and zoom.
const WIRE = { MODEL: '#b74be7', CLIP: '#ffb800', VAE: '#ff1b1c', CONDITIONING: '#ffb800', LATENT: '#b74be7', IMAGE: '#8b87ff', MASK: '#1ecf6b', VIDEO: '#1ecf6b', CONTROL_NET: '#1ecf6b' };
const load = {}; export const getGraph = url => load[url] ??= fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
const HEAD = 30;
export function bounds(g) {
  let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (const n of g.nodes) { a = Math.min(a, n.pos[0]); b = Math.min(b, n.pos[1] - HEAD); c = Math.max(c, n.pos[0] + n.size[0]); d = Math.max(d, n.pos[1] + n.size[1]); }
  for (const q of g.groups || []) { const [x, y, w, h] = q.bounding; a = Math.min(a, x); b = Math.min(b, y - 30); c = Math.max(c, x + w); d = Math.max(d, y + h); }
  return [a, b, c - a, d - b];
}
export function draw(cv, g, view) {
  const D = Math.min(devicePixelRatio || 1, 2), W = cv.clientWidth, H = cv.clientHeight; if (cv.width !== W * D || cv.height !== H * D) { cv.width = W * D; cv.height = H * D; }
  const x = cv.getContext('2d'); x.setTransform(D, 0, 0, D, 0, 0); x.fillStyle = '#181818'; x.fillRect(0, 0, W, H);
  const s = view.s; x.translate(view.x, view.y); x.scale(s, s); const by = new Map(g.nodes.map(n => [n.id, n])), F = '"IBM Plex Mono", monospace';
  for (const q of g.groups || []) { const [a, b, w, h] = q.bounding; x.globalAlpha = .16; x.fillStyle = q.color || '#4540e4'; x.fillRect(a, b, w, h); x.globalAlpha = 1; x.strokeStyle = q.color || '#4540e4'; x.lineWidth = 3; x.strokeRect(a, b, w, h); x.fillStyle = '#f5f5f5'; x.font = `600 ${Math.max(26, 11 / s)}px ${F}`; x.fillText(q.title, a + 4, b - 12); }
  const slot = (n, k, out) => [n.pos[0] + (out ? n.size[0] : 0), n.pos[1] + 14 + k * 20];
  x.lineWidth = Math.max(3, 1.2 / s);
  for (const [, a, ai, b, bi, t] of g.links) { const m = by.get(a), n = by.get(b); if (!m || !n) continue; const [p, q] = slot(m, ai, 1), [u, v] = slot(n, bi, 0), k = Math.max(40, Math.abs(u - p) * .45); x.strokeStyle = WIRE[t] || '#b3b3b3'; x.beginPath(); x.moveTo(p, q); x.bezierCurveTo(p + k, q, u - k, v, u, v); x.stroke(); }
  for (const n of g.nodes) {
    const [a, b] = n.pos, [w, h] = n.size, t = n.title || n.type.replace('LayerStyle: ', ''), big = /Sampler/.test(n.type), save = /Save/.test(n.type), inp = /Load|CLIPTextEncode/.test(n.type);
    x.fillStyle = '#050505'; x.fillRect(a + 8, b - HEAD + 8, w, h + HEAD); x.fillStyle = '#2a2833'; x.fillRect(a, b, w, h);
    x.fillStyle = save ? '#ffb800' : big ? '#b74be7' : inp ? '#4540e4' : '#5a5868'; x.fillRect(a, b - HEAD, w, HEAD); x.strokeStyle = '#f5f5f5'; x.lineWidth = 2; x.strokeRect(a, b - HEAD, w, h + HEAD);
    if (s < .16) continue;
    x.save(); x.beginPath(); x.rect(a, b - HEAD, w, h + HEAD); x.clip(); x.fillStyle = save || big ? '#050505' : '#f5f5f5'; x.font = `600 17px ${F}`; x.fillText(t, a + 9, b - 9);
    if (s > .32) {
      x.font = `13px ${F}`; x.fillStyle = '#d6d4e2'; const ins = n.inputs || [], outs = n.outputs || [];
      ins.forEach((o, k) => x.fillText(o.name, a + 13, b + 18 + k * 20)); outs.forEach((o, k) => { x.textAlign = 'right'; x.fillText(o.name, a + w - 13, b + 18 + k * 20); x.textAlign = 'left'; });
      let y = b + 24 + Math.max(ins.length, outs.length) * 20; const vals = (Array.isArray(n.widgets_values) ? n.widgets_values : []).filter(v => v != null && !/^https?:/.test(v));
      x.fillStyle = '#f5f5f5';
      for (const v of vals) for (const ln of wrap(String(v), Math.floor((w - 24) / 7.9)).slice(0, 7)) { if (y > b + h - 4) break; x.fillText(ln, a + 13, y); y += 18; }
    }
    x.restore();
  }
}
const wrap = (s, n) => { const o = ['']; for (const w of s.replace(/=+/g, ' ').split(/\s+/)) { if ((o.at(-1) + ' ' + w).length > n && o.at(-1)) o.push(w); else o[o.length - 1] = (o.at(-1) + ' ' + w).trim(); } return o; };
export function fit(cv, g, pad = 24) { const [a, b, w, h] = bounds(g), s = Math.min((cv.clientWidth - pad * 2) / w, (cv.clientHeight - pad * 2) / h); return { s, x: (cv.clientWidth - w * s) / 2 - a * s, y: (cv.clientHeight - h * s) / 2 - b * s }; }
export function viewer(cv) {
  let g = null, v = { s: 1, x: 0, y: 0 }; const pts = new Map(); let pinch = 0; const paint = () => g && cv.clientWidth && draw(cv, g, v);
  const zoom = (k, px = cv.clientWidth / 2, py = cv.clientHeight / 2) => { const s = Math.min(2.5, Math.max(.05, v.s * k)); v.x = px - (px - v.x) * s / v.s; v.y = py - (py - v.y) * s / v.s; v.s = s; paint(); };
  cv.addEventListener('pointerdown', e => { pts.set(e.pointerId, e); try { cv.setPointerCapture(e.pointerId); } catch {} });
  cv.addEventListener('pointermove', e => { const p = pts.get(e.pointerId); if (!p) return; pts.set(e.pointerId, e); if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) zoom(d / pinch); pinch = d; } else { v.x += e.clientX - p.clientX; v.y += e.clientY - p.clientY; paint(); } });
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { pts.delete(e.pointerId); pinch = 0; });
  cv.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const b = cv.getBoundingClientRect(); zoom(Math.exp(-e.deltaY * .003), e.clientX - b.left, e.clientY - b.top); }, { passive: false });
  cv.addEventListener('keydown', e => { const m = { ArrowLeft: [50, 0], ArrowRight: [-50, 0], ArrowUp: [0, 50], ArrowDown: [0, -50] }[e.key]; if (m) { v.x += m[0]; v.y += m[1]; paint(); e.preventDefault(); } else if (e.key === '+') zoom(1.25); else if (e.key === '-') zoom(.8); });
  const ro = new ResizeObserver(paint); ro.observe(cv);
  // Opens close enough to read: a tall graph starts at its top-left stage.
  const reset = () => { if (!g || !cv.clientWidth) return; v = fit(cv, g); if (v.s < .3) { const [a, b, w] = bounds(g); v.s = Math.min(.55, Math.max(.45, (cv.clientWidth - 40) / w)); v.x = 20 - a * v.s; v.y = (cv.clientWidth < 600 ? 70 : 20) - b * v.s; } paint(); };
  return { set(x) { g = x; reset(); }, zoom, reset, all() { v = fit(cv, g); paint(); } };
}
