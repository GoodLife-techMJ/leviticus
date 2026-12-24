// 出埃及記的道具：畫法和 scenery.js 一樣，一個名字畫一張像素圖
import { C, E, P, PLUG, X, paint, rng } from './art.js';

const MUD = ['#4a3424', '#6e4e34', '#94704a', '#b89468'], REED = ['#5a4a24', '#84703a', '#b09a54', '#d8c684'], PITCH = ['#141018', '#241c28', '#3a3040'], THORN = ['#2c2a1c', '#4a4a2a', '#6e7038', '#9a9c50'], WOOD = ['#33211f', '#523529', '#775038', '#a0744e'];
const SKIN = ['#8a4e38', '#c07f58', '#e0a87c', '#f6d2a8'], SNOW = ['#9aa4b8', '#ccd4e0', '#eef2f6', '#ffffff'], LEATHER = ['#4a2c20', '#704628', '#9a683a', '#c08c54'];

Object.assign(PLUG, {
  // 積貨城的牆：1 剛起頭 … 5 蓋好
  storewall: stage => { const level = Math.max(1, +stage || 1), random = rng(17), parts = [], rows = level * 3 + 1, W = 150, H = 106;
    for (let row = 0; row < rows; row++) for (let i = 0; i < 10; i++) { const ragged = level < 5 && row > rows - 3 && random() < 0.34; if (ragged) continue; const x = 4 + i * 14.2 + (row % 2) * 4, y = H - 7 - row * 6; parts.push(P([[x, y], [x + 13.6, y], [x + 13.6, y + 6], [x, y + 6]], MUD, { bias: (random() - 0.5) * 0.18 + 0.04, noInk: 1 })); }
    if (level === 5) for (let i = 0; i < 7; i++) parts.push(P([[6 + i * 20.6, 4], [18 + i * 20.6, 4], [18 + i * 20.6, 11], [6 + i * 20.6, 11]], MUD, { bias: 0.12 }));
    parts.push(P([[62, H], [62, H - 26], [67, H - 33], [83, H - 33], [88, H - 26], [88, H]], ['#1a1214', '#2c2020', '#443228'])); return paint(W, H, parts); },
  mudpit: () => { const random = rng(5), parts = [E(38, 12, 36, 10.4, MUD, { bias: -0.14 }), E(38, 12.6, 31, 8, ['#38261c', '#523a28', '#6e5038'], { noInk: 1 })]; for (let i = 0; i < 9; i++) parts.push(E(14 + random() * 48, 9 + random() * 7, 2 + random() * 3, 1 + random(), ['#6e5038', '#8c6a48', '#b08c60'], { noInk: 1 })); return paint(76, 25, parts); },
  // 蒲草箱
  reedbox: state => { const parts = [P([[2, 10], [32, 10], [29, 21], [5, 21]], REED)]; for (let i = 0; i < 6; i++) parts.push(C(4 + i * 5.4, 10.5, 6 + i * 4.8, 20.5, 0.6, 0.6, PITCH, { noInk: 1 })); parts.push(C(5, 20.4, 29, 20.4, 1.2, 1.2, PITCH));
    if (state === 'open') parts.push(P([[4, 9.6], [30, 9.6], [28, 12], [6, 12]], ['#c8bca4', '#e8dfca', '#fdf8ea']), E(11, 8.8, 3.4, 3, SKIN, { bias: 0.2 }), E(19, 9.6, 7, 2.8, ['#8c9cb4', '#c0ccdc', '#f0f4f8']), X([[10, 9], [12, 9]], '#5a3028')); else parts.push(E(17, 9.6, 15.4, 5, REED, { bias: 0.08 }), C(4, 9.6, 30, 9.6, 0.7, 0.7, PITCH, { noInk: 1 }), C(17, 4.8, 17, 10, 0.7, 0.7, PITCH, { noInk: 1 }));
    return paint(34, 23, parts); },
  // 何烈山的荊棘
  thornbush: () => { const random = rng(9), parts = [C(34, 55, 33, 34, 2.6, 1.8, WOOD), C(33, 42, 18, 24, 1.6, 1, WOOD), C(34, 40, 52, 22, 1.6, 1, WOOD), C(33, 36, 30, 12, 1.5, 0.9, WOOD), C(34, 46, 10, 38, 1.4, 0.8, WOOD), C(34, 46, 58, 40, 1.4, 0.8, WOOD)];
    for (let i = 0; i < 40; i++) { const angle = random() * 6.283, reach = Math.sqrt(random()); parts.push(E(34 + Math.cos(angle) * reach * 27, 27 + Math.sin(angle) * reach * 19, 2.4 + random() * 2.6, 1.8 + random() * 1.8, THORN, { bias: (random() - 0.4) * 0.3, noInk: random() < 0.6 ? 1 : 0 })); }
    for (let i = 0; i < 22; i++) { const x = 8 + random() * 52, y = 8 + random() * 38; parts.push(C(x, y, x + (random() - 0.5) * 6, y - 2 - random() * 2, 0.55, 0.4, ['#b8a878', '#e4d8a8'], { noInk: 1 })); } return paint(68, 57, parts); },
  // 伸出來的手：skin 原來的樣子，snow 像雪那樣白
  hand: kind => { const flesh = kind === 'snow' ? SNOW : SKIN, sleeve = ['#5a4a3c', '#84705a', '#b09a7c', '#d8c4a4']; return paint(40, 58, [P([[12, 57], [13, 42], [28, 42], [30, 57]], sleeve), C(20.5, 44, 20.5, 31, 5.6, 5.4, flesh), E(20.5, 27, 8.8, 8.4, flesh), C(13.6, 23, 11.4, 9, 2.1, 1.8, flesh), C(18.2, 20, 17.4, 4, 2.2, 1.8, flesh), C(22.8, 20, 23.4, 4.6, 2.2, 1.8, flesh), C(27, 22, 29, 8.6, 2, 1.7, flesh), C(28, 30, 35.4, 21, 2.3, 1.8, flesh), C(12, 42.4, 29.4, 42.4, 1.5, 1.5, sleeve, { bias: 0.16 })]); },
  sandals: () => paint(24, 10, [E(6, 7, 5, 2.4, LEATHER), E(17, 6, 5, 2.4, LEATHER), C(3, 6, 8, 5, 0.7, 0.7, WOOD, { noInk: 1 }), C(14, 5, 19, 4, 0.7, 0.7, WOOD, { noInk: 1 })]),
  moon: () => paint(30, 30, [E(15, 15, 13, 13, ['#a8b0cc', '#ccd2e4', '#e8ecf4', '#fffdf4'], { bias: 0.2, noInk: 1 }), E(10, 11, 2.6, 2.2, ['#b0b8d0', '#c0c8dc'], { noInk: 1 }), E(18, 19, 3.2, 2.4, ['#b8c0d6', '#c8cee0'], { noInk: 1 })]),
  timbrel: () => paint(17, 17, [E(8.5, 8.5, 7.8, 7.8, ['#7c3c20', '#b0602c', '#d89848']), E(8.5, 8.5, 5.8, 5.8, ['#c8b48c', '#e8dcb8', '#fff8e0'], { noInk: 1 }), ...[0, 1, 2, 3, 4, 5].map(i => E(8.5 + Math.cos(i * 1.047) * 7, 8.5 + Math.sin(i * 1.047) * 7, 1.1, 1.1, ['#c89020', '#fff0a0'], { noInk: 1 }))]),
  spear: () => paint(7, 46, [C(3.5, 45, 3.5, 9, 0.9, 0.8, ['#4a3018', '#7c5428', '#a87c40']), P([[3.5, 0], [6, 7], [3.5, 11], [1, 7]], ['#5c6470', '#98a4b0', '#dce4ec'])]),
  wheel: () => paint(22, 22, [E(11, 11, 10.4, 10.4, ['#7c5410', '#b8841c', '#e8b83c', '#fff0a0']), E(11, 11, 7.6, 7.6, ['#241408', '#38220e'], { noInk: 1 }), ...[0, 1, 2].map(i => { const angle = i * 1.047 + 0.3, dx = Math.cos(angle) * 8, dy = Math.sin(angle) * 8; return C(11 - dx, 11 - dy, 11 + dx, 11 + dy, 0.8, 0.8, ['#b8841c', '#e8b83c'], { noInk: 1 }); })]),
  ash: () => paint(16, 9, [E(8, 5.4, 7, 3.4, ['#4c4644', '#7c746e', '#a89c92', '#d0c6bc'])]),
  flint: () => paint(14, 10, [P([[1, 6], [5, 1], [12, 3], [13, 7], [6, 9]], ['#3c4048', '#646c78', '#98a4b0', '#d4dce4'])]),
  // 地上的一灘：倒出來的水變作血
  puddle: kind => paint(40, 12, [E(20, 6, 18, 4.6, kind === 'blood' ? ['#4a0c14', '#7c1820', '#b03030', '#e06850'] : ['#2c5c88', '#5494bc', '#94cce0', '#e0f8fc'], { bias: 0.1 }), E(33, 8.6, 5, 2, kind === 'blood' ? ['#4a0c14', '#7c1820', '#b03030'] : ['#2c5c88', '#5494bc', '#94cce0'], { noInk: 1 })]),
});

