// The places of Helynx City. Each returns { g: group, tick(t, dt, near) }, near = 0 far away, 1 arrived.
import { Mesh, Group, Shape, Vector2, Vector3, ExtrudeGeometry, CylinderGeometry, TorusGeometry, TubeGeometry, QuadraticBezierCurve3, SphereGeometry, ShaderMaterial, AdditiveBlending, MeshStandardMaterial, MeshBasicMaterial, EdgesGeometry, BoxGeometry, LineSegments, LineBasicMaterial, DoubleSide } from 'three';
import shapes from './shapes.json';
import { M, box, add, group, std, canvasTex, panel, sign, font, clamp, lerp, smooth, spring, LIME } from './kit.js';

const cyl = (r0, r1, h, m, x = 0, y = 0, z = 0, s = 24) => { const c = new Mesh(new CylinderGeometry(r0, r1, h, s), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; return c; };

/* ---------- the mark in chrome ---------- */
export function logo(scale, lit) {
  const g = new Group(), U = 1 / 300, steel = std(0xdfe3e5, 0.2, 1), pearl = std(0xffffff, 0.24, 0.7), eye = new MeshBasicMaterial({ color: 0xb4ff3a, toneMapped: false, fog: false });
  const all = [steel, pearl]; if (lit) all.forEach(m => { m.emissive.set(0xdfe8e4); m.emissiveIntensity = 0.95; m.fog = false; });
  const tail = pearl.clone(); if (lit) tail.fog = false;
  tail.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX=position.x;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vX;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat tl=1.-smoothstep(-.42,-.1,vX); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.8,0.),tl);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance=mix(totalEmissiveRadiance,vec3(.2,.5,0.),tl);');
  };
  for (const [k, pts] of Object.entries(shapes)) {
    const p = k[0] === 'p' && k.length === 2, r = k === 'ring';
    const e = new ExtrudeGeometry(new Shape(pts.map(([x, y]) => new Vector2((x - 765) * U, (484 - y) * U))), { depth: p ? 0.22 : 0.13, bevelThickness: 0.022, bevelSize: 0.012, bevelOffset: -0.009, bevelSegments: 2, curveSegments: 1 });
    e.translate(0, 0, p ? 0 : r ? 0.04 : 0.24); const m = new Mesh(e, k === 'body' ? tail : k === 'eye' ? eye : p || r ? steel : pearl); m.castShadow = !lit; g.add(m);
  }
  g.scale.setScalar(scale); return g;
}
export function gate() {
  const g = group(), s = 1.72;
  add(g, box(9.6, 6.6, 0.5, M.black, 0, 4.1, 0), box(10.6, 0.8, 2.6, M.white, 0, 0.4, 0.2), box(9.6, 0.07, 0.56, M.glow, 0, 0.84, 0));
  const l = logo(s); l.position.set(0, 4.15, 0.32); g.add(l);
  const f = std(0xffffff, 0.4, 0, { transparent: true });
  return { g, tick(t) { l.position.y = 4.15 + Math.sin(t * 1.4) * 0.03; } };
}

