// 會幕的舞台：院子、聖所、至聖所、營地、營外。往右走就是往西，離至聖所越來越近
import { Actor, Beast, DAY, DUSK2, EVEN, GOLD, Glows, MORN, NIGHT2, P, R, S, age, begin, bg, bird, clamp, field, fire, fly, glint, glow, groundAt, input, lampA, lampB, later, lerp, look, makeTerrain, onUpdate, people, plant, play, room, spots, stars, tally, trail, tween, tweenEnv, view, warm } from './kit.js';
import { CLOSE, HIGH, WIDE } from './telling.js';
import { pillar } from './signs.js';

// ── 天色 ──
const BLUE_SKY = { ...DAY, top: '#2a78cc', mid: '#7cb8e0', bot: '#e4e4d4', fog: '#cdd8d4', hemi: '#eef4ff', key: '#fff2d4', ground: '#8a7058', hemiI: 1.35, keyI: 2.3 };
export const MORNING = { ...MORN, top: '#5a86cc', mid: '#e8c0b4', bot: '#ffdcb4', fog: '#e4c8b8', hemiI: 1.25, keyI: 1.9 }, NOON = BLUE_SKY, AFTERNOON = { ...GOLD, top: '#4a80b8' }, SUNSET = { ...EVEN, hemiI: 1.05, keyI: 1.35 }, TWILIGHT = { ...DUSK2, hemiI: 1.02, keyI: 1.05 }, NIGHT_COURT = { ...NIGHT2, hemiI: 0.92, keyI: 0.85, stars: 1.2 };
export const OVERCAST = { ...DAY, top: '#6c7c94', mid: '#a4acb4', bot: '#d4ccc0', fog: '#b4b4b0', hemi: '#dce4f0', key: '#e8e4dc', ground: '#6c6058', hemiI: 1.15, keyI: 1.1, sat: 0.82 }, DAYBREAK = { ...MORN, top: '#26356c', mid: '#8c6c94', bot: '#ffb088', fog: '#8c7088', hemi: '#d8c8e8', key: '#ffc8a0', hemiI: 0.98, keyI: 1.15, stars: 0.4 };
export const ALTAR = 8, LAVER = 15.6, TENT = 26, GATE = -7;

