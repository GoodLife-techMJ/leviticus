// 利未記第五章：三幕。說不出口的 → 照他的力量 → 加上五分之一
import { Actor, Beast, P, R, age, bg, carry, enter, fade, fly, gather, glint, later, look, me, onUpdate, people, play, setMood, tally, title, toMarker, veil } from './kit.js';
import { HIGH, MIDDLE, WIDE, both, chime, cut, every, harp, light, low, tell } from './telling.js';
import { MORNING, NOON, OVERCAST, TWILIGHT, camp, courtyard, moses, offerUp, priests, toAltar } from './sanctuary.js';
import { campfire } from './land.js';
import { faceEveryone, nameTag, showName } from './troupe.js';

// ═════════ 一　說不出口的 ═════════
async function unspoken() {
  camp({ ...TWILIGHT }, { heat: 0.6, cloud: 0.7 }); setMood('hold'); const four = people([['elder', 2.4, -0.8, 'wool'], ['youth', 7, -1, 'moss'], ['woman', 11.6, -0.8, 'rose'], ['man', 16.2, -1, 'ochre']], { sp: 2.4 }), tags = [['他看見了', 0], ['他摸了不潔的物', 1], ['她後來才知道', 2], ['他冒失發了誓', 3]].map(([text, index]) => nameTag(four[index], text)); faceEveryone(four, 'glum'); campfire(9.3, 0.6, 0.6); enter(-2.6, 1.9, -9, 26, 3.4); await title(1);
  const veils = four.map(person => { const veil = { on: true }; onUpdate(dt => { if (veil.on && R() < dt * 16) P().emit({ x: person.p.x + (R() - 0.5) * 1.6, y: 1 + R() * 1.8, z: person.p.z + 0.4, vy: 0.2, life: 2.6, size: 0.13, color: '#3c3444', bright: 0.5, solid: 0.55, sw: 0.5 }); }); return veil; });
  await both(tell(1, 4, { 1: { '發誓的聲音': () => play('breath'), '卻不把': low, '罪孽': low }, 2: { '不潔的物': low }, 3: { '別人的污穢': low }, 4: { '冒失發誓': () => play('breath'), '有了罪': low } }), gather(four.map(person => ({ p: { x: person.p.x, z: 1.7 }, person })), '走到每個人身邊，聽他藏著的事', ({ person }, index) => { showName(tags[four.indexOf(person)], 4); person.face('down'); play('star'); }, 1.3));
  look(9.4, MIDDLE, { turn: 'up' }); await tell(5, 5, { 5: { '承認所犯的罪': () => { light(); harp(); every(four, 0.4, (person, index) => { veils[index].on = false; person.face('bow'); glint(person.p.x, 2, person.p.z + 0.3, '#ffe9b0', 26); }); } } }, { last: 1.8 });
  const court = await cut(() => courtyard({ ...MORNING }, { flame: 0.55, side: 'camp' }), [2, 2, -12, 28, 3.4], 8, WIDE, { ...HIGH }), penitents = people([['elder', 3.6, -0.8, 'wool'], ['youth', 0.6, -1.4, 'moss'], ['woman', -0.6, -0.9, 'rose']], { sp: 2.4 }), beasts = [new Beast('sheep', 5.2, 0, { sp: 2 }), new Actor('lamb', 1.6, 0.2), new Beast('goat', -2.2, 0, { sp: 2 })], helper = priests([11.4, -1.4])[0]; faceEveryone(penitents, 'side'); helper.face('side', true); setMood('light');
  await tell(6, 6, { 6: { '母羊': () => glint(5.4, 2, 0.2, '#ffe9b0', 12), '羊羔': () => glint(1.6, 1.6, 0.4, '#ffe9b0', 12), '山羊': () => glint(-2, 2, 0.2, '#ffe9b0', 12), '贖罪祭': () => { offerUp(court.altar, beasts[0]); court.altar.mark(); }, '贖了': () => { light(); harp(); faceEveryone(penitents, 'pray'); court.altar.fragrance(8, 1.4); } } }, { last: 2.2 }); await fade(1, 1.4);
}

