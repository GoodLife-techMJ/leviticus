// 利未記第十六章：六幕。幔子內 → 拈鬮 → 香的煙雲 → 無人之地 → 洗了再進營 → 一年一次
import { Actor, Beast, P, R, S, above, age, beam, bg, carry, enter, env, fade, field, glint, later, look, me, people, plant, play, room, setMood, talk, title, toMarker, tween, tweenEnv, wait, wind } from './kit.js';
import { CLOSE, HIGH, MIDDLE, WIDE, beStill, both, chime, cut, harp, lead, light, low, step, tell } from './telling.js';
import { AFTERNOON, ALTAR, DAYBREAK, MORNING, NIGHT_COURT, NOON, SUNSET, TENT, TWILIGHT, VEIL, camp, courtyard, highPriest, holyPlace, moses, mostHolyPlace, offerUp, outsideCamp, sevenTimes, starrySky } from './sanctuary.js';
import { campfire } from './land.js';
import { faceEveryone, israelites, showName, skyHeight, vision } from './troupe.js';

// ═════════ 一　幔子內 ═════════
async function withinTheVeil() {
  const room = holyPlace({ hemiI: 0.6, keyI: 0.5 }, { burning: 0.4 }); setMood('hold'); const leader = moses(14, -1), elder = highPriest(16.4, -1); leader.face('side'); elder.face('glum', true); enter(3, 1.9, -8, 27, 3); await title(1);
  await both(tell(1, 1, { 1: { '兩個兒子': () => { low(); room.light(5); }, '曉諭摩西': () => { harp(); room.light(7); } } }), toMarker(11.6, 1.9, '走到摩西和亞倫身邊')); look(20.4, [7, 11, 9.4], { turn: 'side' });
  await tell(2, 2, { 2: { '不可隨時': () => { low(); elder.face('up'); }, '施恩座前': () => play('breath'), '死亡': low, '從雲中顯現': () => { light(); const glory = beam(VEIL, -4.2, { h: 7, w: 6, k: 0.5, color: '#fff0c0' }); bg(glory.show(1.6)); for (let i = 0; i < 60; i++) P().emit({ x: VEIL + (R() - 0.5) * 6, y: 1 + R() * 5, z: -4, vy: 0.4, life: 4, size: 0.2, color: '#f8ecd8', bright: 1, solid: 0.6, sw: 0.5 }); } } }, { last: 1.8 });
  await cut(() => courtyard({ ...DAYBREAK }, { flame: 0.5, cloud: 0.9 }), [10, 2, -10, 30, 3.2], 16, MIDDLE); const priest = highPriest(17.4, -1); new Beast('ox', 9, 0.4, { sp: 1 }); new Beast('ram', 6.4, 0.6, { sp: 1 }); priest.face('side', true);
  await tell(3, 3, { 3: { '公牛犢': () => { play('sheep'); glint(9.4, 2.4, 0.6, '#ffe9b0', 14); }, '公綿羊': () => glint(6.6, 2, 0.8, '#ffe9b0', 14) } }); look(17, CLOSE, { turn: 'side' });
  await tell(4, 5, { 4: { '聖內袍': () => { priest.kind = 'aaronlinen'; bg(priest.wear('light', '#ffffff')); play('rise'); chime(); }, '冠冕': () => play('star'), '聖服': light, '用水洗身': () => { play('splash'); glint(17.4, 1.6, -0.6, '#c8f0ff', 30); } }, 5: { '兩隻公山羊': () => { const goats = [new Beast('goat', -4, 0.4, { sp: 3.6 }), new Beast('goats', -6, 0.9, { sp: 3.6 })]; goats.forEach((goat, index) => bg(goat.go(12 + index * 1.8, 0.4 + index * 0.4))); look(14, WIDE, { ...HIGH }); play('sheep'); }, '為燔祭': chime } }, { last: 2 }); await fade(1, 1.4);
}

