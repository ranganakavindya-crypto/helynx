import { createWorld } from './world.js';
import { PARTS } from './places.js';
import { $, $$, el, about, openProject, openGame, playGame } from './ui.js';
import { C, F, G, CITY as W } from './data.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, small = Math.min(innerWidth, innerHeight) < 700;
$('#yr').textContent = new Date().getFullYear();
if (!W.length) $('[data-id=work]').remove();
if (!G.length) { $('[data-id=games]').remove(); $('.links a[href="games.html"]').remove(); }

/* ---------- messages ---------- */
const say = $('.status'), why = $('#b-why'), kind = $('#b-kind'), send = $('#send'), wa = (C.whatsapp || '').replace(/\D/g, '');
const brief = () => { const v = id => $(id).value.trim(); if (!v('#b-why')) { say.textContent = 'Write one line about what you need, and your message is ready.'; why.focus(); return null; } return ['Hello Helynx,', kind.value && `I need: ${kind.value}`, v('#b-why'), v('#b-name') && `Name: ${v('#b-name')}`, v('#b-reach') && `Reach me at: ${v('#b-reach')}`].filter(Boolean).join('\n'); };
const action = (label, plain, fn) => { const b = el('button', plain ? 'btn plain' : 'btn', label); b.type = 'button'; b.addEventListener('click', () => { const t = brief(); if (t) fn(t); }); send.append(b); };
if (wa) action('Send on WhatsApp', 0, t => window.open(`https://wa.me/${wa}?text=${encodeURIComponent(t)}`, '_blank', 'noopener'));
if (C.email) action('Send by email', !!wa, t => { location.href = `mailto:${C.email}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(t)}`; say.textContent = `Your email app should open. If it doesn’t, write to ${C.email}.`; });
action('Copy message', !!(wa || C.email), async t => { try { await navigator.clipboard.writeText(t); say.textContent = 'Message copied.'; } catch { say.textContent = t; } });
if (!C.email && !wa && !C.phone) say.textContent = 'Our contact details will be listed here soon.';
$('#brief').addEventListener('submit', e => e.preventDefault());
const row = (t, x, h) => { if (!x) return; const d = el('div'), dd = el('dd'); if (h) { const a = el('a', '', x); a.href = h; dd.append(a); } else dd.textContent = x; d.append(el('dt', '', t), dd); $('#details').append(d); };
row('Phone', C.phone, 'tel:' + (C.phone || '').replace(/[^+\d]/g, '')); row('Email', C.email, 'mailto:' + C.email); row('Address', C.address); (C.social || []).forEach(s => row(s.label, s.url.replace(/^https?:\/\/(www\.)?/, ''), s.url));

/* ---------- world ---------- */
let world = null; const loader = $('#loader'), bar = $('#loader i'), flat = () => { world = null; loader.remove(); document.body.classList.add('flat', 'night'); }, store = (k, v) => { try { if (v == null) return sessionStorage[k]; sessionStorage[k] = v; } catch { /* private window */ } };
$('#stage').addEventListener('webglcontextlost', e => { e.preventDefault(); if (!world) return; const k = +store('hxLost') || 0; store('hxLost', k + 1); store('hxTier', 0); if (k < 2) location.reload(); else flat(); });
const boot = async () => {
  try {
    const w = await createWorld($('#stage'), { work: W, people: F, games: G.length, reduced, small, progress: p => { bar.style.transform = `scaleX(${p})`; } });
    // too heavy for this device: start again, lighter, before anyone sees it
    if (w.ms > 34 && w.tier > 0 && !/quality=/.test(location.search)) { store('hxTier', w.tier - 1); if (+store('hxTier') === w.tier - 1) { location.reload(); return new Promise(() => {}); } }
    world = w;
  } catch (e) { console.warn(e); flat(); }
};

/* ---------- project and game windows ---------- */
const box = $('#case'); let cur = 0; const busy = () => !!$('dialog[open]');
const ask = t => { if (!why.value) why.value = t; goTo('contact'); };
const openCase = i => { stopTour(); openProject(W[i], ask); };
if (W.length) $('#w-open').addEventListener('click', () => openCase(cur));
if (G.length) { const gb = $('#g-list'); G.forEach(g => { const b = el('button', '', g.name); b.type = 'button'; b.addEventListener('click', () => { stopTour(); openGame(g); }); gb.append(b); }); $('#g-play').addEventListener('click', () => { stopTour(); playGame(G[0]); }); }
{ const like = new URLSearchParams(location.search).get('like'); if (like === 'game') kind.value = 'Game development'; else if (like) why.value = `Something like your “${like.slice(0, 80)}”.`; }

/* ---------- build your own ---------- */
const plan = [], partsBox = $('#parts');
const showPlan = () => { if (world) world.lot.set(plan); $('#p-count').textContent = plan.length ? `${plan.length} ${plan.length === 1 ? 'floor' : 'floors'} high` : ''; };
PARTS.forEach(([n]) => { const b = el('button', '', n); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => { const i = plan.indexOf(n); if (i < 0) plan.push(n); else plan.splice(i, 1); b.setAttribute('aria-pressed', i < 0); showPlan(); stopTour(); }); partsBox.append(b); });
$('#plan').addEventListener('click', () => { if (!plan.length) { $('#p-count').textContent = 'Tap at least one part first.'; return; } why.value = `I need: ${plan.join(', ')}.` + ($('#size').value ? ` People who will use it: ${$('#size').value}.` : ''); goTo('contact'); });

