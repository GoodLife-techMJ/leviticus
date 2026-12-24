// 開場畫面：夜裡的會幕。點一下，門簾拉開，裡面的燈光照出來；章節清單出現時，書名移到上方
import { T, rig, camera, view, tween, wait, bg, onUpdate, clamp, lerp, flash, lampA, lampB, abortAll, NOISE } from './engine.js';
import { Actor, stage, shared, GLYPH, makeTerrain } from './world.js';
import { newCanvas } from './art.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P, VOID, begin } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { pillar } from './signs.js';
import { Glows } from './atlas.js';
import { stars } from './kit.js';
import './sanctuary-art.js';

const TITLE = BOOK.name, { uTime } = shared, BOUNDS = [-9, 9, -3, 4];
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: 0, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h)); }
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, vertical = false } = {}) {
  const gs = [...TITLE].map(c => GLYPH[c]), W = 11, H = 11, m = gs.length - 1, out = [];
  gs.forEach((g, n) => { const ox = vertical ? 0 : (n - m / 2) * (W + gap), oy = vertical ? (m / 2 - n) * (H + gap) : 0, has = (i, j) => g[j]?.[i] === '#';
    g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') out.push({ n, i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1), dr: has(i + 1, j + 1) && !has(i + 1, j) && !has(i, j + 1), dl: has(i - 1, j + 1) && !has(i - 1, j) && !has(i, j + 1) }); })); });
  const count = gs.length, span = (size) => size * count + gap * (count - 1); out.w = vertical ? W : span(W); out.h = vertical ? span(H) : H; return out;
}
// ═════════ 夜裡的會幕：雲柱停在上面，書名亮在天上 ═════════
const TEXEL = 7; // 書名每一格畫成幾個像素
function titleTexture() { // 每一格是一塊發亮的方磚；紅 = 有磚，綠 = 磚的明暗，藍 = 從左到右亮起來的次序
  const grid = cells({ gap: 1.6 }), pad = 3, w = Math.ceil((grid.w + pad * 2) * TEXEL), h = Math.ceil((grid.h + pad * 2) * TEXEL), canvas = newCanvas(w, h), pen = canvas.getContext('2d');
  for (const cell of grid) { const x = Math.round((cell.x + grid.w / 2 + pad) * TEXEL - TEXEL / 2), y = Math.round((grid.h / 2 - cell.y + pad) * TEXEL - TEXEL / 2), order = Math.round((cell.x + grid.w / 2) / grid.w * 200 + 20);
    for (let j = 0; j < TEXEL; j++) for (let i = 0; i < TEXEL; i++) { const edge = j === 0 || i === 0 ? 255 : j === TEXEL - 1 || i === TEXEL - 1 ? 96 : 176; pen.fillStyle = `rgb(255,${edge},${order})`; pen.fillRect(x + i, y + j, 1, 1); } }
  const texture = new T.CanvasTexture(canvas); texture.magFilter = texture.minFilter = T.NearestFilter; texture.generateMipmaps = false; return { texture, w, h };
}
let titleArt;
export function openingScene() {
  start(); const tall = view.portrait; titleArt ||= titleTexture();
  begin({ ...VOID, chaos: 0, top: '#060a22', mid: '#1c2352', bot: '#6a4a68', fog: '#3a2f58', deep: '#050c22', shallow: '#1c3a6c', hemi: '#9aa6e6', ground: '#3a2a34', key: '#b4c2ff', hemiI: 0.82, keyI: 0.72, bloom: 0.62, vig: 0.55, dof: 0.12, refl: 0, spark: 0.2, rays: 0, stars: 1, fogN: 30, fogF: 110, glow: '#ffd9a0', keyX: -6, keyY: 9, keyZ: 5 }, { pitch: 7 }, true); setMood('light');
  makeTerrain({ x0: -44, w: 88, z0: -34, d: 66, h: () => 0.25, green: 0, sandTo: 3 }); const size = tall ? 1.02 : 0.9, far = -8;
  const sky = new Glows(170); stars(sky, 160, 0, 80, { y: 9, h: 24, z: -26, d: 20 });
  for (let row = 0; row < 3; row++) for (let i = 0; i < 10; i++) { const x = -29 + i * 6.4 + (row % 2) * 3; if (Math.abs(x) > 8 + row) new Actor('tent:' + (1 + (i + row) % 3), x, -14 - row * 5, { scale: 0.62 - row * 0.09, shadow: false }); }
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) new Actor('linenwall', side * (size * 5.6 + 5.3 + i * 10), far - 0.6, { sink: 0.02 });
  const tabernacle = new Actor('tabernacle', 0, far, { sink: 0.02, scale: size }), column = pillar(0, far - 4, { width: tall ? 4.4 : 5, height: tall ? 5.8 : 4.4, y: tall ? 7 : 6, heat: 0.85 }); bg(column.to(0.75, 3));
  spawn(0, 0.8, { bounds: BOUNDS }); face('up'); input.lock = true; cam({ half: tall ? 5.4 : 10, dist: 9, pitch: 7, up: tall ? 4.4 : 2.6 });
  // 書名：擺在帳幕上方的天上，大小跟著畫面算
  const width = 13, height = width * titleArt.h / titleArt.w, depth = -11, y0 = tall ? 13.4 : 10.4, uniforms = { map: { value: titleArt.texture }, uTime, lit: { value: 0 }, texels: { value: new T.Vector2(titleArt.w, titleArt.h) } };
  const title = new T.Mesh(new T.PlaneGeometry(width, height), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D map;uniform float uTime,lit;uniform vec2 texels;${NOISE}
    void main(){vec2 cell=(floor(vUv*texels)+.5)/texels;vec4 brick=texture2D(map,cell);if(brick.a<.5){float rim=0.;for(int i=0;i<8;i++){float a=float(i)*.785;rim=max(rim,texture2D(map,cell+vec2(cos(a),sin(a))*3.2/texels).a);}if(rim<.5||lit<.95)discard;gl_FragColor=vec4(.05,.03,.08,.82);return;}
    float turn=clamp(lit*1.5-brick.b*.62,0.,1.);if(turn<=0.)discard;float n=vn(cell*vec2(26.,10.)+uTime*.12);float shine=smoothstep(.06,.0,abs(fract(cell.x-cell.y*.25-uTime*.09)-.5));vec3 gold=mix(vec3(.72,.46,.12),vec3(1.,.90,.58),clamp(cell.y*1.05+(n-.5)*.4,0.,1.));vec3 c=gold*(.6+brick.g*.62)+vec3(1.,.95,.75)*shine*.55;c+=vec3(1.,.8,.45)*(1.-turn)*1.4;gl_FragColor=vec4(c,turn);}` }));
  title.position.set(0, y0, depth); title.renderOrder = 12; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, widest = view.w * (tall ? 0.8 : 0.4), verseTop = $('cover').querySelector('blockquote').getBoundingClientRect().top || view.h;
  // 書名盡量大；經文會碰到旅人的腳時，就把鏡頭拉遠一點再量一次
  for (let shrink = 1; shrink > 0.4; shrink *= 0.95) { const want = widest * shrink; for (let i = 0; i < 9; i++) rig.half *= spot(y0, depth).u * width / want; const titleY = top + (tall ? Math.max(height * want / width / 2 + 4, view.h * 0.13 * shrink) : height * want / width / 2 + 6), offset = titleY - spot(y0, depth).py; lens.y = offset / view.h; if (spot(0.25, 0.8).py + offset < verseTop - 10) break; }
  const doorway = { k: 0 }; onUpdate(dt => { lampA.position.set(0, 3.2, far + 3); lampA.color.set('#ffd080'); lampA.distance = 26; lampA.intensity = 8 + 22 * doorway.k; lampB.position.set(0, 9, far + 3); lampB.color.set('#ffa860'); lampB.distance = 24; lampB.intensity = 22; if (R() < dt * (4 + 26 * doorway.k)) P().emit({ x: (R() - 0.5) * 6, y: 0.6 + R() * 5, z: far + 0.6, vx: (R() - 0.5) * 0.4, vy: 0.3, vz: 1.4 * doorway.k, life: 4, size: 0.05, color: '#ffe0a0', bright: 1.4, sw: 0.3 }); });
  dawn(1.4); bg((async () => { await wait(0.8); play('light'); await tween(2.2, t => uniforms.lit.value = t, t => t); })());
  let opened = false;
  const openCurtain = () => { if (opened) return; opened = true; play('breath'); play('light'); tabernacle.setArt('tabernacle:open'); bg(tween(2, t => doorway.k = t)); bg(column.morph(1, 2)); };
  return { openCurtain, enter: () => {
    if (uniforms.lit.value < 1) bg(tween(0.6, t => uniforms.lit.value = Math.max(uniforms.lit.value, t)));
    openCurtain(); return dock({ y: y0, z: depth, w: width, h: tall ? height * 1.5 : height * 2.6 }, 1.8);
  } };
}
