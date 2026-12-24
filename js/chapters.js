// 章節登記表（由 tools/build.py 產生）：一章 = 一份經文檔 scriptureNN.js ＋ 一份劇本檔 chNN.js
import './cast.js';
import './props.js';
import './sanctuary-art.js';
import './creatures.js';
import * as text1 from './scripture01.js';
import { SCENES as scenes1 } from './ch01.js';
import * as text2 from './scripture02.js';
import { SCENES as scenes2 } from './ch02.js';
import * as text3 from './scripture03.js';
import { SCENES as scenes3 } from './ch03.js';
import * as text4 from './scripture04.js';
import { SCENES as scenes4 } from './ch04.js';
import * as text5 from './scripture05.js';
import { SCENES as scenes5 } from './ch05.js';
import * as text6 from './scripture06.js';
import { SCENES as scenes6 } from './ch06.js';
import * as text7 from './scripture07.js';
import { SCENES as scenes7 } from './ch07.js';
import * as text8 from './scripture08.js';
import { SCENES as scenes8 } from './ch08.js';
import * as text9 from './scripture09.js';
import { SCENES as scenes9 } from './ch09.js';
import * as text10 from './scripture10.js';
import { SCENES as scenes10 } from './ch10.js';
import * as text11 from './scripture11.js';
import { SCENES as scenes11 } from './ch11.js';
import * as text12 from './scripture12.js';
import { SCENES as scenes12 } from './ch12.js';
import * as text13 from './scripture13.js';
import { SCENES as scenes13 } from './ch13.js';
import * as text14 from './scripture14.js';
import { SCENES as scenes14 } from './ch14.js';
import * as text15 from './scripture15.js';
import { SCENES as scenes15 } from './ch15.js';
import * as text16 from './scripture16.js';
import { SCENES as scenes16 } from './ch16.js';
import * as text17 from './scripture17.js';
import { SCENES as scenes17 } from './ch17.js';
import * as text18 from './scripture18.js';
import { SCENES as scenes18 } from './ch18.js';
import * as text19 from './scripture19.js';
import { SCENES as scenes19 } from './ch19.js';
import * as text20 from './scripture20.js';
import { SCENES as scenes20 } from './ch20.js';
import * as text21 from './scripture21.js';
import { SCENES as scenes21 } from './ch21.js';
import * as text22 from './scripture22.js';
import { SCENES as scenes22 } from './ch22.js';
import * as text23 from './scripture23.js';
import { SCENES as scenes23 } from './ch23.js';
import * as text24 from './scripture24.js';
import { SCENES as scenes24 } from './ch24.js';
import * as text25 from './scripture25.js';
import { SCENES as scenes25 } from './ch25.js';
import * as text26 from './scripture26.js';
import { SCENES as scenes26 } from './ch26.js';
import * as text27 from './scripture27.js';
import { SCENES as scenes27 } from './ch27.js';
import { G, abortAll, bg, flash, tweenEnv } from './engine.js';
import { S, wipeUI } from './story.js';
import { BLUE, open } from './stagecraft.js';
import { input } from './hero.js';

const makeChapter = (text, scenes) => ({ ...text.CHAPTER, verses: text.VERSES, parts: text.PARTS, scenes });
export const CHAPTERS = [
  makeChapter(text1, scenes1),
  makeChapter(text2, scenes2),
  makeChapter(text3, scenes3),
  makeChapter(text4, scenes4),
  makeChapter(text5, scenes5),
  makeChapter(text6, scenes6),
  makeChapter(text7, scenes7),
  makeChapter(text8, scenes8),
  makeChapter(text9, scenes9),
  makeChapter(text10, scenes10),
  makeChapter(text11, scenes11),
  makeChapter(text12, scenes12),
  makeChapter(text13, scenes13),
  makeChapter(text14, scenes14),
  makeChapter(text15, scenes15),
  makeChapter(text16, scenes16),
  makeChapter(text17, scenes17),
  makeChapter(text18, scenes18),
  makeChapter(text19, scenes19),
  makeChapter(text20, scenes20),
  makeChapter(text21, scenes21),
  makeChapter(text22, scenes22),
  makeChapter(text23, scenes23),
  makeChapter(text24, scenes24),
  makeChapter(text25, scenes25),
  makeChapter(text26, scenes26),
  makeChapter(text27, scenes27),
];
export const chapter = number => CHAPTERS.find(item => item.num === number);

export async function playFrom(number, part = 1) { // 從某一章的某一幕開始，走到那一章結束
  abortAll(); wipeUI(); flash.white = 0; flash.black = 1; input.lock = false; const run = G.run, current = S.ch = chapter(number), last = current.parts.length;
  try {
    for (let i = part; i <= last; i++) { S.part = i; S.set = 0; await current.scenes[i - 1](); if (run !== G.run) return; if (i < last) G.updates.clear(); wipeUI(); }
    S.day = last + 1; S.onDay?.(S.day); S.onEnd?.(); bg(tweenEnv({ ...BLUE, rays: 0.1, ...current.fin }, 4)); await open(3);
  } catch (error) { if (typeof error !== 'symbol') throw error; }
}