/* ---------- founders ---------- */
const fl = $('#f-list'), setF = i => { if (world) world.crew.active = i; [...fl.children].forEach((x, k) => { x.classList.toggle('cur', k === i); x.firstChild.setAttribute('aria-expanded', k === i); }); }; let fAuto = true;
F.forEach((f, i) => { const li = el('li'), b = el('button'), d = el('span'); b.type = 'button'; if (f.photo) { const m = el('img'); m.src = f.photo; m.alt = ''; b.append(m); } d.append(el('b', '', f.name || f.role)); if (f.name) d.append(el('i', '', f.role)); d.append(el('em', '', f.about)); b.append(d); li.append(b); fl.append(li); const on = () => { fAuto = false; setF(i); }; b.addEventListener('click', on); b.addEventListener('focus', on); b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && on()); });

/* ---------- the timeline: scroll distance to place in the city ---------- */
const NAMES = { top: 'Start', software: 'Software', websites: 'Websites', automation: 'Automation', networks: 'IT and networks', cloud: 'Cloud and AI', games: 'Games', work: 'Our work', build: 'Build your own', process: 'How it works', founders: 'Who we are', contact: 'Talk to us' };
let marks = [], stops = [], groups = [];
const layout = () => {
  const vh = innerHeight; let y = 0; marks = stops.map((s, i) => { const same = i && stops[i - 1].id === s.id, go = !i ? 0 : same ? (s.id === 'process' ? 0.55 : 0.85) : s.id === 'contact' ? 1.5 : 1.25, hold = s.id === 'contact' ? 0 : s.id === 'process' ? 0.3 : same || s.id === 'work' ? 0.45 : s.id === 'top' ? 0.12 : 0.65; const a = y + go * vh, b = a + hold * vh; y = b; return [a, b]; });
  $('#track').style.height = y + 'px';
};
const toU = y => { for (let i = 0; i < marks.length; i++) { if (y <= marks[i][1]) { if (y >= marks[i][0]) return i; const p = marks[i - 1][1]; return i - 1 + ease(clamp((y - p) / (marks[i][0] - p))); } } return marks.length - 1; };
const yOf = i => (i === 0 ? 0 : i === marks.length - 1 ? marks[i][0] : (marks[i][0] + marks[i][1]) / 2);
let glide = 0;
const slide = (y, ms) => { cancelAnimationFrame(glide); const a = scrollY, t0 = performance.now(); if (reduced) { scrollTo(0, y); return; } const f = n => { const k = clamp((n - t0) / ms); scrollTo(0, a + (y - a) * (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2)); if (k < 1) glide = requestAnimationFrame(f); }; glide = requestAnimationFrame(f); };
const at = () => Math.round(toU(scrollY));
const goStop = (i, ms) => { i = clamp(i, 0, stops.length - 1); slide(yOf(i), ms || clamp(1500 + Math.abs(i - toU(scrollY)) * 650, 1500, 5200)); };
const goTo = id => { if (!world) { ($('#' + id) || $(`[data-id="${id}"]`) || document.body).scrollIntoView(); return; } const i = stops.findIndex(s => s.id === id); if (i >= 0) goStop(i); };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); stopTour(); goTo(a.getAttribute('href').slice(1)); });

/* ---------- tour ---------- */
let tour = 0; const tb = $('#tour');
const stopTour = () => { if (!tour) return; clearTimeout(tour); tour = 0; tb.setAttribute('aria-pressed', 'false'); tb.setAttribute('aria-label', 'Play the tour'); };
const legTour = () => { const i = Math.floor(toU(scrollY) + 0.02) + 1; if (i >= stops.length) return stopTour(); goStop(i, 3000); tour = setTimeout(i === stops.length - 1 ? stopTour : legTour, 3000 + (stops[i].id === 'process' ? 1700 : 3300)); };
const playTour = () => { if (at() >= stops.length - 1) scrollTo(0, 0); tb.setAttribute('aria-pressed', 'true'); tb.setAttribute('aria-label', 'Pause the tour'); tour = 1; legTour(); };
tb.addEventListener('click', () => { if (tour) { stopTour(); cancelAnimationFrame(glide); } else playTour(); }); $('#start').addEventListener('click', () => { if (world) playTour(); });
for (const n of ['wheel', 'touchmove']) addEventListener(n, () => { stopTour(); cancelAnimationFrame(glide); }, { passive: true });
$('#prev').addEventListener('click', () => { stopTour(); goStop(Math.ceil(toU(scrollY) - 0.02) - 1); }); $('#next').addEventListener('click', () => { stopTour(); goStop(Math.floor(toU(scrollY) + 0.02) + 1); });
addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || busy() || !world) return; if (e.key === 'ArrowRight') $('#next').click(); if (e.key === 'ArrowLeft') $('#prev').click(); if (/Page|Home|End|Arrow(Up|Down)|^ $/.test(e.key)) stopTour(); });
$('#light').addEventListener('click', () => { if (!world) return; const S = world.S; S.mode = S.mode ? null : S.day > 0.55 ? 'day' : 'night'; });

