// Live chat with the Luminous Space (POST /v1/chat/completions, OpenAI-compatible, no key needed).
import { LUMINOUS as L } from './data.js';
const $ = s => document.querySelector(s);
const SKILLS = {
  General: 'You are Luminous, an Ethereum-focused assistant on jeeltcraft.com. Answer in plain words and keep it under 150 words.',
  Contracts: 'You are Luminous, an assistant for Solidity smart contracts. Give short, correct code and explain the key line. Keep it under 200 words.',
  Gas: 'You are Luminous, an assistant for Ethereum gas optimisation. Name the biggest saving first. Keep it under 150 words.',
  Security: 'You are Luminous, a smart-contract security assistant. List the risks in order of severity and one fix for each. Keep it under 200 words.',
};
export function initChat() {
  const log = $('#log'), form = $('#chat'), q = $('#q'), led = $('#led'), send = $('#send'), hist = []; let ctl = null, skill = 'General';
  const preview = /claudeusercontent|claude\.ai/.test(location.hostname + document.referrer);
  const say = (who, text, cls = '') => { const p = document.createElement('div'); p.className = 'msg ' + who + ' ' + cls; p.textContent = text; log.append(p); log.scrollTop = log.scrollHeight; return p; };
  const state = (s, t) => { led.dataset.s = s; led.textContent = t; };
  const down = () => preview ? 'This preview page is not allowed to call other sites. Once the site is on jeeltcraft.com, your message goes straight to the Space. You can talk to Luminous on Hugging Face now.' : 'Luminous did not answer. The Space may be asleep: open it on Hugging Face to wake it, then try again.';
  $('#skills').innerHTML = Object.keys(SKILLS).map(k => `<button type="button" class="chip" aria-pressed="${k === skill}">${k}</button>`).join('');
  $('#skills').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; skill = b.textContent; for (const c of $('#skills').children) c.setAttribute('aria-pressed', c === b); });
  $('#asks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { q.value = b.textContent; form.requestSubmit(); } });
  let checked = false;
  async function wake() {
    if (checked) return; checked = true; state('wait', 'Checking the Space');
    try { const r = await fetch(L.api + '/health', { signal: AbortSignal.timeout(15000) }); state(r.ok ? 'on' : 'wait', r.ok ? 'Online' : 'Waking up'); } catch { state('off', preview ? 'Offline in this preview' : 'Asleep or blocked'); }
  }
  form.addEventListener('submit', async e => {
    e.preventDefault(); if (ctl) return ctl.abort(); const text = q.value.trim(); if (!text) return q.focus();
    q.value = ''; say('me', text); hist.push({ role: 'user', content: text });
    const box = say('bot', 'Thinking', 'wait'), t0 = Date.now(), tick = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000); box.textContent = `Thinking, ${s} s` + (s > 12 ? '. Luminous runs on a free CPU, so answers can take a minute or more.' : ''); }, 1000);
    ctl = new AbortController(); send.textContent = 'Stop';
    try {
      const r = await fetch(L.api + '/v1/chat/completions', { method: 'POST', signal: ctl.signal, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'system', content: SKILLS[skill] }, ...hist.slice(-6)], max_tokens: L.maxTokens, temperature: L.temperature, stream: false }) });
      const j = await r.json(), a = j.choices?.[0]?.message?.content; if (!r.ok || !a) throw new Error('http ' + r.status);
      hist.push({ role: 'assistant', content: a }); box.classList.remove('wait'); clearInterval(tick); box.textContent = a.trim(); state('on', 'Online');
    } catch (err) {
      clearInterval(tick); hist.pop(); box.classList.remove('wait'); const stop = err.name === 'AbortError';
      box.textContent = stop ? 'Stopped.' : down();
      if (!stop) { q.value = text; state('off', 'No answer'); const a = document.createElement('a'); a.href = L.page; a.target = '_blank'; a.rel = 'noreferrer'; a.textContent = 'Open Luminous on Hugging Face'; box.append(document.createElement('br'), a); }
    } finally { ctl = null; send.textContent = 'Send'; log.scrollTop = log.scrollHeight; }
  });
  return { wake };
}
