// 利未記第十三章：六幕。關鎖七天 → 全身變白 → 瘡的痕跡 → 仍然潔淨 → 不潔淨了 → 衣服
// 畫面不畫病徵：來的人蓋著布，祭司提燈察看，光的顏色說出結果
import { Actor, P, R, age, bg, enter, fade, fly, gather, glint, later, look, onUpdate, people, play, setMood, tally, title, toMarker, tweenEnv, wait } from './kit.js';
import { CLOSE, MIDDLE, beStill, both, carryTo, chime, harp, light, low, step, tell } from './telling.js';
import { MORNING, NIGHT_COURT, NOON, OVERCAST, SUNSET, TWILIGHT, camp, highPriest, outsideCamp, passDays, priests, starrySky } from './sanctuary.js';
import { campfire, house } from './land.js';
import { faceEveryone, nameTag, showName } from './troupe.js';

const CLEAN = '#ffe9b0', UNCLEAN = '#a8b4d8';
const examine = person => { play('breath'); const lamp = new Actor('lantern', person.p.x + 0.7, person.p.z + 0.4, { y: person.p.y + 0.9, scale: 0.6, shadow: false }); glint(person.p.x, 1.6, person.p.z + 0.4, '#fff0d0', 12); later(2.4, () => lamp.remove()); };
const verdict = (person, clean) => { play(clean ? 'harp' : 'low'); person.face(clean ? 'down' : 'glum'); glint(person.p.x, 2, person.p.z + 0.3, clean ? CLEAN : UNCLEAN, clean ? 40 : 24); showName(nameTag(person, clean ? '潔淨' : '不潔淨'), 2.6); };
const edgeOfCamp = (environment, options = {}) => { camp({ ...environment }, { tents: [[-9, 1], [25, 3]], ...options }); return new Actor('tent:3', 15.4, -4.2, { scale: 0.78 }); };

// ═════════ 一　關鎖七天 ═════════
async function shutInSevenDays() {
  edgeOfCamp({ ...MORNING }); setMood('hold'); const elder = highPriest(9.4, -1), patient = people([['ill', 3.4, -0.8, 'dim']], { sp: 2 })[0], friend = people([['woman', 2, -1.3, 'teal']], { sp: 2 })[0]; elder.face('side', true); patient.face('glum'); friend.face('side'); enter(-4.4, 1.9, -10, 26, 3.4); await title(1);
  await both(tell(1, 2, { 1: harp, 2: { '長了癤子': low, '帶到祭司': step } }), toMarker(2.2, 1.9, '陪他去見祭司')); patient.rest = ['side', false]; bg(patient.go(7.8, -0.8)); friend.rest = ['side', false]; bg(friend.go(5.8, -1.4)); look(9, MIDDLE, { turn: 'side' });
  await tell(3, 4, { 3: { '察看肉皮上': () => examine(patient), '定他為不潔淨': low }, 4: { '關鎖七天': () => { patient.rest = ['down', false]; bg(patient.go(14.4, -2.2)); look(11.4, MIDDLE, { turn: 'side' }); bg(passDays(0, 7)); } } }); await wait(1);
  await tell(5, 6, { 5: { '第七天': () => { elder.rest = ['side', false]; bg(elder.go(12.8, -1.4)); bg(tweenEnv({ ...MORNING }, 1)); }, '察看他': () => examine(patient), '止住了': chime, '還要將他關鎖': () => bg(passDays(7, 14)) }, 6: { '再察看他': () => examine(patient), '定他為潔淨': () => { verdict(patient, true); bg(tweenEnv({ ...NOON }, 2)); }, '洗衣服': () => { play('splash'); glint(patient.p.x, 1.2, patient.p.z + 0.4, '#c8f0ff', 20); friend.rest = ['side', false]; bg(friend.go(12, -0.7)); } } });
  await tell(7, 8, { 7: { '發散開了': low }, 8: { '察看': () => examine(patient), '定他為不潔淨': () => { verdict(patient, false); bg(tweenEnv({ ...OVERCAST }, 2)); } } }, { last: 2.2 }); await fade(1, 1.4);
}

