// 利未記第九章：四幕。到了第八天 → 為自己 → 為百姓 → 榮光顯現
import { Beast, P, R, age, bg, carry, enter, face, fade, flash, gather, glint, later, look, people, play, rig, setMood, tally, title, toMarker, tween, tweenEnv, vanish, wait, wander } from './kit.js';
import { HIGH, MIDDLE, WIDE, beStill, both, chime, cut, every, harp, lead, light, step, tell } from './telling.js';
import { AFTERNOON, ALTAR, DAYBREAK, LAVER, MORNING, NOON, SUNSET, TENT, approach, camp, courtyard, highPriest, moses, offerUp, sons, toAltar, waveOffering } from './sanctuary.js';
import { faceEveryone, israelites, shiftEveryone } from './troupe.js';
import { giveStaff } from './signs.js';

// ═════════ 一　到了第八天 ═════════
async function eighthDay() {
  camp({ ...DAYBREAK }, { heat: 0.4, cloud: 0.9 }); setMood('light'); const leader = giveStaff(moses(15.4, -1)), elder = highPriest(17.4, -1), elders = people([['elder', 19, -1.5, 'wool'], ['levi', 20.2, -1, 'sky'], ['judah', 21.4, -1.5, 'ochre']], { sp: 2.4 }); leader.face('side'); elder.face('side', true); faceEveryone(elders, 'side', true); const beasts = [['ox', -3, 0.4, 0.8], ['ram', 1.6, 0.9, 1], ['goat', 5.6, 0.4, 1], ['sheep', 9.4, 1, 1]].map(([kind, x, z, scale]) => wander(new Beast(kind, x, z, { s: scale, sp: 1 }).a, 0.8, 0.5)); enter(-6.6, 2.1, -10, 28, 3.6); await title(1);
  await both(tell(1, 2, { 1: { '第八天': () => { bg(tally('第', 7, 8, '天', 1)); harp(); }, '眾長老': step }, 2: { '公牛犢': () => { age(); play('sheep'); }, '公綿羊': () => play('sheep'), '沒有殘疾的': chime } }), gather(beasts, '把今天要獻的牲畜找齊', beast => { glint(beast.p.x, 1.9, beast.p.z + 0.2, '#ffe9b0', 14); play('sheep'); beast.goto = { x: 12 + R() * 2.4, z: 0.8 }; }, 1.6));
  await toMarker(12.4, 2, '走到摩西面前'); look(16.6, MIDDLE, { turn: 'side' }); await tell(3, 4, { 3: { '公山羊': () => leader.face('side', true), '一歲': chime }, 4: { '平安祭': harp, '素祭': () => play('pop'), '今天耶和華': () => { light(); bg(tweenEnv({ ...MORNING }, 3)); faceEveryone(elders, 'up'); } } });
  const court = await cut(() => courtyard({ ...MORNING }, { flame: 0.3, cloud: 1 }), [2, 2.1, -12, 30, 3.4], 9, WIDE, { ...HIGH }), guide = moses(11.2, -1.2), priest = highPriest(6, -0.9), crowd = israelites(10, -3.4, { spacing: 1.02, z: 0.2, spread: 1.6, adultsOnly: true }); setMood('hold'); guide.face('side', true); priest.face('side'); faceEveryone(crowd, 'side');
  await tell(5, 7, { 5: { '近前來': () => { bg(shiftEveryone(crowd, 1.2)); step(); }, '站在耶和華面前': () => faceEveryone(crowd, 'up') }, 6: { '榮光': () => { bg(court.shine(1)); light(); } }, 7: { '就近壇前': () => { priest.rest = ['up', false]; bg(priest.go(7, -1.2)); }, '贖罪祭和燔祭': chime, '百姓的供物': harp } }, { last: 2 }); await fade(1, 1.4);
}

