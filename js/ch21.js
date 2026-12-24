// 利未記第二十一章：三幕。歸神為聖 → 大祭司 → 神的食物
import { Actor, bg, carry, enter, fade, glint, look, people, petals, play, release, room, setMood, title, toMarker, tweenEnv, wait } from './kit.js';
import { CLOSE, HIGH, MIDDLE, WIDE, both, carryTo, chime, cut, harp, light, low, tell } from './telling.js';
import { AFTERNOON, MORNING, SUNSET, camp, courtyard, highPriest, holyPlace, moses, oilOn, outsideCamp, priests, toAltar } from './sanctuary.js';
import { faceEveryone, israelites, nameTag, showName, weep } from './troupe.js';

// ═════════ 一　歸神為聖 ═════════
async function holyUntoGod() {
  outsideCamp({ ...SUNSET }, { ashes: null, cloud: 0.6, heat: 0.5 }); setMood('grief'); [[15, 1], [17.4, 0.9], [19.6, 1.05]].forEach(([x, scale]) => new Actor('stele', x, -2.4, { scale })); const mourners = people([['woman', 13.6, -1, 'ash'], ['man', 16.4, -0.9, 'dim'], ['crone', 18.6, -1.1, 'ash']], { sp: 1.8 }), [minister, brother] = priests([4.4, -0.9], [6, -1.3]); mourners.forEach(person => person.face('glum')); minister.face('side'); brother.face('side'); enter(-3.6, 1.9, -9, 28, 3.2); await title(1);
  await both(tell(1, 4, { 1: { '摩西說': harp, '死人': low }, 2: { '骨肉之親': () => { brother.rest = ['side', false]; bg(brother.go(11.4, -0.9)); play('breath'); } }, 3: { '姊妹': low }, 4: { '在民中為首': () => { minister.face('down'); chime(); } } }), toMarker(8.4, 1.9, '走到祭司旁邊', { color: '#c8d0f0' })); look(10.4, WIDE, { turn: 'side', up: [3, 2.8] }); await tell(5, 5, { 5: { '頭光禿': low, '用刀劃身': low } });
  const court = await cut(() => courtyard({ ...MORNING }, { flame: 0.55 }), [2, 2, -10, 28, 3.2], 8, WIDE, { ...HIGH }), { altar } = court, helpers = priests([5.4, -0.8], [11.4, -1.2], [12.8, -1.6]), couple = people([['bride', -0.6, -1, 'rose']], { sp: 2 }); helpers[0].face('side'); helpers[1].face('side', true); helpers[2].face('side', true); couple[0].face('side'); setMood('light'); helpers[0].load = carry('breadbasket', helpers[0], 0.36, 0.9, { scale: 0.52, sink: 0 });
  await tell(6, 9, { 6: { '為聖': light, '神的食物': () => { bg(toAltar(altar, 'bread', { x: 6, z: -0.4 })); harp(); }, '要成為聖': () => helpers.forEach(person => glint(person.p.x, 2.4, person.p.z + 0.2, '#ffe9b0', 14)) }, 7: { '不可娶': low, '歸': chime }, 8: { '使他成聖': () => { light(); altar.fragrance(7, 1.3); }, '是聖的': harp }, 9: { '辱沒': low, '焚燒': low } }, { last: 2 }); await fade(1, 1.4);
}