// ═════════ 二　拈鬮 ═════════
async function castingLots() {
  const court = courtyard({ ...MORNING }, { flame: 0.5, side: 'camp', cloud: 0.9 }), { altar } = court; setMood('hold'); const elder = highPriest(17, -1, 'linen'), goats = [new Beast('goat', 13.4, 0, { sp: 1.6 }), new Beast('goats', 20.6, 0, { sp: 1.6, flip: true })], crowd = israelites(8, -4, { spacing: 1.1, adultsOnly: true }), bull = new Beast('ox', 11, -1.4, { sp: 2 }); faceEveryone(crowd, 'side'); elder.face('down'); enter(3, 2, -8, 30, 3.4); await title(2);
  await both(tell(6, 7, { 6: { '公牛奉上': () => { elder.face('side', true); glint(11.4, 2.4, -1.2, '#ffe9b0', 14); }, '本家贖罪': chime }, 7: { '會幕門口': () => { play('sheep'); elder.face('down'); } } }), toMarker(9.6, 2, '走到會幕門口')); look(17, WIDE, { ...HIGH }); const lots = new Actor('lots', 17, 0.4, { y: 2.2, shadow: false });
  await tell(8, 8, { 8: { '拈鬮': () => { play('step'); bg(tween(2, t => { lots.p.y = 2.2 + Math.abs(Math.sin(t * 14)) * 0.7 * (1 - t * 0.4); })); }, '歸與耶和華': () => { lots.remove(); showName(talk('歸與耶和華', above(goats[0].p, 2.4)), 5); glint(13.6, 1.8, 0.2, '#ffe9b0', 26); light(); }, '歸與阿撒瀉勒': () => { showName(talk('歸與阿撒瀉勒', above(goats[1].p, 2.4)), 5); glint(20.4, 1.8, 0.2, '#c8b8e8', 26); play('breath'); } } });
  await tell(9, 10, { 9: { '獻為贖罪祭': () => { bg(goats[0].go(11.4, 0, true)); chime(); } }, 10: { '活著': () => { goats[1].jump(); play('sheep'); }, '用以贖罪': harp, '曠野去': () => { wind(24); play('breath'); goats[1].rest = false; } } }, { last: 2.4 }); altar.fragrance(3); await fade(1, 1.4);
}

// ═════════ 三　香的煙雲 ═════════
async function cloudOfIncense() {
  const court = courtyard({ ...NOON }, { flame: 0.6, cloud: 1 }), { altar } = court; setMood('hold'); const elder = highPriest(5.8, -0.7, 'linen'), bull = new Beast('ox', 4.6, 0.6, { sp: 2 }); elder.face('side'); enter(-3, 2, -8, 30, 3.2); await title(3); await toMarker(1.8, 2, '走到壇的旁邊'); look(8, WIDE, { ...HIGH }); await tell(11, 11, { 11: { '宰了': () => offerUp(altar, bull), '贖罪': chime } });
  await tell(12, 12, { 12: { '香爐': () => { elder.censer = carry('censer', elder, 0.42, 0.7, { scale: 0.7, sink: 0 }); play('pop'); }, '盛滿火炭': () => { play('fire'); glint(elder.p.x + 0.4, 1.8, 0, '#ff9a50', 26); }, '搗細的香料': harp, '帶入幔子內': () => { elder.rest = ['up', false]; elder.sp = 4; bg(elder.go(TENT, -3)); court.open(); bg(court.shine(1.4)); look(20, WIDE, { ...HIGH, d: 3 }); } } }, { last: 1.6 });
  // 幔子裡面：只有他一個人，旅人不進去
  const inner = await cut(() => mostHolyPlace({}, { cloud: 0.1 }), [2, 1.9, -6, 18, 2], 9.4, MIDDLE, { up: [3.4, 3], hidden: true }); setMood('light'); const priest = highPriest(3.6, -1, 'linen'); priest.sp = 1.6; priest.rest = ['side', false]; const censer = carry('censer', priest, 0.42, 0.7, { scale: 0.7, sink: 0 }); bg(priest.go(7, -1.2));
  await tell(13, 14, { 13: { '香放在火上': () => { play('fire'); glint(censer.p.x, censer.p.y + 0.6, -0.8, '#ffb060', 20); }, '煙雲遮掩': () => { bg(inner.to(0.9, 1, 3)); play('breath'); light(); }, '免得他死亡': () => { priest.face('bow'); low(); } }, 14: { '東面': () => { priest.face('side'); glint(9.8, 3.4, -2.4, '#ffb090', 12); play('star'); }, '彈血七次': () => sevenTimes('彈血', 9.6, 2, -1.6) } });
  await tell(15, 16, { 15: { '為百姓': harp, '帶入幔子內': () => { play('breath'); }, '上面和前面': () => { glint(11, 4, -2.4, '#ffb090', 16); play('star'); } }, 16: { '諸般的污穢': low, '贖罪之禮': () => { light(); bg(inner.to(1.3, 0.8, 2)); } } }, { last: 1.6 });
  // 外面：等候
  await cut(() => { const outside = courtyard({ ...AFTERNOON }, { flame: 0.4, side: 'desert', cloud: 1 }); outside.doorGlow = 0.6; israelites(12, 9, { spacing: 1, spread: 1.6, adultsOnly: true }).forEach(person => person.face('up')); setMood('hold'); }, [16, 2.1, 6, 30, 3], 19, WIDE, { ...HIGH, turn: 'up' }); me.a.mesh.visible = true; await tell(17, 17, { 17: { '不可有人': low, '直等到': () => play('breath') } }, { last: 1 }); await beStill(4.5, '在外面安靜等候'); harp(); await fade(1, 1.6);
}