// ── 院子 ──
export function courtyard(environment = {}, { flame = 0.6, gate = 'open', tent = '', cloud = 0.55, heat = 0, side = 'land' } = {}) {
  S.place = 'court' + side; // land 背後是西奈山、camp 背後是營、desert 背後是曠野
  field({ ...environment }, { x0: -36, w: 112, z0: -30, d: 62, hill: 0, base: 0.08, gv: 0.32, n: 0, sun: null, sky: 6 }); const ground = groundAt(8, 0);
  for (let i = 0; i < 9; i++) { const x = -31 + i * 9.95; if (Math.abs(x - GATE) > 7) new Actor('linenwall', x, -8.8, { sink: 0.02 }); } new Actor('linenwall', GATE - 7.9, -8.8, { sink: 0.02 }); new Actor('linenwall', GATE + 7.9, -8.8, { sink: 0.02 });
  if (side === 'camp') for (let row = 0; row < 3; row++) for (let i = 0; i < 11; i++) { const x = -34 + i * 7.6 + (row % 2) * 3.6; if (Math.abs(x - TENT) > 6 + row) new Actor('tent:' + (1 + (i * 2 + row) % 3), x, -12.4 - row * 4, { scale: 0.92 - row * 0.12, shadow: false }); }
  if (side === 'desert') plant([[-14, -11.6, 'olive', 0.8], [2, -13.4, 'fig', 0.8], [15, -12.2, 'olive', 0.9], [38, -12.4, 'olive']]);
  const entrance = new Actor('courtgate' + (gate ? ':' + gate : ''), GATE, -8.7, { sink: 0.02 }), tabernacle = new Actor('tabernacle' + (tent ? ':' + tent : ''), TENT, -6.6, { sink: 0.02 }), column = pillar(TENT, -9.4, { width: 5, height: 19, y: 5.4, heat }); bg(column.to(cloud, 0.05));
  const altar = altarFire(ALTAR, -2.9, ground, flame), basin = new Actor('laver', LAVER, -2.9, { sink: 0.02 });
  const court = { ground, entrance, tabernacle, column, altar, basin, open() { play('breath'); tabernacle.setArt('tabernacle:open'); }, close() { tabernacle.setArt('tabernacle'); }, doorGlow: 0 };
  glow(TENT, ground + 3, -3.6, () => court.doorGlow, { c: '#ffd890', dist: 18, k: 18, l: lampA }); court.shine = (value, seconds = 2) => { const from = court.doorGlow; return tween(seconds, t => court.doorGlow = lerp(from, value, t)); };
  return court;
}
// 銅祭壇和壇上的火
export function altarFire(x, z, ground, level = 0.6) {
  const body = new Actor('bronzealtar', x, z, { sink: 0.02 }), top = ground + 2.4, flames = [[0, 1.5], [-1.1, 1.05], [1.05, 1.1], [-0.5, 0.9], [0.6, 0.85]].map(([dx, size], index) => fire(x + dx, z + (index % 2 ? 0.06 : 0.02), top, size, 0)), altar = { x, z, top, body, level: 0, sweet: 0, p: body.p };
  const apply = () => flames.forEach((flame, index) => { flame.k = clamp(altar.level * 1.25 - index * 0.1); }); altar.level = level; apply();
  altar.burn = (value, seconds = 1.4) => { const from = altar.level; if (value > from) play('fire'); return tween(seconds, t => { altar.level = lerp(from, value, t); apply(); }); };
  altar.fragrance = (seconds = 5, strength = 1) => bg(tween(seconds, t => { altar.sweet = strength * Math.min(1, t * 6, (1 - t) * 4); }));
  altar.mark = () => [-2.05, -1, 1, 2.05].forEach((dx, index) => later(index * 0.16, () => { glint(x + dx, top + 0.5, z + 0.2, '#ff9a7c', 8); play('star'); }));
  glow(x, top + 1, z + 2.4, () => altar.level, { c: '#ffa850', dist: 14, k: 17, l: lampB });
  onUpdate(dt => { if (R() < dt * 42 * altar.sweet) P().emit({ x: x + (R() - 0.5) * 2.2, y: top + 0.8, z: z + 0.1, vx: 0.12, vy: 1.3 + R() * 0.8, life: 6, size: 0.06 + R() * 0.07, color: ['#ffe9c0', '#f0d0a0', '#fff6e0'][R() * 3 | 0], bright: 1, solid: 0.45, sw: 0.7 }); });
  return altar;
}
// 供物獻上：在光裡化作馨香的煙，不畫宰殺
export function offerUp(altar, thing, { seconds = 1.5, sound = 'low', view = 0 } = {}) {
  const actor = thing.a || thing; thing.stop = true; if (thing.to) thing.to = null; play(sound); glint(actor.p.x, actor.p.y + 0.9, actor.p.z + 0.2, '#ffe9c0', 22);
  bg(tween(seconds, t => { actor.u.uBirth.value = Math.max(0.001, 1 - t); }).then(() => { actor.mesh.visible = false; })); bg(altar.burn(1, seconds)); altar.fragrance(6); if (input.lock) look(altar.x + view, WIDE, { ...HIGH, turn: 'up', d: 2 });
}
export const toAltar = (altar, art, from, { scale = 0.8, y = 1.4 } = {}) => { const thing = new Actor(art, from.x, from.z + 0.1, { y: (from.y ?? altar.top - 2.4) + y, shadow: false, scale }); return fly(thing, () => [altar.x + (R() - 0.5), altar.top + 0.2, altar.z + 0.2], 1, 1.4).then(() => { thing.remove(); altar.burn(1, 0.6); altar.fragrance(4); }); };
// 牲畜走到壇前，主人按手在牠頭上
export const approach = async (beast, owner, x = ALTAR - 3) => { beast.stop = true; owner?.stay(); if (input.lock) look(x + 0.6, CLOSE, { turn: 'side', d: 1.6 }); await beast.go(x, -0.5, false); if (owner) bg(layHands(owner, beast)); };
export const layHands = async (person, beast, side = -1) => { person.rest = ['side', side > 0]; await person.go(beast.p.x + side * 1.5, beast.p.z - 0.1); glint(beast.p.x - side * -0.7, beast.p.y + 1.6, beast.p.z + 0.2, '#ffe9b0', 12); play('chime'); };