/* ---------- software: a tower that assembles itself floor by floor ---------- */
export function software() {
  const g = group(), fl = [], N = 9;
  g.add(box(8.4, 0.5, 8.4, M.white, 0, 0.25, 0), box(2.2, 13, 2.2, M.glass, 0, 6.5, 0));
  for (let i = 0; i < N; i++) {
    const f = group(0, 1.15 + i * 1.32, 0), w = 5.6 - (i % 3) * 0.55;
    add(f, box(w, 0.95, w, i % 4 === 2 ? M.dark : M.white), box(w + 0.25, 0.1, w + 0.25, i % 4 === 2 ? M.glow : M.silver, 0, 0.56, 0), box(w * 0.86, 0.42, w + 0.05, M.glass)); fl.push(f); g.add(f);
  }
  const names = ['Sales', 'Stock', 'Staff'], scr = names.map((n, i) => canvasTex(420, 280, (x, W, H, t) => {
    x.fillStyle = '#060909'; x.fillRect(0, 0, W, H); x.fillStyle = '#9be800'; x.fillRect(0, 0, W, 10); x.fillStyle = '#fff'; x.font = font(38); x.textAlign = 'left'; x.fillText(n, 26, 64);
    if (i === 0) for (let k = 0; k < 8; k++) { const h = 40 + 90 * Math.abs(Math.sin(k * 1.3 + t * 0.6)); x.fillStyle = k === 7 ? '#9be800' : '#59666a'; x.fillRect(26 + k * 46, H - 26 - h, 32, h); }
    if (i === 1) ['Chairs', 'Desks', 'Lamps'].forEach((q, k) => { const v = 0.35 + 0.5 * Math.abs(Math.sin(t * 0.4 + k * 1.7)); x.fillStyle = '#c8d0d2'; x.font = font(26, 500); x.fillText(q, 26, 116 + k * 54); x.fillStyle = '#2b3336'; x.fillRect(140, 97 + k * 54, 250, 20); x.fillStyle = v < 0.45 ? '#ff7a45' : '#9be800'; x.fillRect(140, 97 + k * 54, 250 * v, 20); });
    if (i === 2) for (let k = 0; k < 10; k++) { const on = (k * 7 + Math.floor(t * 0.7)) % 5; x.fillStyle = on ? '#9be800' : '#3a4447'; x.beginPath(); x.arc(56 + (k % 5) * 76, 130 + Math.floor(k / 5) * 78, 26, 0, 7); x.fill(); }
  }));
  const S = scr.map((s, i) => { const p = group(); add(p, box(4.05, 2.75, 0.14, M.black), panel(3.9, 2.6, s, 0, 0, 0.08)); g.add(p); return p; });
  const at = [[-3.6, 3.6, 4.1, 0.25], [3.3, 5.6, 4.0, -0.25], [-2.7, 8.0, 3.8, 0.2]]; let last = -1;
  return { g, tick(t, dt, near) {
    fl.forEach((f, i) => { const k = spring(clamp(near * 2.1 - i * 0.11)), d = i % 2 ? 1 : -1; f.position.x = (1 - k) * 9 * d; f.position.y = 1.15 + i * 1.32 + (1 - clamp(k)) * 1.5; f.scale.setScalar(Math.max(0.001, clamp(k * 1.4))); f.rotation.y = (1 - k) * 1.2 * d; });
    S.forEach((p, i) => { const k = smooth(0.62 + i * 0.1, 0.8 + i * 0.1, near), a = at[i]; p.position.set(a[0], a[1] + Math.sin(t * 1.1 + i * 2) * 0.12, a[2] * k); p.rotation.y = a[3]; p.scale.setScalar(Math.max(0.001, k)); });
    if (near > 0.3 && t - last > 0.12) { last = t; scr.forEach(s => s.redraw(t)); }
  } };
}

