import { MODEL, WORKS, SERVICES, DROID, WEB3, TALK, LINKS } from './data.js';
import { getGraph, draw, fit, viewer } from './graph.js';
import { initChat } from './chat.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const ext = 'target="_blank" rel="noreferrer"', store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- content ---------- */
$('#works').innerHTML = WORKS.map(w => { const s = SERVICES[w.service]; return `<section class="work" data-k="${w.kind.join(' ')}">
  <div class="pic ${w.wide ? 'wide' : ''} ${w.tall ? 'tall' : ''}">${w.before ? `<img src="${w.before}" alt="${w.alt}, before"><img class="after" src="${w.after}" alt="${w.alt}, after"><u></u><span class="ba">Before</span><span class="ba r">After</span><input class="cmp" id="cmp-${w.id}" type="range" min="0" max="100" value="50" aria-label="Compare before and after">` : w.img ? `<img src="${w.img}" alt="${w.alt}">` : `<canvas data-mini="${w.graph}" role="img" aria-label="Node graph of ${w.title}"></canvas>`}${w.isNew ? '<span class="new">New workflow</span>' : w.isNode ? '<span class="new">Custom node</span>' : ''}</div>
  <div class="txt"><h3>${w.title}</h3><p>${w.text}</p><dl class="io">${w.give ? `<div><dt>You give</dt><dd>${w.give}</dd></div>` : ''}<div><dt>You get</dt><dd>${w.get}</dd></div></dl>
  <div class="acts left">${w.run ? `<a class="btn" href="${w.run}" ${ext}>Run on SeaArt</a>` : ''}${w.code ? `<a class="btn" href="${w.code}" ${ext}>Get the node</a>` : ''}${w.graph ? `<button class="btn ${w.run || w.code ? 'plain' : ''}" data-graph="${w.graph}">Open graph</button>` : ''}${w.extra ? `<a class="btn plain" href="${w.extra[1]}" ${ext}>${w.extra[0]}</a>` : ''}</div>
  <div class="svc"><a href="#contact" data-brief="${w.isNode ? 'A ComfyUI custom node, like ' + w.title : 'Something like ' + w.title}">${w.isNode ? 'Have a node made' : 'Commission one like this'}</a><span>${s.name}, ${s.price === 'Open' ? 'open price' : s.price + ' ' + s.per}</span><a href="${s.url}" ${ext}>See it on Ko-fi</a></div></div></section>`; }).join('');
