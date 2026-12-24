// 利未記第二十章：三幕。自潔成聖 → 罪歸到他們 → 流奶與蜜之地
// 刑罰的經文照原文念，畫面只用燈一盞一盞暗下來表示
import { S, bg, enter, fade, fire, glint, glow, groundAt, lampV, line, look, people, petals, play, ridge, setMood, title, toMarker, tween, tweenEnv, wait } from './kit.js';
import { HIGH, WIDE, beStill, both, chime, harp, light, low, tell } from './telling.js';
import { DAYBREAK, MORNING, NIGHT_COURT, NOON, SUNSET, TWILIGHT, camp, moses, starrySky } from './sanctuary.js';
import { boundary } from './land.js';
import { faceEveryone, israelites, skyHeight, vision } from './troupe.js';
import { giveStaff } from './signs.js';

// ═════════ 一　自潔成聖 ═════════
async function sanctifyYourselves() {
  camp({ ...NIGHT_COURT }, { tents: [[-9, 1], [1, 2]], cloud: 0.9, heat: 1 }); setMood('hold'); starrySky(9, 140); const crowd = israelites(8, 2, { spacing: 1.2, spread: 1.4 }), children = people([['girl', 13.6, -0.6, 'sun', 0.68], ['boy', 14.7, -0.9, 'sky', 0.68]], { sp: 2.8 }), far = fire(23, -3, 0.8, 2, 0.9); glow(23, 3, -2, () => far.k, { c: '#ff6a40', dist: 14, k: 26 }); faceEveryone(crowd, 'side'); faceEveryone(children, 'side'); enter(-5, 1.9, -10, 26, 3.4); await title(1);
  await both(tell(1, 3, { 1: harp, 2: { '摩洛': () => { play('rumble'); low(); }, '治死他': low }, 3: { '變臉': low, '我的聖所': () => play('breath') } }), (async () => { await toMarker(12.4, 1.9, '跑過去，把孩子帶回來', { color: '#ffb090' }); children.forEach((child, index) => { child.face('side', true); child.follow(1.2 + index * 0.9); glint(child.p.x, 1.6, child.p.z + 0.2, '#ffe9b0', 14); }); harp(); await toMarker(5, 1.9, '帶他們回到家人身邊'); children.forEach(child => { child.stay(); child.face('down'); }); })());
  look(7, WIDE, { ...HIGH, turn: 'side' }); await tell(4, 6, { 4: { '佯為不見': () => { crowd.forEach((person, index) => index % 2 && person.face('up')); low(); } }, 5: { '變臉': low, '剪除': () => play('breath') }, 6: { '交鬼的': low, '行巫術的': () => bg(tween(2, t => { far.k = 0.9 * (1 - t); })), '剪除': () => play('breath') } });
  await tell(7, 8, { 7: { '自潔成聖': () => { light(); faceEveryone(crowd, 'up'); crowd.forEach(person => glint(person.p.x, 1.6, person.p.z + 0.2, '#c8f0ff', 12)); play('splash'); }, '我是耶和華': harp }, 8: { '謹守遵行': chime, '叫你們成聖': () => { light(); bg(tweenEnv({ ...DAYBREAK }, 4)); crowd.forEach(person => glint(person.p.x, 2.2, person.p.z + 0.2, '#ffe9b0', 14)); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 二　罪歸到他們 ═════════
async function lampsGoOut() {
  camp({ ...TWILIGHT }, { tents: [[-6, 2], [4, 1], [14, 3], [24, 2]], cloud: 0.9, heat: 0.9 }); setMood('hold'); starrySky(9, 120); const old = people([['israel', 5.4, -1, 'wool'], ['crone', 6.6, -1.2, 'plum']], { sp: 1.6 }), child = people([['youth', 9.4, -0.8, 'moss']], { sp: 2 })[0], lamps = Array.from({ length: 13 }, (_, index) => { const lamp = lampV(-4 + index * 2.1, 0.5 - (index % 2) * 0.5); return lamp; }); faceEveryone(old, 'down'); child.face('side', true); enter(-6.4, 2.1, -10, 27, 3.2); await title(2);
  await both(tell(9, 9, { 9: { '咒罵父母': () => { old.forEach(person => person.face('glum')); low(); }, '罪': () => { bg(lamps[12].to(0, 1)); play('breath'); } } }), toMarker(6, 2.1, '沿著燈走過去')); look(9, WIDE, { ...HIGH, turn: 'up' }); const goOut = index => () => { bg(lamps[index].to(0, 1.2)); play('breath'); };
  await tell(10, 21, { 10: { '必治死': goOut(11) }, 11: { '歸到他們': goOut(10) }, 12: { '歸到他們': goOut(9) }, 13: { '歸到他們': goOut(8) }, 14: { '免去大惡': goOut(7) }, 15: { '治死他': goOut(6) }, 16: { '歸到他們': goOut(5) }, 17: { '自己的罪孽': goOut(4) }, 18: { '剪除': goOut(3) }, 19: { '自己的罪孽': goOut(2) }, 20: { '無子女而死': goOut(1) }, 21: { '必無子女': () => { goOut(0)(); bg(tweenEnv({ ...NIGHT_COURT, hemiI: 0.7, keyI: 0.55 }, 4)); } } }, { hold: 0.4, last: 1.4 });
  await beStill(4, '燈都暗了，只剩會幕上的光'); harp(); await wait(1); await fade(1, 1.6);
}

// ═════════ 三　流奶與蜜之地 ═════════
async function milkAndHoney() {
  S.place = 'upland'; ridge({ ...DAYBREAK }); setMood('light'); const leader = giveStaff(moses(17, -1.2)), crowd = israelites(8, 5, { spacing: 1.2, spread: 1.4 }); leader.face('side'); faceEveryone(crowd, 'side'); enter(-6, 1.6, -9, 32, 3.2); await title(3); await both(tell(22, 23, { 22: { '律例典章': chime, '吐出': low }, 23: { '不可隨從': low, '厭惡他們': () => play('breath') } }), toMarker(9, 1.6, '跟百姓走上山脊看那地')); look(13, WIDE, { ...HIGH, turn: 'side' }); const height = groundAt(13, 0), gifts = vision([['beast:goat', -4.4, 0.9], ['honeybowl', -1.6, 1.2], ['wallvine', 1.8, 0.5], ['sheaf', 4.8, 0.9]], 13, height + skyHeight(6, 4.6));
  await tell(24, 24, { 24: { '承受他們的地': () => { bg(tweenEnv({ ...MORNING }, 3)); harp(); }, '流奶與蜜': () => { gifts.show(0.3); light(); petals(30, 13); }, '有分別的': chime } }); gifts.hide(); const line = boundary(13, { z0: -4, z1: 1 }), clean = vision([['beast:ox', 3.6, 0.8]], 13, height + skyHeight(6, 4.6)), unclean = vision([['creature:pig', -3.6, 0.9]], 13, height + skyHeight(6, 4.6), { color: '#a8b4d8' });
  await tell(25, 26, { 25: { '分別出來': () => { bg(line.to(1)); clean.show(); unclean.show(); }, '可憎惡': low }, 26: { '歸我為聖': () => { clean.hide(); unclean.hide(); light(); harp(); crowd.forEach(person => { person.face('up'); glint(person.p.x, person.p.y + 2, person.p.z + 0.2, '#ffe9b0', 14); }); bg(tweenEnv({ ...NOON }, 3)); }, '作我的民': () => { crowd.forEach(person => person.face('pray')); play('star'); } } }, { last: 1.6 });
  bg(tweenEnv({ ...SUNSET }, 4)); await tell(27, 27, { 27: { '交鬼的': low, '治死': low, '歸到他們': () => play('breath') } }, { last: 2 }); await fade(1, 1.6);
}

export const SCENES = [sanctifyYourselves, lampsGoOut, milkAndHoney];