/* ---------- websites: a shop front that is a web page, with parcels leaving by drone ---------- */
export function website() {
  const g = group(), P = [
    ['#f3d9c9', '#c4472b', '#2b1510', 'Fresh from the oven', 'Bakery'], ['#0b3d3a', '#ff8a5b', '#eafaf4', 'Stay by the lake', 'Hotel'], ['#e9ecff', '#3346d3', '#10143a', 'Furniture that lasts', 'Furniture'],
  ];
  const page = (x, W, H, t, phone) => {
    const n = Math.floor(t / 3.2) % 3, f = (t / 3.2) % 1, draw = ([bg, ac, ink, h, nm], off) => {
      x.save(); x.translate(0, off); x.fillStyle = bg; x.fillRect(0, 0, W, H); const u = W / (phone ? 300 : 900);
      x.fillStyle = ink; x.textAlign = 'left'; x.font = font(30 * u); x.fillText(nm, 40 * u, (phone ? 96 : 116) * u);
      if (!phone) { x.font = font(20 * u, 500); x.fillText('Shop     About     Contact', 570 * u, 114 * u); }
      x.font = font((phone ? 42 : 76) * u, 750); let y = (phone ? 160 : 220) * u, line = ''; for (const w of h.split(' ')) { if (x.measureText(line + w).width > (phone ? 230 : 440) * u) { x.fillText(line, 40 * u, y); y += (phone ? 44 : 78) * u; line = ''; } line += w + ' '; } x.fillText(line, 40 * u, y);
      x.fillStyle = ac; x.fillRect(40 * u, y + 28 * u, 150 * u, 48 * u);
      if (phone) { x.fillRect(30 * u, y + 100 * u, 240 * u, 150 * u); } else { x.beginPath(); x.arc(700 * u, 300 * u, 135 * u, 0, 7); x.fill(); x.globalAlpha = 0.5; for (let i = 0; i < 4; i++) x.fillRect((40 + i * 212) * u, 478 * u, 186 * u, 130 * u); x.globalAlpha = 1; }
      x.restore();
    };
    draw(P[n], 0); if (f > 0.86) draw(P[(n + 1) % 3], H * (1 - smooth(0.86, 1, f)));
    if (phone) { x.fillStyle = '#000'; x.fillRect(W * 0.33, 0, W * 0.34, W * 0.07); } else { x.fillStyle = '#101415'; x.fillRect(0, 0, W, 52); ['#ff7a45', '#d6dcde', '#9be800'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(30 + i * 30, 26, 9, 0, 7); x.fill(); }); x.fillStyle = '#2c3436'; x.fillRect(130, 12, W - 170, 28); }
  };
  const a = canvasTex(900, 600, (x, W, H, t) => page(x, W, H, t)), b = canvasTex(300, 600, (x, W, H, t) => page(x, W, H, t + 1.1, 1));
  add(g, box(10.6, 0.4, 7, M.white, 0, 0.2, 0), box(9.4, 8, 4.4, M.white, 0, 4.2, -1.2), box(9.6, 0.3, 5, M.silver, 0, 8.3, -1.2), box(8.9, 6.05, 0.3, M.black, 0, 5.05, 1.12), panel(8.6, 5.75, a, 0, 5.05, 1.29));
  for (let i = 0; i < 9; i++) { const w = box(1.01, 0.12, 1.5, i % 2 ? M.white : M.lime, -4.04 + i * 1.01, 1.95, 1.7); w.rotation.x = 0.32; g.add(w); }
  add(g, box(8.6, 1.4, 0.1, M.glass, 0, 1.05, 1.05));
  const ph = group(5.2, 3.4, 3.1); add(ph, box(2.35, 4.6, 0.26, M.black), panel(2.12, 4.3, b, 0, 0, 0.14)); ph.rotation.y = -0.22; g.add(ph);
  const dr = [0, 1, 2, 3].map(i => { const d = group(); add(d, box(0.5, 0.42, 0.5, i % 2 ? M.lime : std(0xc49a6c, 0.8), 0, -0.4, 0), box(0.62, 0.12, 0.3, M.dark)); for (const s of [-1, 1]) for (const q of [-1, 1]) { const r = box(0.5, 0.025, 0.06, M.silver, s * 0.38, 0.1, q * 0.3); r.userData.r = 1; d.add(r); } g.add(d); return d; });
  let last = -1;
  return { g, tick(t, dt, near) {
    ph.position.y = 3.4 + Math.sin(t * 1.2) * 0.14; ph.rotation.y = -0.22 + Math.sin(t * 0.7) * 0.1;
    dr.forEach((d, i) => { const k = (t * 0.13 + i / 4) % 1; d.position.set(lerp(-3 + i * 1.6, -9 + i * 7, k), 1.3 + Math.sin(k * Math.PI * 0.6) * 10, 2.4 + k * 9); d.rotation.set(-0.15, k * 2, Math.sin(t * 2 + i) * 0.1); d.scale.setScalar(smooth(0, 0.08, k) * (1 - smooth(0.9, 1, k)) + 0.001); d.children.forEach(r => { if (r.userData.r) r.rotation.y = t * 30; }); });
    if (near > 0.3 && t - last > ((t / 3.2) % 1 > 0.84 ? 0.03 : 0.4)) { last = t; a.redraw(t); b.redraw(t); }
  } };
}