// ═════════ 二　為自己 ═════════
async function forHimself() {
  const court = courtyard({ ...NOON }, { flame: 0.4, side: 'camp', cloud: 0.9 }), { altar } = court; setMood('hold'); const elder = highPriest(1.6, -0.6), family = sons(10.8, -1.1), calf = lead('ox', -6, 0.6, { behind: -2, scale: 0.72 }); elder.face('side'); faceEveryone(family, 'side', true); enter(-4, 2, -12, 28, 3.4); await title(2); await toMarker(0.4, 2, '把牛犢牽給亞倫'); look(8, WIDE, { ...HIGH }); await approach(calf, elder);
  await tell(8, 11, { 8: { '牛犢': () => offerUp(altar, calf) }, 9: { '兒子把血奉給': () => bg(family[0].go(10.4, -1.7)), '四角上': () => altar.mark() }, 10: { '燒在壇上': () => { bg(altar.burn(0.9, 1)); altar.fragrance(6); }, '照耶和華': harp }, 11: { '燒在營外': step } });
  const ram = new Beast('ram', -7, 0.4, { sp: 4.6 }); bg(ram.go(5, 0)); elder.rest = ['side', false]; await tell(12, 14, { 12: { '宰了燔祭牲': () => offerUp(altar, ram), '灑在壇': () => altar.mark() }, 13: { '一塊一塊地': () => every(family, 0.5, () => { bg(toAltar(altar, 'firewood', { x: 11, z: -1 }, { scale: 0.4 })); }) }, 14: { '洗了': () => { bg(family[3].go(LAVER - 1.4, -1.4)); play('splash'); glint(LAVER, 3, -2.6, '#c8f0ff', 18); }, '燒在壇上的燔祭': () => { altar.fragrance(8, 1.4); harp(); elder.face('pray'); } } }, { last: 2.2 }); await fade(1, 1.4);
}

