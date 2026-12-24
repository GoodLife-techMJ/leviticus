// 利未記第十五章：四幕。到晚上 → 計算七天 → 水和日落 → 第八天
// 說的是身體的事：畫面只畫帳棚、水和日落
import { Actor, age, bg, enter, fade, glint, lampV, look, moonTo, people, play, ripple, setMood, splash, tally, title, toMarker, tweenEnv } from './kit.js';
import { HIGH, MIDDLE, WIDE, both, carryTo, chime, cut, harp, light, low, step, tell } from './telling.js';
import { AFTERNOON, DAYBREAK, MORNING, NIGHT_COURT, NOON, SUNSET, TWILIGHT, camp, courtyard, doves, priests, starrySky, toAltar } from './sanctuary.js';
import { shore } from './land.js';
import { faceEveryone } from './troupe.js';

const wash = (x, z = 0.4) => { play('splash'); glint(x, 1.4, z, '#c8f0ff', 22); };
const sunsetAndDawn = (seconds = 2.4) => tweenEnv({ ...TWILIGHT }, seconds).then(() => play('star'));

// ═════════ 一　到晚上 ═════════
async function untilEvening() {
  camp({ ...NOON }, { tents: [[-8, 1], [8, 3], [22, 2]] }); setMood('hold'); const things = [['mat', 6.2, -0.6], ['stool', 10.4, -0.5]].map(([art, x, z]) => new Actor(art, x, z)); new Actor('cistern', -3.4, -1.8, { scale: 0.9 }); const patient = people([['ill', 8.2, -1.4, 'dim']], { sp: 1.8 })[0], helpers = people([['youth', 13.4, -1, 'moss'], ['woman', 14.8, -1.3, 'teal']], { sp: 2 }); new Actor('washbasin', 12, 0.4, { scale: 1.2 }); patient.face('glum'); faceEveryone(helpers, 'side', true); enter(-6.4, 1.9, -10, 26, 3.4); await title(1);
  await both(tell(1, 5, { 1: harp, 2: { '不潔淨': low }, 3: { '不潔淨': low }, 4: { '床': () => glint(6.2, 1.2, -0.3, '#a8b4d8', 12), '所坐的物': () => glint(10.4, 1.4, -0.2, '#a8b4d8', 12) }, 5: { '洗衣服': () => wash(12), '用水洗澡': () => wash(12) } }), carryTo('jar', [-3.4, 1.8], [10.6, 1.8], '到水池提水', '把水倒進盆裡', { color: '#c8e8ff' })); wash(12); look(10.4, MIDDLE, { turn: 'side' });
  bg(tweenEnv({ ...AFTERNOON }, 6)); await tell(6, 8, { 6: { '洗衣服': () => wash(12) }, 7: { '洗衣服': () => wash(12) }, 8: { '洗衣服': () => { helpers.forEach(person => wash(person.p.x, -0.6)); } } }, { hold: 0.4 }); bg(tweenEnv({ ...SUNSET }, 6)); const jar = new Actor('jar', 16.8, 0.3), wood = new Actor('stool', 18.4, 0.3); await tell(9, 12, { 9: { '鞍子': () => { const saddle = new Actor('saddle', 4, 0.4, { scale: 0.8 }); glint(saddle.p.x, 1.4, 0.6, '#a8b4d8', 10); } }, 10: { '到晚上': chime, '洗衣服': () => wash(12) }, 11: { '涮手': () => wash(12), '用水洗澡': () => wash(14) }, 12: { '瓦器': () => { jar.setArt('brokenpot'); play('crack'); }, '木器': () => { wash(18.4); }, '用水涮洗': () => { bg(sunsetAndDawn()); harp(); glint(wood.p.x, 1.4, 0.5, '#ffe9b0', 14); } } }, { last: 2.6 }); await fade(1, 1.4);
}

// ═════════ 二　計算七天 ═════════
async function countingSevenDays() {
  shore({ ...MORNING }); setMood('rest'); const healed = people([['ill', 9.4, -1, 'dim']], { sp: 2 })[0]; healed.face('up'); enter(-3.4, 1.6, -9, 26, 3.4); await title(2); await both(tell(13, 13, { 13: { '痊癒了': harp, '計算七天': () => bg(tally('', 0, 7, '天', 2)), '活水洗身': () => { wash(9.4, -1.6); ripple(9.4, -6, 1.6); splash(9.4, -6, 18, 1.2); }, '就潔淨了': () => { bg(healed.wear('linen', '#ffffff')); light(); } } }), toMarker(7.4, 1.4, '走到流動的水旁邊', { color: '#c8e8ff' })); age();
  const court = await cut(() => courtyard({ ...NOON }, { flame: 0.55, side: 'desert' }), [1.8, 2, -12, 28, 3.4], 7.4, MIDDLE), { altar } = court, giver = people([['ill', 3.8, -0.4, 'linen']], { sp: 2 })[0], minister = priests([5.8, -0.9])[0], birds = doves(4.8, 0.6, 0.8); giver.face('side'); minister.face('side', true);
  await tell(14, 15, { 14: { '第八天': chime, '斑鳩': () => { play('bird'); glint(4.8, 1.8, 0.8, '#ffe9b0', 14); }, '交給祭司': step }, 15: { '一隻為贖罪祭': () => { birds.remove(); bg(toAltar(altar, 'sky:dove', { x: 5, z: 0.2 })); }, '一隻為燔祭': () => bg(toAltar(altar, 'sky:dove', { x: 5, z: 0.2 })), '為他贖罪': () => { harp(); giver.face('pray'); altar.fragrance(8, 1.4); } } });
  await cut(() => { camp({ ...NIGHT_COURT }, { heat: 0.9, cloud: 0.7, tents: [[-8, 1], [3, 2], [14, 3], [25, 1]] }); setMood('night'); starrySky(9); }, [4.6, 1.9, -8, 26, 3.2], 9, MIDDLE); new Actor('washbasin', 9, 0.4, { scale: 1.2 }); bg(moonTo(0.1, 0.2, 0.1, 1)); await tell(16, 18, { 16: { '到晚上': () => play('star'), '用水洗': () => wash(9) }, 17: { '用水洗': () => wash(9) }, 18: { '到晚上': () => play('star'), '用水洗澡': () => { wash(9); wash(9.6); bg(tweenEnv({ ...DAYBREAK }, 4)); } } }, { last: 2 }); await fade(1, 1.4);
}

