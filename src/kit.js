import { BoxGeometry, CanvasTexture, SRGBColorSpace, Mesh, MeshStandardMaterial, MeshBasicMaterial, PlaneGeometry, Group } from 'three';
export const LIME = 0x9be800;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const spring = t => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.cos(t * 13) * Math.exp(-t * 5.5) * (1 - t));
export const std = (color, rough = 0.5, metal = 0, o = {}) => new MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...o });
export const M = {
  white: std(0xf3f5f4, 0.55), silver: std(0xb9c0c3, 0.3, 0.7), dark: std(0x15191b, 0.35, 0.3), black: std(0x050607, 0.12, 0.4),
  lime: std(LIME, 0.45, 0, { emissive: LIME, emissiveIntensity: 0.35 }), glow: new MeshBasicMaterial({ color: LIME, toneMapped: false }), glass: std(0x2b3a40, 0.08, 0.6, { emissive: 0xffc98a, emissiveIntensity: 0 }),
};
const unit = new BoxGeometry(1, 1, 1);
export const box = (w, h, d, m, x = 0, y = 0, z = 0) => { const b = new Mesh(unit, m); b.scale.set(w, h, d); b.position.set(x, y, z); b.castShadow = w * h * d > 0.12; b.receiveShadow = true; return b; };
export const add = (g, ...a) => { g.add(...a); return g; };
export const group = (x = 0, y = 0, z = 0) => { const g = new Group(); g.position.set(x, y, z); return g; };
export const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.redraw = (...a) => { draw(x, w, h, ...a); t.needsUpdate = true; }; t.redraw(0); return t;
};
export const panel = (w, h, tex, x = 0, y = 0, z = 0) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ map: tex, toneMapped: false })); m.position.set(x, y, z); return m; };
export const font = (px, w = 700) => `${w} ${px}px Saira, sans-serif`;
// a road sign: black on green, thin inner line
export const sign = (text, w, h) => canvasTex(Math.round(w * 110), Math.round(h * 110), (x, W, H) => {
  x.fillStyle = '#9be800'; x.fillRect(0, 0, W, H); x.strokeStyle = '#000'; x.lineWidth = H * 0.035; x.strokeRect(H * 0.08, H * 0.08, W - H * 0.16, H * 0.84);
  x.fillStyle = '#000'; x.textAlign = 'center'; x.textBaseline = 'middle'; let s = H * 0.52; x.font = font(s); while (x.measureText(text).width > W - H * 0.5 && s > 8) x.font = font(--s); x.fillText(text, W / 2, H * 0.53);
});
