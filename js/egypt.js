// 埃及的場景：法老的宮、做工的地方、以色列人的家
import { Actor, DAY, above, carry, field, hall, onUpdate, people, plant, play, room, stage, talk, work } from './kit.js';
import { moses } from './sanctuary.js';
import { nameTag } from './troupe.js';
import { giveStaff } from './signs.js';

// ── 天色 ──
export const PALACE_NIGHT = { hemi: '#a8b4dc', key: '#b8c8f0', hemiI: 0.72, keyI: 0.6, top: '#241c2c', mid: '#3c3040', bot: '#5c4848', fog: '#40343c' };
// 同一座宮殿，早晨、傍晚、夜裡的光不一樣
export const PALACE_MORNING = { hemi: '#dcecff', key: '#fff2d4', hemiI: 1.12, keyI: 0.9, top: '#5c88b0', mid: '#a8c0cc', bot: '#e0dcc4', fog: '#b0b8b0' };
export const PALACE_DUSK = { hemi: '#ffae88', key: '#ff8c58', hemiI: 0.86, keyI: 0.8, top: '#54304c', mid: '#a0504c', bot: '#e88c54', fog: '#8c4c44' };
export const WORK_DAY = { ...DAY, top: '#7c9cb8', mid: '#e8cc9c', bot: '#fcd8a0', fog: '#e4c898', key: '#ffe0a8' };
export const GREEN_DAY = { ...DAY, top: '#4c98d8', mid: '#dce0c0', bot: '#fff0bc', fog: '#e4e0b4' };
const COLUMNS = [-5.6, 3.4, 12.4, 21.4, 30];

// 法老的宮裡：法老坐在 x = 16
export function throneHall(environment = {}, options = {}) {
  const palace = hall(environment, { x1: 36, cols: COLUMNS, at: 15, ...options }); new Actor('throne', 16, -2.8, { scale: 1.06 });
  const pharaoh = people([['pharaoh', 16, -1.7, 'royal']], { sp: 2 })[0]; pharaoh.face('down'); return { palace, pharaoh, pharaohTag: talk('埃及王', above(pharaoh.p, 2.7)) };
}
// 積貨城的工地：牆在 x = 13 和 26，前面有泥坑和磚
export function buildingSite(environment = WORK_DAY, { stage = 1, ...options } = {}) {
  field({ ...environment }, { x0: -34, w: 110, hill: 0.2, n: 160, fl: 0, cr: 0, sun: [-0.12, 0.3], ...options }); plant([[-10, -5.6, 'olive'], [38, -5.6, 'olive'], [-15, 5.8, 'rock:1', 0.6], [34, 5.8, 'bush:1']]);
  const walls = [13, 25].map((x, index) => new Actor('storewall:' + (index ? Math.max(1, stage - 1) : stage), x, -4.6, { scale: 1.12 })); new Actor('mudpit', 4.4, -2.6, { scale: 1, shadow: false }); [[7.4, -3.2], [19, -3]].forEach(([x, z]) => new Actor('pile:raw', x, z, { scale: 0.8 }));
  return { walls, raise(level) { walls.forEach((wall, index) => wall.setArt('storewall:' + Math.max(1, level - index))); play('thud'); } };
}
// 做苦工的人：搬磚的來回走，和泥的彎著腰
export function labourers(count, startX, { spacing = 2.3, z = -1.4, garbs = ['ochre', 'clay', 'moss', 'dim', 'sky', 'ash'], range = 3.4 } = {}) {
  return people(Array.from({ length: count }, (_, index) => [['man', 'youth', 'elder', 'dan', 'gad', 'man'][index % 6], startX + index * spacing, z - (index % 3) * 0.7, garbs[index % garbs.length]]), { sp: 1.5 + (count % 3) * 0.1 }).map((worker, index) => {
    if (index % 3 === 1) { work(worker, 'glum', 2.4); worker.busy = false; return worker; }
    const load = carry('brick:raw', worker, 0.1, 1.62, { scale: 0.8, sink: 0 }), homeX = worker.p.x; let outward = index % 2 === 0; worker.busy = true;
    onUpdate(() => { load.mesh.visible = worker.a.mesh.visible; if (worker.busy && !worker.to) { outward = !outward; worker.rest = ['side', !outward]; worker.to = { x: homeX + (outward ? range : -range * 0.3), z: worker.p.z }; } }); worker.load = load; return worker;
  });
}
export const overseers = (positions, faceLeft = false) => people(positions.map(x => ['overseer', x, -1.9, 'linen']), { sp: 2 }).map(person => { person.rod = carry('staff', person, 0.42, 0.1, { scale: 0.72, sink: 0 }); person.face('side', faceLeft); return person; });
// 以色列人的家：泥磚屋，有燈
export const humbleRoom = (environment = {}, options = {}) => { const home = room({ hemiI: 0.7, keyI: 0.6, ...environment }, { door: 20, x1: 26, warmK: 30, lampsAt: [2, 12], ...options }); return home; };
// 尼羅河邊：近處是岸，河面敞開；reeds 是長蘆荻的幾段 [從, 到]
export function nileBank(environment = {}, { reeds = [[-14, -5], [0, 3], [10.4, 12.4], [14.6, 17], [23, 31]], ...options } = {}) {
  const edge = x => 3.5 + Math.sin(x * 0.2) * 0.35; field({ ...GREEN_DAY, deep: '#1c5f8c', shallow: '#6fc0d0', ...environment }, { x0: -34, w: 100, n: 520, fl: 0.1, cr: 0.02, sun: [-0.2, 0.26], water: true, h: (x, z) => { const inland = z + edge(x); return inland < 0 && inland > -19 ? -1.6 : 0.75; }, cam: { pitch: 14, up: 2.7 }, ...options });
  reeds.forEach(([from, to]) => { for (let x = from, index = 0; x < to; x += 0.62, index++) new Actor('reeds:' + (1 + index % 3), x, -edge(x) - 0.15 - (index % 3) * 0.45, { y: 0.1, sway: 0.08, scale: 0.92 }); });
}
// 摩西和亞倫站在法老面前。officials 是臣僕，sorcerers 是行法術的
export function courtroom(environment = {}, { sorcerers = 0, x = 9.4, ...options } = {}) {
  const { palace, pharaoh, pharaohTag } = throneHall(environment, options), officials = people([['vizier', 19.4, -1.3, 'linen'], ['potiphar', 21, -1.6, 'linen'], ['egypt', 22.4, -1.3, 'linen']], { sp: 2.4 }); officials.forEach(person => person.face('side', true)); pharaohTag.e.textContent = '法老';
  const [aaron, moses] = people([['aaron', x + 1.3, -1.1, 'sky'], ['moses', x, -1.3, 'dim']], { sp: 2.6 }).map(giveStaff); moses.staff.drop(); aaron.face('side'); moses.face('side'); pharaoh.face('side', true);
  const magicians = people(Array.from({ length: sorcerers }, (_, index) => [index % 2 ? 'sageb' : 'sage', 12.8 + index * 1.05, -2.1 + (index % 2) * 0.4, 'linen']), { sp: 2.4 }).map(giveStaff); magicians.forEach(person => person.face('side', true));
  return { palace, pharaoh, pharaohTag, officials, moses, aaron, magicians, mosesTag: nameTag(moses, '摩西'), aaronTag: nameTag(aaron, '亞倫', 2.8) };
}
