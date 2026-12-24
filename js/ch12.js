// 利未記第十二章：兩幕。家居的日子 → 滿了潔淨的日子
import { Actor, age, baby, bg, enter, fade, flock, glint, look, people, play, setMood, tally, tentroom, title, toMarker, tweenEnv } from './kit.js';
import { CLOSE, HIGH, MIDDLE, WIDE, both, chime, cut, harp, light, low, step, tell } from './telling.js';
import { MORNING, NOON, SUNSET, camp, courtyard, doves, priests, toAltar } from './sanctuary.js';
import { faceEveryone } from './troupe.js';

// ═════════ 一　家居的日子 ═════════
async function daysAtHome() {
  tentroom({}, { lampsAt: [1, 14] }); setMood('rest'); const mother = people([['woman', 9.4, -1.2, 'rose']], { sp: 1.6 })[0], [father, granny] = people([['man', 15, -1.2, 'ochre'], ['crone', 5.6, -1.3, 'plum']], { sp: 2 }); new Actor('mat', 9.4, -0.6, { scale: 1.1 }); mother.face('down'); father.face('side', true); granny.face('side'); baby(mother, 1); enter(-2, 1.9, -7, 22, 3); await title(1);
  await both(tell(1, 2, { 1: harp, 2: { '生男孩': () => { play('chime'); glint(9.6, 1.8, -0.9, '#ffe9b0', 20); }, '不潔淨七天': () => { bg(tally('', 0, 7, '天', 1.6)); } } }), toMarker(6.8, 1.9, '輕輕地走到帳棚裡面')); look(9.6, CLOSE, { turn: 'side' });
  await tell(3, 5, { 3: { '第八天': () => { bg(tally('第', 7, 8, '天', 0.8)); harp(); mother.face('up'); mother.face('down'); }, '割禮': chime }, 4: { '三十三天': () => bg(tally('家居', 0, 33, '天', 2)), '不可摸聖物': () => { age(); low(); }, '進入聖所': () => play('breath') }, 5: { '生女孩': () => { chime(); glint(9.6, 1.8, -0.9, '#ffc8d8', 20); }, '兩個七天': () => bg(tally('', 0, 14, '天', 1.2)), '六十六天': () => bg(tally('家居', 0, 66, '天', 2.4)) } }, { last: 2.6 }); age(); await fade(1, 1.4);
}

// ═════════ 二　滿了潔淨的日子 ═════════
async function daysFulfilled() {
  camp({ ...MORNING }, { tents: [[-8, 2], [3, 1], [15, 3], [26, 2]] }); setMood('light'); const mother = people([['woman', 1.6, -0.8, 'rose']], { sp: 2.8 })[0], father = people([['man', 0, -1.2, 'ochre']], { sp: 2.8 })[0]; baby(mother, 1); mother.face('down'); const lamb = new Actor('lamb', 7, 0.4), cage = doves(11.4, 0.4); enter(-3.6, 2, -9, 26, 3.4); await title(2); mother.follow(1.6); father.follow(2.8);
  await both(tell(6, 6, { 6: { '滿了潔淨的日子': harp, '羊羔為燔祭': () => { play('sheep'); glint(7, 1.6, 0.6, '#ffe9b0', 14); }, '雛鴿': () => { play('bird'); glint(11.4, 1.8, 0.6, '#ffe9b0', 14); }, '會幕門口': step } }), toMarker(7, 2, '陪她走出帳棚')); await toMarker(11.4, 2, '帶上兩隻鳥'); cage.remove(); lamb.remove();
  const court = await cut(() => courtyard({ ...NOON }, { flame: 0.55, side: 'camp' }), [1.8, 2, -12, 28, 3.4], 7, MIDDLE), { altar } = court, giver = people([['woman', 3.8, -0.4, 'rose']], { sp: 2 })[0], husband = people([['man', 2.4, -1.1, 'ochre']], { sp: 2 })[0], minister = priests([5.6, -0.9])[0]; setMood('light'); baby(giver, 1); faceEveryone([giver, husband], 'side'); minister.face('side', true); const birds = doves(4.8, 0.6, 0.8);
  await tell(7, 7, { 7: { '獻在耶和華面前': () => { chime(); }, '為她贖罪': light, '就潔淨了': () => { harp(); glint(giver.p.x, 2.2, 0, '#ffe9b0', 34); }, '生男生女': chime } }); await tell(8, 8, { 8: { '不夠獻一隻羊羔': low, '兩隻斑鳩': () => { play('bird'); glint(4.8, 1.8, 0.8, '#ffe9b0', 18); }, '一隻為燔祭': () => { birds.remove(); bg(toAltar(altar, 'sky:dove', { x: 5, z: 0.2 })); }, '一隻為贖罪祭': () => bg(toAltar(altar, 'sky:dove', { x: 5, z: 0.2 })), '為她贖罪': () => { light(); altar.fragrance(10, 1.5); look(8, WIDE, { ...HIGH }); }, '就潔淨了': () => { harp(); [giver, husband].forEach(person => person.face('up')); bg(tweenEnv({ ...SUNSET }, 5)); flock('dove', 5, { y: 6, z: -6 }); } } }, { last: 4 }); await fade(1, 1.8);
}

export const SCENES = [daysAtHome, daysFulfilled];
