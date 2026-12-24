// 經文的呈現：像字幕一樣最多兩行，念到下一段自動換頁、與畫面事件同步；也管理提示、名牌、日幕標題與經卷
import { G, until, wait, bg, tween, T, camera, view, clamp, rig } from './engine.js';
import { speak, hush, canSpeak, play } from './audio.js';

const $ = id => document.getElementById(id);
export const S = { god: '上帝', heard: {}, ch: null, skip: 0, showing: 0, day: 0, part: 0, set: 0, onHeard: null };
// 經文檔裡用一個全形空格標出「神」指的是上帝（信望愛站的寫法）；別神、神像、神蹟都不會被換掉
export const GOD_MARK = '\u3000神';
export const godText = text => text.replaceAll(GOD_MARK, S.god);
export const isMerged = (n, ch = S.ch) => ch.verses[n - 1] === ''; // 譯本把這一節併在上一節
export const refText = n => `${S.ch.book} ${S.ch.num}:${n}${isMerged(n + 1) ? '-' + (n + 1) : ''}`;
export const heardOf = c => S.heard[c] ||= new Set();
export const verseText = (n, ch = S.ch) => godText(ch.verses[n - 1].replaceAll('|', ''));

let cur = 0;
let rowH = 32;
function build(n) { // 每一句是一個不拆開的區塊，換行只會發生在句與句之間
  const roll = $('roll'); $('ref').textContent = refText(n); roll.replaceChildren(); roll.style.cssText = 'transition:none';
  godText(S.ch.verses[n - 1]).split('|').forEach(t => { const e = document.createElement('p'); e.textContent = t; roll.append(e); });
  measure(); cur = n; roll.offsetHeight; roll.style.transition = '';
}
// 量出字幕實際佔的高度（每支手機的字級設定不同），鏡頭會據此把人物留在字幕上方
export function measure() {
  const roll = $('roll');
  roll.style.fontSize = ''; let em = 1; const one = () => { const e = document.createElement('p'); e.textContent = '光'; roll.append(e); const h = e.offsetHeight; e.remove(); return h; };
  rowH = one(); while (em > 0.7 && [...roll.children].some(e => e.offsetHeight > rowH * 1.5)) { em -= 0.05; roll.style.fontSize = em + 'em'; rowH = one(); } // 太長的一句就縮一點，不讓它自己斷行
  $('win').style.height = rowH * 2 + 'px'; rig.reserve = innerHeight - $('ref').getBoundingClientRect().top;
}
function turnTo(e) { $('roll').style.transform = `translateY(${-Math.floor(Math.round(e.offsetTop / rowH) / 2) * 2 * rowH}px)`; }
export function clearVerse() { $('verse').className = ''; $('roll').replaceChildren(); $('roll').style.cssText = ''; cur = 0; S.showing = 0; hush(); }

// say(3, {hooks:{1:()=>…}, from, to, hold})：念第 3 節，第 1 句開始時觸發事件
export async function say(n, { hooks = {}, from = 0, to = 99, hold = 1.5, keep = false } = {}) {
  const box = $('verse'), ph = S.ch.verses[n - 1].split('|'); if (cur !== n) { if (cur) { box.classList.add('out'); await wait(0.45); } build(n); }
  box.className = 'on'; S.showing = n; if (from === 0) play('word');
  const last = Math.min(to, ph.length - 1);
  for (let i = from; i <= last; i++) {
    const line = $('roll').children[i]; line.classList.add('lit'); turnTo(line); const r = hooks[i]?.(); if (r?.then) bg(r);
    const text = godText(ph[i]), est = 0.75 + text.length * 0.2, t0 = G.time, w0 = performance.now(), sk = S.skip, sp = speak(text), voiced = canSpeak();
    await until(() => { const t = G.time - t0; if (S.skip !== sk && t > 0.15) { hush(); return true; } if (voiced && !sp.err) return (sp.done && t > est * 0.45) || t > est * 2.4 + 1.5; return t > est; });
    if (hooks['after' + i]) await hooks['after' + i]();
  }
  if (last === ph.length - 1) { heardOf(S.ch.num).add(n); if (isMerged(n + 1)) heardOf(S.ch.num).add(n + 1); S.onHeard?.(); }
  const sk = S.skip, t0 = G.time; await until(() => G.time - t0 > hold || S.skip !== sk);
  if (!keep) { box.classList.add('out'); await wait(0.5); if (cur === n) clearVerse(); }
}