$('#dapps').innerHTML = WEB3.map(w => `<section class="work"><a class="pic ${w.video ? 'vid' : ''}" ${w.video ? `data-video="${w.video}"` : ''} href="${w.video ? `https://drive.google.com/file/d/${w.video}/view` : w.links[0][1]}" ${ext} aria-label="${w.video ? 'Play the explainer' : w.links[0][0]}: ${w.title}"><img src="${w.img}" alt="${w.alt}">${w.sprite ? '<i class="runner" aria-hidden="true"></i>' : ''}${w.video ? '<b class="play" aria-hidden="true"></b>' : ''}</a>
  <div class="txt"><p class="meta">${w.tag}, ${w.chain}</p><h3>${w.title}</h3><p>${w.text}</p><ul class="facts">${w.facts.map(f => `<li>${f}</li>`).join('')}</ul><div class="acts left">${w.links.map((l, i) => `<a class="btn ${i ? 'plain' : ''}" href="${l[1]}" ${ext}>${l[0]}</a>`).join('')}</div></div></section>`).join('');
// The explainer loads from Google Drive only when someone presses play. In the Claude preview, embeds are blocked, so the link opens instead.
$('#dapps').addEventListener('click', e => { const a = e.target.closest('[data-video]'); if (!a || /claudeusercontent|frame\.localhost/.test(location.hostname)) return; e.preventDefault(); const f = document.createElement('iframe'); f.src = `https://drive.google.com/file/d/${a.dataset.video}/preview`; f.title = 'Explainer video'; f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; const d = document.createElement('div'); d.className = 'pic vid'; d.append(f); a.replaceWith(d); f.focus(); });
$('#works').addEventListener('input', e => { if (e.target.matches('.cmp')) e.target.parentNode.style.setProperty('--x', e.target.value + '%'); });
$$('[data-tiers]').forEach(el => el.innerHTML = el.dataset.tiers.split(',').map(k => { const s = SERVICES[k]; return `<div><h4>${s.name}</h4><div><b>${s.price}</b> <small>${s.per}</small></div><p>${s.text}</p><a class="btn" href="${s.url}" ${ext}>${s.cta}</a></div>`; }).join(''));
$('#links').innerHTML = LINKS.map(l => `<a class="chip" style="display:inline-flex;align-items:center" href="${l[1]}" ${ext}>${l[0]}</a>`).join('');

$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.work[data-k]').forEach(w => w.hidden = b.dataset.f !== 'all' && !w.dataset.k.includes(b.dataset.f)); minis(); });

/* ---------- graphs ---------- */
const minis = () => $$('[data-mini]').forEach(async c => { if (c.clientWidth) { try { const g = await getGraph(c.dataset.mini); draw(c, g, fit(c, g, 16)); } catch {} } });
new ResizeObserver(() => minis()).observe($('#works'));
const gv = viewer($('#gview')), withGraph = WORKS.filter(w => w.graph); let gurl = null;
$('#gtabs').innerHTML = withGraph.map(w => `<button class="chip" data-graph="${w.graph}">${w.title}</button>`).join('');
async function openGraph(url) { gurl = url; $$('#gtabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.graph === url)); $('#gnote').textContent = ''; try { const g = await getGraph(url); if (gurl === url) { gv.set(g); $('#gnote').textContent = `${g.nodes.length} nodes`; } } catch { $('#gnote').textContent = 'This graph did not load. Try again.'; } }
document.addEventListener('click', e => { const b = e.target.closest('[data-graph]'); if (!b) return; openGraph(b.dataset.graph); if (!b.closest('#gtabs')) $('#graphs').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); });
$('#gin').onclick = () => gv.zoom(1.3); $('#gout').onclick = () => gv.zoom(.77); $('#gall').onclick = () => gv.all();
async function copy(text, note) { try { await navigator.clipboard.writeText(text); note.textContent = 'Copied.'; } catch { note.textContent = 'Copy was blocked by the browser.'; } }
$('#gcopy').onclick = async () => copy(JSON.stringify(await getGraph(gurl), null, 1), $('#gnote'));
$('#gsave').onclick = async () => {
  const filename = gurl.split('/').pop(), data = JSON.stringify(await getGraph(gurl), null, 1);
  if (window.claude?.use) { const d = await window.claude.use('downloads'); if (!d) return void ($('#gnote').textContent = 'Downloads are off in this preview. Use Copy JSON.'); try { await d.save({ filename, data }); $('#gnote').textContent = 'Saved.'; } catch { $('#gnote').textContent = 'Not saved.'; } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = filename; a.click();
};

/* ---------- DroidCore prompt ---------- */
const on = new Set(['cyborg', 'action pose', 'sword']);
$('#tags').innerHTML = Object.entries(DROID.groups).map(([k, v]) => `<div><b>${k}</b><span class="chips">${v.map(t => `<button class="chip" aria-pressed="${on.has(t)}">${t}</button>`).join('')}</span></div>`).join('');
const prompt = () => $('#prompt').textContent = [DROID.base, ...Object.values(DROID.groups).flat().filter(t => on.has(t))].join(', ');
$('#tags').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const t = b.textContent; on.has(t) ? on.delete(t) : on.add(t); b.setAttribute('aria-pressed', on.has(t)); prompt(); $('#pcopy').textContent = 'Copy prompt'; }); prompt();
$('#pcopy').onclick = async e => { const n = {}; await copy($('#prompt').textContent, n); e.target.textContent = n.textContent; };

/* ---------- brief ---------- */
const F = [['b-what', 'I need'], ['b-proj', 'For'], ['b-out', 'Files'], ['b-keep', 'Must stay the same'], ['b-when', 'Deadline and budget']];
const brief = () => { $('#btext').textContent = 'Hi Laura,\n\n' + F.map(([i, l]) => `${l}: ${$('#' + i).value.trim() || '(not decided)'}`).join('\n'); $('#bnote').textContent = ''; };
$('#brief').addEventListener('input', brief); $('#brief').addEventListener('submit', e => e.preventDefault()); $('#bcopy').onclick = () => copy($('#btext').textContent, $('#bnote'));
document.addEventListener('click', e => { const a = e.target.closest('[data-brief]'); if (a) { $('#b-what').value = a.dataset.brief; brief(); } }); brief();
const chat = initChat();

/* ---------- agents ---------- */
function setLang(l) { $('#deck').src = `slides/${l}.html`; $('#pdf').href = TALK.pdf[l]; $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l)); }
$('#lang').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setLang(b.dataset.l); });
$('#tv').href = $('[data-watch]').href = TALK.watch; $('[data-prog]').href = TALK.programme;
$('#full').onclick = async () => { try { await $('#deck').requestFullscreen(); $('#deck').focus(); } catch { $('#fnote').textContent = 'Full screen is not available here. Open the PDF instead.'; } };