// ═════════ 二　全身變白 ═════════
async function allTurnedWhite() {
  edgeOfCamp({ ...OVERCAST }); setMood('hold'); const minister = priests([10.4, -1])[0], patient = people([['elder', 5, -0.8, 'dim']], { sp: 2 })[0]; minister.face('side', true); patient.face('glum'); enter(-3.6, 1.9, -9, 26, 3.4); await title(2); await both(tell(9, 9, { 9: { '帶到祭司面前': step } }), toMarker(3.4, 1.9, '走到老人身邊')); bg(patient.go(8.8, -0.8)); look(9, CLOSE, { turn: 'side' });
  await tell(10, 11, { 10: { '察看': () => examine(patient), '紅瘀肉': low }, 11: { '定他為不潔淨': () => verdict(patient, false), '不用將他關鎖': () => play('breath') } }); await tell(12, 13, { 12: { '長滿了': low, '從頭到腳': () => { examine(patient); } }, 13: { '定那患災病的為潔淨': () => { bg(patient.wear('linen', '#ffffff')); play('rise'); }, '他乃潔淨': () => { verdict(patient, true); bg(tweenEnv({ ...MORNING }, 2.4)); light(); } } });
  await tell(14, 17, { 14: { '紅肉幾時': () => { bg(patient.wear('dim', '#ffb0a0')); low(); bg(tweenEnv({ ...OVERCAST }, 2)); } }, 15: { '定他為不潔淨': () => verdict(patient, false) }, 16: { '又變白了': () => { bg(patient.wear('linen', '#ffffff')); play('rise'); }, '來見祭司': step }, 17: { '察看': () => examine(patient), '他乃潔淨了': () => { verdict(patient, true); light(); bg(tweenEnv({ ...NOON }, 2.4)); patient.face('pray'); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 三　瘡的痕跡 ═════════
async function onlyAScar() {
  camp({ ...SUNSET }, { tents: [[-8, 2], [4, 3], [22, 1]], heat: 0.5 }); setMood('rest'); campfire(5.4, -0.4, 0.9); const elder = highPriest(13.8, -1), [scarred, burned] = people([['youth', 8.4, -1, 'dim'], ['simeon', 3.2, -0.9, 'clay']], { sp: 2.2 }); elder.face('side', true); scarred.face('glum'); burned.face('side'); enter(-3.4, 1.9, -9, 26, 3.4); await title(3); await both(tell(18, 19, { 18: { '長瘡': low, '治好了': chime }, 19: { '給祭司察看': step } }), toMarker(7, 1.9, '走到火堆旁的年輕人身邊')); scarred.rest = ['side', false]; bg(scarred.go(12, -0.8)); look(11.4, MIDDLE, { turn: 'side' });
  await tell(20, 23, { 20: { '察看': () => examine(scarred), '不潔淨': low }, 21: { '關鎖七天': () => bg(passDays(0, 7)) }, 22: { '不潔淨': low }, 23: { '在原處止住': chime, '瘡的痕跡': () => play('breath'), '定他為潔淨': () => { verdict(scarred, true); light(); bg(tweenEnv({ ...MORNING }, 2)); } } }); scarred.rest = ['down', false]; bg(scarred.go(17, -1.2)); burned.rest = ['side', false]; bg(burned.go(12, -0.8));
  await tell(24, 28, { 24: { '起了火毒': () => play('fire') }, 25: { '察看': () => examine(burned), '不潔淨': low }, 26: { '關鎖七天': () => bg(passDays(0, 7)) }, 27: { '要察看他': () => examine(burned), '不潔淨': low }, 28: { '在原處止住': chime, '定他為潔淨': () => { verdict(burned, true); light(); bg(tweenEnv({ ...NOON }, 2)); }, '痕跡': harp } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 四　仍然潔淨 ═════════
async function stillClean() {
  camp({ ...NOON }, { tents: [[-9, 1], [2, 2], [22, 3]] }); setMood('hold'); const elder = highPriest(12.4, -1), [man, woman, bald] = people([['buyer', 4, -0.9, 'ochre'], ['wife', 6, -1.4, 'rose'], ['israel', 7.8, -0.9, 'moss']], { sp: 2.2 }); elder.face('side', true); faceEveryone([man, woman, bald], 'side'); enter(-4, 1.9, -9, 26, 3.4); await title(4); await both(tell(29, 29, { 29: { '無論男女': chime, '頭上有災病': low } }), toMarker(5, 1.9, '和他們一起等祭司')); bg(man.go(10.6, -0.7)); look(9.6, MIDDLE, { turn: 'side' });
  await tell(30, 34, { 30: { '就要察看': () => examine(man), '不潔淨': low }, 31: { '關鎖七天': () => bg(passDays(0, 7)) }, 32: { '察看災病': () => examine(man) }, 33: { '剃去鬚髮': () => play('step'), '再關鎖七天': () => bg(passDays(7, 14)) }, 34: { '察看頭疥': () => examine(man), '定他為潔淨': () => { verdict(man, true); bg(tweenEnv({ ...NOON }, 1)); }, '洗衣服': () => { play('splash'); light(); } } });
  await tell(35, 37, { 35: { '發散開了': low }, 36: { '察看他': () => examine(man), '不潔淨': low }, 37: { '黑毛': chime, '已然痊癒': () => { verdict(man, true); light(); } } }); man.rest = ['down', false]; bg(man.go(16, -1.2)); bg(woman.go(10.6, -0.8));
  await tell(38, 39, { 38: { '白火斑': low }, 39: { '察看': () => examine(woman), '那人是潔淨': () => { verdict(woman, true); light(); } } }); woman.rest = ['down', false]; bg(woman.go(17.6, -1)); bg(bald.go(10.6, -0.8)); await tell(40, 41, { 40: { '髮若掉了': () => { bald.face('glum'); play('breath'); }, '頭禿': () => { bald.face('down'); play('pop'); }, '還是潔淨': () => { verdict(bald, true); harp(); } }, 41: { '還是潔淨': () => { light(); [man, woman].forEach(person => glint(person.p.x, 2.2, person.p.z, CLEAN, 14)); } } });
  await tell(42, 44, { 42: { '白中帶紅': low }, 43: { '察看': () => examine(bald) }, 44: { '不潔淨': () => { low(); bald.face('glum'); bg(tweenEnv({ ...OVERCAST }, 2)); } } }, { last: 2 }); await fade(1, 1.4);
}

// ═════════ 五　不潔淨了 ═════════
async function aloneOutside() {
  const place = outsideCamp({ ...TWILIGHT }, { ashes: null, lonely: 17.6, cloud: 0.7, heat: 0.9 }); setMood('grief'); const patient = people([['ill', 14.6, -0.8, 'dim']], { sp: 1.6 })[0]; patient.face('glum'); starrySky(8, 160); for (let i = 0; i < 6; i++) { const x = -15 + i * 3.4; onUpdate(dt => { if (R() < dt * 4) P().emit({ x, y: 1.4, z: -14, vy: 0.3, life: 2, size: 0.14, color: '#ffb868', bright: 1.6 }); }); } enter(-4, 1.9, -10, 26, 3); await title(5);
  const basket = new Actor('breadbasket', -0.4, 1.2, { scale: 0.8 }); await both(tell(45, 45, { 45: { '撕裂': low, '蒙著上唇': low, '不潔淨了！不潔淨了': () => { play('breath'); showName(nameTag(patient, '不潔淨了！'), 3); } } }, { hold: 1 }), (async () => { await toMarker(-0.4, 1.9, '帶一籃餅出營去', { color: '#ffd8a0' }); basket.remove(); await carryTo('breadbasket', null, [10.6, 1.9], '', '放在他帳棚外面', { color: '#ffd8a0' }); })()); new Actor('breadbasket', 11.6, 0.9, { scale: 0.8 }); look(13.6, MIDDLE, { turn: 'side' });
  await tell(46, 46, { 46: { '災病在他身上': low, '獨居營外': () => { patient.rest = ['side', true]; bg(patient.go(12.8, -0.2)); bg(tweenEnv({ ...NIGHT_COURT }, 3)); bg(place.column.to(1, 2)); } } }, { last: 1.6 }); await beStill(5, '陪他坐一會兒，看遠處營裡的光', progress => { if (progress > 0.5 && !patient.warm) { patient.warm = true; harp(); glint(patient.p.x, 2, 0, CLEAN, 14); } }); await fade(1, 1.8);
}

// ═════════ 六　衣服 ═════════
async function garments() {
  house({ hemiI: 1.05 }); setMood('hold'); const lineOf = [['garment:green', 4], ['garment:red', 9.6], ['garment:faded', 15.2]].map(([art, x]) => new Actor(art, x, -2.6, { y: 2.3, scale: 1.05, sway: 0.03 })); [1, 6.8, 12.4, 18.2].forEach(x => new Actor('pole', x, -2.8, { scale: 0.42 })); const minister = priests([12.4, -1])[0], owner = people([['wife', 6.6, -1, 'teal']], { sp: 2.2 })[0]; minister.face('side', true); owner.face('side'); enter(-2.6, 1.9, -7, 24, 3.4); await title(6);
  await both(tell(47, 49, { 47: { '災病的衣服': low, '羊毛衣服': chime, '麻布衣服': chime }, 48: { '經上': () => play('breath'), '皮子上': () => play('breath') }, 49: { '發綠': () => glint(4, 3, -2.3, '#a8d488', 14), '發紅': () => glint(9.6, 3, -2.3, '#ec9c88', 14), '給祭司察看': step } }), gather(lineOf.map(cloth => ({ p: { x: cloth.p.x, z: 1.6 }, cloth })), '把有斑的衣服找出來', ({ cloth }) => { play('pop'); glint(cloth.p.x, 3, -2.3, UNCLEAN, 12); }, 1.4)); look(9.6, MIDDLE, { turn: 'side' });
  await tell(50, 52, { 50: { '察看': () => play('breath'), '關鎖七天': () => { bg(tally('', 0, 7, '天', 1.6)); } }, 51: { '第七天': () => { later(0.6, () => age()); chime(); }, '蠶食的大痲瘋': low }, 52: { '都要焚燒': () => { play('fire'); const blaze = campfire(4, -0.6, 0.9); bg(fly(lineOf[0], () => [4, 1.4, -0.4], 0.8, 1).then(() => lineOf[0].remove())); later(6, () => { blaze.k = 0.3; }); } } });
  const water = new Actor('washbasin', 9.6, 0.2, { scale: 1.1 }); await tell(53, 55, { 53: { '沒有發散': chime }, 54: { '洗了': () => { play('splash'); bg(fly(lineOf[1], () => [9.6, 0.9, 0], 0.8, 0.8)); glint(9.6, 1.8, 0.3, '#c8f0ff', 20); }, '再關鎖七天': () => { bg(tally('', 7, 14, '天', 1.4)); bg(fly(lineOf[1], () => [9.6, 2.3, -2.6], 0.9, 0.8)); } }, 55: { '沒有變色': () => { age(); low(); }, '要在火中焚燒': () => { play('fire'); bg(fly(lineOf[1], () => [4, 1.4, -0.4], 0.9, 1.2).then(() => lineOf[1].remove())); } } });
  look(12.6, MIDDLE, { turn: 'side' }); await tell(56, 59, { 56: { '發暗': chime, '都撕去': () => { lineOf[2].setArt('garment:torn'); play('crack'); } }, 57: { '必用火': () => play('fire') }, 58: { '災病離開了': () => { lineOf[2].setArt('garment'); play('rise'); }, '要再洗': () => { play('splash'); glint(15.2, 3, -2.3, '#c8f0ff', 30); }, '就潔淨了': () => { harp(); light(); glint(15.2, 3, -2.3, CLEAN, 30); owner.face('down'); } }, 59: { '條例': chime, '定為潔淨': harp } }, { last: 3 }); water.remove(); await fade(1, 1.6);
}

export const SCENES = [shutInSevenDays, allTurnedWhite, onlyAScar, stillClean, aloneOutside, garments];
