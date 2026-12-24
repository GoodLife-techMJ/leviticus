// 利未記第四章：四幕。受膏的祭司 → 全會眾 → 官長 → 民中的人
import { Beast, P, R, bg, carry, enter, fade, glint, later, look, onUpdate, people, play, release, setMood, title, toMarker, tweenEnv, wait } from './kit.js';
import { HIGH, MIDDLE, WIDE, both, chime, cut, every, harp, lead, light, low, step, tell } from './telling.js';
import { AFTERNOON, DAYBREAK, INCENSE, MORNING, NIGHT_COURT, NOON, OVERCAST, SUNSET, TENT, approach, bringers, camp, courtyard, highPriest, holyPlace, moses, offerUp, outsideCamp, priests, sevenTimes, starrySky } from './sanctuary.js';
import { campfire } from './land.js';
import { faceEveryone, israelites, nameTag, showName } from './troupe.js';


// ═════════ 一　受膏的祭司 ═════════
async function anointedPriest() {
  const court = courtyard({ ...MORNING }, { flame: 0.5 }), { altar } = court; setMood('hold'); const elder = highPriest(-2.6, 0), bull = lead('ox', -7, 0.6, { behind: -3.6 }), leader = moses(21, -1.4), people1 = israelites(6, -13, { spacing: 1.1 }); leader.face('up'); faceEveryone(people1, 'side'); elder.face('side'); enter(-5, 2, -14, 30, 3.2); await title(1); elder.follow(1.6);
  await both(tell(1, 3, { 1: () => { bg(court.shine(1.2)); harp(); }, 2: { '誤犯了': low }, 3: { '受膏的祭司犯罪': () => { elder.face('glum'); low(); }, '陷在罪裡': () => { faceEveryone(people1, 'glum'); bg(tweenEnv({ hemiI: 0.95, keyI: 1.1 }, 3)); }, '公牛犢': chime } }), toMarker(1.8, 2, '跟著祭司走到會幕門口'));
  look(8, WIDE, { ...HIGH }); await approach(bull, elder); await tell(4, 4, { 4: { '把牛宰於': () => offerUp(altar, bull) } });
  // 進到聖所，在幔子前
  await cut(() => holyPlace({}, { burning: 0.7 }), [15.6, 1.9, 0, 27, 3], 21, [7, 11, 9.4]); setMood('hold'); const inside = highPriest(18.6, -1); inside.rest = ['side', false]; const cup = carry('watercup', inside, 0.4, 0.8, { scale: 0.5, sink: 0 });
  await tell(5, 7, { 5: { '帶到會幕': step }, 6: { '指頭': () => { bg(inside.go(21.4, -1.6)); }, '彈血七次': () => { inside.face('up'); sevenTimes('彈血', 24, 3.4, -4.2); } }, 7: { '香壇的四角上': () => { inside.rest = ['side', true]; bg(inside.go(19.4, -1.4)); [-0.9, 0.9].forEach((dx, index) => later(index * 0.4 + 0.8, () => { glint(INCENSE + dx, 3.8, -2.6, '#ffb090', 12); play('star'); })); }, '壇的腳那裡': low } });
  const second = await cut(() => courtyard({ ...NOON }, { flame: 0.7, side: 'camp' }), [2.2, 1.9, -12, 28, 3.2], 8, WIDE, { ...HIGH }), helpers = priests([5.2, -0.6], [11.6, -1.4]); setMood('hold'); helpers[0].face('side'); helpers[1].face('side', true);
  await tell(8, 10, { 8: { '蓋臟的': () => bg(helpers[0].go(6, -1.6)) }, 9: { '一概取下': () => bg(helpers[1].go(10.4, -1.8)) }, 10: { '燒在': () => { bg(second.altar.burn(1, 1.2)); second.altar.fragrance(7, 1.2); } } });
  // 營外倒灰的地方
  const place = await cut(() => outsideCamp({ ...AFTERNOON }), [1.6, 1.9, -10, 26, 3.2], null), porters = people([['levi', 4, -0.6, 'sky'], ['issa', 6, -0.8, 'ochre']], { sp: 2.2 }); setMood('dust'); porters.forEach(person => { person.load = carry('sack:1', person, 0, 1.3, { scale: 0.7, sink: 0 }); person.follow(-2.4 - porters.indexOf(person)); });
  await both(tell(11, 12, { 11: { '公牛的皮': low }, 12: { '營外潔淨之地': step, '倒灰之所': () => play('breath') } }), toMarker(11, 1.9, '走到營外倒灰的地方', { color: '#ffd8a0' })); porters.forEach((person, index) => { person.stay(); bg(person.go(12.4 + index * 3.4, -0.4)); }); look(14, MIDDLE, { turn: 'side' }); const blaze = campfire(14, -0.6, 1.3); play('fire'); porters.forEach(person => person.load.drop()); blaze.smoke = true; await wait(2.6); await fade(1, 1.4);
}

