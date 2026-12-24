// 利未記第三章：三幕。從牛群中 → 一隻羊羔 → 山羊
import { Actor, bg, enter, fade, flock, flocks, glint, look, people, play, setMood, title, toMarker } from './kit.js';
import { HIGH, MIDDLE, WIDE, both, carryTo, chime, cut, harp, low, tell } from './telling.js';
import { DAYBREAK, NOON, SUNSET, TWILIGHT, approach, bringers, camp, courtyard, offerUp, priests, starrySky } from './sanctuary.js';
import { campfire } from './land.js';
import { faceEveryone } from './troupe.js';

// ═════════ 一　從牛群中 ═════════
async function peaceFromTheHerd() {
  const { altar } = courtyard({ ...DAYBREAK }, { flame: 0.5, side: 'desert' }); setMood('light'); const { giver, beast, helpers } = bringers('ox', ['elder', 'wool']), family = people([['woman', -5.4, -1, 'rose'], ['boy', -6.6, -0.6, 'sky', 0.68]], { sp: 3 }); family.forEach((person, index) => person.follow(3 + index)); enter(-4.6, 2, -12, 28, 3.4); await title(1);
  await both(tell(1, 1, { 1: { '平安祭': harp, '沒有殘疾的': () => { glint(beast.p.x, 2.4, 0.8, '#ffe9b0', 14); chime(); } } }), toMarker(1.8, 2, '全家一起走到壇前')); look(8, WIDE, { ...HIGH }); family.forEach((person, index) => { person.stay(); bg(person.go(0.4 + index * 0.9, -1.2)); }); await approach(beast, giver);
  await tell(2, 5, { 2: { '宰於會幕門口': () => offerUp(altar, beast), '周圍': () => altar.mark() }, 3: { '火祭獻給': () => bg(helpers[0].go(10.6, -1.9)) }, 4: { '一概取下': () => bg(helpers[1].go(11.8, -2)) }, 5: { '燒在壇的': () => bg(altar.burn(1, 1.2)), '馨香': () => { altar.fragrance(9, 1.4); harp(); faceEveryone([giver, ...family], 'pray'); } } }, { last: 2.4 }); await fade(1, 1.4);
}

// ═════════ 二　一隻羊羔 ═════════
async function peaceFromTheFlock() {
  const { altar } = courtyard({ ...NOON }, { flame: 0.55, side: 'camp' }); setMood('land'); const flock = flocks(5, -8.4, 0.2, 3), [father, child] = people([['man', -3.4, -0.4, 'clay'], ['girl', -1.8, 0.4, 'sun', 0.7]], { sp: 3 }), helpers = priests([11.6, -1.2], [13, -1.7]), lamb = new Actor('lamb', -4.4, 1.4, { scale: 0.9 }); faceEveryone(helpers, 'side', true); enter(-7.6, 2, -14, 28, 3.4); await title(2);
  await both(tell(6, 7, { 6: { '羊群中獻': () => play('sheep'), '沒有殘疾的': chime }, 7: { '羊羔': () => play('sheep') } }), (async () => { await toMarker(-4.4, 1.9, '抱起羊羔'); lamb.remove(); father.follow(1.5); child.follow(2.6); await carryTo('lamb', null, [1.8, 2], '', '抱到壇前', { scale: 0.9, height: 1.2 }); })());
  const given = new Actor('lamb', 5, -0.2, { scale: 0.9 }); father.stay(); child.stay(); bg(father.go(3.7, -0.4)); bg(child.go(2.6, -1)); look(8, WIDE, { ...HIGH });
  await tell(8, 11, { 8: { '按手': () => { father.face('side'); glint(5.2, 1.8, 0, '#ffe9b0', 12); chime(); }, '宰於會幕前': () => offerUp(altar, given), '周圍': () => altar.mark() }, 9: { '火祭獻給': () => bg(helpers[0].go(10.6, -1.9)), '肥尾巴': () => altar.fragrance(4) }, 10: { '一概取下': () => bg(helpers[1].go(11.8, -2)) }, 11: { '焚燒': () => bg(altar.burn(1, 1.2)), '食物': () => { altar.fragrance(8, 1.3); harp(); faceEveryone([father, child], 'pray'); } } }, { last: 2.2 }); await fade(1, 1.4);
}

// ═════════ 三　山羊 ═════════
async function peaceGoat() {
  const { altar } = courtyard({ ...SUNSET }, { flame: 0.55 }); setMood('rest'); const { giver, beast, helpers } = bringers('goat', ['widow', 'plum']); enter(-4.6, 2, -12, 28, 3.4); await title(3);
  await both(tell(12, 12, { 12: { '山羊': () => play('sheep') } }), toMarker(1.8, 2, '牽著山羊走到壇前')); look(8, WIDE, { ...HIGH }); await approach(beast, giver);
  await tell(13, 16, { 13: { '宰於會幕前': () => offerUp(altar, beast), '周圍': () => altar.mark() }, 14: { '一概取下': () => bg(helpers[0].go(10.6, -1.9)), '火祭': () => altar.fragrance(6) }, 16: { '焚燒': () => bg(altar.burn(1, 1)), '都是耶和華的': () => { altar.fragrance(8, 1.4); harp(); giver.face('pray'); } } }, { last: 1.6 });
  // 住處：一家人坐在一起吃平安祭的筵席
  await cut(() => { camp({ ...TWILIGHT }, { heat: 0.8, cloud: 0.8 }); setMood('rest'); campfire(12.6, 0.2, 0.7); new Actor('tablemat', 8.4, 0.2, { sink: 0.5, shadow: false }); new Actor('meal', 8.4, 0.3); const table = people([['widow', 6, -0.8, 'plum'], ['man', 7.4, -1.2, 'ochre'], ['woman', 9.4, -1.2, 'rose'], ['boy', 10.8, -0.8, 'sky', 0.7]], { sp: 2 }); faceEveryone(table, 'down'); starrySky(9); }, [3.4, 1.9, -8, 24, 3.2], 8.6, MIDDLE);
  await tell(17, 17, { 17: { '一切的住處': () => play('fire'), '都不可吃': low, '世世代代': harp, '定例': () => play('star') } }, { last: 3 }); await fade(1, 1.6);
}

export const SCENES = [peaceFromTheHerd, peaceFromTheFlock, peaceGoat];