// ═════════ 三　為百姓 ═════════
async function forThePeople() {
  const court = courtyard({ ...AFTERNOON }, { flame: 0.6, side: 'desert', cloud: 0.9 }), { altar } = court; setMood('light'); const elder = highPriest(6, -0.8), family = sons(10.8, -1.1, ['nadab', 'abihu', 'eleazar']), crowd = israelites(8, -8, { spacing: 1.1, z: -0.4, spread: 1.4 }); faceEveryone(crowd, 'side'); faceEveryone(family, 'side', true); elder.face('side', true); const goat = lead('goat', -10, 0.8, { behind: -1.9 }); enter(-6.6, 2, -14, 28, 3.6); await title(3);
  await both(tell(15, 15, { 15: { '百姓的供物': harp, '公山羊': () => play('sheep') } }), toMarker(1.6, 2, '把百姓的供物帶到壇前')); look(8, WIDE, { ...HIGH }); await approach(goat, elder); offerUp(altar, goat); await tell(16, 17, { 16: { '照例而獻': () => { chime(); altar.mark(); } }, 17: { '一滿把': () => bg(toAltar(altar, 'flourbowl', { x: 5, z: 0 })), '早晨的燔祭': () => altar.fragrance(5) } });
  const ox = new Beast('ox', -9, 0.2, { sp: 4.4 }), ram = new Beast('ram', -11.4, 0.9, { sp: 4.6 }); bg(ox.go(4.6, 0)); bg(ram.go(2.6, 0.6)); bg(shiftEveryone(crowd, 4));
  await tell(18, 21, { 18: { '公牛和公綿羊': () => { play('sheep'); }, '血遞給': () => { offerUp(altar, ox); later(0.8, () => offerUp(altar, ram)); }, '周圍': () => altar.mark() }, 19: { '遞給他': () => bg(family[1].go(10.4, -1.6)) }, 20: { '燒在壇上': () => { bg(altar.burn(1, 1)); altar.fragrance(7, 1.3); } }, 21: { '搖祭': () => { elder.load = carry('breadbasket', elder, 0.36, 0.9, { scale: 0.52, sink: 0 }); elder.face('side'); }, '搖一搖': () => { bg(waveOffering(elder.load)); light(); harp(); faceEveryone(crowd, 'pray'); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 四　榮光顯現 ═════════
async function gloryAppears() {
  const court = courtyard({ ...SUNSET }, { flame: 0.22, cloud: 1 }), { altar } = court; setMood('light'); const elder = highPriest(10.6, -0.9), leader = moses(12.2, -1.3), crowd = israelites(16, -4, { spacing: 0.86, z: 0.4, spread: 2.2 }); faceEveryone(crowd, 'side'); elder.face('side', true); leader.face('side', true); enter(-6.6, 2.1, -12, 32, 3.4); await title(4); await toMarker(4.4, 2.1, '和百姓站在一起'); look(9, WIDE, { ...HIGH });
  await tell(22, 22, { 22: { '向百姓舉手': () => { elder.face('pray', true); harp(); }, '祝福': () => { crowd.forEach((person, index) => later(index * 0.06, () => glint(person.p.x, 2.4, person.p.z + 0.2, '#ffe9b0', 6))); light(); }, '就下來了': () => { elder.face('side'); } } });
  elder.rest = leader.rest = ['up', false]; look(18, WIDE, { ...HIGH }); bg(leader.go(25.4, -2.6)); bg(elder.go(26.8, -2.6)); court.open(); await wait(3.4); [elder, leader].forEach(person => bg(vanish(person))); await wait(0.8); court.close(); await beStill(4, '和百姓一起安靜等候', progress => { court.doorGlow = progress * 0.8; });
  court.open(); [elder, leader].forEach(person => { person.a.mesh.visible = true; bg(person.a.birth(0.6)); person.rest = ['down', false]; bg(person.go(person.p.x - 2, -1.2)); });
  await tell(23, 23, { 23: { '又出來': step, '祝福': () => { harp(); elder.face('pray'); }, '榮光': () => { light(); play('rise'); bg(court.shine(3, 2)); bg(court.column.morph(1, 2)); bg(court.column.to(1, 1)); bg(tweenEnv({ hemiI: 1.5, keyI: 2, hemi: '#fff0c8' }, 2)); glint(TENT, 6, -5.6, '#fff0b0', 80); faceEveryone(crowd, 'up'); } } });
  look(12, WIDE, { ...HIGH, d: 1.6 }); await wait(0.8); await tell(24, 24, { 24: { '有火從耶和華面前': () => { play('rumble'); play('fire'); rig.shake = 0.5; bg(tween(1.6, t => { const x = TENT + (ALTAR - TENT) * t, y = 4.4 + Math.sin(t * Math.PI) * 3; for (let i = 0; i < 12; i++) P().emit({ x: x + (R() - 0.5) * 1.4, y: y + (R() - 0.5) * 1.2, z: -3 + R() * 0.8, vx: -2, vy: (R() - 0.5) * 1.4, life: 1.1, size: 0.16 + R() * 0.12, color: ['#ffb040', '#ffe08a', '#ff8a30'][i % 3], bright: 2 }); }, t => t).then(() => { flash.white = 0.7; bg(tween(1, t => { flash.white = 0.7 * (1 - t); rig.shake = 0.5 * (1 - t); })); altar.level = 1; bg(altar.burn(1, 0.1)); altar.fragrance(12, 2); glint(ALTAR, altar.top + 1, -2.4, '#ffe08a', 90); })); }, '眾民一見': () => { harp(); crowd.forEach((person, index) => later(index * 0.05, () => person.face('pray'))); }, '俯伏在地': () => { play('low'); crowd.forEach((person, index) => later(index * 0.04, () => person.face('bow'))); face('up'); } } }, { last: 4 }); await fade(1, 1.8);
}

export const SCENES = [eighthDay, forHimself, forThePeople, gloryAppears];
