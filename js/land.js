// 應許之地：麥田、葡萄園、村子、果園、屋裡，還有分開兩邊的界線
import { Actor, DAY, P, R, S, bg, field, fire, glow, lampA, makeRain, onUpdate, plant, play, river, room, tween } from './kit.js';
import { step } from './telling.js';

export const HARVEST_SKY = { ...DAY, top: '#3f88cc', mid: '#b4d4dc', bot: '#fae8bc', fog: '#e4dcb8', key: '#ffeebc', hemiI: 1.3, keyI: 2.2 }, SPRING_SKY = { ...DAY, top: '#4a94d8', mid: '#bcdce0', bot: '#fdf0cc', fog: '#dce8cc' };
export function grassland(environment = {}, { place = 'canaan', flowers = 0.3, trees = [[-9, -5.6, 'olive'], [30, -5.4, 'fig'], [20, -7, 'olive']], ...rest } = {}) { S.place = place; field({ ...SPRING_SKY, ...environment }, { x0: -36, w: 112, hill: 0.7, n: 1000, fl: flowers, cr: 0.04, sun: null, ...rest }); if (trees.length) plant(trees); }
// 麥田：corner 是留在田角、不割的那幾叢
export function wheatField(environment = {}, { from = 2, to = 24, rows = 2, place = 'wheat', ripe = true } = {}) {
  S.place = place; field({ ...HARVEST_SKY, ...environment }, { x0: -36, w: 112, hill: 0.3, n: 620, fl: 0.12, cr: 0.1, sun: null }); plant([[-10, -5.6, 'olive'], [33, -5.8, 'fig']]); const stalks = [];
  if (ripe) for (let row = 0; row < rows; row++) for (let x = from, i = 0; x <= to; x += 2.3, i++) { const stalk = new Actor('wheat:' + (1 + (i + row) % 3), x + row * 0.7, -2.6 - row * 1.5, { sway: 0.06, scale: 0.88 }); stalk.row = row; stalks.push(stalk); }
  for (let x = from - 1; x <= to + 1; x += 2.7) new Actor('wheat:' + (1 + Math.round(x) % 3), x, -7.6, { sway: 0.05, scale: 0.8, shadow: false }); return stalks;
}
export const reap = stalk => { play('breath'); return tween(0.6, t => { stalk.u.uBirth.value = Math.max(0.001, 1 - t); }).then(() => { stalk.mesh.visible = false; const sheaf = new Actor('sheaf', stalk.p.x, stalk.p.z + 0.4, { scale: 0.8, birth: 0.001 }); bg(sheaf.birth(0.5)); return sheaf; }); };
export function vineyard(environment = {}, { place = 'vineland' } = {}) { S.place = place; field({ ...HARVEST_SKY, ...environment }, { x0: -36, w: 112, hill: 0.8, n: 700, fl: 0.12, cr: 0.02, sun: null }); plant([[-9, -5.6, 'olive'], [34, -5.6, 'fig']]); return [2.4, 9.4, 16.4, 23.4].map(x => new Actor('wallvine', x, -4, { scale: 0.96 })); }
export function village(environment = {}, { houses = [[-6, 3], [3.6, 1], [13, 4], [22, 6], [31, 2]], place = 'hebron' } = {}) { S.place = place; field({ ...DAY, ...environment }, { x0: -36, w: 112, hill: 0.6, n: 460, fl: 0.14, cr: 0, sun: null }); plant([[-1.4, -5.6, 'olive'], [18, -6, 'fig'], [8.6, 5.8, 'bush:2', 0.7]]); return houses.map(([x, kind]) => new Actor('house:' + kind, x, -5, { scale: 0.94 })); }
export const house = (environment = {}, options = {}) => room(environment, { door: -50, day: true, warmK: 30, lampsAt: [2, 12, 20], ...options });
export function shore(environment = {}, options = {}) { S.place = 'coast'; return river({ ...SPRING_SKY, ...environment }, { n: 300, sun: null, ...options }); }
export function wasteland(environment = {}, { place = 'nod' } = {}) { S.place = place; field({ ...DAY, top: '#4a4654', mid: '#8c7468', bot: '#c09878', fog: '#8c7464', hemi: '#d8c0b0', key: '#e8c8a8', hemiI: 0.95, keyI: 1.1, sat: 0.72, ...environment }, { x0: -36, w: 112, hill: 1, base: -0.1, gv: 0.24, n: 120, fl: 0, cr: 0, sun: null }); }

// 地上的一道光：界線
export function boundary(x, { z0 = -6, z1 = 5, color = '#ffe2a0' } = {}) { const edge = { k: 0, x }; onUpdate(dt => { for (let n = dt * 70 * edge.k; n > 0; n--) if (R() < n) P().emit({ x: edge.x + (R() - 0.5) * 0.12, y: 0.85, z: z0 + R() * (z1 - z0), vy: 0.7 + R() * 1.1, life: 1.7, size: 0.07, color, bright: 1.6 }); }); edge.to = (value, seconds = 1.2) => { const from = edge.k; play('rise'); return tween(seconds, t => { edge.k = from + (value - from) * t; }); }; return edge; }
// 日子往前走：天色在白天和夜裡之間輪替
export function campfire(x, z = 0.4, size = 0.9) { const flame = fire(x, z, 0.78, size, 1); new Actor('hearth', x, z - 0.02, { scale: 0.8, shadow: false }); glow(x, 2.4, z + 0.8, () => flame.k, { c: '#ffa850', dist: 14, k: 24, l: lampA }); return flame; }
// 時雨：雨幕落下來。to(1) 開始下，to(0) 停
export function rainfall() { const sheets = [makeRain(-3, { dens: 0.5, seed: 1 }), makeRain(3.4, { dens: 0.3, seed: 4, a: 0.4 })], shower = { k: 0 }; shower.to = (value, seconds = 2) => { const from = shower.k; return tween(seconds, t => { shower.k = from + (value - from) * t; sheets.forEach(sheet => { sheet.u.k.value = shower.k; }); }); }; return shower; }
// 會長大的莊稼：level 0 是剛發芽，1 是成熟
export function crops(from, to, step = 2.3, z = -2.6) { const stalks = []; for (let x = from, i = 0; x <= to; x += step, i++) { const stalk = new Actor('wheat:' + (1 + i % 3), x, z - (i % 2) * 1.4, { sway: 0.06, scale: 0.88 }); stalk.mesh.scale.set(0.3, 0.12, 1); stalks.push(stalk); } stalks.level = 0; stalks.grow = (level, seconds = 2) => { const start = stalks.level; return tween(seconds, t => { stalks.level = start + (level - start) * t; stalks.forEach(stalk => stalk.mesh.scale.set(0.35 + 0.65 * stalks.level, 0.12 + 0.88 * stalks.level, 1)); }); }; return stalks; }
