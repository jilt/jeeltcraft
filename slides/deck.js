{
const $ = i => document.getElementById(i), deck = $('deck'), slides = [...document.querySelectorAll('.slide')]; let cur = 0, notes = false;
if (self !== top) document.documentElement.classList.add('framed');
const fit = () => { const h = innerHeight - 52, s = Math.min(innerWidth / 1600, h / 900); deck.style.transform = `translate(${(innerWidth - 1600 * s) / 2}px,${(h - 900 * s) / 2}px) scale(${s})`; };
const show = n => { cur = Math.max(0, Math.min(n, slides.length - 1)); slides.forEach((s, i) => { s.classList.toggle('active', i === cur); s.inert = i !== cur; s.querySelector('.notes')?.classList.toggle('visible', notes && i === cur); }); $('count').textContent = `${cur + 1} / ${slides.length}`; $('fill').style.width = (cur + 1) / slides.length * 100 + '%'; $('note').setAttribute('aria-pressed', notes); };
$('prev').onclick = () => show(cur - 1); $('next').onclick = () => show(cur + 1); $('note').onclick = () => { notes = !notes; show(cur); };
addEventListener('keydown', e => { if (e.key === 'ArrowRight' || (e.key === ' ' && !e.target.closest('button,a'))) { e.preventDefault(); show(cur + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); } else if (e.key.toLowerCase() === 'n') $('note').click(); });
deck.addEventListener('click', e => { if (!e.target.closest('a,button') && !String(getSelection())) show(cur + (e.clientX > innerWidth / 2 ? 1 : -1)); });
const ro = new ResizeObserver(fit); ro.observe(document.documentElement); fit(); show(0);
}