// ═════════ 四　無人之地 ═════════
async function solitaryLand() {
  const court = courtyard({ ...AFTERNOON }, { flame: 0.6, side: 'camp', cloud: 0.8 }), { altar } = court; setMood('hold'); const elder = highPriest(11, -1.2, 'linen'), goat = new Beast('goats', 2.4, 0.2, { sp: 2 }), crowd = israelites(9, -7, { spacing: 1.1 }); elder.face('side', true); faceEveryone(crowd, 'side'); enter(-5, 2, -10, 28, 3.4); await title(4); await both(tell(18, 19, { 18: { '他出來': step, '四角的周圍': () => altar.mark() }, 19: { '七次': () => sevenTimes('彈血', ALTAR, altar.top + 0.4, -2.4), '使壇成聖': () => { light(); altar.fragrance(5); } } }), toMarker(0, 2, '和百姓站在一起')); look(5, MIDDLE, { turn: 'side' }); elder.rest = ['side', true]; bg(elder.go(4.2, -0.2));
  await tell(20, 21, { 20: { '活著的公山羊': () => { play('sheep'); goat.jump(); } }, 21: { '兩手按在': () => { glint(2.8, 2, 0.4, '#ffe9b0', 14); chime(); }, '罪孽過犯': () => { low(); faceEveryone(crowd, 'glum'); crowd.forEach((person, index) => later(index * 0.12, () => { for (let i = 0; i < 5; i++) P().emit({ x: person.p.x, y: 1.6 + R() * 0.6, z: person.p.z + 0.4, vx: (goat.p.x - person.p.x) / 2.2, vy: 0.2, life: 2.3, size: 0.13, color: '#4a4058', bright: 0.6, solid: 0.7 }); })); }, '歸在羊的頭上': () => { goat.a.u.uTint.value.set('#2a2440').multiplyScalar(0.1); low(); }, '送到曠野去': () => { faceEveryone(crowd, 'side'); play('breath'); } } }, { last: 1.4 });
  // 曠野：送羊走
  await cut(() => { S.place = 'paran'; field({ ...SUNSET, hemiI: 1.1 }, { x0: -36, w: 150, hill: 1.6, n: 80, fl: 0, cr: 0, sun: null }); plant([[-6, -5.6, 'rock:1', 0.9], [16, -5.8, 'olive', 0.8], [40, -5.6, 'rock:3', 1.1], [62, -6, 'rock:2', 1]]); setMood('dust'); wind(30); }, [0, 1.9, -4, 58, 3.6], null); const guide = people([['issa', -2, -0.4, 'clay']], { sp: 3.8 })[0], sent = lead('goats', -3, 0.9, { behind: 2.2, speed: 4.2 }); guide.follow(1.7);
  await both(tell(22, 22, { 22: { '放在曠野': step, '擔當他們': low, '無人之地': () => play('breath') } }, { hold: 1, last: 2 }), toMarker(24, 1.9, '跟著羊走進曠野', { color: '#ffd0a0' })); sent.release(); guide.stay(); look(28, WIDE, { turn: 'side', up: [3, 2.6] }); sent.sp = 2.4; bg(sent.go(52, -1.4, false)); bg(tween(9, t => { sent.a.u.uBirth.value = Math.max(0.001, 1 - Math.max(0, t - 0.7) / 0.3); }, t => t)); for (let i = 0; i < 3; i++) later(i * 1.6, () => wind(20)); await wait(4.6); harp(); await wait(2.4); await fade(1, 1.8);
}

