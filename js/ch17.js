// 利未記第十七章：三幕。帶到會幕門口 → 生命在血中 → 用土掩蓋
import { Actor, Beast, G, P, R, S, bg, carry, dustUp, enter, fade, field, fly, gather, glint, later, look, me, onUpdate, people, plant, play, setMood, title, toMarker, tween, tweenEnv, wander } from './kit.js';
import { HIGH, MIDDLE, WIDE, both, chime, cut, harp, light, low, step, tell } from './telling.js';
import { AFTERNOON, NIGHT_COURT, NOON, OVERCAST, TWILIGHT, approach, bringers, courtyard, moses, offerUp, outsideCamp } from './sanctuary.js';
import { grassland } from './land.js';
import { faceEveryone, nameTag, showName, skyHeight, vision } from './troupe.js';

// 活物裡面的光：跟著心跳一亮一暗
const lifeLight = (target, height = 1) => { const life = { k: 0 }; onUpdate(dt => { const beat = Math.max(0, Math.sin(G.time * 5)) ** 3; for (let n = dt * 34 * life.k * (0.3 + beat); n > 0; n--) if (R() < n) P().emit({ x: target.p.x + (R() - 0.5) * 0.5, y: target.p.y + height + (R() - 0.5) * 0.4, z: target.p.z + 0.3, vy: 0.2, life: 0.9, size: 0.09, color: R() < 0.5 ? '#ff7a6a' : '#ffc08a', bright: 1.8 }); }); return life; };