// ── 帳幕裡面：金的牆板，織著基路伯的幔子蓋在上面 ──
function goldenRoom(environment, { from = -20, to = 40, bright = 1 } = {}) {
  begin({ ...NIGHT2, top: '#120a14', mid: '#24141c', bot: '#3a2418', fog: '#2a1a14', hemi: '#ffdca8', ground: '#6a4420', key: '#ffe0a0', hemiI: 0.78 * bright, keyI: 0.72 * bright, stars: 0, refl: 0, spark: 0.2, fogN: 34, fogF: 130, vig: 0.62, dof: 0.2, ...environment }, { pitch: 9, up: 2.3, half: 5.4 }, true); warm('goldwall', 'goldceiling');
  makeTerrain({ x0: from, w: to - from, z0: -7, d: 36, h: () => 0.75, green: 0, sandTo: 2 }); for (let x = from + 4; x < to; x += 11.94) { new Actor('goldwall', x, -5, { y: 0.7, sink: 0, shadow: false }); for (let j = 1; j < 4; j++) new Actor('goldceiling', x, -5.02, { y: 0.7 + j * 5.94, sink: 0, shadow: false }); }
}
export const LAMPSTAND = 5, TABLE = 11.4, INCENSE = 17.4, VEIL = 24;
export function holyPlace(environment = {}, { lamps = 7, loaves = 12, incense = true, burning = 0.5 } = {}) {
  goldenRoom(environment); const room = { lit: lamps, smoke: burning };
  room.lampstand = new Actor('menorah:' + lamps, LAMPSTAND, -3.2, { sink: 0.02 }); room.table = new Actor(`showtable:${loaves}${incense ? ':incense' : ''}`, TABLE, -3, { sink: 0.02, scale: 1.05 }); room.incense = new Actor('incensealtar', INCENSE, -2.8, { sink: 0.02, scale: 1.08 }); room.veil = new Actor('veil', VEIL, -4.5, { sink: 0.02 }); new Actor('veil:open', -9, -4.6, { sink: 0.02 });
  room.light = count => { room.lit = count; room.lampstand.setArt('menorah:' + count); }; room.setLoaves = (count, withIncense) => room.table.setArt(`showtable:${count}${withIncense ? ':incense' : ''}`);
  glow(LAMPSTAND + 1, 5, 0.6, () => 0.25 + room.lit / 9, { c: '#ffc46c', dist: 26, k: 34 }); glow(INCENSE, 3.8, 0, () => room.smoke, { c: '#ff9a50', dist: 12, k: 12, l: lampA });
  onUpdate(dt => { if (R() < dt * 26 * room.smoke) P().emit({ x: INCENSE + (R() - 0.5) * 0.8, y: 3.9, z: -2.7, vx: 0.1, vy: 0.9 + R() * 0.6, life: 5, size: 0.07 + R() * 0.05, color: R() < 0.5 ? '#f0e4d0' : '#d8c8b4', bright: 0.85, solid: 0.5, sw: 0.8 }); });
  return room;
}
export function mostHolyPlace(environment = {}, { cloud = 0 } = {}) {
  goldenRoom({ hemiI: 0.6, keyI: 0.5, ...environment }); const room = { cloud, glory: 0.6 }; new Actor('veil:open', -1, -4.5, { sink: 0.02 }); room.ark = new Actor('covenantark', 11, -3, { sink: 0.02, scale: 1.2 });
  glow(11, 5.4, -0.6, () => room.glory, { c: '#fff0c0', dist: 20, k: 20 }); room.to = (glory, thick, seconds = 2) => { const a = room.glory, b = room.cloud; return tween(seconds, t => { room.glory = lerp(a, glory, t); room.cloud = lerp(b, thick, t); }); };
  onUpdate(dt => { for (let n = dt * 64 * room.cloud; n > 0; n--) if (R() < n) P().emit({ x: 11 + (R() - 0.5) * 9, y: 1.4 + R() * 4.6, z: -2.6 + R() * 1.6, vx: (R() - 0.5) * 0.3, vy: 0.25 + R() * 0.3, life: 4.5, size: 0.12 + R() * 0.13, color: ['#a89878', '#8c7c64', '#c0b090'][R() * 3 | 0], bright: 0.42, solid: 0.42, sw: 0.5 }); if (R() < dt * 14 * room.glory) P().emit({ x: 11 + (R() - 0.5) * 3, y: 4 + R() * 2.4, z: -2.6, vy: -0.1, life: 3, size: 0.05, color: '#fff4c8', bright: 1.7, sw: 0.4 }); });
  return room;
}