// ═════════ 二　大祭司 ═════════
async function theHighPriest() {
  const room = holyPlace({}, { burning: 0.6 }); setMood('hold'); const elder = highPriest(12.6, -1); elder.face('down'); enter(-3, 1.9, -8, 26, 3.2); await title(2); await both(tell(10, 10, { 10: { '大祭司': () => { showName(nameTag(elder, '大祭司'), 3); harp(); }, '膏油': () => oilOn(elder.p.x, 2.9, elder.p.z + 0.3, 40), '聖衣': light, '蓬頭散髮': low } }), toMarker(9.4, 1.9, '走到大祭司面前')); look(12.6, CLOSE, { turn: 'side' });
  await tell(11, 12, { 11: { '死屍': low, '為父母': () => { elder.face('glum'); weep(elder, 4); } }, 12: { '不可出聖所': () => { elder.face('up'); play('breath'); }, '冠冕': () => { elder.face('down'); glint(elder.p.x, 2.9, elder.p.z + 0.3, '#fff0b0', 44); light(); room.light(7); }, '我是耶和華': harp } });
  await cut(() => { camp({ ...MORNING }, { tents: [[-8, 2], [5, 1], [16, 3], [26, 2]], cloud: 0.9 }); setMood('life'); }, [3, 1.9, -8, 26, 3.2], 10, MIDDLE); const groom = highPriest(8.6, -0.9), bride = people([['bride', 11.4, -0.9, 'rose']], { sp: 1.6 })[0], kin = israelites(6, 13.4, { spacing: 1.1, spread: 1.2 }); groom.face('side'); bride.face('side', true); faceEveryone(kin, 'side', true); await tell(13, 15, { 13: { '為妻': () => { bg(bride.go(10.2, -0.9)); harp(); petals(40, 10); } }, 14: { '不可娶': low, '本民中': chime }, 15: { '他的兒女': chime, '叫他成聖': () => { light(); [groom, bride].forEach(person => glint(person.p.x, 2.4, -0.6, '#ffe9b0', 24)); } } }, { last: 2.6 }); await fade(1, 1.4);
}

// ═════════ 三　神的食物 ═════════
async function breadOfHisGod() {
  const court = courtyard({ ...AFTERNOON }, { flame: 0.55, side: 'camp' }), { altar } = court; setMood('rest'); const leader = moses(13, -1.2), elder = highPriest(15, -1.2), kinsmen = people([['priestb', 3.4, -0.7, 'light'], ['ithamar', 5, -1.1, 'light'], ['priest', 1.8, -1.2, 'light']], { sp: 1.4 }); leader.face('side'); elder.face('side', true); carry('staff', kinsmen[0], 0.42, 0.1, { scale: 0.8, sink: 0 }); carry('staff', kinsmen[2], 0.42, 0.1, { scale: 0.8, sink: 0 }); faceEveryone(kinsmen, 'glum'); new Actor('tablemat', 3.6, 0.4, { sink: 0.5, shadow: false }); enter(-6, 2, -11, 28, 3.4); await title(3);
  await both(tell(16, 18, { 16: harp, 17: { '殘疾': low, '不可近前來': () => play('breath') }, 18: { '瞎眼的': low, '瘸腿的': low } }), toMarker(-0.6, 2, '走到他們身邊')); look(4, MIDDLE, { turn: 'side' }); await tell(19, 21, { 19: { '折腳': low }, 20: { '不可近前來': () => play('breath') }, 21: { '不可近前來獻': low } }, { hold: 0.4 }); release(1); await wait(0.5);
  const basket = new Actor('breadbasket', 11.4, 0.8, { scale: 0.9 }); await toMarker(11.4, 2, '從聖物裡拿他們的那一份', { color: '#ffe9b0' }); basket.remove(); await carryTo('breadbasket', null, [5.6, 2], '', '帶回去給他們'); const meal = new Actor('breadbasket', 3.6, 0.5, { scale: 0.9 }); look(4, CLOSE, { turn: 'side', flip: true }); await tell(22, 22, { 22: { '無論是聖的': chime, '至聖的': light, '都可以吃': () => { harp(); kinsmen.forEach(person => { person.face('down'); glint(person.p.x, 2.2, person.p.z + 0.2, '#ffe9b0', 26); }); glint(meal.p.x, 1.6, 0.6, '#ffe9b0', 20); } } }, { last: 1.8 });
  look(8, WIDE, { ...HIGH }); await tell(23, 24, { 23: { '幔子前': () => play('breath'), '叫他成聖': () => { light(); kinsmen.forEach(person => glint(person.p.x, 2.2, person.p.z + 0.2, '#fff4d0', 16)); } }, 24: { '摩西曉諭': () => { leader.face('down'); harp(); bg(tweenEnv({ ...SUNSET }, 4)); altar.fragrance(8, 1.3); } } }, { last: 2.8 }); await fade(1, 1.6);
}

export const SCENES = [holyUntoGod, theHighPriest, breadOfHisGod];
