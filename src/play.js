// The four playable teasers. One small engine, four different ways to play.
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const MODES = {
  side: { goal: 'Destroy the drones. You have three lives.', dir: 0, speed: 1, rate: 0.17, color: '#9be800', foe: '#ff3fd0' },
  climb: { goal: 'Climb the city. Shoot what comes down.', dir: 1, speed: 1.05, rate: 0.16, color: '#ff5ad8', foe: '#35e0ff' },
  forge: { goal: 'Collect the cores to forge a stronger shot.', dir: 0, speed: 0.82, rate: 0.24, color: '#52e3f2', foe: '#ff9a3d', cores: 1 },
  hunt: { goal: 'They hunt you. Hunt them first.', dir: 0, speed: 1.3, rate: 0.11, color: '#ff8a3d', foe: '#7df0ff', chase: 1 },
};
export function playGame(game) {
  const m = MODES[game.mode] || MODES.side, box = el('dialog', 'play'), c = el('canvas'), x = c.getContext('2d'), up = innerWidth < 700 && innerHeight > innerWidth, W = up ? 620 : 960, H = up ? 840 : 540, key = 'helynx-best-' + game.name; box.setAttribute('aria-label', game.name);
  const head = el('div', 'play-h'), shut = el('button', 'x'); shut.setAttribute('aria-label', 'Close game'); shut.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'; head.append(el('h2', '', game.name), shut); c.tabIndex = 0; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Arcade teaser game'); box.append(head, c, el('p', '', 'Browser teaser. Move with the arrow keys, WASD, mouse or finger. Your ship fires by itself.')); document.body.append(box);
  const dpr = Math.min(2, devicePixelRatio || 1); c.style.aspectRatio = W + '/' + H; c.width = W * dpr; c.height = H * dpr; let best = 0; try { best = +localStorage[key] || 0; } catch { /* storage off */ }
  const bg = new Image(); bg.src = game.image; const keys = {}; let raf = 0, last = 0, state = 'ready', s, over = 0; const flow = Array.from({ length: 46 }, () => [Math.random() * W, Math.random() * H, 0.4 + Math.random()]);
  const reset = () => { s = { x: m.dir ? W / 2 : 130, y: m.dir ? H - 90 : H / 2, tx: null, ty: null, lives: 3, score: 0, t: 0, shot: 0, spawn: 0.6, core: 5, power: 1, safe: 0, shake: 0, B: [], E: [], P: [], C: [] }; }; reset();
  const boom = (px, py, col, n = 14) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = 60 + Math.random() * 260; s.P.push([px, py, Math.cos(a) * v, Math.sin(a) * v, 0.5 + Math.random() * 0.4, col]); } };
  const step = dt => {
    s.t += dt; s.safe -= dt; s.shake = Math.max(0, s.shake - dt * 3); const v = 460 * dt, L = keys.arrowleft || keys.a, R = keys.arrowright || keys.d, U = keys.arrowup || keys.w, D = keys.arrowdown || keys.s;
    if (L || R || U || D) s.tx = null; s.x += ((R ? 1 : 0) - (L ? 1 : 0)) * v; s.y += ((D ? 1 : 0) - (U ? 1 : 0)) * v; if (s.tx != null) { const k = 1 - Math.exp(-dt * 11); s.x += (s.tx - s.x) * k; s.y += (s.ty - s.y) * k; }
    s.x = Math.min(m.dir ? W - 40 : W * 0.62, Math.max(40, s.x)); s.y = Math.min(H - 40, Math.max(m.dir ? H * 0.35 : 74, s.y));
    if ((s.shot -= dt) < 0) { s.shot = m.rate; for (let i = 0; i < s.power; i++) { const o = (i - (s.power - 1) / 2) * 20; s.B.push(m.dir ? [s.x + o, s.y - 34] : [s.x + 40, s.y + o]); } }
    const hard = 1 + Math.min(1.6, s.t / 55); if ((s.spawn -= dt) < 0) { s.spawn = (0.95 / hard) * (0.6 + Math.random() * 0.7); const big = Math.random() < 0.13, p = 60 + Math.random() * ((m.dir ? W : H) - 120); s.E.push({ x: m.dir ? p : W + 40, y: m.dir ? -40 : Math.max(80, p), r: big ? 36 : 21, hp: big ? 5 : 1, big, v: (big ? 95 : 150 + Math.random() * 120) * m.speed * hard, w: Math.random() * 6, a: 0 }); }
    if (m.cores && (s.core -= dt) < 0) { s.core = 7; s.C.push([W + 20, 90 + Math.random() * (H - 150)]); }
    s.B = s.B.filter(b => { if (m.dir) b[1] -= 900 * dt; else b[0] += 900 * dt; return b[0] < W + 30 && b[1] > -30; }); s.P = s.P.filter(p => { p[0] += p[2] * dt; p[1] += p[3] * dt; return (p[4] -= dt) > 0; });
    s.C = s.C.filter(q => { q[0] -= 170 * dt; if (Math.hypot(q[0] - s.x, q[1] - s.y) < 44) { s.power = Math.min(5, s.power + 1); s.score += 50; boom(q[0], q[1], m.color); return 0; } return q[0] > -30; });
    s.E = s.E.filter(e => {
      e.a += dt * 2; const wob = Math.sin(s.t * 2.4 + e.w) * 70 * dt; if (m.dir) { e.y += e.v * dt; e.x += wob; } else { e.x -= e.v * dt; e.y += wob; if (m.chase) e.y += Math.sign(s.y - e.y) * 62 * dt; }
      for (const b of s.B) if (!b.hit && Math.hypot(b[0] - e.x, b[1] - e.y) < e.r + 9) { b.hit = 1; if (--e.hp < 1) { s.score += e.big ? 60 : 10; boom(e.x, e.y, m.foe, e.big ? 34 : 14); return 0; } boom(b[0], b[1], '#fff', 3); }
      if (s.safe < 0 && Math.hypot(e.x - s.x, e.y - s.y) < e.r + 19) { s.lives--; s.safe = 1.6; s.shake = 1; s.power = Math.max(1, s.power - 1); boom(s.x, s.y, m.color, 30); if (s.lives < 1) { state = 'over'; over = s.t; if (s.score > best) { best = s.score; try { localStorage[key] = best; } catch { /* storage off */ } } } return 0; }
      return m.dir ? e.y < H + 50 : e.x > -50;
    }); s.B = s.B.filter(b => !b.hit);
  };
  const say = (t, y, px, col, w = 700) => { x.fillStyle = col; x.font = `${w} ${px}px Saira, sans-serif`; x.textAlign = 'center'; x.fillText(t, W / 2, y, W - 60); };
  const draw = dt => {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = '#04060b'; x.fillRect(0, 0, W, H); if (s.shake > 0) x.translate((Math.random() - 0.5) * 14 * s.shake, (Math.random() - 0.5) * 14 * s.shake);
    if (bg.complete && bg.naturalWidth) { const k = Math.max(W / bg.naturalWidth, H / bg.naturalHeight) * 1.06, o = Math.sin(performance.now() / 5000) * 12; x.globalAlpha = 0.34; x.drawImage(bg, (W - bg.naturalWidth * k) / 2 + o, (H - bg.naturalHeight * k) / 2, bg.naturalWidth * k, bg.naturalHeight * k); x.globalAlpha = 1; }
    for (const f of flow) { const q = f[2] * 420 * m.speed * dt; if (m.dir) { f[1] += q; if (f[1] > H) f[1] = -30; } else { f[0] -= q; if (f[0] < -40) f[0] = W; } x.fillStyle = f[2] > 1.1 ? m.color + '88' : '#ffffff40'; if (m.dir) x.fillRect(f[0], f[1], 2, 34 * f[2]); else x.fillRect(f[0], f[1], 34 * f[2], 2); }
    for (const b of s.B) { x.fillStyle = m.color; if (m.dir) x.fillRect(b[0] - 3, b[1] - 13, 6, 26); else x.fillRect(b[0] - 16, b[1] - 3, 32, 6); x.fillStyle = '#fff'; if (m.dir) x.fillRect(b[0] - 1.5, b[1] - 13, 3, 13); else x.fillRect(b[0], b[1] - 1.5, 16, 3); }
    for (const q of s.C) { x.save(); x.translate(q[0], q[1]); x.rotate(s.t * 2); x.strokeStyle = '#fff'; x.lineWidth = 3; x.strokeRect(-13, -13, 26, 26); x.fillStyle = m.color; x.fillRect(-7, -7, 14, 14); x.restore(); }
    for (const e of s.E) { x.save(); x.translate(e.x, e.y); x.rotate(e.a * (e.big ? 0.4 : 1)); x.beginPath(); const n = e.big ? 6 : 5; for (let i = 0; i < n; i++) x.lineTo(Math.cos(i / n * 6.283) * e.r, Math.sin(i / n * 6.283) * e.r); x.closePath(); x.fillStyle = '#59646f'; x.fill(); x.strokeStyle = '#dfe6ea'; x.lineWidth = 2.5; x.stroke(); x.beginPath(); x.arc(0, 0, e.r * 0.38, 0, 7); x.fillStyle = m.foe; x.fill(); x.restore(); }
    for (const p of s.P) { x.globalAlpha = Math.max(0, p[4] * 1.6); x.fillStyle = p[5]; x.fillRect(p[0] - 2.5, p[1] - 2.5, 5, 5); } x.globalAlpha = 1;
    if (state !== 'over' && !(s.safe > 0 && Math.sin(s.t * 40) > 0)) { x.save(); x.translate(s.x, s.y); if (m.dir) x.rotate(-Math.PI / 2); const f = 16 + Math.random() * 14; x.fillStyle = m.color; x.beginPath(); x.moveTo(-26, -7); x.lineTo(-26 - f, 0); x.lineTo(-26, 7); x.fill(); x.fillStyle = '#eef2f4'; x.beginPath(); x.moveTo(-28, -26); x.lineTo(-6, -26); x.lineTo(44, 0); x.lineTo(-22, 0); x.fill(); x.fillStyle = '#8d979f'; x.beginPath(); x.moveTo(-28, 26); x.lineTo(-6, 26); x.lineTo(44, 0); x.lineTo(-22, 0); x.fill(); x.fillStyle = m.color; x.beginPath(); x.moveTo(-14, -5); x.lineTo(18, -5); x.lineTo(8, 5); x.lineTo(-20, 5); x.fill(); x.restore(); }
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.font = '700 24px Saira, sans-serif'; x.textAlign = 'left'; x.fillStyle = '#fff'; x.fillText('Score ' + s.score, 26, 42); x.textAlign = 'right'; x.fillStyle = '#c7d0d4'; x.fillText('Best ' + Math.max(best, s.score), W - 26, 42);
    for (let i = 0; i < 3; i++) { x.fillStyle = i < s.lives ? m.color : '#ffffff2e'; x.beginPath(); const q = W / 2 - 44 + i * 30; x.moveTo(q + 8, 24); x.lineTo(q + 26, 24); x.lineTo(q + 18, 42); x.lineTo(q, 42); x.fill(); }
    if (state === 'ready') { say('Ready, pilot?', 238, 62, '#fff', 750); say(m.goal, 290, 26, '#dbe3e7', 550); say(up ? 'Tap to start' : 'Click, tap or press Enter to start', 346, 26, m.color); }
    if (state === 'over') { say('Good run', 238, 62, '#fff', 750); say(`You scored ${s.score}. Best ${best}.`, 290, 26, '#dbe3e7', 550); say(up ? 'Tap to play again' : 'Click, tap or press Enter to play again', 346, 26, m.color); }
  };
  const go = () => { if (state === 'play' || (state === 'over' && performance.now() - overAt < 700)) return; reset(); state = 'play'; }; let overAt = 0;
  const loop = now => { const dt = Math.min(0.034, (now - last) / 1000 || 0.016); last = now; if (state === 'play') { step(dt); if (state === 'over') overAt = now; } else s.P = s.P.filter(p => { p[0] += p[2] * dt; p[1] += p[3] * dt; return (p[4] -= dt) > 0; }); draw(dt); raf = requestAnimationFrame(loop); };
  const aim = e => { const b = c.getBoundingClientRect(); s.tx = (e.clientX - b.left) / b.width * W + (e.pointerType === 'touch' && !m.dir ? 70 : 0); s.ty = (e.clientY - b.top) / b.height * H - (e.pointerType === 'touch' && m.dir ? 70 : 0); };
  c.addEventListener('pointermove', aim); c.addEventListener('pointerdown', e => { e.preventDefault(); c.focus({ preventScroll: true }); c.setPointerCapture(e.pointerId); go(); aim(e); });
  const kd = e => { const k = e.key.toLowerCase(); if (k === 'enter' && document.activeElement !== shut) go(); if (/^(arrow|[wasd]$| $)/.test(k)) { if (document.activeElement !== shut || k !== ' ') e.preventDefault(); keys[k] = 1; } e.stopPropagation(); }, ku = e => { keys[e.key.toLowerCase()] = 0; };
  box.addEventListener('keydown', kd); box.addEventListener('keyup', ku); shut.addEventListener('click', () => box.close()); box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => { cancelAnimationFrame(raf); document.documentElement.style.overflow = ''; box.remove(); }); document.documentElement.style.overflow = 'hidden'; box.showModal(); c.focus({ preventScroll: true }); raf = requestAnimationFrame(loop); if (/[?&]still/.test(location.search)) window.helynxGame = { get s() { return s; }, get state() { return state; } };
}