/* ---------- automation: robot arms finishing orders on a belt ---------- */
export function factory() {
  const g = group(), LEN = 11.4, V = 1.5, GAP = 2.4;
  add(g, box(13, 0.5, 8.4, M.white, 0, 0.25, 0), box(12.4, 0.06, 0.1, M.glow, 0, 0.53, 4.1), box(LEN, 0.5, 1.5, M.dark, 0, 1.15, 1), box(LEN, 0.12, 1.7, M.silver, 0, 0.92, 1));
  for (let i = 0; i < 4; i++) g.add(box(0.25, 0.7, 1.3, M.silver, -4.5 + i * 3, 0.6, 1));
  const rol = []; for (let i = 0; i < 24; i++) { const r = box(0.09, 0.06, 1.42, M.silver, 0, 1.41, 1); rol.push(r); g.add(r); }
  const arm = (x) => {
    const b = group(x, 0.5, -1.6), y = group(0, 0.75, 0), u = group(0, 0.25, 0), f = group(0, 2.3, 0), h = group(0, 2.0, 0);
    add(b, cyl(0.62, 0.78, 0.75, M.dark, 0, 0.37, 0), y); add(y, cyl(0.5, 0.55, 0.4, M.lime), u); add(u, box(0.5, 2.5, 0.5, M.white, 0, 1.15, 0), cyl(0.36, 0.36, 0.66, M.dark, 0, 2.3, 0), f); u.children[1].rotation.z = Math.PI / 2;
    add(f, box(0.36, 2.0, 0.36, M.lime, 0, 1, 0), h); add(h, box(0.5, 0.22, 0.5, M.dark), box(0.08, 0.36, 0.3, M.silver, -0.2, 0.25, 0), box(0.08, 0.36, 0.3, M.silver, 0.2, 0.25, 0)); g.add(b); return { y, u, f, h };
  };
  const A = [arm(-2.4), arm(2.4)], cards = std(0xb98f63, 0.85), bx = [];
  for (let i = 0; i < 5; i++) { const b = group(0, 1.9, 1); add(b, box(0.95, 0.8, 0.95, cards)); const lid = box(1.0, 0.16, 1.0, M.lime, 0, 0.44, 0), tag = box(0.5, 0.4, 0.02, M.white, 0, 0.02, 0.49); add(b, lid, tag); g.add(b); bx.push([b, lid, tag]); }
  const arch = group(0, 0.5, 1); add(arch, box(0.3, 2.9, 0.3, M.white, 0, 1.45, -1.05), box(0.3, 2.9, 0.3, M.white, 0, 1.45, 1.05), box(0.4, 0.35, 2.5, M.white, 0, 3, 0), box(0.06, 0.06, 1.8, M.glow, 0, 2.8, 0)); g.add(arch);
  const beam = new Mesh(new BoxGeometry(0.05, 1.9, 1.8), new MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0.3, blending: AdditiveBlending, depthWrite: false })); beam.position.set(0, 2.35, 1); g.add(beam);
  const board = canvasTex(520, 150, (x, W, H, n) => { x.fillStyle = '#060909'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.font = font(44, 600); x.textAlign = 'left'; x.fillText('Orders finished', 28, 94); x.fillStyle = '#9be800'; x.textAlign = 'right'; x.font = font(78); x.fillText(String(n), W - 28, 104); });
  add(g, box(5.4, 1.65, 0.16, M.black, 0, 6.2, -2.6), panel(5.2, 1.5, board, 0, 6.2, -2.51), box(0.16, 5.6, 0.16, M.silver, -2.2, 2.9, -2.7), box(0.16, 5.6, 0.16, M.silver, 2.2, 2.9, -2.7));
  let cnt = 0;
  return { g, tick(t) {
    const s = t * V;
    rol.forEach((r, i) => { r.position.x = ((i * LEN / 24 + s) % LEN) - LEN / 2; });
    bx.forEach(([b, lid, tag], i) => { const x = ((i * GAP + s) % (GAP * 5)) - GAP * 2.5; b.position.x = x; b.visible = Math.abs(x) < 5.6; lid.visible = x > -2.35; tag.visible = x > 2.45; });
    A.forEach((a, i) => { const tx = i ? 2.4 : -2.4, ph = (((s - tx - GAP * 2.5) % GAP) + GAP) % GAP / GAP, k = Math.max(smooth(0.72, 0.97, ph), 1 - smooth(0.03, 0.3, ph)); a.y.rotation.y = lerp(i ? -1.5 : 1.5, 0, k); a.u.rotation.x = lerp(-0.25, 0.32, k); a.f.rotation.x = lerp(1.25, 1.72, k); a.h.rotation.x = lerp(0.4, 1.05, k); });
    beam.material.opacity = 0.18 + 0.25 * Math.abs(Math.sin(t * 6)); const n = 120 + Math.floor(s / GAP) % 800; if (n !== cnt) board.redraw(cnt = n);
  } };
}

