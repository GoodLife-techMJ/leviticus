// 利未記第七章：四幕。大家均分 → 為感謝獻上 → 脂油和血 → 搖的胸，舉的腿
import { Actor, age, bg, carry, enter, fade, figure, fly, gather, glint, look, me, people, play, setMood, tally, title, toMarker, tween, tweenEnv, wind } from './kit.js';
import { HIGH, MIDDLE, WIDE, both, chime, cut, every, harp, light, low, step, tell } from './telling.js';
import { AFTERNOON, DAYBREAK, MORNING, NOON, OVERCAST, SUNSET, TWILIGHT, approach, bringers, camp, courtyard, highPriest, moses, offerUp, priests, waveOffering } from './sanctuary.js';
import { campfire } from './land.js';
import { faceEveryone, israelites, skyHeight, vision } from './troupe.js';
import { giveStaff } from './signs.js';


// ═════════ 一　大家均分 ═════════
async function sharedAlike() {
  const { altar } = courtyard({ ...MORNING }, { flame: 0.5 }); setMood('hold'); const { giver, beast, helpers } = bringers('ram', ['youth', 'moss'], { ministers: 3 }); enter(-4.6, 2, -12, 28, 3.4); await title(1);
  await both(tell(1, 1, { 1: { '贖愆祭的條例': chime, '至聖的': light } }), toMarker(1.8, 2, '牽著公羊走到壇前')); look(8, WIDE, { ...HIGH }); await approach(beast, giver);
  await tell(2, 5, { 2: { '宰贖愆祭牲': () => offerUp(altar, beast), '周圍': () => altar.mark() }, 3: { '肥尾巴': () => bg(helpers[0].go(10.6, -1.9)) }, 4: { '一概取下': () => bg(helpers[1].go(11.8, -2)) }, 5: { '焚燒': () => { bg(altar.burn(1, 1)); altar.fragrance(7, 1.2); } } });
  const five = [...helpers, ...priests([18.6, -1.3], [20.4, -1])], baskets = five.map((person, index) => new Actor('breadbasket', 16.4, 1.2, { scale: 0.7, birth: 0.001, shadow: false })); five.forEach((person, index) => { person.rest = ['down', false]; bg(person.go(12.8 + index * 2, -0.7)); }); look(16.8, WIDE, { ...HIGH });
  await tell(6, 10, { 6: { '都可以吃': chime, '聖處吃': step }, 7: { '是一個條例': light, '得這祭物': () => play('pop') }, 8: { '燔祭牲的皮': () => glint(12.8, 2, -0.5, '#ffe9b0', 12) }, 9: { '爐中烤的': () => { baskets.forEach(basket => bg(basket.birth(0.5))); play('fire'); }, '歸那獻祭': chime }, 10: { '亞倫的子孫': harp, '大家均分': () => { light(); baskets.forEach((basket, index) => bg(fly(basket, () => [12.8 + index * 2, 0.8, 0.3], 0.9, 1.2))); every(five, 0.2, person => { glint(person.p.x, 1.8, 0.3, '#ffe9b0', 10); play('pop'); }); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 二　為感謝獻上 ═════════
async function forThanksgiving() {
  const breads = ['bread', 'flatbread', 'leavenedloaf', 'breadbasket']; camp({ ...NOON }); setMood('life'); const family = people([['man', 14.6, -1.2, 'ochre'], ['woman', 16, -1.4, 'rose'], ['girl', 17.2, -1, 'sun', 0.7]], { sp: 2.6 }); new Actor('oven', 12, -1.6); const food = breads.map((art, index) => new Actor(art, -0.6 + index * 3.6, 0.8 + (index % 2) * 0.8)); enter(-4.6, 2, -10, 26, 3.4); await title(2);
  await both(tell(11, 13, { 11: { '條例': chime }, 12: { '為感謝獻上': harp, '無酵餅': () => play('pop'), '薄餅': () => play('pop'), '感謝祭': light }, 13: { '有酵的餅': chime } }), gather(food, '收齊感謝祭的餅', loaf => { bg(fly(loaf, () => [me.p.x, me.p.y + 1.8, me.p.z], 0.5, 0.7).then(() => loaf.remove())); glint(loaf.p.x, 1.6, loaf.p.z, '#ffe9b0', 10); }, 1.3));
  const court = await cut(() => courtyard({ ...AFTERNOON }, { flame: 0.6, side: 'camp' }), [1.8, 2, -12, 28, 3.4], 6.4, MIDDLE), { altar } = court, minister = priests([5.6, -0.7])[0], givers = people([['man', 3.6, -0.6, 'ochre'], ['woman', 2.4, -1.3, 'rose'], ['girl', 1.2, -0.9, 'sun', 0.7]], { sp: 2.4 }); setMood('life'); faceEveryone(givers, 'side'); minister.face('side', true); const load = carry('breadbasket', minister, 0.4, 0.9, { scale: 0.6, sink: 0 });
  await tell(14, 14, { 14: { '一個餅': chime, '舉祭': () => { bg(tween(1.6, t => { load.dy = 0.9 + Math.sin(t * Math.PI * 0.5) * 1.2; })); light(); harp(); altar.fragrance(7, 1.2); faceEveryone(givers, 'pray'); } } });
  // 吃的日子：當天、第二天、第三天
  await cut(() => { camp({ ...SUNSET }, { heat: 0.7, cloud: 0.8 }); setMood('rest'); campfire(13.6, 0.2, 0.8); new Actor('tablemat', 9, 0.2, { sink: 0.5, shadow: false }); }, [3.4, 1.9, -8, 24, 3.2], 9, MIDDLE); const meal = new Actor('meal', 9, 0.3), table = people([['man', 6.4, -0.9, 'ochre'], ['woman', 7.8, -1.3, 'rose'], ['widow', 10, -1.3, 'plum'], ['stranger', 11.4, -0.9, 'teal'], ['girl', 8.9, -1.6, 'sun', 0.7]], { sp: 2 }); faceEveryone(table, 'down');
  await tell(15, 17, { 15: { '獻的日子吃': () => { bg(tally('第', 0, 1, '天', 0.4)); harp(); }, '留到早晨': low }, 16: { '還願': chime, '第二天': () => { bg(tally('第', 1, 2, '天', 0.6)); bg(tweenEnv({ ...DAYBREAK }, 1.4)); } }, 17: { '第三天': () => { bg(tally('第', 2, 3, '天', 0.6)); bg(tweenEnv({ ...TWILIGHT }, 1.4)); }, '用火焚燒': () => { age(); bg(fly(meal, () => [13.6, 1.4, 0.2], 1, 1.4).then(() => meal.remove())); play('fire'); } } });
  faceEveryone(table, 'side'); await tell(18, 21, { 18: { '必不蒙悅納': low, '罪孽': low }, 19: { '不可吃': low, '潔淨的人': chime }, 20: { '剪除': low }, 21: { '不潔淨的物': () => play('breath'), '必從民中剪除': low } }, { last: 1.8 }); await fade(1, 1.4);
}

// ═════════ 三　脂油和血 ═════════
async function fatAndBlood() {
  camp({ ...OVERCAST }, { tents: [[-9, 3], [24, 1]] }); setMood('hold'); const leader = giveStaff(moses(12.6, -0.9)), crowd = israelites(9, 0.4, { spacing: 1.1, spread: 1.6 }); leader.face('side', true); faceEveryone(crowd, 'side'); enter(-5, 2, -10, 26, 3.4); await title(3); await both(tell(22, 22, { 22: harp }), toMarker(4.4, 2, '走到摩西和百姓中間')); look(9, MIDDLE, { turn: 'side' });
  const signs = vision([['beast:ox', -3.4, 0.8], ['beast:sheep', -0.4, 0.9], ['beast:goat', 2.2, 0.9]], 9, skyHeight(6, 4.8)); await tell(23, 25, { 23: { '曉諭': () => leader.face('down'), '牛的脂油': () => signs.only(0), '綿羊的脂油': () => signs.only(1), '山羊的脂油': () => signs.only(2), '不可吃': low }, 24: { '野獸撕裂': low, '別的使用': chime }, 25: { '火祭牲畜': light, '剪除': low } }); signs.hide(0.8);
  const living = vision([['sky:raven', -2, 1], ['beast:deer', 1.2, 0.9]], 9, skyHeight(6, 4.8)); await tell(26, 27, { 26: { '一切的住處': chime, '雀鳥的血': () => living.only(0), '野獸的血': () => living.only(1), '不可吃': low }, 27: { '剪除': () => { low(); crowd.forEach(person => person.face('bow')); } } }, { last: 2.2 }); await fade(1, 1.4);
}

// ═════════ 四　搖的胸，舉的腿 ═════════
async function waveAndHeave() {
  const court = courtyard({ ...NOON }, { flame: 0.55, side: 'desert' }), { altar } = court; setMood('light'); const giver = people([['man', 1.2, -0.6, 'clay']], { sp: 2.6 })[0], helpers = priests([5.8, -0.8], [11.4, -1.3]), elder = highPriest(12.8, -1.5); helpers[0].face('side', true); helpers[1].face('side', true); elder.face('side', true); giver.face('side'); const load = carry('breadbasket', giver, 0.4, 0.8, { scale: 0.6, sink: 0 }); enter(-5, 2, -12, 28, 3.4); await title(4);
  await both(tell(28, 29, { 28: harp, 29: { '取些來': chime } }), toMarker(1.8, 2, '走到他身邊')); look(6, MIDDLE, { turn: 'side' }); bg(giver.go(4, -0.6));
  await tell(30, 31, { 30: { '親手獻給': () => glint(giver.p.x, 1.8, 0, '#ffe9b0', 14), '搖一搖': () => { bg(waveOffering(load)); light(); harp(); } }, 31: { '在壇上焚燒': () => { bg(altar.burn(1, 1)); altar.fragrance(7, 1.3); }, '歸亞倫': () => { load.drop(); helpers[0].load = carry('breadbasket', helpers[0], 0.4, 0.8, { scale: 0.6, sink: 0 }); chime(); } } });
  await tell(32, 34, { 32: { '舉祭': () => { bg(tween(2, t => { helpers[0].load.dy = 0.8 + Math.sin(t * Math.PI) * 1.2; })); play('breath'); } }, 33: { '為分': () => { helpers[0].rest = ['side', false]; bg(helpers[0].go(11, -0.8)); look(10, WIDE, { ...HIGH }); } }, 34: { '搖的胸': chime, '永得的分': () => { harp(); glint(12.8, 2.4, -1, '#ffe9b0', 20); } } });
  // 西奈山：前七章的總結
  await cut(() => { camp({ ...SUNSET }, { cloud: 1, heat: 0.5, tents: [[-10, 1], [25, 2]] }); setMood('light'); }, [3, 2, -8, 24, 3.2], 9, WIDE, { ...HIGH }); const leader = giveStaff(moses(11, -1)); leader.face('up'); israelites(10, -2, { spacing: 1.1 }).forEach(person => person.face('up'));
  const five = vision([['beast:ox', -4.6, 0.62], ['flourbowl', -2.3, 1], ['beast:goat', 0, 0.76], ['beast:ram', 2.3, 0.76], ['breadbasket', 4.6, 0.9]], 9, skyHeight(7, 5.6)), clothing = figure('human:aaronpriest:down:robeblue', 9, skyHeight(9.8, 7.4), -3.2, { k: 0.8 });
  await tell(35, 38, { 35: { '受膏的分': chime }, 36: { '世世代代': harp }, 37: { '燔祭': () => five.only(0), '素祭': () => five.only(1), '贖罪祭': () => five.only(2), '贖愆祭': () => five.only(3), '平安祭': () => five.only(4), '承接聖職': () => { bg(clothing.form(0.9)); light(); } }, 38: { '西奈山': () => { play('rumble'); harp(); }, '西奈曠野': () => wind(30) } }, { last: 3 }); await fade(1, 1.6);
}

export const SCENES = [sharedAlike, forThanksgiving, fatAndBlood, waveAndHeave];