// ═════════ 二　全會眾 ═════════
async function wholeCongregation() {
  camp({ ...OVERCAST }); setMood('grief'); const crowd = israelites(12, 0.6, { spacing: 1.2, spread: 1.4 }); faceEveryone(crowd, 'down'); const shade = onUpdate(dt => { if (R() < dt * 26) P().emit({ x: 7 + (R() - 0.5) * 16, y: 1 + R() * 2.4, z: 0.6, vx: 0.2, vy: 0.1, life: 4, size: 0.16, color: '#4a4050', bright: 0.5, solid: 0.5, sw: 0.6 }); }); enter(-4.4, 1.9, -10, 26, 3.2); await title(2);
  await both(tell(13, 14, { 13: { '誤犯了罪': () => { low(); }, '隱而未現': () => play('breath'), '看不出來的': low }, 14: { '會眾一知道': () => { shade(); play('light'); every(crowd, 0.12, person => person.face('glum')); }, '贖罪祭': chime, '牽到會幕前': step } }), toMarker(7, 2, '走到百姓中間'));
  const court = await cut(() => courtyard({ ...OVERCAST }, { flame: 0.6, side: 'desert' }), [1.4, 2, -12, 30, 3.2], 7.6, WIDE, { ...HIGH }), { altar } = court, elders = people([['elder', 2.8, -0.6, 'wool'], ['judah', 1.4, -1.2, 'ochre'], ['levi', 3.4, -1.8, 'sky'], ['elder', 0, -0.8, 'plum']], { sp: 2.2 }), bull = new Beast('ox', 5.2, -0.4, { sp: 2 }), elder = highPriest(11.6, -1.2); setMood('hold'); faceEveryone(elders, 'side'); elder.face('side', true); bull.rest = false;
  await tell(15, 15, { 15: { '按手': () => { elders.forEach((person, index) => bg(person.go(3.2 - (index % 2) * 0.9, -0.2 - index * 0.5))); glint(5.6, 2.4, 0, '#ffe9b0', 16); chime(); }, '宰了': () => offerUp(altar, bull) } });
  await tell(16, 18, { 16: { '帶到會幕': () => { elder.rest = ['side', false]; bg(elder.go(20, -1.6)); court.open(); bg(court.shine(1.4)); } }, 17: { '彈血七次': () => sevenTimes('彈血', TENT, 3.6, -5.2) }, 18: { '四角上': () => { elder.rest = ['side', true]; bg(elder.go(11.6, -1.2)); }, '燔祭壇的腳': () => altar.mark() } });
  await tell(19, 21, { 19: { '燒在壇上': () => { bg(altar.burn(1, 1)); altar.fragrance(6); } }, 20: { '贖罪': light, '必蒙赦免': () => { harp(); bg(tweenEnv({ ...MORNING }, 3)); faceEveryone(elders, 'pray'); altar.fragrance(8, 1.4); } }, 21: { '搬到營外': step } }, { last: 2.2 }); await fade(1, 1.4);
}