// ═════════ 二　照他的力量 ═════════
async function asHeIsAble() {
  const { altar } = courtyard({ ...NOON }, { flame: 0.5, side: 'desert' }); setMood('rest'); const givers = people([['man', -3.4, -0.4, 'ochre'], ['woman', -8, -0.4, 'clay'], ['widow', -12.4, -0.4, 'dim']], { sp: 3 }), helper = priests([5.8, -0.8])[0]; helper.face('side', true); faceEveryone(givers, 'side'); const lamb = carry('lamb', givers[0], 0.1, 0.7, { scale: 0.7, sink: 0 }), birds = carry('dovecage', givers[1], 0.3, 0.6, { scale: 0.56, sink: 0 }), flour = carry('flourbowl', givers[2], 0.3, 0.8, { scale: 0.6, sink: 0 });
  enter(-15, 2, -18, 28, 3.6); await title(2); await both(toMarker(-9.6, 2, '走到隊伍裡', { color: '#ffd8a0' }), tell(7, 7, { 7: { '不夠獻一隻羊羔': () => { showName(nameTag(givers[1], '力量不夠獻羊羔'), 3); low(); }, '斑鳩': () => play('bird'), '一隻作燔祭': chime } })); givers[1].rest = ['side', false]; bg(givers[1].go(3.8, -0.4)); await toMarker(1.4, 2, '陪她走到壇前'); look(7.8, WIDE, { ...HIGH });
  await tell(8, 10, { 8: { '帶到祭司那裡': () => { birds.drop(); chime(); }, '先把那贖罪祭': () => bg(toAltar(altar, 'sky:dove', { x: 4.6, z: 0 })) }, 9: { '旁邊': () => altar.mark() }, 10: { '第二隻': () => bg(toAltar(altar, 'sky:dove', { x: 4.6, z: 0 })), '贖了': light, '必蒙赦免': () => { harp(); givers[1].face('pray'); glint(givers[1].p.x, 2.4, 0, '#ffe9b0', 34); } } });
  givers[2].rest = ['side', false]; bg(givers[2].go(3.6, 0)); bg(givers[1].go(0, -1.8));
  await tell(11, 13, { 11: { '不夠獻兩隻': () => { showName(nameTag(givers[2], '力量不夠獻兩隻鳥'), 3); }, '細麵伊法': chime, '不可加上油': low }, 12: { '帶到祭司': () => { flour.drop(); const bowl = new Actor('flourbowl', 4.8, 0, { y: 2, scale: 0.7 }); later(2.6, () => bowl.remove()); }, '自己的一把': () => bg(toAltar(altar, 'flourbowl', { x: 5, z: 0 })) }, 13: { '贖了': () => { light(); altar.fragrance(10, 1.6); }, '必蒙赦免': () => { harp(); givers[2].face('pray'); glint(givers[2].p.x, 2.4, 0.2, '#ffe9b0', 46); }, '歸與祭司': chime } }, { last: 2.6 }); await fade(1, 1.4);
}

// ═════════ 三　加上五分之一 ═════════
async function addTheFifth() {
  const court = courtyard({ ...OVERCAST }, { flame: 0.5 }), { altar } = court; setMood('hold'); const leader = moses(13.6, -1.4), owner = people([['merchant', -1.8, -0.4, 'plum']], { sp: 3 })[0], helper = priests([6.4, -1.2])[0]; helper.face('side', true); owner.face('glum'); const table = new Actor('scales', 3.6, -0.8, { scale: 1 }), silver = [-9, -7, -5, -3].map((x, index) => new Actor('coins', x, 1 + (index % 2) * 0.7)); enter(-12, 2, -16, 28, 3.6); await title(3);
  await both(tell(14, 15, { 14: () => { leader.face('up'); bg(court.shine(0.9)); }, 15: { '誤犯了罪': low, '舍客勒': () => play('clang'), '公綿羊': () => play('sheep') } }), gather(silver, '把該還的銀子收在一起', coin => { bg(fly(coin, () => [me.p.x, me.p.y + 1.6, me.p.z], 0.5, 0.7).then(() => coin.remove())); play('clang'); }, 1.3)); await toMarker(1.4, 2, '放在天平上'); table.setArt('scales:left'); play('clang');
  look(6.6, [7, 11.4, 9.8], { ...HIGH }); owner.rest = ['side', false]; bg(owner.go(0.4, -0.8)); await tell(16, 16, { 16: { '要償還': () => { new Actor('coins', 2.4, -0.6, { y: 3 }); play('clang'); }, '五分之一': () => { bg(tally('加上', 0, 0.2, '', 0.1)); age('加上五分之', 1, '一'); table.setArt('scales'); play('clang'); harp(); }, '贖罪': () => { age(); light(); }, '必蒙赦免': () => { harp(); owner.face('pray'); altar.fragrance(6); } } });
  const ram = new Beast('ram', -6, 0.2, { sp: 4 }); bg(ram.go(5, 0.4)); await tell(17, 19, { 17: { '雖然不知道': () => { owner.face('glum'); low(); }, '罪孽': low }, 18: { '公綿羊來': () => { owner.face('side'); play('sheep'); }, '贖愆祭': () => offerUp(altar, ram), '必蒙赦免': () => { harp(); owner.face('pray'); glint(owner.p.x, 2.4, 0, '#ffe9b0', 40); altar.fragrance(9, 1.5); } }, 19: { '在耶和華面前': () => { bg(court.shine(1.4)); light(); owner.face('bow'); } } }, { last: 3 }); await fade(1, 1.6);
}

export const SCENES = [unspoken, asHeIsAble, addTheFifth];