// ── 十災 ──
const FROG = ['#24401c', '#3e6a2a', '#62943c', '#9cc45c'], ICE = ['#7c98b8', '#b4d0e4', '#e4f2fa', '#ffffff'], INSECT = ['#4a3818', '#7a6028', '#aa8c3c', '#d8bc64'];
Object.assign(PLUG, {
  frog: pose => paint(20, 14, pose === 'jump' ? [E(10, 6, 6, 3.6, FROG), E(15, 4, 2.6, 2.2, FROG, { bias: 0.1 }), C(5, 8, 1, 12, 1.1, 0.8, FROG), C(12, 9, 15, 12.6, 0.9, 0.7, FROG), X([[16, 3]], '#1a1210')] : [E(9.6, 8.6, 6.6, 4.2, FROG), E(14, 5.4, 3, 2.6, FROG, { bias: 0.1 }), C(5, 10, 3, 12.6, 1.6, 1.2, FROG), C(12, 11, 14, 13, 1, 0.8, FROG), X([[15, 4]], '#f4e8a0'), X([[16, 4]], '#1a1210')]),
  locust: () => paint(20, 12, [C(3, 8, 14, 6, 1.6, 2, INSECT), E(15.6, 5.4, 2.4, 2, INSECT, { bias: 0.12 }), C(8, 5, 2, 2, 1.3, 0.8, ['#8c7c50', '#c0b080', '#ece0b4'], { noInk: 1 }), C(7, 8, 5, 4, 0.7, 0.6, INSECT), C(5, 4, 3, 11, 0.6, 0.5, INSECT), X([[17, 5]], '#1a1210')]),
  hailstone: size => paint(8, 8, [E(4, 4, +size || 3, +size || 3, ICE)]),
  straw: () => { const random = rng(4), parts = []; for (let i = 0; i < 13; i++) { const x = 3 + random() * 26; parts.push(C(x, 13, x + (random() - 0.5) * 12, 4 + random() * 6, 0.6, 0.5, ['#7a6028', '#b49440', '#e0c468', '#f6e4a0'], { noInk: i % 3 ? 1 : 0 })); } return paint(32, 15, parts); },
  // 希伯來人的門：marked 是門楣和門框上塗了血
  doorway: marked => { const mud = ['#5c4030', '#7c5a40', '#9c7854', '#bc9870'], wood = ['#3c2820', '#5c4030', '#846048', '#a88060'], blood = ['#4a0c14', '#8c1c24', '#c43c34'], parts = [P([[0, 6], [92, 6], [92, 76], [0, 76]], mud), P([[0, 0], [92, 0], [92, 7], [0, 7]], mud, { bias: 0.14 }), P([[32, 24], [60, 24], [60, 76], [32, 76]], ['#120c10', '#1e1416', '#2c1e1e']), P([[28, 18], [64, 18], [64, 24], [28, 24]], wood), P([[28, 24], [33, 24], [33, 76], [28, 76]], wood), P([[59, 24], [64, 24], [64, 76], [59, 76]], wood), P([[10, 28], [20, 28], [20, 40], [10, 40]], ['#ffb84c', '#ffe08c', '#fff4c4'], { noInk: 1 }), P([[72, 28], [82, 28], [82, 40], [72, 40]], ['#ffb84c', '#ffe08c', '#fff4c4'], { noInk: 1 })];
    if (marked === 'marked') parts.push(P([[36, 18.5], [56, 18.5], [54, 23], [47, 22], [40, 23.4]], blood, { noInk: 1 }), P([[28.6, 28], [32.6, 28], [32.4, 48], [30, 44], [28.8, 50]], blood, { noInk: 1 }), P([[59.4, 28], [63.4, 28], [63, 46], [61, 51], [59.6, 44]], blood, { noInk: 1 })); return paint(92, 77, parts); },
  lamb: () => paint(26, 19, [E(12, 9, 8.4, 5.6, ['#b0a898', '#dcd4c4', '#f6f2e8', '#ffffff']), E(20.6, 6, 3.6, 3.2, ['#b0a898', '#dcd4c4', '#f6f2e8']), C(6, 12, 6, 17.6, 1, 0.9, ['#8c8070', '#b8ac9c']), C(10, 13, 10, 17.8, 1, 0.9, ['#8c8070', '#b8ac9c']), C(14, 13, 14, 17.8, 1, 0.9, ['#8c8070', '#b8ac9c']), C(17, 12, 17.4, 17.6, 1, 0.9, ['#8c8070', '#b8ac9c']), X([[22, 5]], '#1a1210'), E(18.6, 4.4, 1.6, 1, ['#c89c90', '#e8c4b8'])]),
  hyssop: () => { const random = rng(8), parts = []; for (let i = 0; i < 9; i++) { const x = 9 + (i - 4) * 1.5; parts.push(C(9, 25, x, 5 + random() * 6, 0.7, 0.6, ['#3c5a2c', '#5e8440', '#94b45c'])); parts.push(E(x, 5 + random() * 5, 1.4, 1.8, ['#5c4c8c', '#8c7cc0', '#c4b8ec'], { noInk: 1 })); } parts.push(C(6.6, 21, 11.4, 21, 1, 1, ['#6a4828', '#a07844'])); return paint(18, 27, parts); },
  bread: () => paint(26, 9, [E(13, 5, 12, 3.6, ['#8a6030', '#c89c58', '#ecd09c', '#fcf0d0']), X([[7, 4], [11, 5], [16, 4], [19, 5], [13, 3]], '#a87844')]),
});
