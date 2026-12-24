// 利未記第二章：四幕。細麵 → 爐、鏊、煎盤 → 立約的鹽 → 初熟的穗子
import { Actor, P, bg, carry, enter, fade, fly, gather, glint, look, me, people, play, setMood, title, toMarker, tween, wait } from './kit.js';
import { HIGH, MIDDLE, WIDE, both, carryTo, chime, cut, grow, harp, light, low, tell } from './telling.js';
import { AFTERNOON, MORNING, NOON, camp, courtyard, highPriest, priests, toAltar } from './sanctuary.js';
import { campfire, reap, wheatField } from './land.js';
import { faceEveryone, nameTag, showName } from './troupe.js';
import { humbleRoom } from './egypt.js';

// ═════════ 一　細麵 ═════════
async function fineFlour() {
  camp({ ...MORNING }); setMood('light'); const [mother, girl] = people([['woman', 6.4, -1.4, 'rose'], ['girl', 11.6, -1.2, 'sun', 0.7]], { sp: 2.4 }); new Actor('tablemat', 8.6, -1, { sink: 0.5, shadow: false });
  const gifts = [['flourbowl', 3.6, 1.2], ['oiljar', 8.6, 0.8], ['incensebowl', 13.4, 1.4]].map(([art, x, z]) => new Actor(art, x, z)); enter(-3.6, 1.9, -10, 26, 3.4); await title(1);
  await both(tell(1, 1, { 1: { '素祭': chime, '細麵': () => mother.face('side'), '油': () => play('splash'), '乳香': harp } }, { last: 0.8 }), gather(gifts, '拿細麵、油和乳香', gift => { glint(gift.p.x, 1.6, gift.p.z, '#ffe9b0', 14); bg(fly(gift, () => [me.p.x, me.p.y + 1.7, me.p.z + 0.1], 0.5, 0.8).then(() => gift.remove())); }, 1.3));
  const court = await cut(() => courtyard({ ...NOON }, { flame: 0.55, side: 'camp' }), [2.2, 1.9, -10, 28, 3.4], 8, WIDE, { ...HIGH, turn: 'side' }), { altar } = court, [taker, helper] = priests([6, -0.8], [12.4, -1.4]); taker.face('side'); helper.face('side', true); const offering = new Actor('flourbowl', 4.4, 0.4, { y: 1.5 }); const elder = highPriest(13.8, -1.6); elder.face('side', true);
  await tell(2, 3, { 2: { '取出一把': () => { chime(); glint(5, 2, 0.4, '#ffffff', 14); }, '取些油': () => play('splash'), '乳香': harp, '燒在壇上': () => bg(toAltar(altar, 'incensebowl', { x: 5.6, z: 0 })), '馨香': () => altar.fragrance(9, 1.4) }, 3: { '所剩的': () => { bg(fly(offering, () => [12.8, court.ground + 1.4, -1], 1.2, 1)); }, '亞倫': () => showName(nameTag(elder, '亞倫'), 2), '至聖的': light } }, { last: 2.2 }); await fade(1, 1.4);
}

// ═════════ 二　爐、鏊、煎盤 ═════════
async function ovenGriddlePan() {
  camp({ ...AFTERNOON }, { tents: [[-6, 2], [4, 1], [13.6, 3], [23.4, 2]] }); setMood('rest'); new Actor('oven', 3.4, -1.4); const fires = [campfire(10.4, -0.9, 0.7), campfire(17.4, -0.9, 0.7)]; new Actor('griddle', 10.4, -0.7, { y: 1.5, scale: 0.9 }); new Actor('fryingpan', 17.4, -0.7, { y: 1.5, scale: 0.9 });
  const bakers = people([['woman', 5.4, -1.3, 'teal'], ['wife', 12.4, -1.2, 'clay'], ['crone', 19.4, -1.2, 'plum']], { sp: 2 }); faceEveryone(bakers, 'side', true); enter(-3.4, 2, -10, 30, 3.4); await title(2);
  await both(toMarker(3.4, 1.9, '走到爐子旁邊', { color: '#ffd8a0' }), tell(4, 4, { 4: { '爐中烤的': () => { play('fire'); glint(3.4, 1.6, -1, '#ffb050', 16); }, '無酵細麵餅': () => { const cake = new Actor('bread', 3.4, 0.2, { y: 1.1 }); glint(cake.p.x, 1.6, 0.4, '#ffe9b0', 10); chime(); }, '薄餅': () => { new Actor('flatbread', 1.6, 0.3, { scale: 0.9 }); play('pop'); } } }));
  await both(toMarker(10.4, 1.9, '走到鐵鏊旁邊', { color: '#ffd8a0' }), tell(5, 6, { 5: { '鐵鏊': () => play('fire') }, 6: { '分成塊子': () => { [-0.8, 0, 0.8].forEach(offset => new Actor('flatbread', 10.4 + offset * 1.4, 0.6, { scale: 0.5 })); play('pop'); }, '澆上油': () => play('splash'), '素祭': chime } }));
  await both(toMarker(17.4, 1.9, '走到煎盤旁邊', { color: '#ffd8a0' }), tell(7, 7, { 7: { '煎盤': () => play('fire'), '油與細麵': chime } })); await wait(0.4);
  const court = await cut(() => courtyard({ ...AFTERNOON }, { flame: 0.55, side: 'desert' }), [2.2, 1.9, -10, 28, 3.4], 8, WIDE, { ...HIGH }), { altar } = court, [minister] = priests([5.6, -0.6]), giver = people([['woman', 3.8, 0, 'teal']], { sp: 2 })[0], basket = carry('breadbasket', giver, 0.3, 0.7, { scale: 0.6, sink: 0 }), elder = highPriest(12.4, -1.4); giver.face('side'); minister.face('side', true); elder.face('side', true);
  await tell(8, 10, { 8: { '奉給祭司': () => { basket.drop(); minister.basket = carry('breadbasket', minister, 0.3, 0.7, { scale: 0.6, sink: 0 }); chime(); }, '帶到壇前': () => { minister.face('side'); } }, 9: { '燒在壇上': () => bg(toAltar(altar, 'bread', { x: 6, z: -0.4 })), '馨香': () => { altar.fragrance(8, 1.3); harp(); } }, 10: { '所剩的': () => { minister.rest = ['side', true]; bg(minister.go(10.8, -0.9)); }, '至聖的': light } }, { last: 2 }); await fade(1, 1.4);
}

