// The guide: a robot lynx that gallops down the avenue ahead of the visitor.
import { Vector3, Mesh, CylinderGeometry, ConeGeometry, Group } from 'three';
import { ConvexGeometry } from 'three/examples/jsm/geometries/ConvexGeometry.js';
import { M, std, box, lerp, LIME, bake } from './kit.js';

const skin = std(0xd5dadc, 0.32, 0.75, { flatShading: true }), joint = std(0x1a1f21, 0.4, 0.5, { flatShading: true });
const hull = (pts, m = skin) => { const v = []; for (const [x, y, z] of pts) { v.push(new Vector3(x, y, z)); if (x) v.push(new Vector3(-x, y, z)); } const g = new Mesh(new ConvexGeometry(v), m); g.castShadow = true; return g; };
const rod = (r0, r1, l, m = skin) => { const g = new CylinderGeometry(r0, r1, l, 6); g.translate(0, -l / 2, 0); const o = new Mesh(g, m); o.castShadow = true; return o; };

export function makeLynx() {
  const root = new Group(), body = new Group(); root.add(body); body.position.y = 0.84;
  const front = new Group(), rear = new Group(); front.position.z = -0.05; rear.position.z = 0.05; body.add(front, rear);
  front.add(hull([[0.12, 0.2, -0.42], [0.21, 0.04, -0.48], [0.13, -0.3, -0.44], [0, -0.26, -0.6], [0, 0.18, -0.6], [0.15, 0.13, 0.1], [0.17, -0.02, 0.1], [0.11, -0.22, 0.1]]));
  rear.add(hull([[0.14, 0.13, -0.08], [0.16, -0.02, -0.08], [0.11, -0.21, -0.08], [0.15, 0.24, 0.42], [0.22, 0.04, 0.48], [0.1, -0.12, 0.46], [0, 0.16, 0.66], [0, 0, 0.64]]));
  front.add(box(0.05, 0.03, 0.5, M.glow, 0, 0.19, -0.18)); rear.add(box(0.05, 0.03, 0.42, M.glow, 0, 0.22, 0.24));
  const neck = new Group(); neck.position.set(0, 0.08, -0.5); front.add(neck);
  neck.add(hull([[0.14, 0.12, 0.1], [0.17, -0.14, 0.02], [0.13, 0.2, -0.14], [0.14, 0.02, -0.22]]));
  const head = new Group(); head.position.set(0, 0.2, -0.22); head.scale.setScalar(1.3); neck.add(head);
  head.add(hull([[0.12, 0.16, 0.08], [0.19, 0.03, 0.09], [0.25, -0.15, 0.03], [0.17, -0.17, -0.06], [0.12, -0.12, -0.14], [0.12, 0.13, -0.1], [0.075, 0.0, -0.165], [0.075, -0.1, -0.165]]));
  head.add(hull([[0.032, 0.01, -0.16], [0.024, -0.025, -0.185], [0, 0.012, -0.185]], joint));
  for (const s of [-1, 1]) {
    const e = new Mesh(new ConeGeometry(0.085, 0.16, 4), skin); e.position.set(s * 0.1, 0.21, 0.03); e.rotation.z = -s * 0.3; head.add(e);
    const t = new Mesh(new ConeGeometry(0.014, 0.13, 4), joint); t.position.set(s * 0.133, 0.31, 0.03); t.rotation.z = -s * 0.25; head.add(t);
    const y = box(0.075, 0.032, 0.03, M.glow, s * 0.1, 0.06, -0.14); y.rotation.set(0, -s * 0.5, s * 0.28); head.add(y);
  }
  const tail = new Group(); tail.position.set(0, 0.12, 0.6); rear.add(tail); const tr = rod(0.05, 0.035, 0.24), tp = rod(0.04, 0.02, 0.1, joint); tp.position.y = -0.24; tail.add(tr, tp);
  const leg = (par, x, z, hind) => {
    const a = new Group(), b = new Group(), c = new Group(); a.position.set(x, hind ? 0.02 : -0.05, z); par.add(a);
    a.add(rod(hind ? 0.18 : 0.14, 0.09, 0.38)); b.position.y = -0.38; a.add(b); b.add(rod(0.085, 0.065, 0.36)); const k = box(0.09, 0.07, 0.09, joint); b.add(k);
    c.position.y = -0.35; b.add(c); c.add(box(0.16, 0.08, 0.24, joint, 0, -0.005, -0.045)); return { a, b, c, hind };
  };
  const L = [leg(front, 0.15, -0.36), leg(front, -0.15, -0.36), leg(rear, 0.15, 0.4, 1), leg(rear, -0.15, 0.4, 1)];
  let ph = 0;
  // go: 0 standing, 1 full gallop
  const tick = (dt, t, go, look) => {
    ph += dt * lerp(0, 11.5, go);
    L.forEach((l, i) => {
      const p = ph + (l.hind ? 2.5 : 0) + (i % 2) * 0.55, s = Math.sin(p), c = Math.cos(p);
      const A = lerp(l.hind ? -0.3 : 0.12, s * 0.95 + (l.hind ? -0.05 : 0), go), B = lerp(l.hind ? 0.62 : -0.18, (l.hind ? 1 : -1) * (0.35 + Math.max(0, c) * 1.15), go);
      l.a.rotation.x = A; l.b.rotation.x = B; l.c.rotation.x = -(A + B) * lerp(1, 0.55, go);
    });
    const f = Math.sin(ph + 1.2) * go; front.rotation.x = f * 0.2; rear.rotation.x = -f * 0.24;
    body.position.y = 0.76 + Math.sin(ph * 1 + 0.6) * 0.1 * go + Math.sin(t * 2) * 0.008 + 0.06 * go; body.rotation.x = Math.sin(ph) * 0.09 * go;
    neck.rotation.x = lerp(0.1, -0.3, go) - f * 0.12; head.rotation.set(lerp(-0.05, 0.25, go) + look[1] * 0.25, look[0] * 0.7 * (1 - go * 0.8), 0);
    tail.rotation.x = lerp(-0.5, -1.7, go) + Math.sin(t * 3) * 0.12;
  };
  root.scale.setScalar(1.7);
  bake(root); return { root, tick };
}
