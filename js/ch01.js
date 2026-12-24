// 利未記第一章：四幕。呼叫 → 牛群 → 羊群 → 斑鳩和雛鴿
import { Actor, bg, enter, fade, flock, flocks, fly, glint, look, onUpdate, people, play, setMood, title, toMarker, tweenEnv } from './kit.js';
import { HIGH, WIDE, both, carryTo, chime, harp, lead, light, low, tell } from './telling.js';
import { AFTERNOON, LAVER, MORNING, NOON, SUNSET, TENT, TWILIGHT, courtyard, doves, layHands, moses, offerUp, priests, toAltar } from './sanctuary.js';
import { faceEveryone, skyHeight, vision } from './troupe.js';

// ═════════ 一　呼叫 ═════════
async function calling() {
  const court = courtyard({ ...MORNING }, { flame: 0.3, cloud: 0.9 }); setMood('light'); const leader = moses(20.6, -1.2); leader.face('up');
  enter(-5.4, 1.8, -12, 30, 3.8); await title(1);
  await both(tell(1, 1, { 1: { '會幕中': () => { bg(court.shine(1, 2)); light(); }, '呼叫摩西': () => { harp(); glint(TENT, 4, -5.4, '#ffe9b0', 40); } } }), toMarker(4.4, 1.8, '走進會幕的院子'));
  await toMarker(17, 1.8, '走到摩西身邊'); look(22.4, WIDE, { ...HIGH, turn: 'up' }); court.open(); bg(court.shine(1.7, 2));
  const gifts = vision([['beast:ox', -3.4, 0.9], ['beast:sheep', 0, 1], ['beast:goat', 3, 1]], 17, skyHeight(6.4, 5));
  await tell(2, 2, { 2: { '曉諭以色列人': () => { leader.face('side', true); chime(); }, '獻供物': harp, '牛群羊群': () => gifts.show(0.35), '牲畜': low } }, { last: 2 }); gifts.hide(); await fade(1, 1.4);
}

// ═════════ 二　牛群 ═════════
async function fromTheHerd() {
  const court = courtyard({ ...NOON }, { flame: 0.5, side: 'camp' }), { altar } = court; setMood('light'); const ministers = priests([11.6, -1.2], [13, -1.7]), owner = people([['man', -3, 0.2, 'ochre']], { sp: 3.4 })[0], bull = lead('ox', -7, 0.5, { behind: -2.4 }); faceEveryone(ministers, 'side', true);
  bull.a.mesh.position.z = 0.5; enter(-4.6, 2, -12, 30, 3.4); await title(2); owner.follow(1.4);
  await both(tell(3, 3, { 3: { '公牛': () => { play('sheep'); glint(bull.p.x, 2.4, 0.8, '#ffe9b0', 14); }, '蒙悅納': harp } }), toMarker(2, 2, '牽著公牛，走到壇前'));
  bull.release(); owner.stay(); look(7.4, WIDE, { ...HIGH, turn: 'up' }); await bull.go(5, -0.5); bg(layHands(owner, bull));
  await tell(4, 5, { 4: { '贖罪': light }, 5: { '宰公牛': () => { offerUp(altar, bull); }, '奉上血': () => bg(ministers[0].go(10.4, -1.9)), '周圍': () => altar.mark() } });
  const wood = new Actor('firewood', 12, 0.4, { scale: 0.9 }); await tell(6, 8, { 7: { '把火放在壇上': () => bg(altar.burn(0.7, 1)), '把柴': () => { wood.remove(); bg(toAltar(altar, 'firewood', { x: 11.4, y: altar.top - 2.4, z: -1 })); } }, 8: { '擺在壇上': () => { altar.fragrance(5, 0.7); bg(ministers[1].go(11.4, -2)); } } });
  await tell(9, 9, { 9: { '用水洗': () => { bg(ministers[1].go(LAVER - 1.6, -1.6)); play('splash'); glint(LAVER, 3, -2.6, '#c8f0ff', 18); }, '全燒在壇上': () => bg(altar.burn(1, 1.6)), '馨香': () => { altar.fragrance(9, 1.4); harp(); owner.face('pray'); } } }, { last: 2.6 }); await fade(1, 1.4);
}