/* ---------- networks: a data tower sending light across the city ---------- */
const pulse = () => new ShaderMaterial({ uniforms: { t: { value: 0 }, o: { value: Math.random() }, a: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending, vertexShader: 'varying float u; void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float t,o,a; varying float u; void main(){float d=fract(t*.45+o-u); float g=smoothstep(.8,1.,1.-d); gl_FragColor=vec4(vec3(.5,1.,.05)*(.28+g*1.6)*a,1.);}' });
export function network() {
  const g = group(), rings = [], ps = [];
  add(g, box(10, 0.5, 8, M.white, 0, 0.25, 0), cyl(0.5, 1.5, 12, M.white, 0, 6.4, 0, 8), cyl(0.12, 0.3, 3.6, M.silver, 0, 14, 0, 8), new Mesh(new SphereGeometry(0.32, 16, 12), M.glow)); g.children[3].position.y = 15.8;
  for (let i = 0; i < 3; i++) { const r = new Mesh(new TorusGeometry(2.7 - i * 0.55, 0.13, 8, 48), i === 1 ? M.glow : M.silver); r.rotation.x = Math.PI / 2; const h = group(0, 5.4 + i * 2.5, 0); h.add(r); for (let k = 0; k < 3; k++) { const a = k * 2.094; h.add(box(0.7, 0.55, 0.7, M.dark, Math.cos(a) * (2.7 - i * 0.55), 0, Math.sin(a) * (2.7 - i * 0.55))); } g.add(h); rings.push(h); }
  const led = [], on = new MeshBasicMaterial({ color: LIME, toneMapped: false }), off = std(0x39433f, 0.6);
  for (let i = 0; i < 5; i++) { const r = group(-4 + i * 2, 0.5, 2.6); r.add(box(1.5, 3, 1.3, M.dark, 0, 1.5, 0)); for (let k = 0; k < 6; k++) { r.add(box(1.2, 0.05, 0.02, M.silver, 0, 0.45 + k * 0.45, 0.66)); for (let q = 0; q < 4; q++) { const l = box(0.11, 0.1, 0.03, off, -0.45 + q * 0.2, 0.62 + k * 0.4, 0.66); r.add(l); led.push(l); } } g.add(r); }
  for (let i = 0; i < 11; i++) { const a = i * 0.571 + 0.2, d = 15 + (i % 4) * 6, m = pulse(); g.add(new Mesh(new TubeGeometry(new QuadraticBezierCurve3(new Vector3(0, 15.8, 0), new Vector3(Math.cos(a) * d * 0.5, 21 + (i % 3) * 3, Math.sin(a) * d * 0.5), new Vector3(Math.cos(a) * d, 2 + (i % 5) * 1.6, Math.sin(a) * d)), 40, 0.045, 5), m)); ps.push(m); }
  let last = 0;
  return { g, tick(t, dt, near, past) { rings.forEach((r, i) => { r.rotation.y = t * (i % 2 ? -0.7 : 0.5); }); ps.forEach(m => { m.uniforms.t.value = t; m.uniforms.a.value = (0.35 + near * 0.65) * (1 - smooth(0.35, 0.8, past)); }); if (t - last > 0.14) { last = t; led.forEach(l => { if (Math.random() < 0.25) l.material = Math.random() < 0.6 ? on : off; }); } } };
}

/* ---------- a billboard for one project ---------- */
export function billboard(w, i) {
  const g = group(), t = canvasTex(1024, 640, (x, W, H) => { x.fillStyle = '#0b1011'; x.fillRect(0, 0, W, H); x.fillStyle = '#9be800'; x.font = font(72); x.textAlign = 'center'; x.fillText(w.name || 'Project', W / 2, H / 2 + 20, W - 80); });
  const src = (w.images || [])[0];
  if (src) { const m = new Image(); m.onload = () => { const c = document.createElement('canvas'); c.width = 1024; c.height = 640; const x = c.getContext('2d'), k = Math.max(1024 / m.width, 640 / m.height); x.drawImage(m, (1024 - m.width * k) / 2, Math.min(0, (640 - m.height * k) / 4), m.width * k, m.height * k); try { x.getImageData(0, 0, 1, 1); t.image.getContext('2d').drawImage(c, 0, 0); t.needsUpdate = true; } catch { /* opened from disk: keep the name card */ } }; m.src = src; }
  const f = group(0, 4.7, 0), s = sign(w.name || 'Project', 5.2, 0.8);
  add(f, box(8.3, 5.3, 0.35, M.black), panel(8, 5, t, 0, 0, 0.19), box(8.3, 0.1, 0.5, M.glow, 0, -2.7, 0), box(5.3, 0.9, 0.2, M.black, -1.4, 3.12, 0), panel(5.2, 0.8, s, -1.4, 3.12, 0.12));
  add(g, box(0.4, 2.4, 0.4, M.silver, -2.4, 1.2, -0.1), box(0.4, 2.4, 0.4, M.silver, 2.4, 1.2, -0.1), f);
  return { g, tick(t, dt, near, past) { g.children.forEach(c => { c.visible = past < 0.75; }); const k = spring(near * 1.3); f.rotation.x = (1 - clamp(k)) * -1.35; f.position.y = 4.7 - (1 - clamp(k)) * 1.8; } };
}

/* ---------- build your own ---------- */
export const PARTS = [['Website', 0xffffff], ['Online shop', 0xff8a5b], ['Stock and sales', 0x9be800], ['Customer records', 0x59b7c9], ['Staff and leave', 0xf2c744], ['Automation', 0x9be800], ['Reports', 0xffffff], ['Office network', 0x59b7c9], ['Computers', 0xd5dadc]];
export function lot() {
  const g = group(), F = PARTS.map(([n, c], i) => {
    const f = group(), w = 5.4 - (i % 3) * 0.3, tx = canvasTex(620, 120, (x, W, H) => { x.fillStyle = '#060909'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = font(66); x.fillText(n, W / 2, 84); });
    add(f, box(w, 1.2, w, std(c, 0.5)), box(w + 0.2, 0.12, w + 0.2, M.dark, 0, 0.66, 0)); for (const a of [0, 1, -1]) { const p = panel(w * 0.9, w * 0.174, tx); p.position.set(Math.sin(a * Math.PI / 2) * (w / 2 + 0.02), 0, Math.cos(a * Math.PI / 2) * (w / 2 + 0.02)); p.rotation.y = a * Math.PI / 2; f.add(p); } f.visible = false; g.add(f); return { f, k: 0, y: 0, on: false };
  });
  const wire = new LineSegments(new EdgesGeometry(new BoxGeometry(5.6, 7, 5.6)), new LineBasicMaterial({ color: LIME, transparent: true })); wire.position.y = 4;
  const roof = group(); add(roof, box(5, 0.25, 5, M.glow), cyl(0.06, 0.1, 2.2, M.silver, 1.5, 1.1, 1.5)); const crane = group(-5.2, 0, -3), jib = group(0, 14, 0); add(crane, box(0.5, 14, 0.5, M.lime, 0, 7, 0), jib); add(jib, box(10, 0.4, 0.4, M.lime, 3, 0, 0), box(1.4, 0.9, 0.9, M.dark, -2.2, 0, 0)); const rope = box(0.05, 1, 0.05, M.dark), hook = box(0.4, 0.3, 0.4, M.dark); jib.add(rope, hook);
  add(g, box(8, 0.5, 8, M.white, 0, 0.25, 0), box(7, 0.08, 7, M.dark, 0, 0.53, 0), wire, roof, crane);
  const set = list => { F.forEach((o, i) => { const at = list.indexOf(PARTS[i][0]); if (at >= 0) { o.y = 1.25 + at * 1.34; if (!o.on) { o.on = true; o.k = 0; o.cy = o.y; } } else o.on = false; }); st.n = list.length; };
  const st = { n: 0 }; let ry = 0.5;
  return { g, set, tick(t, dt) {
    F.forEach(o => { o.k = clamp(o.k + (o.on ? dt / 1.1 : -dt / 0.3)); o.f.visible = o.k > 0.01; o.cy = lerp(o.cy ?? o.y, o.y, 1 - Math.exp(-dt * 8)); const s = o.on ? spring(o.k) : o.k; o.f.position.y = o.cy + (o.on ? (1 - smooth(0, 0.38, o.k)) * 9 : 0); const q = o.on ? 1 : s; o.f.scale.set(q * (1 + (o.on ? Math.sin(clamp(o.k - 0.38, 0, 1) * 16) * 0.05 * (1 - o.k) : 0)), q, q); });
    const top = 1.25 + st.n * 1.34; ry = lerp(ry, top - 0.45, 1 - Math.exp(-dt * 3)); roof.position.y = ry; roof.visible = st.n > 0; wire.material.opacity = st.n ? 0 : 0.5 + Math.sin(t * 3) * 0.35; wire.visible = !st.n;
    jib.rotation.y = -0.6 + Math.sin(t * 0.35) * 0.35; const l = 2.5 + Math.sin(t * 0.6); rope.scale.y = l; rope.position.set(6.4, -l / 2, 0); hook.position.set(6.4, -l, 0);
  } };
}

/* ---------- a gate over the road, one per step ---------- */
export function arch(n, name) {
  const g = group(); const top = group(0, 6.1, 0);
  add(g, box(0.5, 6.2, 0.7, M.white, -4.4, 3.1, 0), box(0.5, 6.2, 0.7, M.white, 4.4, 3.1, 0), box(0.12, 6.2, 0.74, M.glow, -4.1, 3.1, 0), box(0.12, 6.2, 0.74, M.glow, 4.1, 3.1, 0), top);
  add(top, box(9.3, 1.9, 0.5, M.black), panel(9, 1.65, sign(`${n}  ${name}`, 9, 1.65), 0, 0, 0.27));
  return { g, tick(t, dt, near, past) { g.children.forEach(c => { c.visible = past < 0.6; }); g.scale.y = Math.max(0.001, smooth(0, 0.35, near)); top.position.y = 6.1 + (1 - spring(near * 1.2)) * 5; } };
}

/* ---------- founders: four towers ---------- */
export function founders(list) {
  const g = group(), T = list.map((f, i) => {
    const h = 6.5 + [1.5, 4, 2.6, 0][i % 4], x = (i - (list.length - 1) / 2) * 3.5, m = std(0xe9edec, 0.35, 0.1), q = group(x, 0, i % 2 ? -1 : 0.4);
    m.emissive.set(LIME); m.emissiveIntensity = 0; add(q, box(2.7, h, 2.7, m, 0, h / 2, 0)); for (let k = 1; k < h - 0.6; k += 0.85) q.add(box(2.4, 0.38, 2.76, M.glass, 0, k + 0.2, 0));
    const b = new Mesh(new CylinderGeometry(1.5, 0.5, 22, 20, 1, true), new ShaderMaterial({ uniforms: { a: { value: 0 } }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, vertexShader: 'varying float v; void main(){v=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float a; varying float v; void main(){gl_FragColor=vec4(vec3(.5,1.,.05)*pow(1.-v,1.6)*.5*a,1.);}' })); b.position.y = h + 11; q.add(b); q.add(cyl(0.75, 0.85, 0.3, M.dark, 0, h + 0.15, 0)); g.add(q); return { m, b, k: 0, q };
  });
  g.add(box(16, 0.5, 7, M.white, 0, 0.25, 0));
  return { g, active: 0, tick(t, dt) { T.forEach((o, i) => { o.k = lerp(o.k, this.active === i ? 1 : 0, 1 - Math.exp(-dt * 6)); o.m.emissiveIntensity = o.k * 0.75; o.b.material.uniforms.a.value = 0.12 + o.k * 0.9; o.q.scale.y = 1 + o.k * 0.09; }); } };
}
