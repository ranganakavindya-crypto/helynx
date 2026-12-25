import { $, $$, el, about, tags, openProject, openGame, playGame } from './ui.js';
import { F, G, W } from './data.js';
$('#yr').textContent = new Date().getFullYear();
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ask = t => { location.href = 'index.html?like=' + encodeURIComponent(t) + '#contact'; };
const btn = (t, c, f) => { const b = el('button', c, t); b.type = 'button'; b.addEventListener('click', f); return b; };
if (!G.length) $$('a[href="games.html"]').forEach(a => a.remove());

/* green sparks falling past, drawn on one small canvas and only while the page is in view */
{ const c = $('#sparks'), x = c.getContext('2d'); let W0, H0, P = []; const size = () => { W0 = c.width = innerWidth; H0 = c.height = innerHeight; P = Array.from({ length: Math.min(46, Math.round(W0 / 26)) }, () => [Math.random() * W0, Math.random() * H0, 0.3 + Math.random() * 0.7]); };
  size(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w || innerWidth > 760) { w = innerWidth; size(); } }); let last = 0;
  const f = n => { const dt = Math.min(0.05, (n - last) / 1000); last = n; x.clearRect(0, 0, W0, H0); x.lineWidth = 1.6; for (const p of P) { p[1] += p[2] * 62 * dt; p[0] -= p[2] * 25 * dt; if (p[1] > H0 + 12) { p[1] = -12; p[0] = Math.random() * (W0 + 100); } x.strokeStyle = `rgba(180,255,60,${p[2] * 0.62})`; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(p[0] - 4 * p[2], p[1] + 10 * p[2]); x.stroke(); } if (!calm) requestAnimationFrame(f); }; requestAnimationFrame(f); }

/* cards lean towards the pointer */
const lean = (node, k = 7) => { if (calm || !matchMedia('(hover: hover)').matches) return; node.addEventListener('pointermove', e => { const b = node.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5; node.style.transform = `perspective(900px) rotateX(${-y * k}deg) rotateY(${x * k}deg)`; }); node.addEventListener('pointerleave', () => { node.style.transform = ''; }); };

/* projects */
const grid = $('#grid');
if (grid) {
  const all = [...W.map(w => ({ name: w.name, about: about(w), tags: w.tags && w.tags.length ? w.tags : [w.type].filter(Boolean), group: w.group || w.type || '', image: w.images[0], open: () => openProject(w, () => ask(w.name)) })), ...G.map(g => ({ name: g.name, about: g.about, tags: ['Game', ...(g.tags || []).slice(-1)], group: 'Game Dev', image: g.image, open: () => openGame(g) }))];
  const groups = ['All', ...new Set(['Web Apps', 'AI & Data', 'Cloud Systems', ...all.flatMap(p => p.group.split(',').map(s => s.trim())), 'Game Dev'].filter(g => g && all.some(p => p.group.split(',').map(s => s.trim()).includes(g))))];
  const cards = all.map((p, i) => { const a = el('article', 'pc'), b = btn(p.name, 'name', p.open), h = el('h2'); h.append(b); const f = el('div', 'pic'); if (p.image) { const m = el('img'); m.src = p.image; m.alt = ''; if (i > 5) m.loading = 'lazy'; f.append(m); } else f.append(el('b', '', p.name)); const d = el('div', 'ft'); d.append(tags(p.tags), el('span', 'go', 'View project')); a.append(f, h, el('p', '', p.about), d); a.style.viewTransitionName = 'p' + i; lean(a); return a; }); grid.append(...cards);
  const show = g => { cards.forEach((c, i) => { c.hidden = g !== 'All' && !all[i].group.split(',').map(s => s.trim()).includes(g); }); $$('#filters button').forEach(b => b.setAttribute('aria-pressed', b.textContent === g)); };
  groups.forEach(g => $('#filters').append(btn(g, '', () => { if (document.startViewTransition && !calm) document.startViewTransition(() => show(g)); else show(g); }))); show('All');
}

/* games */
const star = $('#star');
if (star && G.length) {
  const [a, ...rest] = G, art = el('img', 'art'); art.src = a.wide || a.image; art.alt = `${a.name} artwork`; const d = el('div', 'txt'), h = el('h1'); a.name.split(/(?<=:)\s*/).forEach(t => { const s = el('span', '', t); s.dataset.t = t; h.append(s, ' '); }); const r = el('div', 'row'); r.append(btn('Play now', 'btn big', () => playGame(a)), btn('View details', 'btn plain big', () => openGame(a))); d.append(h, el('p', '', a.about), r); star.append(art, d);
  if (!calm) star.addEventListener('pointermove', e => { art.style.translate = `${-(e.clientX / innerWidth - 0.5) * 18}px ${-(e.clientY / innerHeight - 0.5) * 10}px`; });
  rest.forEach(g => { const c = el('article', 'gc'), f = el('div', 'pic'), m = el('img'), r = el('div', 'row'); m.src = g.image; m.alt = `${g.name} artwork`; f.append(m, tags(g.tags)); r.append(btn('Play now', 'btn', () => playGame(g)), btn('View details', 'btn plain', () => openGame(g))); c.append(f, el('h3', '', g.name), el('p', '', g.about), r); lean(c, 5); $('#games').append(c); });
}

/* about */
const mark = $('#mark'); if (mark && !calm) addEventListener('pointermove', e => { mark.style.setProperty('--x', (e.clientX / innerWidth - 0.5).toFixed(3)); mark.style.setProperty('--y', (e.clientY / innerHeight - 0.5).toFixed(3)); }, { passive: true });
const ppl = $('#people'); if (ppl) { if (!F.length) $('#team').remove(); F.forEach(f => { const l = el('li'); if (f.photo) { const m = el('img'); m.src = f.photo; m.alt = ''; l.append(m); } l.append(el('h3', '', f.name || f.role)); if (f.name) l.append(el('i', '', f.role)); l.append(el('p', '', f.about)); ppl.append(l); }); }