// ═════════ 三　羊群 ═════════
async function fromTheFlock() {
  const court = courtyard({ ...AFTERNOON }, { flame: 0.6, side: 'desert' }), { altar } = court; setMood('land'); const flock = flocks(6, -4.6, 0.6, 5), owner = people([['youth', -1.4, 0.1, 'moss']], { sp: 3 })[0], ministers = priests([12, -1.4], [13.4, -1.8]); owner.face('side', true); faceEveryone(ministers, 'side', true);
  enter(-9.4, 2.2, -14, 30, 3.4); await title(3); const ram = lead('ram', -3, 0.6, { behind: -1.8 }); ram.stop = true;
  await both(tell(10, 10, { 10: { '綿羊': () => play('sheep'), '沒有殘疾的': () => { glint(ram.p.x, 2, 0.9, '#ffe9b0', 16); chime(); } } }), toMarker(-3.6, 2, '從羊群裡找沒有殘疾的公羊')); ram.stop = false; owner.follow(1.6);
  await toMarker(2.4, 2, '牽到壇的北邊'); ram.release(); owner.stay(); look(8.6, WIDE, { ...HIGH, turn: 'up' }); await ram.go(5.4, 0.8);
  await tell(11, 13, { 11: { '北邊': chime, '在耶和華面前': () => offerUp(altar, ram), '周圍': () => altar.mark() }, 12: { '擺在壇上': () => { bg(ministers[0].go(11, -2)); altar.fragrance(5); } }, 13: { '用水洗': () => { bg(ministers[1].go(LAVER - 1.6, -1.6)); play('splash'); }, '全然奉獻': light, '馨香': () => { altar.fragrance(9, 1.4); harp(); owner.face('pray'); } } }, { last: 2.4 }); await fade(1, 1.4);
}

const takeBirds = async birds => { await toMarker(-1.4, 1.9, '拿起兩隻鳥'); birds.remove(); await carryTo('dovecage', null, [2.2, 1.9], '', '帶到壇前'); };
// ═════════ 四　斑鳩和雛鴿 ═════════
async function fromTheBirds() {
  const court = courtyard({ ...SUNSET }, { flame: 0.6, cloud: 0.7, heat: 0.4 }), { altar } = court; setMood('rest'); const owner = people([['widow', 0, 0.6, 'ash']], { sp: 2.6 })[0], minister = priests([11.4, -1.4])[0]; minister.face('side', true); owner.face('side');
  const birds = doves(-1.4, 1.2); new Actor('ashpile', 3.6, -2.6, { scale: 0.7 }); enter(-6.4, 2, -12, 30, 3.2); await title(4);
  await both(tell(14, 14, { 14: { '以鳥為燔祭': () => play('bird'), '斑鳩': () => { glint(-1.4, 1.8, 1.4, '#ffe9b0', 14); chime(); } } }), takeBirds(birds));
  look(7.8, WIDE, { ...HIGH, turn: 'up' }); bg(owner.go(4.6, 0.6)); const pair = [new Actor('sky:dove', 6.6, 0.2, { y: 2.2, anim: true, shadow: false }), new Actor('sky:dove', 7.4, 0, { y: 2.5, anim: true, shadow: false })]; pair.forEach(dove => onUpdate(dt => dove.frame(dt)));
  await tell(15, 17, { 15: { '拿到壇前': () => bg(minister.go(10.4, -1.9)), '燒在壇上': () => { bg(fly(pair[0], () => [altar.x, altar.top + 1, altar.z + 0.2], 1.2, 1)); offerUp(altar, pair[0]); }, '壇的旁邊': () => altar.mark() }, 16: { '倒灰的地方': () => { glint(3.6, 1.4, -2.4, '#d8cfc4', 10); play('step'); } }, 17: { '兩個翅膀': () => { bg(fly(pair[1], () => [altar.x + 0.6, altar.top + 1.4, altar.z + 0.2], 1.4, 1.2)); offerUp(altar, pair[1]); }, '馨香': () => { altar.fragrance(10, 1.5); harp(); owner.face('pray'); bg(tweenEnv({ ...TWILIGHT }, 4)); } } }, { last: 3 }); await fade(1, 1.6);
}

export const SCENES = [calling, fromTheHerd, fromTheFlock, fromTheBirds];
