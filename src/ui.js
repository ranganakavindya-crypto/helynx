// Pieces shared by the city and the pages: the menu, the project window, the game window.
import { playGame } from './play.js';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export const lock = on => { document.documentElement.style.overflow = on ? 'hidden' : ''; };
export const about = w => (w.sample ? 'Sample design. ' : '') + (w.about || '');

const m = $('#menu'), nav = $('.links');
if (m && nav) {
  const set = on => { m.setAttribute('aria-expanded', on); nav.classList.toggle('open', on); };
  m.addEventListener('click', () => set(m.getAttribute('aria-expanded') !== 'true')); nav.addEventListener('click', () => set(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); m.focus(); } }); document.addEventListener('pointerdown', e => { if (!e.target.closest('.links,#menu')) set(false); });
}
const box = $('#case');
const tags = l => { const d = el('div', 'tags'); (l || []).forEach(t => d.append(el('span', '', t))); return d; };
export { tags };
if (box) { box.addEventListener('close', () => lock(false)); $('.close', box).addEventListener('click', () => box.close()); box.addEventListener('click', e => { if (e.target === box) box.close(); }); }
export const openProject = (w, ask) => {
  $('.shots', box).classList.toggle('short', /^data:image\/svg/.test(w.images[0] || ''));
  $('.shots', box).replaceChildren(...w.images.map((x, k) => { const i = el('img'); i.src = x; i.alt = `${w.name}, picture ${k + 1}`; return i; }));
  $('h3', box).textContent = w.name; $('.info p', box).textContent = about(w) + (w.more ? ' ' + w.more : ''); const o = $('.info .tags', box); if (o) o.remove(); $('.info p', box).after(tags(w.tags));
  const r = $('.info .row', box); r.replaceChildren(); if (w.url) { const a = el('a', 'btn', 'Visit the site'); a.href = w.url; a.target = '_blank'; a.rel = 'noopener'; r.append(a); }
  const c = el('button', w.url ? 'btn plain' : 'btn', 'Discuss a project like this'); c.type = 'button'; c.addEventListener('click', () => { box.close(); ask(`Something like your “${w.name}”.`); }); r.append(c);
  box.showModal(); box.scrollTop = 0; lock(true);
};
export const openGame = g => {
  $('.shots', box).classList.add('short');
  $('.shots', box).replaceChildren(Object.assign(el('img'), { src: g.image, alt: `${g.name} artwork` })); $('h3', box).textContent = g.name; $('.info p', box).textContent = g.more || g.about; const o = $('.info .tags', box); if (o) o.remove(); $('.info p', box).after(tags(g.tags));
  const p = el('button', 'btn', 'Play now'); p.type = 'button'; p.addEventListener('click', () => { box.close(); playGame(g); }); $('.info .row', box).replaceChildren(p); box.showModal(); box.scrollTop = 0; lock(true);
};
export { playGame };