// ═════════ 五　洗了再進營 ═════════
async function washedAndBack() {
  const court = courtyard({ ...SUNSET }, { flame: 0.5, cloud: 0.9 }), { altar } = court; setMood('rest'); const elder = highPriest(23.8, -1.2, 'linen'); elder.face('side', true); enter(12, 2, 0, 30, 3.2); await title(5); court.open(); await both(tell(23, 23, { 23: { '細麻布衣服脫下': () => { elder.face('down'); play('breath'); chime(); } } }), toMarker(18, 2, '走到會幕門口')); look(20, MIDDLE, { turn: 'side' });
  await tell(24, 25, { 24: { '用水洗身': () => { play('splash'); glint(elder.p.x, 1.6, -0.8, '#c8f0ff', 30); }, '穿上衣服': () => { elder.kind = 'aaronpriest'; bg(elder.wear('robeblue', '#fff0c0')); play('rise'); light(); }, '百姓的燔祭': () => { elder.rest = ['side', true]; elder.sp = 4; bg(elder.go(11.4, -1)); look(10, WIDE, { ...HIGH }); }, '贖罪': harp }, 25: { '焚燒': () => { bg(altar.burn(1, 1)); altar.fragrance(9, 1.5); } } }, { last: 1.4 });
  await cut(() => outsideCamp({ ...TWILIGHT }, { ashes: 18, cloud: 0.8, heat: 0.8 }), [2, 1.9, -8, 28, 3.2], 9, WIDE, { turn: 'side', up: [3, 2.8] }); const guide = people([['issa', 24, -0.6, 'clay']], { sp: 2.6 })[0], burner = people([['levi', 16.6, -0.9, 'sky']], { sp: 2.4 })[0], basin = new Actor('washbasin', 7, 0.4, { scale: 1.2 }); burner.face('side'); guide.rest = ['side', true]; bg(guide.go(8.4, 0)); setMood('rest');
  await tell(26, 28, { 26: { '洗衣服': () => { play('splash'); glint(guide.p.x, 1.4, 0.2, '#c8f0ff', 24); }, '然後進營': () => { bg(guide.go(-2, -0.4)); harp(); } }, 27: { '搬到營外': step, '用火焚燒': () => { const blaze = campfire(18, -1, 1.1); blaze.smoke = true; play('fire'); } }, 28: { '焚燒的人': () => { burner.rest = ['side', true]; bg(burner.go(8.4, 0)); }, '用水洗身': () => { play('splash'); glint(basin.p.x + 1, 1.4, 0.6, '#c8f0ff', 24); }, '然後進營': () => { bg(burner.go(-2, -0.4)); chime(); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 六　一年一次 ═════════
async function onceAYear() {
  camp({ ...TWILIGHT }, { cloud: 1, heat: 0.9 }); setMood('rest'); const homes = israelites(12, -2, { spacing: 1.5, spread: 1.6 }); faceEveryone(homes, 'bow'); [2, 12].forEach(x => campfire(x, 0.8, 0.5)); const lights = starrySky(8, 220); lights.u.k.value = 0; enter(-6, 2, -10, 28, 3); await title(6);
  await both(tell(29, 30, { 29: { '七月初十日': () => { chime(); age('七月初', 10, '日'); later(3, () => age()); }, '刻苦己心': low, '寄居在你們': () => play('breath') }, 30: { '贖罪': light, '得以潔淨': () => { harp(); homes.forEach((person, index) => later(index * 0.1, () => { person.face('down'); glint(person.p.x, 2, person.p.z + 0.2, '#fff4d0', 10); })); } } }), toMarker(6, 2, '走到營的中間')); look(8, WIDE, { ...HIGH, turn: 'up' });
  await tell(31, 31, { 31: { '聖安息日': () => { bg(tweenEnv({ ...NIGHT_COURT }, 4)); bg(tween(4, t => { lights.u.k.value = t; })); harp(); } } }); await beStill(6, '甚麼工都不做，安靜地站著', progress => { if (progress > 0.5) env.stars = 1.2 + progress; });
  const garment = vision([['garment', -1.6, 1.1], ['human:priest:down:light', 1.4, 1]], 8, skyHeight(7, 5.4)); await tell(32, 34, { 32: { '接續他父親': () => garment.show(0.4), '細麻布的聖衣': light }, 33: { '至聖所': harp, '眾祭司': chime, '百姓贖罪': () => homes.forEach(person => glint(person.p.x, 2, person.p.z + 0.2, '#ffe9b0', 6)) }, 34: { '永遠的定例': () => garment.hide(), '一年一次': () => { light(); bg(tweenEnv({ ...DAYBREAK }, 4)); bg(tween(4, t => { lights.u.k.value = 1 - t; })); }, '行了': harp } }, { last: 3.4 }); await fade(1, 1.8);
}

export const SCENES = [withinTheVeil, castingLots, cloudOfIncense, solitaryLand, washedAndBack, onceAYear];
