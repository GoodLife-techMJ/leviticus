// 利未記的人物：頭髮、頭帶的顏色（w 女、nb 沒有鬍子、turban 祭司的裹頭巾，gold 是大祭司的冠冕、金牌和胸牌）
import { WHO } from './art.js';
Object.assign(WHO, {
  moses: { hair: 'grey', band: '#f4e2a8' }, aaron: { hair: 'white', band: '#7ab8f0' }, aaronpriest: { hair: 'white', turban: 'gold' }, aaronlinen: { hair: 'white', turban: 1 },
  nadab: { hair: 'black', turban: 1 }, abihu: { hair: 'brown', turban: 1 }, eleazar: { hair: 'dark', turban: 1 }, ithamar: { hair: 'auburn', nb: 1, turban: 1 }, priest: { hair: 'dark', turban: 1 }, priestb: { hair: 'brown', turban: 1 }, priesty: { hair: 'black', nb: 1, turban: 1 },
  mishael: { hair: 'black', band: '#a0c8f0' }, elzaphan: { hair: 'auburn', band: '#a0c8f0' }, shelomith: { w: 1, hair: 'dark', band: '#d8c090' }, blasphemer: { hair: 'black', nb: 1, band: '#8a7a6a' }, stranger: { hair: 'black', band: '#58c8c0' }, poor: { hair: 'brown', band: '#8a7a6a' }, widow: { w: 1, hair: 'grey', band: '#a89cb0' }, ill: { hair: 'brown', band: '#c8beaa' }, buyer: { hair: 'auburn', band: '#f0c860' }, servant: { hair: 'black', nb: 1, band: '#a07850' },
});
