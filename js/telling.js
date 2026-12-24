// 說故事的節奏：念一段經文、一邊走一邊聽、換景、安靜站著、拿東西、牽牲畜
import { Beast, G, S, at, behind, bg, carry, enter, fade, goal, input, later, look, me, play, say, snapCamera, toMarker, trail, tween, until } from './kit.js';
import { heardOf, isMerged } from './story.js';

// tell(3, 5, { 3: { '公牛': () => … } })：念第 3 到 5 節；念到「公牛」那一句時，做後面寫的事
function hooksFor(number, cues) {
  if (!cues) return {}; if (typeof cues === 'function') return { 0: cues };
  const phrases = S.ch.verses[number - 1].replaceAll('\u3000', '').split('|'), whole = phrases.join(''), hooks = {};
  for (const [words, action] of Object.entries(cues)) {
    const position = whole.indexOf(words); if (position < 0) { console.error(`找不到 ${S.ch.num}:${number}「${words}」`); continue; }
    let index = 0, end = phrases[0].length; while (position >= end) end += phrases[++index].length;
    const earlier = hooks[index]; hooks[index] = earlier ? () => { earlier(); action(); } : () => { action(); };
  } return hooks;
}
export async function tell(from, to = from, cues = {}, { hold = 0.6, last = 1.4 } = {}) {
  for (let number = from; number <= to; number++) { if (isMerged(number)) { heardOf(S.ch.num).add(number); continue; } await say(number, { hold: number === to ? last : hold, hooks: hooksFor(number, cues[number]) }); }
}
export const both = (...tasks) => Promise.all(tasks);
export const chime = () => play('chime'), low = () => play('low'), light = () => play('light'), harp = () => play('harp'), step = () => play('step');

// 換景：暗下來 → 搭好新的場景 → 亮起來
export async function cut(build, at, x, sizes, options = {}) {
  await fade(1, options.out ?? 1.1); const made = build(); enter(...at); if (options.hidden) me.a.mesh.visible = false; if (sizes) look(x, sizes, { d: 0.1, turn: 'side', ...options }); snapCamera(); await fade(0, 1.2); return made;
}
export const CLOSE = [5.6, 8.8, 7.4], MIDDLE = [6.2, 10, 8.6], WIDE = [7.4, 12.6, 11.4], HIGH = { up: [4, 4] };

// 安靜：站著不動，時間才會往前走
export async function beStill(seconds, label, onProgress = () => {}) {
  let still = 0; goal(label); await until(() => { still = me.moving ? Math.max(0, still - G.dt * 2) : still + G.dt; onProgress(Math.min(1, still / seconds)); return still >= seconds; }); goal(''); play('chime');
}
// 拿起東西，走過去放下
export async function carryTo(art, from, to, take, put, { height = 1.86, scale = 0.8, color = '#ffe2a0' } = {}) {
  if (from) await toMarker(from[0], from[1], take, { color }); const load = carry(art, me, 0, height, { scale, sink: 0 }); load.dz = 0.1; play('pop'); await toMarker(to[0], to[1], put, { color }); load.drop(); play('thud');
}
// 牽著牲畜走：牲畜跟在旅人後面
export function lead(kind, x, z = 0.4, { behind = -1.9, speed = 4, scale = 1 } = {}) { const beast = trail(new Beast(kind, x, z, { sp: speed, s: scale }), behind, z); beast.release = () => { beast.stop = true; }; return beast; }
export const unlock = () => { input.lock = false; };
export const every = (list, gap, action) => list.forEach((item, index) => later(index * gap, () => action(item, index)));
export const grow = (actor, from, to, seconds) => bg(tween(seconds, t => { const size = from + (to - from) * t; actor.mesh.scale.set(size, size, 1); }));