/* ---------- each frame ---------- */
const cards = $$('.hero,.card'), route = $('#route'), here = $('#here'), dock = $('.dock'); let shown = '', section = '';
const update = u => {
  const i = Math.round(u), s = stops[i], id = Math.abs(u - i) < (s.id === 'process' || s.id === 'work' ? 0.6 : 0.2) || (stops[i - 1] || {}).id === s.id && u < i ? s.id : '';
  if (id !== shown) { shown = id; cards.forEach(c => c.classList.toggle('on', c.dataset.id === id)); if (id === 'founders') fAuto = true; }
  if (s.id !== section) { section = s.id; here.textContent = NAMES[section]; const g = groups.indexOf(section); [...route.children].forEach((a, k) => { a.classList.toggle('cur', k === g); a.classList.toggle('past', k < g); if (k === g) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); }); }
  if (s.id === 'work') { $('[data-id=work]').classList.toggle('right', s.side < 0); const k = i - stops.findIndex(q => q.id === 'work'); if (k !== cur || !$('#w-name').textContent) { cur = k; $('#w-name').textContent = W[k].name; $('#w-about').textContent = about(W[k]); $('#w-count').textContent = `${k + 1} of ${W.length}`; } }
  if (s.id === 'process') { const k = i - stops.findIndex(q => q.id === 'process'); $$('#steps li').forEach((l, q) => l.classList.toggle('cur', q === k)); }
  document.body.classList.toggle('night', world.S.day > 0.6);
  dock.classList.toggle('away', scrollY > marks[marks.length - 1][0] + (innerWidth < 761 ? -4 : innerHeight * 0.12));
};
const start = async () => {
  await boot(); if (!world) return; stops = world.stops; groups = [...new Set(stops.map(s => s.id))];
  groups.forEach(g => { const a = el('a'); a.href = '#' + g; a.append(el('span', '', NAMES[g])); a.title = NAMES[g]; route.append(a); });
  cards.forEach(c => { const s = stops.find(q => q.id === c.dataset.id); if (s && s.side < 0) c.classList.add('right'); });
  window.helynxCity = { goTo, info: world.info, world, toU: () => toU(scrollY) };
  layout(); if (F.length) setF(0); showPlan();
  let iw = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - iw) > 1 || innerWidth > 760) { const u = at(); iw = innerWidth; layout(); if (u && scrollY < marks[marks.length - 1][0]) scrollTo(0, yOf(u)); } world.resize(); });
  const S = world.S; addEventListener('pointermove', e => { S.mx = (e.clientX / innerWidth) * 2 - 1; S.my = (e.clientY / innerHeight) * 2 - 1; if (e.pointerType === 'mouse') probe = e; }, { passive: true });
  let probe = null, down = null, u = toU(scrollY), last = performance.now(), fT = 0, skip = 0;
  // the buildings themselves can be clicked
  const free = t => t === document.documentElement || t === document.body || t.id === 'track' || t.tagName === 'MAIN';
  addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  addEventListener('click', e => { if (!free(e.target) || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return; const k = world.pick(e.clientX, e.clientY); if (k < 0) return; stopTour(); if (stops[k].id === 'games' && Math.abs(toU(scrollY) - k) < 0.3) return playGame(G[0]); if (stops[k].id === 'work' && Math.abs(toU(scrollY) - k) < 0.3) openCase(k - stops.findIndex(s => s.id === 'work')); else goStop(k); });
  const loop = now => {
    const dt = Math.min(0.1, (now - last) / 1000) || 0.016; last = now; const t = toU(scrollY), p = u; u = reduced ? t : u + (t - u) * (1 - Math.exp(-dt * 6)); if (Math.abs(t - u) < 0.0004) u = t;
    S.u = u; S.vu = (u - p) / dt; update(u);
    if (shown === 'founders' && fAuto && F.length && (fT += dt) > 2.6) { fT = 0; setF((world.crew.active + 1) % F.length); }
    if (probe && Math.abs(S.vu) < 0.05) { document.body.style.cursor = free(probe.target) && world.pick(probe.clientX, probe.clientY) >= 0 ? 'pointer' : ''; probe = null; }
    if (!world) return; const rest = busy() || scrollY > marks[marks.length - 1][0] + innerHeight * 0.4; if (!rest || (skip = (skip + 1) % 4) === 0) world.frame(now); requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop); loader.classList.add('gone'); setTimeout(() => loader.remove(), 900);
  const h = location.hash.slice(1); if (h && NAMES[h]) scrollTo(0, yOf(stops.findIndex(s => s.id === h)));
};
// signs are drawn with the page font, so wait for it (briefly)
Promise.race([document.fonts ? document.fonts.load('700 40px Saira') : 0, new Promise(r => setTimeout(r, 1500))]).then(start, start);