// ═════════ 三　官長 ═════════
async function ruler() {
  camp({ ...NIGHT_COURT }, { heat: 1, cloud: 0.8, tents: [[-9, 1], [7.4, 2], [18.4, 1], [27, 3]] }); starrySky(8); setMood('night'); const flame = campfire(4.6, 0, 0.8), chief = people([['judah', 6.8, -0.6, 'plum']], { sp: 2.6 })[0]; chief.face('side', true); enter(-1.6, 1.9, -8, 24, 3.2); await title(3);
  await both(toMarker(2.6, 1.9, '走到官長的火堆旁', { color: '#ffd8a0' }), tell(22, 22, { 22: { '官長': () => showName(nameTag(chief, '官長'), 2.4), '誤犯了罪': () => { chief.face('glum', true); low(); flame.k = 0.5; } } }));
  const court = await cut(() => courtyard({ ...DAYBREAK }, { flame: 0.5, side: 'camp' }), [-4.6, 2, -12, 28, 3.4], null), { giver, beast } = bringers('goat', ['judah', 'plum']); setMood('light');
  await both(tell(23, 23, { 23: { '自己知道了': () => { giver.face('glum'); play('breath'); }, '公山羊': () => play('sheep') } }), toMarker(1.8, 2, '跟著官長走到壇前')); look(8, WIDE, { ...HIGH }); await approach(beast, giver);
  await tell(24, 26, { 24: { '宰於耶和華面前': () => offerUp(court.altar, beast) }, 25: { '四角上': () => court.altar.mark() }, 26: { '燒在壇上': () => court.altar.fragrance(6, 1.2), '贖了': light, '必蒙赦免': () => { harp(); giver.face('pray'); glint(giver.p.x, 2.4, 0.2, '#ffe9b0', 40); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 四　民中的人 ═════════
async function commonPeople() {
  const court = courtyard({ ...NOON }, { flame: 0.5, side: 'desert' }), { altar } = court; setMood('rest'); const { giver, beast, helpers } = bringers('goats', ['woman', 'teal']); enter(-4.6, 2, -12, 28, 3.4); await title(4);
  await both(tell(27, 28, { 27: { '誤犯了罪': () => { giver.face('glum'); low(); } }, 28: { '自己知道了': () => play('breath'), '母山羊': () => play('sheep') } }), toMarker(1.8, 2, '陪她走到壇前')); look(8, WIDE, { ...HIGH }); await approach(beast, giver);
  await tell(29, 31, { 29: { '宰了': () => offerUp(altar, beast) }, 30: { '四角上': () => { bg(helpers[0].go(10.6, -1.9)); altar.mark(); } }, 31: { '焚燒': () => bg(altar.burn(1, 1)), '馨香的祭': () => altar.fragrance(7, 1.3), '必蒙赦免': () => { harp(); giver.face('pray'); glint(giver.p.x, 2.4, 0.2, '#ffe9b0', 40); } } });
  release(1.4); const second = people([['youth', -9, -0.6, 'moss']], { sp: 3.2 })[0], sheep = new Beast('sheep', -10.6, 0.2, { sp: 3.2 }); bg(second.go(3.4, 0.2)); bg(sheep.go(5, 0, false)); bg(giver.go(-1.2, -1.6)); bg(tweenEnv({ ...SUNSET }, 8)); second.rest = ['side', false]; look(8, WIDE, { ...HIGH });
  await tell(32, 35, { 32: { '綿羊羔': () => play('sheep') }, 33: { '按手': () => { glint(5.4, 2, 0.2, '#ffe9b0', 14); chime(); }, '宰了作': () => offerUp(altar, sheep) }, 34: { '四角上': () => { bg(helpers[1].go(10.4, -1.6)); altar.mark(); } }, 35: { '燒在壇上': () => altar.fragrance(9, 1.4), '贖了': light, '必蒙赦免': () => { harp(); second.face('pray'); [second, giver].forEach(person => glint(person.p.x, 2.4, 0.2, '#ffe9b0', 30)); } } }, { last: 3 }); await fade(1, 1.6);
}

export const SCENES = [anointedPriest, wholeCongregation, ruler, commonPeople];