// ── 營：帳棚圍著帳幕，雲柱停在上面 ──
export function camp(environment = {}, { heat = 0, cloud = 0.6, tents = [[-9, 1], [0, 2], [9.4, 3], [18.4, 1], [27.4, 2]], distance = -19 } = {}) {
  S.place = 'sinaicamp'; field({ ...environment }, { x0: -36, w: 112, z0: -34, d: 68, hill: 0.3, base: 0.1, gv: 0.34, n: 260, fl: 0.04, cr: 0, sun: null, sky: 6 });
  for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) { const x = -28 + i * 8.6 + (row % 2) * 4; if (Math.abs(x - 13) > 8 || row === 0) new Actor('tent:' + (1 + (i + row) % 3), x, -13 - row * 4.4, { scale: 0.62 - row * 0.08, shadow: false }); }
  const home = tents.map(([x, kind]) => new Actor('tent:' + kind, x, -5, { scale: 0.96 })); new Actor('tabside', 13, distance - 2, { scale: 1.15, shadow: false }); const column = pillar(15, distance - 2.4, { width: 3.6, height: 17, y: 2.6, heat }); bg(column.to(cloud, 0.05)); return { tents: home, column };
}
// 營外：倒灰的地方，營在遠遠的左邊
export function outsideCamp(environment = {}, { ashes = 14, lonely = null, cloud = 0.45, heat = 0 } = {}) {
  S.place = 'horeb'; field({ ...environment }, { x0: -36, w: 104, hill: 1.4, base: 0.02, gv: 0.3, n: 130, fl: 0.02, cr: 0, sun: null, sky: 5 }); for (let i = 0; i < 7; i++) new Actor('tent:' + (1 + i % 3), -16 + i * 3.4, -15 - (i % 3) * 2, { scale: 0.42, shadow: false }); const column = pillar(-5, -20, { width: 2.4, height: 12, y: 2, heat }); bg(column.to(cloud, 0.05));
  plant([[-10, -5.4, 'rock:2', 0.8], [22.6, -5.2, 'rock:3', 1], [30, -5.6, 'olive'], [28, 5.7, 'bush:2', 0.7]]); const place = { column }; if (ashes !== null) place.ashes = new Actor('ashpile', ashes, -1.8, { scale: 1.2 }); if (lonely !== null) place.tent = new Actor('tent:3', lonely, -4, { scale: 0.86 }); return place;
}

