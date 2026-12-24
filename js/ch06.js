// 利未記第六章：四幕。如數歸還 → 從晚上到天亮 → 早晨和晚上 → 聖處
import { Actor, Beast, bg, carry, enter, fade, fly, gather, glint, later, look, me, moonTo, onUpdate, people, play, rig, setMood, sunTo, title, toMarker, tween, tweenEnv } from './kit.js';
import { CLOSE, HIGH, MIDDLE, WIDE, both, carryTo, chime, cut, harp, light, low, step, tell } from './telling.js';
import { AFTERNOON, DAYBREAK, MORNING, NIGHT_COURT, NOON, SUNSET, TWILIGHT, camp, courtyard, highPriest, layHands, offerUp, priests, sons, starrySky, toAltar } from './sanctuary.js';
import { faceEveryone, walkTo } from './troupe.js';

// ═════════ 一　如數歸還 ═════════
async function giveItBack() {
  camp({ ...DAYBREAK }, { tents: [[-7, 2], [3, 3], [16, 1], [26, 2]] }); setMood('hold'); const [taker, neighbour] = people([['merchantb', 2.4, -1, 'plum'], ['man', 17.4, -0.9, 'clay']], { sp: 2.6 }); taker.face('glum'); neighbour.face('side', true); const goods = [['lamb', -1.4, 1.2, 1], ['cloak', 1.4, 0.8, 0.8], ['coins', 4.4, 1.3, 1], ['sack:1', 6.8, 0.9, 0.9]].map(([art, x, z, scale]) => new Actor(art, x, z, { scale })); enter(-5.4, 2, -10, 26, 3.4); await title(1);
  await both(tell(1, 3, { 1: harp, 2: { '交付他的物': low, '詭詐': low, '搶奪': low, '欺壓': low }, 3: { '遺失的物': () => play('breath'), '說謊': low } }), gather(goods, '把不屬於他的東西找出來', (thing, index) => { play('pop'); bg(fly(thing, () => [me.p.x + (index - 1.5) * 0.1, me.p.y + 1.7 + index * 0.24, me.p.z], 0.5, 0.8).then(() => thing.remove())); }, 1.3));
  const pile = carry('sack:1', me, 0, 1.86, { scale: 0.8, sink: 0 }); taker.follow(1.6); await both(toMarker(14.6, 2, '一起送回鄰舍家'), tell(4, 4, { 4: { '歸還': chime } })); pile.drop(); taker.stay(); look(16, MIDDLE, { turn: 'side' }); bg(walkTo(taker, 15.4, -0.6)); [['lamb', 18.8], ['cloak', 19.8], ['coins', 16.4], ['sack:1', 20.8]].forEach(([art, x]) => new Actor(art, x, 0.3, { scale: 0.8, birth: 0.001 }).birth(0.6));
  await tell(5, 5, { 5: { '如數歸還': () => { harp(); neighbour.face('side', true); }, '五分之一': () => { const extra = new Actor('coins', taker.p.x, 0.2, { y: 2 }); bg(fly(extra, () => [16.4, 1.1, 0.5], 0.8, 0.8)); play('clang'); light(); }, '本主': () => { neighbour.face('down'); glint(17.4, 2.4, 0, '#ffe9b0', 24); } } });
  const court = await cut(() => courtyard({ ...MORNING }, { flame: 0.5, side: 'camp' }), [1.6, 2, -12, 28, 3.4], 5.6, CLOSE), ram = new Beast('ram', 5, -0.4, { sp: 2 }), giver = people([['merchantb', 1.6, -0.5, 'plum']], { sp: 2.4 })[0]; bg(layHands(giver, ram)); await tell(6, 7, { 6: { '贖愆祭牲': chime, '為贖愆祭': () => offerUp(court.altar, ram) }, 7: { '贖罪': light, '都必蒙赦免': () => { harp(); giver.face('pray'); court.altar.fragrance(9, 1.5); glint(giver.p.x, 2.4, 0, '#ffe9b0', 40); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 二　從晚上到天亮 ═════════
async function throughTheNight() {
  const court = courtyard({ ...TWILIGHT }, { flame: 0.75, heat: 0.7, cloud: 0.8 }), { altar } = court; starrySky(8, 200); setMood('night'); const watcher = priests([11.4, -1])[0]; watcher.face('side', true); new Actor('firewood', -3.4, 0.6); new Actor('firewood', -4.6, 0.2, { scale: 0.9 }); enter(-7.4, 2, -12, 28, 3.8); await title(2); bg(sunTo(-0.5, -0.1, 0.1, 0)); bg(moonTo(-0.2, 0.16, 0.1, 1));
  let kept = false; onUpdate(dt => { if (!kept && altar.level > 0.28) { altar.level = Math.max(0.28, altar.level - dt * 0.03); bg(altar.burn(altar.level, 0.01)); } });
  await both((async () => { await tell(8, 9, { 8: harp, 9: { '條例': chime, '從晚上': () => bg(tweenEnv({ ...NIGHT_COURT }, 4)), '常常燒著': light } }); })(), (async () => { for (let round = 0; round < 3; round++) { await carryTo('firewood', [-3.6, 1.8], [5, 1.9], ['夜裡，去抱柴', '火小了，再去抱柴', '天快亮了，再抱一次'][round], '把柴添在壇上', { color: '#ffb868' }); bg(altar.burn(1, 1)); altar.fragrance(3, 0.6); bg(moonTo(-0.1 + round * 0.24, 0.24 - round * 0.05, 5, 1)); } })()); kept = true;
  bg(tweenEnv({ ...DAYBREAK }, 5)); bg(moonTo(0.8, -0.2, 4, 0)); setMood('light'); look(9.4, WIDE, { ...HIGH }); const ash = new Actor('ashpile', 4.4, -2, { scale: 0.6, birth: 0.001 });
  await tell(10, 11, { 10: { '細麻布衣服': () => { watcher.face('down'); glint(11.4, 2, -0.8, '#ffffff', 14); chime(); }, '倒在壇的旁邊': () => { bg(ash.birth(0.8)); play('breath'); } }, 11: { '別的衣服': () => { bg(watcher.wear('dim')); }, '拿到營外': () => { ash.remove(); watcher.load = carry('ashpile', watcher, 0.2, 1, { scale: 0.42, sink: 0 }); bg(walkTo(watcher, -9, 0.4, true)); step(); } } });
  bg(tweenEnv({ ...MORNING }, 5)); await tell(12, 13, { 12: { '不可熄滅': () => { bg(altar.burn(1, 1)); light(); }, '每日早晨': () => { chime(); bg(sunTo(0.2, 0.1, 4, 1)); }, '擺在壇上': () => altar.fragrance(5) }, 13: { '常常燒著的火': () => { altar.fragrance(9, 1.5); harp(); rig.shake = 0.1; later(0.6, () => { rig.shake = 0; }); }, '不可熄滅': light } }, { last: 3 }); await fade(1, 1.6);
}

// ═════════ 三　一半早晨，一半晚上 ═════════
async function halfAndHalf() {
  const court = courtyard({ ...NOON }, { flame: 0.55, side: 'desert' }), { altar } = court; setMood('rest'); const family = sons(11.6, -0.9), elder = highPriest(5.8, -0.8); elder.face('side'); faceEveryone(family, 'side', true); enter(-2.4, 2, -10, 28, 3.4); await title(3);
  await both(tell(14, 15, { 14: { '在壇前': chime }, 15: { '自己的一把': () => bg(toAltar(altar, 'flourbowl', { x: 6, z: -0.4 })), '乳香': harp, '馨香素祭': () => altar.fragrance(8, 1.3) } }), toMarker(2.4, 2, '走到壇前'));
  look(15, WIDE, { ...HIGH }); new Actor('tablemat', 15.4, 0.4, { sink: 0.5, shadow: false }); const loaves = [-1, 0, 1].map(offset => new Actor('bread', 15.4 + offset * 1.1, 0.6, { scale: 0.7 })); family.forEach((person, index) => { person.rest = ['down', false]; bg(person.go(13.4 + index * 1.3, -0.8)); }); elder.rest = ['down', false]; bg(elder.go(18.8, -0.9));
  await tell(16, 18, { 16: { '要吃': chime, '不帶酵': () => glint(15.4, 1.6, 0.6, '#ffe9b0', 14), '院子裡': () => play('pop') }, 17: { '賜給他們的分': harp, '至聖的': light }, 18: { '直到萬代': () => play('star'), '成為聖': () => { light(); family.forEach(person => glint(person.p.x, 2, person.p.z + 0.2, '#fff4d0', 10)); } } }); loaves.forEach(loaf => bg(tween(0.6, t => { loaf.u.uBirth.value = Math.max(0.001, 1 - t); })));
  look(7.4, WIDE, { ...HIGH }); elder.rest = ['side', false]; bg(elder.go(5, -0.7)); await tell(19, 21, { 19: () => { bg(court.shine(1)); harp(); }, 20: { '受膏的日子': chime, '早晨一半': () => { bg(tweenEnv({ ...DAYBREAK }, 1.6)); bg(toAltar(altar, 'flatbread', { x: 5.2, z: -0.4 })); }, '晚上一半': () => { bg(tweenEnv({ ...SUNSET }, 1.6)); bg(toAltar(altar, 'flatbread', { x: 5.2, z: -0.4 })); } }, 21: { '鐵鏊': () => play('fire'), '分成塊子': () => play('pop'), '馨香的素祭': () => altar.fragrance(8, 1.3) } });
  await tell(22, 23, { 22: { '接續他': () => { family[2].rest = ['side', true]; bg(family[2].go(11, -1)); chime(); }, '全燒給': () => { bg(altar.burn(1, 1)); altar.fragrance(7, 1.4); } }, 23: { '卻不可吃': low } }, { last: 2.2 }); await fade(1, 1.4);
}

// ═════════ 四　聖處 ═════════
async function inTheHolyPlace() {
  const court = courtyard({ ...AFTERNOON }, { flame: 0.55 }); setMood('hold'); const helpers = priests([15, -0.8], [18.4, -0.9], [21.4, -1]); helpers.forEach(person => person.face('down')); new Actor('pot', 21.2, 0.3, { scale: 0.7 }); const jar = new Actor('jar', 18.4, 0.4, { scale: 1.1 }), cloth = new Actor('garment:red', 15, 0.3, { y: 1.5, scale: 0.7 }); enter(9.4, 2, 0, 30, 3.2); await title(4);
  await both(tell(24, 26, { 24: harp, 25: { '贖罪祭的條例': chime, '至聖的': () => { light(); bg(court.shine(1.2)); } }, 26: { '會幕的院子裡': step } }), toMarker(13, 2, '走到洗濯盆旁邊', { color: '#c8e8ff' })); look(17.6, WIDE, { ...HIGH });
  await tell(27, 30, { 27: { '成為聖': light, '彈在': low, '洗淨': () => { play('splash'); cloth.setArt('garment'); glint(15, 2.4, 0.5, '#c8f0ff', 26); } }, 28: { '打碎': () => { jar.setArt('brokenpot'); play('crack'); }, '涮淨': () => { play('splash'); glint(21.2, 1.8, 0.6, '#c8f0ff', 22); } }, 29: { '至聖的': chime }, 30: { '帶進會幕': () => { helpers[2].rest = ['up', false]; bg(helpers[2].go(24, -2.4)); court.open(); }, '用火焚燒': () => { bg(court.altar.burn(1, 1)); play('fire'); } } }, { last: 2.6 }); await fade(1, 1.6);
}

export const SCENES = [giveItBack, throughTheNight, halfAndHalf, inTheHolyPlace];