export function goal(t) { const g = $('goal'); if (!t) { g.className = ''; return; } g.firstElementChild.textContent = t; g.className = 'on'; }
let ageId = 0;
function setAge(name, n, unit = '歲') { const e = $('age'); if (!name) { e.className = ''; return; } e.firstElementChild.textContent = name; e.children[1].textContent = Math.round(n); e.children[2].textContent = unit; e.className = 'on'; } // 天上的年歲
export function age(...a) { ageId++; setAge(...a); }
export function tally(name, from, to, unit, d) { const id = ++ageId; return tween(d, t => { if (id === ageId) setAge(name, from + (to - from) * t, unit); }, t => t); } // 數字往上數；中途換了別的數字就停
export async function dayCard(d) { const c = $('day'), q = S.ch.parts[d - 1]; c.innerHTML = ''; const b = document.createElement('b'), s = document.createElement('span'); b.textContent = q.cn; s.textContent = godText(q.name); c.append(b, s); c.className = 'on'; await wait(2.4); c.className = 'out'; bg(wait(1).then(() => c.className = '')); }

// 名牌：走近時顯示這是什麼
const v = new T.Vector3();
export function tag(text, getPos) { const e = document.createElement('i'); e.textContent = text; $('tags').append(e); const o = { e, on: false, upd() { getPos(v); v.project(camera); const half = o.half ||= e.offsetWidth / 2 + 6, x = clamp((v.x + 1) / 2 * view.w, half, view.w - half); e.style.transform = `translate(-50%,-100%) translate(${x.toFixed(1)}px,${((1 - v.y) / 2 * view.h).toFixed(1)}px)`; e.classList.toggle('on', o.on && v.z < 1 && Math.abs(v.x) < 1.15); }, remove() { e.remove(); } }; return o; }
// 目標在畫面外時，邊緣出現指向
export function pointer(p) { S.target = p; const a = $('arrow'); if (!p) { a.className = ''; return; } v.set(p.x, p.y + 1, p.z).project(camera); const off = Math.abs(v.x) > 0.94; a.className = off ? (v.x > 0 ? 'on r' : 'on l') : ''; if (off) a.style.top = clamp((1 - v.y) / 2 * 100, 35, 72) + '%'; }
export function wipeUI() { clearVerse(); goal(''); age(); $('tags').replaceChildren(); $('day').className = ''; $('arrow').className = ''; $('fin').hidden = true; $('ask').hidden = true; document.body.classList.remove('asking'); measure(); }

// 面板出現之前，先請鏡頭把下方的位置讓出來；全部取完名再用 measure() 還原
export function makeRoom() { const box = $('ask'); if (!$('askrow').children.length) $('askrow').append(Object.assign(document.createElement('button'), { type: 'button', textContent: '　' })); box.style.visibility = 'hidden'; box.hidden = false; rig.reserve = innerHeight - box.getBoundingClientRect().top; box.hidden = true; box.style.visibility = ''; }
// 起名：那人怎樣叫各樣的活物，那就是牠的名字。三個選項，或自己打
export async function askName(options) {
  const box = $('ask'), input = $('askname'), row = $('askrow'); let got = ''; row.replaceChildren(); input.value = '';
  for (const o of options) { const b = document.createElement('button'); b.type = 'button'; b.textContent = o; b.onclick = () => got = o; row.append(b); }
  $('askform').onsubmit = e => { e.preventDefault(); const v = input.value.trim().slice(0, 6); if (v) got = v; else input.focus(); };
  box.hidden = false; const fit = () => { if (!box.classList.contains('top')) rig.reserve = innerHeight - box.getBoundingClientRect().top; };
  input.onfocus = () => box.classList.add('top'); input.onblur = () => setTimeout(() => { if (document.activeElement !== input && !box.hidden) { box.classList.remove('top'); fit(); } }, 400); fit(); document.body.classList.add('asking'); // 慢一點再移回去，才不會讓按下的按鈕跑掉
  try { await until(() => got); } finally { box.hidden = true; document.body.classList.remove('asking'); box.classList.remove('top'); input.blur(); } return got;
}
