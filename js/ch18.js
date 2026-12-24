// 利未記第十八章：四幕。埃及和迦南 → 骨肉之親 → 不可玷污 → 地
// 說的是家人之間的界線：畫面只畫帳棚、燈和地上的光，不演經文裡的事
import { Actor, P, R, S, bg, dustUp, enter, fade, fire, gather, glint, glow, groundAt, lampV, later, look, onUpdate, people, petals, plant, play, ridge, rig, setMood, title, toMarker, tween, tweenEnv, wait, wind } from './kit.js';
import { HIGH, MIDDLE, WIDE, both, chime, cut, harp, light, low, tell } from './telling.js';
import { DAYBREAK, MORNING, NIGHT_COURT, NOON, OVERCAST, TWILIGHT, camp, moses, starrySky } from './sanctuary.js';
import { grassland, wasteland } from './land.js';
import { faceEveryone, israelites, nameTag, showName, skyHeight, vision } from './troupe.js';
import { giveStaff } from './signs.js';

// ═════════ 一　埃及和迦南 ═════════
async function egyptAndCanaan() {
  S.place = 'moriah'; ridge({ ...DAYBREAK }); setMood('hold'); const leader = giveStaff(moses(16.6, -1.2)); leader.face('down'); const crowd = israelites(7, 6, { spacing: 1.2, spread: 1.4 }); faceEveryone(crowd, 'side'); enter(-5.6, 1.6, -9, 32, 3.2); await title(1); await both(tell(1, 2, { 1: harp, 2: { '我是耶和華': () => { light(); bg(tweenEnv({ ...MORNING }, 5)); } } }), toMarker(9, 1.6, '跟百姓一起走上山脊')); look(13, WIDE, { ...HIGH, turn: 'side' });
  const height = groundAt(13, 0), behindUs = vision([['pyramid', -5, 0.4], ['pylon', -1.8, 0.3]], 12, height + skyHeight(5.6, 4.2), { color: '#c8b0a0' }), ahead = vision([['wallvine', 3.4, 0.5], ['wheat:2', 6.4, 0.7]], 12, height + skyHeight(5.6, 4.2)); await tell(3, 5, { 3: { '埃及地': () => { behindUs.show(0.3); faceEveryone(crowd, 'side', true); low(); }, '不可效法，我要': () => play('breath'), '迦南地': () => { behindUs.hide(); ahead.show(0.3); faceEveryone(crowd, 'side'); leader.face('side'); }, '惡俗': low }, 4: { '典章': chime, '我是耶和華': light }, 5: { '律例典章': chime, '就必因此活著': () => { harp(); ahead.hide(2); bg(tweenEnv({ ...NOON }, 3)); crowd.forEach(person => glint(person.p.x, person.p.y + 2, person.p.z + 0.2, '#ffe9b0', 12)); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 二　骨肉之親 ═════════
async function nearOfKin() {
  camp({ ...TWILIGHT }, { tents: [], cloud: 0.8, heat: 0.8 }); setMood('night'); starrySky(12, 160); const homes = [-2, 6.4, 14.8, 23.2].map((x, index) => { new Actor('tent:' + (1 + index % 3), x, -4.8, { scale: 0.96 }); const lamp = lampV(x + 2.7, -2.6, false); lamp.x = x; return lamp; }), circles = homes.map(home => { const circle = { k: 0 }; onUpdate(dt => { for (let n = dt * 60 * circle.k; n > 0; n--) if (R() < n) { const angle = R() * Math.PI * 2; P().emit({ x: home.x + Math.cos(angle) * 3.6, y: 0.85, z: -2.4 + Math.sin(angle) * 1.7, vy: 0.5 + R() * 0.7, life: 1.6, size: 0.07, color: '#ffe2a0', bright: 1.6 }); } }); return circle; }); enter(-7, 1.9, -11, 29, 3.4); await title(2);
  await both(tell(6, 9, { 6: { '骨肉之親': low, '我是耶和華': light }, 7: { '你母親': () => play('breath') }, 8: { '繼母': () => play('breath') }, 9: { '姊妹': () => play('breath') } }), gather(homes.map((home, index) => ({ p: { x: home.x + 1, z: 1.7 }, home, index })), '在每一家門口點上燈', ({ home, index }) => { bg(home.to(1, 1)); bg(tween(1.4, t => { circles[index].k = t; })); play('fire'); chime(); }, 1.5));
  look(12, WIDE, { ...HIGH, turn: 'up' }); await tell(10, 14, { 10: { '孫女': () => play('breath') }, 11: { '你的妹妹': () => play('breath') }, 12: { '姑母': () => play('breath') }, 13: { '姨母': () => play('breath') }, 14: { '伯叔之妻': () => play('breath') } }, { hold: 0.5 }); look(18, WIDE, { ...HIGH, turn: 'up', d: 4 }); await tell(15, 18, { 15: { '兒婦': () => play('breath') }, 16: { '弟兄妻子': () => play('breath') }, 17: { '大惡': low }, 18: { '作對頭': low } }, { hold: 0.5, last: 1 });
  look(10.6, [8.4, 14, 12.4], { ...HIGH, turn: 'up', d: 3 }); harp(); light(); bg(tween(2, t => { circles.forEach(circle => { circle.k = 1 + t; }); })); await wait(3); await fade(1, 1.4);
}

// ═════════ 三　不可玷污 ═════════
async function doNotDefile() {
  camp({ ...NIGHT_COURT }, { tents: [[-9, 1], [2, 2], [25, 1]], cloud: 0.9, heat: 1 }); setMood('hold'); starrySky(9, 140); const parents = people([['man', 8, -1, 'ochre'], ['woman', 10.8, -1, 'rose']], { sp: 2 }), children = people([['boy', 9, -0.5, 'sky', 0.68], ['girl', 9.9, -0.5, 'sun', 0.68]], { sp: 2 }); parents[0].face('side'); parents[1].face('side', true); faceEveryone(children, 'down'); const far = fire(22, -3.4, 0.8, 1.6, 0.7); glow(22, 3, -2.4, () => far.k, { c: '#ff6a40', dist: 12, k: 22 }); enter(-3.6, 1.9, -9, 26, 3.2); await title(3); await both(tell(19, 20, { 19: { '不可': () => play('breath') }, 20: { '鄰舍的妻': low } }), toMarker(6, 1.9, '走到這家人身邊')); look(10.6, MIDDLE, { turn: 'side' });
  await tell(21, 21, { 21: { '你的兒女': () => { parents.forEach((person, index) => bg(person.go(8.4 + index * 2, -0.8))); low(); }, '摩洛': () => { play('rumble'); far.k = 1; }, '褻瀆': low, '我是耶和華': () => { light(); bg(tween(1.6, t => { far.k = 1 - t; })); glint(9.4, 1.8, 0, '#ffe9b0', 40); harp(); } } }); await tell(22, 23, { 22: { '不可': () => play('breath') }, 23: { '玷污自己': low } }, { last: 2 }); await fade(1, 1.4);
}

// ═════════ 四　地 ═════════
async function theLandItself() {
  wasteland({}); setMood('dust'); plant([[-9, -5.6, 'rock:1'], [8, -5.8, 'rock:3', 1.2], [25, -5.6, 'rock:2']]); [4, 13, 20].forEach((x, index) => new Actor('ruin:' + (1 + index), x, -5.4, { scale: 0.8 })); enter(-4.6, 1.9, -10, 30, 3.2); await title(4); wind(30); await both(tell(24, 25, { 24: { '玷污自己': low, '逐出的列邦': () => { wind(30); play('breath'); } }, 25: { '連地也玷污': low, '吐出它的居民': () => { play('rumble'); rig.shake = 0.3; dustUp(10, 16, 90); bg(tween(2, t => { rig.shake = 0.3 * (1 - t); })); } } }), toMarker(10, 1.9, '走過這塊地'));
  await cut(() => { grassland({ ...MORNING }, { place: 'canaan', flowers: 0.36 }); setMood('hold'); }, [2.6, 1.9, -8, 28, 3.2], 9, WIDE, { ...HIGH }); const settlers = israelites(8, 4.6, { spacing: 1.3, spread: 1.4 }), stranger = people([['stranger', 15.6, -1, 'teal']], { sp: 2 })[0]; faceEveryone(settlers, 'side'); stranger.face('side', true);
  await tell(26, 28, { 26: { '律例典章': chime, '寄居在你們': () => showName(nameTag(stranger, '寄居的外人'), 2.6) }, 27: { '地就玷污了': () => { low(); bg(tweenEnv({ ...OVERCAST }, 2)); } }, 28: { '吐出，': () => { wind(30); play('rumble'); rig.shake = 0.2; later(0.8, () => { rig.shake = 0; }); } } }); await tell(29, 30, { 29: { '剪除': low }, 30: { '要守我所吩咐': chime, '我是耶和華': () => { light(); harp(); bg(tweenEnv({ ...NOON }, 3)); [...settlers, stranger].forEach(person => { person.face('up'); glint(person.p.x, 2, person.p.z + 0.2, '#ffe9b0', 12); }); petals(40, 9); } } }, { last: 3 }); await fade(1, 1.6);
}

export const SCENES = [egyptAndCanaan, nearOfKin, doNotDefile, theLandItself];