// ── 人物 ──
export const moses = (x, z = -1) => people([['moses', x, z, 'dim']], { sp: 2.4 })[0];
export const highPriest = (x, z = -1.2, clothing = 'full') => people([clothing === 'full' ? ['aaronpriest', x, z, 'robeblue'] : clothing === 'linen' ? ['aaronlinen', x, z, 'light'] : ['aaron', x, z, 'sky']], { sp: 2.4 })[0];
export const priests = (...spots) => people(spots.map(([x, z = -1.4], index) => [['eleazar', 'ithamar', 'priest', 'priestb', 'priesty'][index % 5], x, z, 'light']), { sp: 2.6 });
export const sons = (x, z = -1.5, names = ['nadab', 'abihu', 'eleazar', 'ithamar']) => people(names.map((name, index) => [name, x + index * 1.15, z - (index % 2) * 0.35, 'light']), { sp: 2.4 });
export const starrySky = (centre = 10, count = 160) => { const lights = new Glows(count + 10); stars(lights, count, centre, 60, { y: 8, h: 18, z: -20, d: 20 }); return lights; };
export const doves = (x, z = 0.6, scale = 0.9) => new Actor('dovecage', x, z, { scale });
export { Beast };
// 主人牽著牲畜，祭司站在壇的另一邊
export function bringers(kind, owner = ['man', 'ochre'], { x = -6, scale = 1, ministers = 2 } = {}) {
  const giver = people([[owner[0], x + 3.2, 0.1, owner[1], owner[2] || 1]], { sp: 3.4 })[0], beast = kind ? trail(new Beast(kind, x, 0.6, { sp: 3.8, s: scale }), -2.3, 0.6) : null, helpers = priests(...[[11.6, -1.2], [13, -1.7], [14.2, -1.3]].slice(0, ministers)); helpers.forEach(person => person.face('side', true)); giver.face('side'); giver.follow(1.4); return { giver, beast, helpers };
}
// 對著幔子、壇或人彈七次：每一次亮一點光
export const sevenTimes = (label, x, height, z) => { bg(tally(label, 0, 7, '次', 3.4)); for (let i = 0; i < 7; i++) later(i * 0.48, () => { glint(x - 2.4 + i * 0.8, height + (i % 2) * 0.7, z, '#ffb090', 10); play('star'); }); later(5.4, () => age()); };
// 搖祭：把供物在耶和華面前搖一搖
export const waveOffering = (load, seconds = 3.4) => { const home = load.dx, high = load.dy; play('breath'); return tween(seconds, t => { load.dx = home + Math.sin(t * Math.PI * 4) * 0.5; load.dy = high + Math.sin(t * Math.PI) * 0.5; }, t => t).then(() => { load.dx = home; load.dy = high; }); };
// 膏油倒下來
export const oilOn = (x, y, z, amount = 30) => { play('splash'); glint(x, y, z, '#ffd860', amount); P().burst(amount, (i, r) => ({ x: x + (r() - 0.5) * 0.5, y: y + 0.8, z, vy: -0.8, g: 1.8, life: 1.4, size: 0.05, color: '#ffe08a', bright: 1.6 })); };
// 等候的日子：白天和夜裡一格一格過去
export const passDays = (from, to, seconds = 3.4) => { let day = from; age('第', day || 1, '天'); return tween(seconds, t => { const now = Math.round(from + (to - from) * t); if (now !== day) { day = now; age('第', day, '天'); play('star'); bg(tweenEnv(day % 2 ? { ...NIGHT_COURT, hemiI: 1 } : { ...MORNING }, 0.4)); } }, t => t).then(() => { later(1, () => age()); }); };
// 放走一隻鳥：從手裡飛起來，越飛越遠
export const releaseBird = (x, y, z = 0.2, direction = 1) => { play('bird'); const bird = new Actor('sky:dove', x, z, { y, anim: true, fps: 12, shadow: false, scale: 1.1 }); bird.flip = direction < 0; glint(x, y, z, '#ffffff', 24); onUpdate(dt => bird.frame(dt)); return tween(5.4, t => { bird.p.set(x + direction * t * t * 13, y + t * 7.4 + Math.sin(t * 8) * 0.3, z - t * 9); }, t => t).then(() => bird.remove()); };