// ═════════ 一　帶到會幕門口 ═════════
async function bringItToTheDoor() {
  outsideCamp({ ...OVERCAST }, { ashes: null, cloud: 0.8 }); setMood('hold'); [5, 18.6].forEach(x => new Actor('altar:1', x, -2, { scale: 0.7 })); new Actor('idol', 18.6, -1.4, { y: 2, scale: 0.9 }); const giver = people([['man', 8, -0.8, 'ochre'], ['merchantb', 20.6, -0.9, 'plum']], { sp: 2.8 }), leader = moses(12.6, -1.2); giver[0].face('side', true); giver[1].face('side', true); leader.face('down'); enter(-3, 1.9, -9, 28, 3.4); await title(1);
  await both(tell(1, 3, { 1: harp, 2: { '曉諭亞倫': chime }, 3: { '宰公牛': () => play('sheep'), '營內營外': step } }), toMarker(9.6, 1.9, '走到野地的壇旁')); look(12, WIDE, { turn: 'side', up: [3, 2.8] }); await tell(4, 4, { 4: { '未曾牽到': low, '流血的罪': low, '剪除': () => { faceEveryone(giver, 'glum'); play('breath'); } } });
  const { altar } = await cut(() => { setMood('light'); return courtyard({ ...NOON }, { flame: 0.5, side: 'camp' }); }, [-9, 2, -14, 28, 3.4], null); const { giver: owner, beast } = bringers('goat', ['man', 'ochre'], { x: -11 }); await both(tell(5, 5, { 5: { '在田野裡': step, '會幕門口': light, '交給祭司': chime, '平安祭': harp } }), toMarker(1.8, 2, '帶他和羊一起到會幕門口')); look(8, WIDE, { ...HIGH }); await approach(beast, owner);
  await tell(6, 7, { 6: { '灑在會幕門口': () => play('star'), '脂油焚燒': () => { offerUp(altar, beast); }, '馨香的祭': harp }, 7: { '不可再獻祭': low, '鬼魔': () => { play('crack'); }, '定例': () => { light(); owner.face('pray'); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 二　生命在血中 ═════════
async function lifeIsInTheBlood() {
  grassland({ ...TWILIGHT }, { place: 'pasture', trees: [[-9, -5.6, 'olive'], [30, -5.4, 'fig'], [17, -7, 'fig']] }); setMood('night'); const natives = people([['man', 2, -1, 'ochre'], ['stranger', 19.6, -1, 'teal']], { sp: 2 }), living = [['sheep', 5.4], ['deer', 9.4], ['ox', 13.8]].map(([kind, x]) => new Beast(kind, x, -0.8, { sp: 1 })); living.forEach(beast => wander(beast.a, 0.5, 0.3)); natives[0].face('side'); natives[1].face('side', true); const lives = [...living.map(beast => lifeLight(beast, 0.9)), ...natives.map(person => lifeLight(person, 1.2))]; enter(-4.4, 1.9, -10, 30, 3.2); await title(2);
  await both(tell(8, 10, { 8: { '寄居在他們中間': () => showName(nameTag(natives[1], '寄居的外人'), 3), '平安祭': chime }, 9: { '剪除': low }, 10: { '吃甚麼血': low, '變臉': () => play('breath') } }), gather(living.map((beast, index) => ({ p: { x: beast.p.x, z: 1.7 }, index })), '走近每一隻活物，聽牠的心跳', ({ index }) => { bg(tween(1.2, t => { lives[index].k = t; })); play('heart'); }, 1.5));
  look(10.6, WIDE, { turn: 'side', up: [3, 2.8] }); const hearts = onUpdate((() => { let clock = 0; return dt => { clock += dt; if (clock > 1.26) { clock = 0; play('heart'); } }; })()); await tell(11, 12, { 11: { '生命是在血中': () => { bg(tween(1.6, t => { lives.forEach(life => { life.k = Math.max(life.k, t); }); })); light(); }, '賜給你們': harp, '在壇上': () => { const shape = vision([['bronzealtar', 0, 0.8]], 10.6, skyHeight(6.6, 5)); shape.show(); later(6, () => shape.hide()); }, '所以能贖罪': () => { light(); harp(); } }, 12: { '不可吃血': low, '外人也不可': () => { natives[1].face('down'); chime(); } } }, { last: 2.6 }); hearts(); await fade(1, 1.4);
}

// ═════════ 三　用土掩蓋 ═════════
async function coveredWithEarth() {
  S.place = 'hunt'; field({ ...AFTERNOON }, { x0: -36, w: 112, hill: 1.2, n: 620, fl: 0.1, cr: 0.02, sun: null }); plant([[-9, -5.6, 'olive'], [6, -5.4, 'bush:2'], [27, -5.6, 'fig'], [16, -6, 'rock:2']]); setMood('land'); const hunter = people([['esauy', 11.6, -0.9, 'clay']], { sp: 2.4 })[0], deer = new Beast('deer', 20, -1.4, { sp: 6 }); hunter.face('side'); carry('bow', hunter, 0.4, 0.5, { scale: 0.7, sink: 0 }); enter(-3.6, 1.9, -9, 28, 3.4); await title(3); later(2, () => { bg(deer.go(40, -2.4, false)); play('step'); });
  const mounds = [2.4, 5.6, 8.8].map((x, index) => new Actor('ashpile', x, 0.9 + (index % 2) * 0.7, { scale: 0.42 })); await both(tell(13, 13, { 13: { '打獵': () => play('step'), '放出牠的血': low, '用土掩蓋': () => play('breath') } }), gather(mounds, '捧起乾淨的土', mound => { bg(fly(mound, () => [me.p.x, me.p.y + 1.6, me.p.z], 0.5, 0.6).then(() => mound.remove())); play('step'); }, 1.3)); await toMarker(10.4, 1.9, '用土掩蓋'); new Actor('ashpile', 12.8, 0.6, { scale: 0.8 }); dustUp(12.8, 2, 40); play('thud'); look(12, MIDDLE, { turn: 'side' }); hunter.face('bow');
  await tell(14, 16, { 14: { '一切活物的生命': () => play('heart'), '就在血中': () => { glint(12.8, 1.2, 0.9, '#ff9a7c', 18); play('heart'); }, '都不可吃': low, '就是他的生命': () => play('heart') }, 15: { '野獸撕裂': low, '寄居的': () => play('breath'), '洗衣服': () => { play('splash'); hunter.face('side'); glint(hunter.p.x, 1.4, -0.4, '#c8f0ff', 22); }, '到了晚上': () => { bg(tweenEnv({ ...TWILIGHT }, 3)); harp(); } }, 16: { '不洗衣服': low, '罪孽': () => { low(); bg(tweenEnv({ ...NIGHT_COURT }, 3)); } } }, { last: 2.8 }); await fade(1, 1.6);
}

export const SCENES = [bringItToTheDoor, lifeIsInTheBlood, coveredWithEarth];
