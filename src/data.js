// Everything written in content.js, made ready for the pages.
import { art } from './art.js';
export const C = window.HELYNX || {}; export const F = C.founders || [];
export const G = C.games || [];
export const W = (C.work || []).map(w => ({ ...w, images: w.images && w.images.length ? w.images : w.art ? [art(w.art)] : [] }));
export const CITY = W.filter(w => w.city !== false).slice(0, 14);