// ═════════ 三　立約的鹽 ═════════
async function saltOfTheCovenant() {
  humbleRoom({ hemiI: 0.98, keyI: 0.9 }, { lampsAt: [2, 9, 17] }); setMood('hold'); const pots = [['pot', 4, 1.2, 0.62], ['honeybowl', 7.6, 1.8, 1.1], ['pot', 11, 1.1, 0.62]].map(([art, x, z, scale]) => new Actor(art, x, z, { scale })), family = people([['man', 13.6, -1.5, 'ochre'], ['woman', 18, -1.5, 'rose']], { sp: 2 }), bowl = new Actor('flourbowl', 15.6, -0.4, { y: 1.5, scale: 1.2 }); new Actor('stool', 15.6, -0.6, { scale: 1.3 }); faceEveryone(family, 'down');
  enter(0.4, 1.9, -6, 24, 3.4); await title(3); await both(tell(11, 12, { 11: { '不可有酵': low, '一點蜜': () => play('breath') }, 12: { '初熟的供物': chime, '馨香的祭': low } }), gather(pots, '把酵和蜜放在一旁', pot => { bg(tween(0.8, t => { pot.p.z = pot.p.z - 0.03; pot.u.uBirth.value = Math.max(0.001, 1 - t); }).then(() => pot.remove())); play('breath'); }, 1.3));
  await carryTo('saltbowl', [9.4, 1.7], [13.6, 1.7], '拿起鹽', '調和在供物裡', { color: '#e8f4ff' }); look(15.6, MIDDLE, { turn: 'side' }); const salt = new Actor('saltbowl', 16.8, -0.3, { y: 1.5 });
  await tell(13, 13, { 13: { '用鹽調和': () => { P().burst(60, (i, r) => ({ x: 15.6 + (r() - 0.5) * 1.6, y: 4 + r() * 1.4, z: -0.2, vy: -0.6, g: 1.6, life: 1.8, size: 0.05, color: '#ffffff', bright: 1.5, floor: 2 })); chime(); }, '立約的鹽': () => { light(); harp(); glint(15.6, 2.4, 0, '#e8f4ff', 40); }, '配鹽而獻': () => { faceEveryone(family, 'pray'); play('star'); } } }, { last: 2.6 }); await fade(1, 1.4);
}

// ═════════ 四　初熟的穗子 ═════════
async function firstRipe() {
  const stalks = wheatField({ ...MORNING }, { from: 4, to: 14, rows: 1 }), farmer = people([['youth', 17.4, -0.8, 'moss']], { sp: 2.4 })[0]; setMood('life'); farmer.face('side', true); enter(-2.4, 1.6, -9, 26, 3.4); await title(4); const ripe = stalks.filter((_, index) => index % 2 === 0).map(stalk => ({ p: { x: stalk.p.x, z: 1.2 }, stalk }));
  await both(tell(14, 14, { 14: { '初熟之物': harp, '烘了的禾穗子': () => play('fire'), '新穗子': chime } }), gather(ripe, '剪下初熟的穗子', ({ stalk }) => { bg(reap(stalk)); }, 1.4));
  const hearth = campfire(19.6, 0, 0.9); await toMarker(16.4, 1.7, '把穗子帶到火邊', { color: '#ffd8a0' }); look(18.6, MIDDLE, { turn: 'side' }); const bowl = new Actor('roastedgrain', 19.6, 0.1, { y: 1.9 });
  await tell(15, 16, { 15: { '抹上油': () => play('splash'), '乳香': () => { glint(19.6, 2.6, 0.2, '#fff0c0', 20); harp(); }, '素祭': chime }, 16: { '紀念的': () => { grow(bowl, 1, 1.25, 1); }, '都焚燒': () => { hearth.k = 1; play('fire'); P().burst(70, (i, r) => ({ x: 19.6 + (r() - 0.5), y: 2.4, z: 0.1, vy: 1 + r() * 2, life: 4, size: 0.07, color: '#ffe9c0', bright: 1.3, sw: 0.6 })); farmer.face('pray'); }, '獻的火祭': light } }, { last: 2.8 }); await fade(1, 1.6);
}

export const SCENES = [fineFlour, ovenGriddlePan, saltOfTheCovenant, firstRipe];