/* ---------- sound: a small generated pad and clicks, no audio files ---------- */
let ac = null, pad = null, timer = 0;
function sound(want) {
  $('#snd').setAttribute('aria-pressed', want); clearInterval(timer);
  if (!want) { pad?.gain.setTargetAtTime(0, ac.currentTime, .3); return; }
  try { ac ??= new AudioContext(); ac.resume(); } catch { return; }
  if (!pad) { pad = ac.createGain(); pad.gain.value = 0; const lp = ac.createBiquadFilter(); lp.frequency.value = 900; pad.connect(lp).connect(ac.destination); }
  pad.gain.setTargetAtTime(.16, ac.currentTime, .8); const chords = [[57, 60, 64, 71], [53, 57, 60, 67], [48, 55, 64, 71], [55, 59, 62, 69]]; let i = 0;
  const play = () => { if (document.hidden) return; for (const [k, n] of chords[i++ % 4].entries()) { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + k * .32; o.type = k ? 'triangle' : 'sawtooth'; o.frequency.value = 440 * 2 ** ((n - 69 - (k ? 0 : 12)) / 12); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .5); g.gain.exponentialRampToValueAtTime(.001, t + 4.6); o.connect(g).connect(pad); o.start(t); o.stop(t + 4.8); } };
  play(); timer = setInterval(play, 4200);
}
const blip = () => { if (!ac || $('#snd').getAttribute('aria-pressed') !== 'true') return; const o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.setValueAtTime(660, ac.currentTime); o.frequency.setValueAtTime(990, ac.currentTime + .05); g.gain.setValueAtTime(.05, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .14); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .15); };
$('#snd').onclick = e => { sound(e.currentTarget.getAttribute('aria-pressed') !== 'true'); };
document.addEventListener('click', e => { if (e.target.closest('a,button') && e.target.id !== 'snd') blip(); });

/* ---------- router and town ---------- */
const TITLES = { ai: 'C:\\jeeltcraft\\ai_flows.exe', web3: 'C:\\jeeltcraft\\web3.exe', agents: 'C:\\jeeltcraft\\agents.exe', contact: 'C:\\jeeltcraft\\contact.exe' }; let town = null, turn = 0, entered = false;
const OLD = { eprivacy: 'it', 'eprivacy-en': 'en' }; // links already printed in the slides
// /ai, /web3, /agents and /contact are the same page with their own metadata; they open on their section.
const here = () => { const h = location.hash.slice(1) || root.dataset.start; if (h in OLD) return 'agents'; return h in TITLES ? h : null; };
async function route() {
  const id = here(), me = ++turn, page = $('#page'), wasOpen = !page.hidden; $$('#task nav a').forEach(a => a.hash === '#' + (id || 'home') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('#tag').hidden = true; $('#boot').hidden = entered || !!id || !town; if (id) entered = true;
  if (!id) { page.hidden = true; if (town) { town.start(); if (wasOpen) $('#task .home').focus({ preventScroll: true }); town.goTo(null, 900); } return; }
  if (town && !wasOpen) { town.start(); await town.goTo(id, 1000); if (me !== turn) return; }
  $$('[data-page]').forEach(a => a.hidden = a.dataset.page !== id); $('#path').textContent = TITLES[id]; page.hidden = false; $('#scroll').scrollTop = 0; page.focus({ preventScroll: true }); town?.stop();
  if (id === 'agents') { const l = OLD[location.hash.slice(1)]; if (l || !$('#deck').src) setLang(l || 'en'); }
  if (id === 'ai') { minis(); openGraph(gurl || withGraph[0].graph); if (id) chat.wake(); }
}
addEventListener('hashchange', route);
addEventListener('keydown', e => { if (e.key === 'Escape' && here()) location.hash = 'home'; });
const setMode = day => { root.dataset.mode = day ? 'day' : 'night'; $('#mode').setAttribute('aria-pressed', day); town?.setMode(day); town?.render(); store.set('jc-mode', day ? 'day' : 'night'); };
$('#mode').onclick = () => setMode(root.dataset.mode !== 'day');
const enter = s => { entered = true; $('#boot').hidden = true; if (s) sound(true); };
$('#enter').onclick = () => enter(true); $('#quiet').onclick = () => enter(false);
$('#boot').hidden = !!here(); setMode(store.get('jc-mode') === 'day'); if (here()) route();

const NAMES = { ai: 'AI flows', web3: 'Web3', agents: 'Agents', contact: 'Contact' }, SIZE = MODEL.size;
try {
  const { createScene } = await import('./scene.js');
  town = await createScene($('#town'), { reduced, onProgress: n => { $('.prog i').style.width = Math.min(100, n / SIZE * 100) + '%'; $('#bootmsg').textContent = `Loading the town, ${(n / 1048576).toFixed(1)} of ${(SIZE / 1048576).toFixed(1)} MB`; },
    onPick: id => { blip(); location.hash = id; },
    onHover: (h, e) => { const t = $('#tag'); t.hidden = !(h?.on === 'house'); if (h) { t.textContent = NAMES[h.id]; t.style.left = Math.min(e.clientX + 16, innerWidth - 150) + 'px'; t.style.top = Math.max(e.clientY - 46, 8) + 'px'; } } });
  town.setMode(root.dataset.mode === 'day'); $('#bootmsg').textContent = 'The town is ready'; $('#enter').disabled = $('#quiet').disabled = false; if (here()) town.render(); else town.start();
  const calm = setInterval(() => { if (entered || reduced) return clearInterval(calm); $('#wobble feTurbulence').setAttribute('seed', 1 + Math.floor(Math.random() * 9)); }, 260);
} catch (err) { console.error(err); town = null; entered = true; $('#boot').hidden = true; $('#town').hidden = true; $('#fallback').hidden = false; }
