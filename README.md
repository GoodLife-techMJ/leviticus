# 利未記：會幕中的呼叫

走進利未記的像素體驗遊戲（HD-2D 風格）。你是一位旅人，一章一章走過經文裡的地方，經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/leviticus/**

![遊戲畫面](cover.jpg)

前兩卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 章節

- 第一章「燔祭」
- 第二章「素祭」
- 第三章「平安祭」
- 第四章「贖罪祭」
- 第五章「承認」
- 第六章「不可熄滅的火」
- 第七章「感謝」
- 第八章「承接聖職」
- 第九章「榮光」
- 第十章「凡火」
- 第十一章「潔淨和不潔淨」
- 第十二章「兩隻斑鳩」
- 第十三章「獨居營外」
- 第十四章「回到營裡」
- 第十五章「用水洗」
- 第十六章「贖罪日」
- 第十七章「血裡有生命」
- 第十八章「不可效法」
- 第十九章「愛人如己」
- 第二十章「歸我為聖」
- 第二十一章「作祭司的」
- 第二十二章「聖物」
- 第二十三章「耶和華的節期」
- 第二十四章「常常點著的燈」
- 第二十五章「禧年」
- 第二十六章「記念我的約」
- 第二十七章「許願」

經文講到刑罰、死亡和身體的地方，照原文念，畫面不演出來。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`egypt.js`、`signs.js`：前幾卷留下來的舞台零件
- `js/telling.js`、`sanctuary.js`、`land.js`：這一卷的零件，分別是念經文的節奏、會幕和營、應許之地
- `js/art.js`、`scenery.js`、`props.js`、`sanctuary-art.js`、`creatures.js`、`cast.js`、`places.js`：像素圖、活物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