// ═════════ 三　水和日落 ═════════
async function waterAndSunset() {
  camp({ ...AFTERNOON }, { tents: [[-9, 2], [15, 1], [26, 3]] }); setMood('rest'); new Actor('tent:2', 15, -4.9, { scale: 1.02 }); const granny = people([['crone', 11.6, -1, 'plum']], { sp: 2 })[0]; granny.face('down'); new Actor('cistern', -3.4, -1.8, { scale: 0.9 }); new Actor('washbasin', 13.6, 0.3, { scale: 1.2 }); const lamp = lampV(17.8, -3, true); enter(-6.4, 1.9, -10, 26, 3.4); await title(3);
  await both(tell(19, 21, { 19: { '七天': () => { bg(tally('', 0, 7, '天', 2)); }, '到晚上': () => { age(); play('star'); } }, 20: { '不潔淨': low }, 21: { '洗衣服': () => wash(13.6) } }), carryTo('jar', [-3.4, 1.8], [11.4, 1.8], '到水池提水', '把水放在帳棚外面', { color: '#c8e8ff' })); wash(13.6); look(13.4, MIDDLE, { turn: 'side' }); bg(tweenEnv({ ...SUNSET }, 8));
  await tell(22, 24, { 22: { '洗衣服': () => wash(13.6) }, 23: { '到晚上': () => play('star') }, 24: { '七天': chime } }); bg(tweenEnv({ ...TWILIGHT }, 6)); await tell(25, 27, { 25: { '多日的': () => { low(); granny.face('up'); } }, 26: { '不潔淨': low }, 27: { '到晚上': () => { bg(tweenEnv({ ...NIGHT_COURT }, 4)); play('star'); }, '洗衣服': () => wash(13.6), '用水洗澡': () => { wash(13.6); harp(); granny.face('down'); } } }, { last: 2.4 }); bg(lamp.to(1)); await fade(1, 1.4);
}

// ═════════ 四　第八天 ═════════
async function eighthDayAgain() {
  camp({ ...DAYBREAK }, { tents: [[-9, 2], [4, 2], [26, 3]], cloud: 0.9 }); setMood('light'); const woman = people([['woman', 5, -1, 'rose']], { sp: 2.8 })[0]; woman.face('down'); const cage = doves(8.4, 0.6); enter(-3, 1.9, -9, 26, 3.4); await title(4); woman.follow(1.5); await both(tell(28, 29, { 28: { '若好了': harp, '計算七天': () => bg(tally('', 0, 7, '天', 1.8)), '才為潔淨': () => { age(); bg(tweenEnv({ ...MORNING }, 3)); light(); } }, 29: { '斑鳩': () => play('bird'), '會幕門口': step } }), (async () => { await toMarker(3.8, 1.9, '迎接她走出帳棚'); await toMarker(8.4, 1.9, '帶上兩隻鳥'); cage.remove(); })());
  const court = await cut(() => courtyard({ ...MORNING }, { flame: 0.55 }), [1.8, 2, -12, 30, 3.4], 7.4, MIDDLE), { altar } = court, giver = people([['woman', 3.8, -0.4, 'rose']], { sp: 2 })[0], minister = priests([5.8, -0.9])[0], birds = doves(4.8, 0.6, 0.8); giver.face('side'); minister.face('side', true); await tell(30, 30, { 30: { '獻一隻為': () => { birds.remove(); bg(toAltar(altar, 'sky:dove', { x: 5, z: 0.2 })); }, '一隻為燔祭': () => bg(toAltar(altar, 'sky:dove', { x: 5, z: 0.2 })), '為她贖罪': () => { harp(); giver.face('pray'); altar.fragrance(9, 1.5); glint(giver.p.x, 2.2, 0, '#ffe9b0', 40); } } });
  look(17, WIDE, { ...HIGH, d: 3 }); await tell(31, 33, { 31: { '隔絕': low, '我的帳幕': () => { bg(court.shine(1.6, 2)); light(); }, '死亡': low }, 32: { '不潔淨的': () => play('breath') }, 33: { '無論男女': chime, '條例': harp } }, { last: 2.8 }); await fade(1, 1.6);
}

export const SCENES = [untilEvening, countingSevenDays, waterAndSunset, eighthDayAgain];
