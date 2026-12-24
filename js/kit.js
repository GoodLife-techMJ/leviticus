// 舞台零件：地形、鏡頭、人物、火光、屋裡屋外的場景。由 tools/build_kit.py 從創世記整理過來，各章只從這裡拿
import { art } from './art.js';
import { Glows, at, at2, atlas, canaan } from './atlas.js';
import { play, setMood } from './audio.js';
import { G, NOISE, T, bg, camDist, camera, clamp, easeOut, env, flash, lampA, lampB, lerp, onUpdate, rig, smooth, snapCamera, tween, tweenEnv, until, view, wait } from './engine.js';
import { face, input, me, spawn } from './hero.js';
import { BLUE, DAWN, DUSK, LIGHT, NIGHT, NIGHTFALL, P, Person, R, begin, camTo, fade, flock, meadowH, moonTo, near, petals, plant, sky, skyline, splash, sunTo, title, toMarker, vnoise, wander } from './stagecraft.js';
import { S, age, askName, goal, makeRoom, measure, pointer, say, tag, tally } from './story.js';
import { Actor, beam, glyph, groundAt, lawn, makeCloud, makeFlora, makeRain, makeRidge, makeTerrain, makeWater, newStage, refs, ripple, shaft, shared, spriteMat, stage, texOf, waterfall, word } from './world.js';

var REST = { ...BLUE, top: "#4f86c6", mid: "#efc894", bot: "#ffe8b4", fog: "#f2dcb0", hemi: "#fff0d8", ground: "#7a7a58", key: "#ffdc98", deep: "#2f6a94", shallow: "#f0c896", glow: "#ffe6a8", hemiI: 1.45, keyI: 2.5, rays: 0.15, keyX: 8, keyY: 7, keyZ: 7 };
var HAZE = { ...BLUE, top: "#8d7f80", mid: "#c4a890", bot: "#ecd4ac", fog: "#d8bc96", hemi: "#ffecd6", ground: "#8a6248", key: "#ffe0b0", deep: "#a88a6a", shallow: "#d8bc96", glow: "#ffe6b8", hemiI: 1.3, keyI: 1.9, fogN: 8, fogF: 46, sat: 0.92, rays: 0, spark: 0, refl: 0 };
var EDEN = { ...BLUE, top: "#2f7ccc", mid: "#8ccbe8", bot: "#eef0c8", fog: "#d6ecd4", hemi: "#ecfff0", ground: "#5c8c5a", key: "#ffeeba", glow: "#fff2b8", deep: "#1f6f98", shallow: "#74ccc4", hemiI: 1.45, keyI: 2.9, rays: 0.12, sat: 1.1, fogN: 13, fogF: 64, keyX: 9, keyY: 9, keyZ: 7 };
var sunOn = (a, e) => {
  refs.sky.u.sunOn.value = 1;
  Object.assign(sky, { sa: a, se: e });
};

var EVENING = { ...EDEN, ...DUSK, top: "#2c2a5a", mid: "#8a5a86", bot: "#f0a47c", fog: "#b57c90", hemiI: 0.95, keyI: 1.3, rays: 0, sat: 0.95 };
var talk = (text, getPos) => {
  const t = tag(text, getPos);
  onUpdate(() => t.upd());
  return t;
};
var above = (p, h = 2.25) => (v) => v.set(p.x, p.y + h, p.z);

var wind = (n, w = 16) => P().burst(n, (i, r) => ({ x: rig.x - w * 0.7 + r() * w, y: 0.9 + r() * 3.6, z: -4 + r() * 6, vx: 2.6 + r() * 2.4, vy: -0.15 - r() * 0.4, life: 3.2 + r() * 2, size: 0.045 + r() * 0.035, color: ["#c8a468", "#a88450", "#dcc08a", "#8a6c48"][i % 4], bright: 0.75, solid: 0.9, sw: 1.2, floor: 0.4 }));
async function gather(list, label, onGet, r = 1.25) {
  let n = 0;
  const left = new Set(list), txt = () => goal(`${label}　${n}／${list.length}`);
  txt();
  const off = onUpdate(() => {
    let best, bd = 1e9;
    for (const a of [...left]) {
      const d = Math.hypot(a.p.x - me.p.x, a.p.z - me.p.z);
      if (d < r) {
        left.delete(a);
        n++;
        play("pop");
        onGet(a, n - 1);
        txt();
      } else if (d < bd) {
        bd = d;
        best = a;
      }
    }
    pointer(best ? best.p : null);
  });
  await until(() => !left.size);
  off();
  pointer(null);
  goal("");
}
var fly = (a, to, d = 1, h = 1.3) => {
  const s = a.p.clone();
  return tween(d, (t) => {
    const q = to();
    a.p.set(lerp(s.x, q[0], t), lerp(s.y, q[1], t) + Math.sin(t * Math.PI) * h, lerp(s.z, q[2], t));
  });
};
var carry = (name, who, dx, dy, o = {}) => {
  const a = new Actor(name, who.p.x, who.p.z, { shadow: false, ...o });
  a.dx = dx;
  a.dy = dy;
  a.off = onUpdate(() => {
    const f = who.a.flip ? -1 : 1;
    a.p.set(who.p.x + a.dx * f, who.p.y + a.dy, who.p.z + (a.dz ?? 0.08));
    a.u.uFlip.value = who.a.flip ? 1 : 0;
  });
  a.drop = () => {
    a.off();
    a.remove();
  };
  return a;
};
var work = (p, pose, fps = 7, tick) => {
  p.rest = [pose, false];
  if (!p.to) p.look(pose);
  let t = 0, last = 0;
  return onUpdate((dt) => {
    if (p.to || p.d !== pose) return;
    t += dt * fps;
    const f = Math.floor(t) % 4;
    p.a.u.uFrame.value = f;
    if (f !== last) {
      last = f;
      tick?.(f);
    }
  });
};
var fire = (x, z, y, s = 1, k = 0) => {
  const a = new Actor("flame", x, z, { y, anim: true, fps: 9, shadow: false, scale: s, sink: 0 }), f = { a, k, low: 0 };
  onUpdate((dt) => {
    a.frame(dt);
    a.mesh.visible = f.k > 0.04;
    a.mesh.scale.set(0.5 + 0.5 * f.k, Math.max(0.05, f.k), 1);
    a.u.uTint.value.set("#ff8a2a").multiplyScalar(0.5 * f.k);
    if (R() < dt * 6 * f.k) P().emit({ x: x + (R() - 0.5) * 0.6 * s, y: y + 0.6 * s, z: z + 0.05, vx: (R() - 0.5) * 0.5, vy: 1.1 + R(), life: 1.3, size: 0.05, color: "#ffc060", bright: 1.6 });
    if (f.smoke && R() < dt * 8) P().emit({ x: x + (R() - 0.5) * 0.5, y: y + 0.5 * s, z: z - 0.05, vx: f.low ? 0.8 + R() * 0.7 : (R() - 0.5) * 0.15, vy: f.low ? 0.12 + R() * 0.12 : 1.3 + R() * 0.5, life: f.low ? 2.4 : 3.6, size: 0.11 + R() * 0.06, color: f.low ? "#6e6668" : "#d8cbb8", bright: f.low ? 0.6 : 0.72, solid: 0.85, sw: 0.5 });
  });
  return f;
};
var presence = (x, z = -2.8, k = 0.26, lamp = 7) => {
  const p = { x, k: 0, z }, b = beam(x, z, { h: 13, w: 5, k, color: "#ffe6b0" });
  b.ring.visible = false;
  onUpdate((dt) => {
    b.mesh.position.x = p.x;
    b.u.k.value = k * p.k;
    {
      lampA.position.set(p.x, groundAt(p.x, 1) + 2.85, 1);
      lampA.color.set("#ffdf9e");
      lampA.distance = 13;
      lampA.intensity = lamp * p.k;
    }
    if (R() < dt * 12 * p.k) P().emit({ x: p.x + (R() - 0.5) * 4, y: 0.8 + R() * 4, z: z + 0.2, vy: 0.2, life: 2.6, size: 0.05, color: "#ffe9b0", bright: 1.1, sw: 0.4 });
  });
  p.to = (v, d = 2) => {
    const a = p.k;
    return tween(d, (t) => p.k = lerp(a, v, t));
  };
  return p;
};
var HOME = { ...EDEN, ...DAWN, top: "#5f9ad0", mid: "#bcd6d8", bot: "#ffe6b8", fog: "#e8dcc0", sat: 1, rays: 0.08, hemiI: 1.35, keyI: 2.3, fogN: 14, fogF: 62 };
var baby = (who, k) => {
  const b = carry("baby:" + k, who, 0.3, 0.72, { birth: 1e-3 });
  bg(b.birth(1.2));
  P().burst(26, (i, r) => ({ x: who.p.x + 0.3, y: who.p.y + 1, z: who.p.z + 0.1, vx: (r() - 0.5) * 2.4, vy: 0.6 + r() * 1.6, drag: 1.2, life: 1.8, size: 0.05, color: "#ffe9b0", bright: 1.3 }));
  return b;
};
var GOLD = { ...EDEN, top: "#4a80b8", mid: "#c4ccc0", bot: "#f8dcac", fog: "#e2cca4", key: "#ffd898", hemi: "#fff0d8", sat: 1, keyI: 2.4, hemiI: 1.25, rays: 0.05, fogN: 14, fogF: 60 };
var FIELD = { ...GOLD, top: "#6d86a8", mid: "#d8c096", bot: "#f8d290", fog: "#e4c088", key: "#ffd088" };

var DAY = {
  spring: { ...EDEN, top: "#4a94d8", mid: "#a8d8e8", bot: "#fdeccb", fog: "#dcecd8", hemiI: 1.4, keyI: 2.5, sat: 1.05 },
  summer: { ...EDEN, top: "#2f78c8", mid: "#8cc4dc", bot: "#f8e6a8", fog: "#dce0b4", key: "#ffe49a", hemiI: 1.4, keyI: 2.8, sat: 1.08 },
  autumn: { ...EDEN, top: "#5a7cb0", mid: "#d8b898", bot: "#ffce8c", fog: "#dcb48c", key: "#ffc47c", hemi: "#ffe6cc", hemiI: 1.25, keyI: 2.3, sat: 1.02 },
  winter: { ...EDEN, top: "#7c94b8", mid: "#b8c6d6", bot: "#e8e6e8", fog: "#c4ced8", key: "#e8f0ff", hemi: "#e4ecff", ground: "#6a7488", hemiI: 1.35, keyI: 1.7, sat: 0.72 },
  dawn: { ...EDEN, ...DAWN, top: "#6a86c4", mid: "#e8b8b0", bot: "#ffdcac", fog: "#e4c4b4", hemiI: 1.3, keyI: 2, sat: 1 },
  storm: { ...EDEN, top: "#33405c", mid: "#66748a", bot: "#b4b2b0", fog: "#7c8694", key: "#c8d4e8", hemi: "#c4d0e4", hemiI: 1.05, keyI: 1.2, sat: 0.75 },
  gold: { ...EDEN, top: "#5a94d0", mid: "#cfe0d0", bot: "#ffeaa8", fog: "#f0e4b8", key: "#ffe6a0", hemi: "#fff6dc", hemiI: 1.45, keyI: 2.7, sat: 1.05 }
};
var DARK = { ...NIGHT, top: "#0a1034", mid: "#1c2a62", bot: "#4a5a94", fog: "#2c3a6c", hemiI: 0.95, keyI: 1.2, sat: 1 };
var warm = (...n) => n.forEach((q) => art(q));

var AX = 15;
var AZ = -6.4;
var DX = AX + 5;

DAY.flood = { ...EDEN, top: "#141c30", mid: "#2c3c54", bot: "#5c6c7c", fog: "#586878", key: "#b4c8e8", hemi: "#a8bcd8", ground: "#2c3844", hemiI: 0.95, keyI: 0.95, sat: 0.78 };
var FLOOD = { ...DAY.flood, deep: "#0c1a2c", shallow: "#34506a", glow: "#c4d8ec", rays: 0, bloom: 0.45, vig: 0.62, spark: 0.12, refl: 0.6, stars: 0 };
var STILL = { ...FLOOD, top: "#070b1a", mid: "#101a34", bot: "#28365a", fog: "#26345a", deep: "#050a18", shallow: "#1a2a4c", hemi: "#8298cc", key: "#90a8dc", hemiI: 0.6, keyI: 0.6, vig: 0.75, spark: 0.1, refl: 0.85 };
var SIZE = { elephant: 0.95, sheep: 0.8, goat: 0.85, giraffe: 1.02 };
var halfW = () => camDist() * Math.tan(camera.fov * Math.PI / 360) * camera.aspect;
var Beast = class {
  constructor(kind, x, z, o = {}) {
    const a = this.a = new Actor("beast:" + kind, x, z, { fps: 8, scale: (SIZE[kind] || 1) * (o.s || 1), edge: "#ffe0a0", ...o });
    this.p = a.p;
    this.sp = o.sp || 2.6;
    this.to = null;
    this.hop = 0;
    this.y = o.y;
    this.rest = !!o.flip;
    a.flip = this.rest;
    onUpdate((dt) => this.tick(dt));
  }
  tick(dt) {
    const a = this.a, p = this.p;
    if (this.to) {
      const dx = this.to[0] - p.x, dz = this.to[1] - p.z, l = Math.hypot(dx, dz), m = this.sp * dt;
      if (l < 0.08) {
        this.to = null;
        a.flip = this.rest;
      } else {
        p.x += dx / l * Math.min(l, m);
        p.z += dz / l * Math.min(l, m);
        if (Math.abs(dx) > 0.05) a.flip = dx < 0;
      }
    }
    a.anim = !!this.to;
    p.y = (this.y ?? groundAt(p.x, p.z)) + this.hop;
    a.frame(dt);
  }
  go(x, z, flip) {
    this.to = [x, z];
    if (flip !== void 0) this.rest = flip;
    return until(() => !this.to);
  }
  jump() {
    bg(tween(0.5, (t) => this.hop = Math.sin(t * Math.PI) * 0.32));
  }
  async board(d = 0) {
    if (d) await wait(d);
    await this.go(DX - 2.6, this.p.z);
    await this.go(DX, AZ + 0.9);
    await tween(0.7, (t) => this.a.u.uBirth.value = Math.max(1e-3, 1 - t));
    this.a.remove();
  }
};
function bird(kind, x, y, z, s = 1) {
  const a = new Actor("sky:" + kind, x, z, { y, anim: true, fps: 9 + R() * 2, shadow: false, scale: s, edge: "#ffe0a0" }), o = { a, p: a.p, ph: R() * 6, on: true, to: null, sp: 2.2 };
  onUpdate((dt) => {
    if (!o.on) return;
    a.frame(dt);
    if (o.to) {
      const q = o.to(), k = 1 - Math.exp(-o.sp * dt), x0 = a.p.x;
      a.p.x = lerp(a.p.x, q[0], k);
      a.p.y = lerp(a.p.y, q[1] + Math.sin(G.time * 2.4 + o.ph) * 0.18, k);
      a.p.z = lerp(a.p.z, q[2], k);
      if (Math.abs(a.p.x - x0) > 4e-3) a.flip = a.p.x < x0;
    }
  });
  o.home = async (d) => {
    await wait(d);
    o.sp = 1.5;
    o.to = () => [DX, 2.6, AZ + 0.8];
    await wait(2.6);
    await tween(0.6, (t) => a.u.uBirth.value = Math.max(1e-3, 1 - t));
    o.on = false;
    a.remove();
  };
  return o;
}
var FY = 0.75;
var D2 = FY + 5.25;
var D3 = FY + 9.9;
var HOLD = { ...EDEN, top: "#1c2638", mid: "#3c4c64", bot: "#6c7c8c", fog: "#241810", hemi: "#ffdcb0", ground: "#4a2c18", key: "#ffd098", hemiI: 0.86, keyI: 1.05, keyX: -3, keyY: 8, keyZ: 10, sat: 1.02, bloom: 0.6, rays: 0, vig: 0.62, dof: 0.4, fogN: 16, fogF: 70, stars: 0 };

var P22 = () => view.portrait;
var fit = (w, h = 0) => Math.max(w, h * 0.5 * camera.aspect);
var DAY2 = { ...HAZE, ...DAWN, top: "#4c88cc", mid: "#c4d6d0", bot: "#fbe8bc", fog: "#e2d6b6", hemi: "#fff2dc", ground: "#8a7450", deep: "#2c6c98", shallow: "#7cc0c4", key: "#fff0c8", hemiI: 1.35, keyI: 2.4, fogN: 24, fogF: 120, sat: 1.04, rays: 0.05, spark: 0.5, refl: 0.7, dof: 0.35 };
var LATE = { ...DAY2, top: "#3c5c9c", mid: "#d8a88c", bot: "#ffcf90", fog: "#dcb092", key: "#ffd09a", hemi: "#ffe6d0", ground: "#7a5c4c", keyI: 2.1, hemiI: 1.2, glow: "#ffdca4" };
var EVEN = { ...DAY2, ...DUSK, top: "#2c3266", mid: "#a0688c", bot: "#ffac7c", fog: "#a87888", ground: "#5a4a50", hemiI: 1.05, keyI: 1.4, rays: 0, stars: 0.25, fogN: 26, fogF: 130, dof: 0.32, sat: 1 };
var DARK2 = { ...NIGHT, top: "#080d2c", mid: "#16225a", bot: "#3a4a86", fog: "#26346a", hemi: "#a0b0f0", ground: "#2a3260", hemiI: 0.98, keyI: 1.2, stars: 1, dof: 0.3, fogN: 24, fogF: 120, vig: 0.5 };
var mouth = (p, n = 0, { s = 0.92, h = 2.02, lit = 0 } = {}) => {
  const a = new Actor("say:" + n, p.p.x, p.p.z, { shadow: false, scale: s, sink: 0, lit });
  a.k = 0;
  a.on = false;
  a.n = n;
  a.mesh.visible = false;
  let t = 0;
  onUpdate((dt) => {
    if (t > 0 && (t -= dt) <= 0) a.on = false;
    a.k += ((a.on ? 1 : 0) - a.k) * (1 - Math.exp(-13 * dt));
    a.mesh.visible = a.k > 0.04 && p.a?.mesh.visible !== false;
    a.p.set(p.p.x, p.p.y + h, p.p.z + 0.3);
    a.mesh.scale.set(a.k, a.k, 1);
  });
  a.set = (m) => {
    a.n = m;
    a.setArt("say:" + m);
  };
  a.say = (m = a.n, d = 1.5, loud = true) => {
    a.set(m);
    a.on = true;
    t = d;
    if (loud) play("say" + m);
  };
  a.hold = (v) => {
    t = 0;
    a.on = v;
  };
  return a;
};
var chatter = (ms, gap = 1.1) => {
  const c = { on: true };
  let t = 0.6;
  onUpdate((dt) => {
    if (c.on && (t -= dt) < 0) {
      t = gap * (0.7 + R() * 0.8);
      const l = ms.filter((m) => !m.on);
      if (l.length) l[R() * l.length | 0].say(void 0, 1.5, R() < 0.5);
    }
  });
  return c;
};
var eyeAt = (x, y = 0.75, z = 0) => {
  const e = { x, y, z };
  rig.target = e;
  rig.follow = 3;
  e.pan = (nx, d) => {
    const a = e.x;
    return tween(d, (t) => e.x = lerp(a, nx, t));
  };
  return e;
};
var later = (d, f) => bg(wait(d).then(f));
var mk = (l, o = {}) => l.map(([k, x, z, garb, scale = 1, q = {}]) => {
  const p = new Person(k, x, z, { garb, scale, sp: 2.4, ...o, ...q });
  p.h = scale;
  return p;
});

var low = (o) => !P22() && camera.aspect < 1.9 && o.up > 0 ? { ...o, up: o.up * 0.74 - 0.05 } : o;
var camTo8 = (o, d) => camTo(low(o), d);
var begin8 = (e, c = {}) => begin(e, low(c));
var MORN = { ...DAY2, ...DAWN, top: "#6088cc", mid: "#f0c4a4", bot: "#ffe2ac", fog: "#e8c8ac", ground: "#8a7450", hemiI: 1.3, keyI: 2 };
var lampV = (x, z, on = true) => {
  const l = new Actor("lamp", x, z, { scale: 0.9 }), o = { p: l.p, k: on ? 1 : 0 };
  let t = R() * 4;
  onUpdate((dt) => {
    t += dt * 7;
    l.u.uFrame.value = o.k > 0.05 ? 1 + Math.floor(t) % 3 : 0;
  });
  o.to = (v, d = 1) => {
    const a = o.k;
    return tween(d, (q) => o.k = lerp(a, v, q));
  };
  return o;
};
var trail = (c, off, z, n = 0.9) => {
  let t = R() * 0.4;
  onUpdate((dt) => {
    if (c.stop) return;
    t -= dt;
    const tx = me.p.x + off;
    if (t < 0 && Math.abs(tx - c.p.x) > n) {
      t = 0.4;
      bg(c.go(tx, z, tx < c.p.x));
    }
  });
  return c;
};
var camel = (x, z, sp = 4.2, full = true) => {
  const c = new Beast("camel", x, z, { sp });
  carry("saddle", c, -0.1, 1.05, { scale: 0.62, sink: 0 });
  if (full) carry("bundle", c, -0.4, 1.6, { scale: 0.5, sink: 0 });
  return c;
};
var focus = (e, x, z, half, dz, pitch2, d) => {
  const px = e.x, pz = e.z;
  bg(tween(d, (t) => {
    e.x = lerp(px, x, t);
    e.z = lerp(pz, z, t);
  }));
  return camTo8({ half: Math.max(half, P22() ? 0 : dz * Math.sin(pitch2 * Math.PI / 180) * camera.aspect * 1.2), dist: 25, pitch: pitch2, up: P22() ? -3 : -1.2, shiftX: 0 }, d);
};
var band = (x, z, l, sp = 4.6) => {
  const ps = mk(l.map(([k, g, s], i) => [k, x + (i % 2 ? 0.5 : -0.4) + i * 0.3, z + 0.6 + i % 3 * 0.4, g, s]), { sp });
  ps.forEach((p, i) => {
    p.ai = () => {
      const a = Math.hypot(me.p.x - p.p.x, me.p.z - p.p.z), d = 1 + i * 0.6;
      if (a > d + 0.4) p.to = { x: p.p.x + (me.p.x - p.p.x) * (1 - d / a), z: p.p.z + (me.p.z - p.p.z) * (1 - d / a) };
    };
  });
  const c = new Beast("camel", x + 1.4, z + 1, { s: 0.6, sp: sp - 0.2 });
  carry("saddle", c, -0.06, 0.62, { scale: 0.4, sink: 0 });
  let t = 0;
  onUpdate((dt) => {
    t -= dt;
    const a = Math.hypot(me.p.x - c.p.x, me.p.z - c.p.z);
    if (t < 0 && a > 4.6) {
      t = 0.4;
      bg(c.go(c.p.x + (me.p.x - c.p.x) * (1 - 4 / a), c.p.z + (me.p.z - c.p.z) * (1 - 4 / a), me.p.x < c.p.x));
    }
  });
  return ps;
};
var spots = (l, c = "#ffb050") => l.map(([x, z]) => {
  const g = { p: { x, y: groundAt(x, z), z } };
  let on = 1;
  onUpdate((dt) => {
    if (on && R() < dt * 12) P().emit({ x: x + (R() - 0.5) * 0.9, y: g.p.y + 0.1, z: z + (R() - 0.5) * 0.6, vy: 0.9 + R(), life: 1.6, size: 0.08, color: c, bright: 1.5 });
  });
  g.done = () => {
    on = 0;
    const t = g.tent = new Actor("tent:2", x + 0.95, z - 0.5, { scale: 0.28, shadow: false, birth: 1e-3 });
    bg(t.birth(0.8));
    g.f = fire(x, z, g.p.y, 0.36, 1);
    play("fire");
  };
  g.pack = () => {
    if (g.tent) {
      g.tent.remove();
      g.f.k = 0;
    }
  };
  return g;
});
var altarAt = (x, z) => {
  const a = new Actor("altar:1", x, z, { birth: 1e-3, edge: "#ffe9b0" }), y = groundAt(x, z), o = { a, n: 0, f: fire(x, z + 0.1, y + 1.62, 0.85), s: 0 };
  a.mesh.visible = false;
  let g = 0;
  onUpdate((dt) => {
    lampB.position.set(x, y + 2.8, z + 1.8);
    lampB.color.set("#ffa850");
    lampB.distance = 13;
    lampB.intensity = 22 * o.f.k * (0.9 + 0.1 * Math.sin(G.time * 11));
    if (R() < dt * 24 * o.s) P().emit({ x: x + (R() - 0.5) * 1.1, y: y + 2.4, z: z + 0.2, vx: 0.14, vy: 1.4 + R() * 0.7, life: 6, size: 0.055 + R() * 0.06, color: ["#d8b98c", "#c4a47c", "#e8cc9c"][R() * 3 | 0], bright: 0.75, solid: 0.55, sw: 0.6 });
  });
  o.put = (b, k) => {
    g++;
    const to = [0.34, 0.58, 0.8, 1][Math.min(3, Math.ceil(g / k * 4) - 1)];
    return fly(b, () => [x + (R() - 0.5) * 0.6, y + 0.5, z + 0.2], 0.9, 1.9).then(() => {
      b.remove();
      play("clang");
      play("step");
      a.mesh.visible = true;
      const f = a.u.uBirth.value;
      bg(tween(0.7, (t) => a.u.uBirth.value = Math.max(f, lerp(f, to, t))));
      P().burst(14, (i, r) => ({ x: x + (r() - 0.5) * 2, y: y + 0.4, z: z + 0.2, vx: (r() - 0.5) * 2, vy: 0.8 + r(), g: 5, life: 0.8, size: 0.06, color: "#c8b8a0", bright: 0.9, solid: 0.8 }));
    });
  };
  o.burn = (d = 2) => {
    play("fire");
    return tween(d, (t) => {
      o.f.k = t;
      o.s = t;
    });
  };
  return o;
};
var DRY = { ...DAY2, top: "#8a8478", mid: "#cdb48c", bot: "#f0d8a4", fog: "#dcc498", hemi: "#ffecd0", ground: "#8a6844", key: "#ffe0a8", hemiI: 1.25, keyI: 2.2, fogN: 10, fogF: 60, sat: 0.86 };
var NILE = { ...DAY2, top: "#2f86d8", mid: "#a8d8ec", bot: "#fbeec0", fog: "#ecdcb0", ground: "#a8824c", key: "#fff2cc", deep: "#1c6a98", shallow: "#6cc4c8", hemiI: 1.4, keyI: 2.7, fogN: 34, fogF: 190, sat: 1.06, spark: 0.9 };
var GX = 24;
function memphis(e, { open: op = true, cam = {} } = {}) {
  const h = (x, z) => {
    const s = z + 13.4 + Math.sin(x * 0.16) * 0.7;
    return s < 0 && s > -9 ? -2 : 0.75 + smooth(-32, -46, z) * vnoise(x * 0.12, z * 0.14) * 1.4;
  };
  begin8(e, { pitch: 10, up: 2.3, half: 5.2, ...cam });
  warm("pylon", "pyramid", "obelisk");
  const tr = makeTerrain({ x0: -30, w: 122, z0: -56, d: 80, h, green: 0, sandTo: 1.2 });
  makeWater({ heightTex: tr.htex, hBox: tr.hBox });
  skyline(5, true, 0.8);
  [[2, -48, 1.4], [20, -52, 1.15], [-18, -50, 0.86]].forEach(([x, z, s]) => new Actor("pyramid", x, z, { scale: s, shadow: false }));
  new Actor("pylon", GX, -7.4, { scale: 1.16, sink: 0 });
  [[GX - 9.8, 0], [GX + 9.8, 0]].forEach(([x]) => new Actor("obelisk", x, -5.4, { scale: 0.96, sink: 0 }));
  [["house:3", -9.6, -7.4, 0.94], ["house:7", -4.4, -8, 0.94], ["house:2", 1, -7.4, 0.92], ["house:5", 6.6, -8.2, 0.96], ["house:8", 41, -8, 0.96], ["house:1", 46.4, -7.4, 0.94]].forEach(([n, x, z, s]) => new Actor(n, x, z, { scale: s }));
  plant([[-12.6, -5.6, "palm"], [3.8, -5.6, "palm"], [10.4, -5.4, "palm"], [38, -5.4, "palm"], [-6, 5.7, "rock:3"], [53, -5.8, "palm"]]);
  for (let i = 0; i < 16; i++) new Actor("reeds:" + (1 + i % 3), -14 + i * 5, -12.4, { sway: 0.08 });
  [[-6, 1], [14, -1], [36, 1]].forEach(([x, d], i) => {
    const s = new Actor("boat:sail", x, -17 - i, { y: 0.1, scale: 0.9, shadow: false }), b = new Actor("boat:hull", x, -16.98 - i, { y: -0.05, scale: 0.9, shadow: false });
    onUpdate((dt) => {
      s.p.x += d * dt * 0.6;
      if (s.p.x > 52) s.p.x = -28;
      if (s.p.x < -28) s.p.x = 52;
      b.p.x = s.p.x;
      b.p.y = -0.05 + Math.sin(G.time * 1.4 + i) * 0.05;
      s.p.y = b.p.y + 0.3;
      s.flip = b.flip = d < 0;
      s.frame(0);
      b.frame(0);
    });
  });
  const D = new Actor("pdoor", GX, -7.2, { scale: 1.26, sink: 0, birth: 1e-3, shadow: false });
  D.mesh.visible = !op;
  if (!op) D.u.uBirth.value = 1;
  return { tr, D, shut() {
    D.mesh.visible = true;
    play("thud");
    return tween(1, (t) => D.u.uBirth.value = t);
  }, lift() {
    play("creak");
    return tween(1, (t) => D.u.uBirth.value = Math.max(1e-3, 1 - t)).then(() => D.mesh.visible = false);
  } };
}

var GOLD2 = { ...DAY2, top: "#5c84c0", mid: "#e8c49c", bot: "#ffdc9c", fog: "#ecd0a4", key: "#ffd898", ground: "#8a7048", hemiI: 1.25, keyI: 2.3 };
var flocks = (n, x, z, w = 4, { kinds = ["sheep", "sheep", "goat"], d = 1.8 } = {}) => {
  const f = { l: [], at: null };
  f.add = (b) => {
    b.h = [b.p.x, b.p.z];
    b.t = R() * 2;
    f.l.push(b);
    return b;
  };
  for (let i = 0; i < n; i++) f.add(new Beast(kinds[i % kinds.length], x + (R() - 0.5) * w, z + (R() - 0.5) * d, { s: 0.84 + i % 3 * 0.1, sp: 0.6, flip: R() < 0.5 }));
  onUpdate((dt) => f.l.forEach((b, i) => {
    b.t -= dt;
    const q = f.at?.(i);
    if (q) {
      const l = Math.hypot(q[0] - b.p.x, q[1] - b.p.z);
      if (l > 1) {
        if (b.t < 0) {
          b.t = 0.25;
          b.sp = Math.min(5.4, 1.5 + l * 0.7);
          b.to = q;
          b.rest = q[0] < b.p.x;
        }
        return;
      }
      b.h = q;
      b.sp = 0.6;
    }
    if (b.t < 0 && !b.to) {
      b.t = 1.4 + R() * 4;
      if (R() < 0.5) {
        const nx = b.h[0] + (R() - 0.5) * 1.5;
        b.to = [nx, b.h[1] + (R() - 0.5) * 0.7];
        b.rest = nx < b.p.x;
      }
    }
  }));
  return f;
};
var behind = (back = 3, z = 1.7) => (i) => [me.p.x - back - i % 7 * 0.74, z + i % 4 * 0.66];
var men = (l, o = {}) => {
  const ps = mk(l, { sp: 2.6, ...o });
  ps.forEach((p) => carry("staff", p, 0.46, 0, { sink: 0, scale: 0.88 }));
  return ps;
};
var pitch = (x, z, k = 2, s = 1) => {
  const t = new Actor("tent:" + k, x, z, { birth: 1e-3, scale: s, edge: "#ffe9b0" });
  t.mesh.visible = false;
  t.up = (d = 0.9) => {
    t.mesh.visible = true;
    play("creak");
    return tween(d, (q) => t.u.uBirth.value = Math.max(1e-3, q));
  };
  t.down = (d = 0.8) => tween(d, (q) => t.u.uBirth.value = Math.max(1e-3, 1 - q)).then(() => t.remove());
  return t;
};
var veil = (o, v, d) => {
  const a = o.u.uBirth.value;
  o.mesh.visible = true;
  return tween(d, (t) => {
    o.u.uBirth.value = Math.max(1e-3, lerp(a, v, t));
    if (t === 1 && v < 0.01) o.mesh.visible = false;
  });
};
var glint = (x, y, z, c, n = 26) => P().burst(n, (i, r) => ({ x: x + (r() - 0.5) * 1.4, y: y + r() * 0.8, z: z + 0.2, vx: (r() - 0.5) * 2.2, vy: 1 + r() * 2.4, drag: 1.3, life: 1.6, size: 0.07, color: c, bright: 1.7 }));
var dustUp = (x, w = 4, n = 30) => P().burst(n, (i, r) => ({ x: x + (r() - 0.5) * w, y: groundAt(x, 1) + 0.1 + r() * 0.3, z: -1 + r() * 4, vx: (r() - 0.5) * 1.4, vy: 0.5 + r(), g: 0.6, life: 2.2, size: 0.09, color: ["#c8a878", "#a88858", "#dcc49a"][i % 3], bright: 0.85, solid: 0.7 }));
function ridge(e, cam = {}) {
  const Y = 6, h = (x, z) => {
    const s = 0.75 + (Y - 0.75) * smooth(-9, 9, x) * (1 - smooth(27, 44, x));
    return z > -4.6 ? s : 0.75 + (s - 0.75) * smooth(-9.4, -4.6, z) + smooth(-16, -30, z) * vnoise(x * 0.11 + 5, z * 0.13) * 4.4;
  };
  begin8(e, { pitch: 11, up: 2.4, half: 5.4, ...cam });
  const tr = makeTerrain({ x0: -40, w: 112, z0: -46, d: 84, h, green: 0 });
  for (let x = -40; x < 72; x += 1.8) for (let z = -45; z < 37; z += 1.8) tr.paint(x, z, 2.5, 0.36 + vnoise(x * 0.24 + 5, z * 0.24) * 0.66);
  makeFlora(1e3, { x0: -14, x1: 44, z0: -5, z1: 7, minH: 0.8, flowers: 0.24, crop: 0.1, s: 0.72 });
  skyline(7, true, 0.9);
  plant([[-7, -4.4, "olive"], [2, -4.2, "bush:2"], [28.6, -3.8, "olive"], [35, -4.6, "bush:3"], [-12, 5.7, "rock:3", 0.6], [34, 5.7, "rock:2", 0.6]]);
  return { tr, Y };
}
var YB = 5;
var rv = (x) => -31 + Math.sin(x * 0.16) * 3.6 + Math.sin(x * 0.43 + 1) * 1.6;
function brink(e, { river: river2 = false, wild = 3, cam = {}, gr = 0.5 } = {}) {
  const h = (x, z) => {
    const k = -4.4 + Math.sin(x * 0.6) * 0.5 + Math.sin(x * 0.21) * 0.5;
    if (z > k) return YB;
    if (z > k - 3.4) return 0.75 + (YB - 0.75) * Math.pow(1 - (k - z) / 3.4, 1.4);
    if (river2) return Math.abs(z - rv(x)) < 2.5 ? -2 : 0.75;
    return 0.75 + smooth(-11, -24, z) * vnoise(x * 0.12 + 7, z * 0.14) * wild;
  };
  begin8(e, { pitch: 17, up: 3.4, half: 6, dist: 24, ...cam });
  const tr = makeTerrain({ x0: -46, w: 112, z0: -62, d: 96, h, green: 0 });
  for (let x = -46; x < 66; x += 2) for (let z = -61; z < 33; z += 2) tr.paint(x, z, 2.7, river2 && z > -7 ? (gr < 0 ? 0.4 : 0.02) + vnoise(x * 0.3 + 5, z * 0.3) * 0.42 : gr + vnoise(x * 0.24 + 5, z * 0.24) * 0.6);
  if (river2) makeWater({ heightTex: tr.htex, hBox: tr.hBox });
  makeFlora(620, { x0: -14, x1: 28, z0: -5, z1: 7, minH: 3, flowers: 0.24, crop: 0.06, s: 0.74 });
  skyline(6, true, 0.86);
  plant([[-15, 1], [-10.6, 0.7], [-5.6, 0.9], [-1.4, 0.6], [4.8, 0.8], [9.4, 0.66], [13.4, 1], [18.6, 0.8], [24, 1]].map(([x, k], i) => [x, -4.2 + i % 3 * 0.3, "rock:" + (1 + i % 4), k]));
  return tr;
}
function valley(e, cam, burnt = false) {
  const tr = brink(e, { river: true, gr: burnt ? -0.3 : 0.72, cam });
  if (!burnt) warm("great:life", "pyramid");
  const r = [3, 1, 4, 1, 5, 9, 2, 6];
  if (!burnt) for (let i = 0; i < 34; i++) {
    const x = -40 + i * 3 + r[i % 8] * 0.3, s = i % 2 ? 1 : -1, z = rv(x) + s * (3.6 + i * 7 % 5 * 0.9);
    new Actor(i % 3 ? `tree:palm:${1 + i % 5}` : `veg:willow:${1 + i % 3}`, x, z, { scale: 0.8, shadow: false, sway: 0.05 });
  }
  if (!burnt) for (let i = 0; i < 24; i++) {
    const x = -42 + i * 4.3, z = -14 - i * 13 % 11 * 1.1;
    if (Math.abs(z - rv(x)) > 3.6) new Actor(["tree:fig:2", "tree:pomegranate:1", "veg:willow:2", "tree:palm:3"][i % 4], x, z, { scale: 0.7, shadow: false });
  }
  const town = (x, z, n, s = 0.62) => {
    if (burnt && x !== 36) {
      new Actor("ruin:" + n, x, z, { scale: 0.86, shadow: false });
      return;
    }
    for (let i = 0; i < n; i++) new Actor(i === 1 ? "tower:" + (1 + i % 3) : "house:" + (1 + (i * 3 + n) % 8), x + (i - (n - 1) / 2) * 2.3 * s / 0.62, z - i % 2 * 1.2, { scale: s, shadow: false });
  };
  town(5, -43, 5);
  town(18, -47, 4);
  town(36, -41, 3, 0.52);
  town(-18, -44, 3, 0.56);
  return tr;
}
var VIEWS = [
  // 東、西、南、北：同一座山頂，四個方向是四種地
  ["東", { ...GOLD2, top: "#5478b8", mid: "#d8b8b0", bot: "#ffd8b4", fog: "#d8c8b4", deep: "#2c6890", shallow: "#c0c8b0", spark: 0.7, refl: 0.3 }, "#ffe2a0"],
  ["西", { ...GOLD2, top: "#5c70a8", mid: "#f4b484", bot: "#ffd478", fog: "#f0c088" }, "#fff0c0"],
  ["南", { ...GOLD2, top: "#6880b0", mid: "#ecc09c", bot: "#ffd0a0", fog: "#ecc4a0" }, "#ffd8a0"],
  ["北", { ...GOLD2, top: "#4c74bc", mid: "#c4ccd8", bot: "#fce0c0", fog: "#d4d0c8" }, "#f4f0ff"]
];

var NIGHT22 = { ...DARK2, top: "#0c1236", mid: "#223064", bot: "#6c5c84", fog: "#38427a", stars: 0.9, fogN: 26, fogF: 130 };
var DUSK22 = { ...EVEN, top: "#28346c", mid: "#a8788c", bot: "#ffb884", fog: "#a88c88", stars: 0.4 };
function field(e, o = {}) {
  const { x0 = -28, w = 92, z0 = -30, d = 66, hill = 3, base = 0.46, gv = 0.6, path = 0, n = 1100, fl = 0.3, cr = 0.06, s = 0.78, sky: sky9 = 6, minH = 0.45 } = o, h = o.h || ((x, z) => 0.75 + (vnoise(x * 0.2 + 3, z * 0.24) > 0.74 && z > 3.8 ? 0.25 : 0) + smooth(-8, -18, z) * vnoise(x * 0.13 + 4, z * 0.16) * hill);
  begin8(e, { pitch: 10, up: 2.4, half: 5.4, ...o.cam });
  if (o.sun) sunOn(o.sun[0], P22() ? o.sun[1] : o.sun[2] ?? o.sun[1] * 0.75);
  const tr = makeTerrain({ x0, w, z0, d, h, green: 0, ...o.t });
  for (let x = x0; x < x0 + w; x += 1.6) for (let z = z0 + 1; z < z0 + d; z += 1.6) tr.paint(x, z, 2.4, base + vnoise(x * 0.24 + 5, z * 0.24) * gv + (o.g ? o.g(x, z) : 0));
  if (path) for (let x = x0; x < x0 + w; x += 1.1) tr.paint(x, 0.9 + Math.sin(x * 0.3) * 0.3, 1.5, -path);
  if (o.water) makeWater({ heightTex: tr.htex, hBox: tr.hBox });
  if (n) makeFlora(n, { x0: x0 + 13, x1: x0 + w - 20, z0: -9, z1: 7, minH, flowers: fl, crop: cr, s });
  if (sky9) skyline(sky9, true, 0.86);
  return tr;
}
var oaks = (l = [[-9, -5.6, 1.1, 2], [-2.6, -7, 1.24, 1], [6.4, -5.6, 1.36, 3], [15.4, -7.2, 1.2, 2], [23.4, -5.6, 1.3, 1], [31.6, -6.6, 1.2, 3], [39, -5.6, 1.2, 2]]) => l.map(([x, z, s, k]) => new Actor("veg:oak:" + k, x, z, { scale: s, sway: 0.03 }));
function enter(x, z, b0, b1, sp = 3.8, shift = 1.4) {
  spawn(x, z, { bounds: [b0, b1, -0.3, 4.6], dir: "side" });
  me.speed = sp;
  rig.shiftX = shift;
  snapCamera();
}
function look(x, s, { d = 2.4, dist = 21, up = [3, 2.8], y, turn = "up", flip = false, pitch: pitch2 } = {}) {
  input.lock = true;
  if (turn) face(turn, flip);
  let e = rig.target;
  if (e === me.p || !e?.pan) {
    e = eyeAt(me.p.x + rig.shiftX, y ?? Math.max(0.75, me.p.y));
    rig.shiftX = 0;
  }
  e.fit = [fit(P22() ? s[0] : s[1], s[2]), dist];
  if (!e.pan0) {
    e.pan0 = e.pan;
    e.pan = (nx, q) => {
      if (input.lock && rig.target === e) stepIn(nx, ...e.fit, q, 8);
      return e.pan0(nx, q);
    };
  }
  bg(e.pan0(x, d));
  bg(camTo8({ half: fit(P22() ? s[0] : s[1], s[2]), dist, up: P22() ? up[0] : up[1], ...pitch2 ? { pitch: pitch2 } : {} }, d));
  stepIn(x, fit(P22() ? s[0] : s[1], s[2]), dist, d);
  return e;
}
function stepIn(x, half, dist = 21, d = 2, far = 13) {
  const w = half * (dist - me.p.z) / dist - 1.3, hx = clamp(clamp(me.p.x, x - w, x + w), me.bounds[0], me.bounds[1]), gap = Math.abs(hx - me.p.x);
  if (me.auto?.step) me.auto = null;
  if (gap < 0.12 || gap > far || me.sail || me.hold) return;
  if (d <= 0.2) {
    me.p.x = hx;
    return;
  }
  const a = me.auto = { x: hx, z: me.p.z, step: 1 };
  later(3.4, () => {
    if (me.auto === a) me.auto = null;
  });
  bg(until(() => me.auto !== a && !me.moving).then(() => {
    if (input.lock && me.want) face(...me.want);
  }));
}
function release(shift = 1.4, s = [5.6, 8.6, 6.8], { d = 2, dist = 20, up = 2.6, sp, pitch: pitch2 } = {}) {
  const e = rig.target;
  if (e !== me.p) {
    rig.target = me.p;
    rig.shiftX = e.x - me.p.x;
  }
  if (me.auto?.step) me.auto = null;
  if (sp) me.speed = sp;
  const fromShift = rig.shiftX;
  bg(tween(d, (t) => {
    if (rig.target === me.p) rig.shiftX = lerp(fromShift, shift, t); // 如果鏡頭又被 look() 帶走，就不再移動
  }));
  bg(camTo8({ half: fit(P22() ? s[0] : s[1], s[2]), dist, up, ...pitch2 ? { pitch: pitch2 } : {} }, d));
  input.lock = false;
}
var tail = (F, d = 1.2, g = 0.86) => F.forEach((p, i) => p.follow(d + i * g));
var line = (F, x, step = -1.3, z = -1, dir = "side", flip = false) => F.forEach((p, i) => {
  p.stay();
  p.rest = [dir, flip];
  bg(p.go(x + i * step, z - i % 2 * 0.4));
});
var glow = (x, y, z, f = () => 1, { c = "#ffa850", dist = 13, k = 18, l = lampB } = {}) => onUpdate(() => {
  l.position.set(x, y, z);
  l.color.set(c);
  l.distance = dist;
  l.intensity = k * f() * (0.92 + 0.08 * Math.sin(G.time * 10));
});
var rain = (rate, f) => onUpdate((dt) => {
  for (let n = rate * dt; n > 0; n--) if (R() < n) P().emit(f());
});
var stars = (gl, n, x, w, { y = 9, h = 12, z = -14, d = 14, t = 3, c = ["#fff4d8", "#d8e4ff"] } = {}) => {
  for (let i = 0; i < n; i++) gl.add(x + (R() - 0.5) * w, y + R() * h, z - R() * d, c[i % 6 ? 0 : 1], G.time + R() * t, i % 31 ? 0.07 + R() * 0.08 : 0.32);
};
var people = (l, o) => mk(l, { sp: 3.6, ...o });
async function skyward([p, l], d = 2) {
  const e = rig.target, y = e.y, dy = P22() ? p : l;
  input.lock = true;
  await tween(d, (t) => e.y = lerp(y, y + dy, t));
  me.a.mesh.visible = false;
  return async (q = 2) => {
    me.a.mesh.visible = true;
    await tween(q, (t) => e.y = lerp(y + dy, y, t));
    await wait(0.15);
  };
}
var vanish = (p, d = 0.8) => tween(d, (t) => p.a.u.uBirth.value = Math.max(1e-3, 1 - t)).then(() => {
  p.a.mesh.visible = false;
});
function room(e, { door = 6, open = false, x1 = 26, warmK = 40, lampsAt = [0, 12, 19], day = false } = {}) {
  begin8({ ...DARK2, top: "#0a0a18", mid: "#141226", bot: "#1c1626", fog: "#1a1420", hemi: "#d8b898", ground: "#4a3024", key: "#ffd8a8", hemiI: 0.95, keyI: 0.9, stars: 0, refl: 0, spark: 0, fogN: 30, fogF: 120, vig: 0.66, dof: 0.2, ...e }, { pitch: 9, up: 2.3, half: 5.2 }, true);
  const tr = makeTerrain({ x0: -14, w: x1 + 18, z0: -6, d: 34, h: () => 0.75, green: 0, sandTo: 2 });
  for (let i = 0; i < Math.ceil((x1 + 18) / 12); i++) new Actor(i % 2 ? day ? "room:day" : "room:win" : "room:jar", -8 + i * 11.94, -4, { y: 0.7, sink: 0, shadow: false, scale: 1 });
  for (let i = 0; i < Math.ceil((x1 + 18) / 12); i++) for (let j = 1; j < 4; j++) new Actor(`roomup:${j}${day ? ":day" : ""}`, -8 + i * 11.94, -4.02, { y: 0.7 + j * 5.94, sink: 0, shadow: false, scale: 1 });
  const D = { x: door, shut: new Actor("gate:shut", door, -3.7, { sink: 0 }), open: new Actor(day ? "gate:day" : "gate:open", door, -3.78, { sink: 0 }) };
  D.shut.mesh.visible = !open;
  D.set = (o) => {
    D.shut.mesh.visible = !o;
    play(o ? "creak" : "thud");
  };
  const lit = { k: 1 };
  lampsAt.forEach((x) => lampV(x, -3));
  glow(door + 6, 4.4, 1, () => lit.k, { c: "#ffb060", dist: 26, k: warmK });
  return { tr, D, lit };
}
function sodom(CX, z = -4.8) {
  const W = [[CX - 6.7, "x"], [CX, "gate"], [CX + 6.7, "x"], [CX + 13.4, "x"]].map(([x, k]) => new Actor("citywall:" + k, x, z, { scale: 1.14 })), HS = [["house:4", -8, 1.2, 1], ["house:1", -3.6, 2, 1.06], ["tower:2", 0.6, 1.6, 1.1], ["house:6", 4.4, 2, 1], ["house:3", 9, 1.4, 1.06], ["tower:3", 13, 1.2, 1], ["house:5", -11.6, 0.6, 0.9]].map(([n, dx, y, s]) => new Actor(n, CX + dx, z - 2.6 - (y > 1.5 ? 1.6 : 0), { y, scale: s })), tw = new Actor("tower:1", CX - 10.6, z + 0.2, { scale: 1.06 }), gw = new Glows(60);
  const o = { W, HS, tw, gw, lit(t = 1.6) {
    HS.forEach((q, i) => {
      later(i / HS.length * t, () => {
        if (q.cv.n < 2) return;
        q.u.uFrame.value = 1;
        [[-0.1, 2.9], [1.3, 2.9]].forEach(([dx, dy]) => gw.add(q.p.x + dx, q.p.y + dy, q.p.z + 0.3, "#ff9c3c", G.time, 0.7));
      });
    });
  }, dark(t = 1.6) {
    HS.forEach((q, i) => later(i / HS.length * t, () => {
      if (q.cv.n > 1) q.u.uFrame.value = 0;
    }));
    return tween(t, (k) => gw.u.k.value = 1 - k);
  } };
  return o;
}
function tentroom(e, { x1 = 24, warmK = 36, lampsAt = [0, 13], glowAt = 7, poles = [-3.4, 5.4, 14.4, 23] } = {}) {
  begin8({ ...DARK2, top: "#0a0a18", mid: "#141226", bot: "#1c1626", fog: "#1c1210", hemi: "#e0b890", ground: "#4a2c20", key: "#ffd8a8", hemiI: 0.95, keyI: 0.9, stars: 0, refl: 0, spark: 0, fogN: 30, fogF: 120, vig: 0.66, dof: 0.2, ...e }, { pitch: 9, up: 2.3, half: 5.2 }, true);
  const tr = makeTerrain({ x0: -14, w: x1 + 18, z0: -6, d: 34, h: () => 0.75, green: 0, sandTo: 2 });
  for (let i = 0; i < Math.ceil((x1 + 18) / 12); i++) for (let j = 0; j < 4; j++) new Actor("tentin:" + Math.min(3, j + 1), -8 + i * 11.94, -4 - j * 0.01, { y: 0.7 + j * 5.94, sink: 0, shadow: false });
  poles.forEach((x) => new Actor("pole", x, -3.4, { sink: 0 }));
  [2, 11].forEach((x) => new Actor("rug", x, -1.6, { sink: 0.62, shadow: false }));
  const lit = { k: 1 };
  lampsAt.forEach((x) => lampV(x, -3));
  glow(glowAt, 4.2, 1, () => lit.k, { c: "#ffb468", dist: 24, k: warmK });
  return { tr, lit };
}
var word7 = (t, x, y, z, o = {}) => {
  const s = o.size || 0.24, c = [...t], w = s * 13.4, gs = c.map((q, i) => glyph(q, x + (i - (c.length - 1) / 2) * w, y, z, { size: s, seed: i + 2, ...o }));
  return { gs, form: (d = 1.5) => gs.forEach((g, i) => later(i * 0.28, () => {
    play("star");
    bg(g.form(d));
  })), fade: (d = 1) => gs.forEach((g) => bg(g.fade(d))) };
};
var herd = (l, { gap = 1.5, z = 1.7, dir = -1 } = {}) => {
  const o = { on: true, l };
  onUpdate(() => {
    if (o.on) o.l.forEach((b, i) => {
      const tx = me.p.x + dir * (1.6 + i * gap);
      if (Math.abs(tx - b.p.x) > 0.8) {
        b.to = [tx, z + i % 2 * 0.9];
        b.rest = tx < b.p.x;
      }
    });
  });
  return o;
};
var pail = (p, k = 0.46, n = "jar") => carry(n, p, 0.42, 0.55, { scale: k, sink: 0 });
var altarOn = (x, z) => {
  const A = altarAt(x, z);
  A.a.mesh.visible = true;
  A.a.u.uBirth.value = 1;
  return A;
};
var BRO = [["reubenm", "ochre"], ["simeon", "clay"], ["levi", "sky"], ["judah", "plum"], ["dan", "moss"], ["naph", "rose"], ["gad", "ash"], ["asher", "sun"], ["issa", "teal"], ["zebu", "wool"]];
var caravan = (n, x, z = -2.4, o = {}) => Array.from({ length: n }, (_, i) => {
  const c = new Beast("camel", x - i * 2.1, z - i % 2 * 1.1, { sp: 3, s: 0.94, ...o });
  carry("saddle", c, -0.1, 1.72, { scale: 0.62, sink: 0 });
  return c;
});
var rider = (c, k) => carry(`human:${k}`, c, -0.06, 1.86, { scale: 0.86, sink: 0 });
function mapwalk(e, RT, { n = 4, kind = "beast:camel", half, s = 0.34, dist = 21, pitch: pitch2 = 42, gap = 0.035 } = {}) {
  const a = atlas({ ...e }), g = a.g, Q = RT.map((q) => at(...q)), c = eyeAt(Q[0][0], 0.6, Q[0][1]), N = Q.length - 1;
  spawn(Q[0][0] + 0.5, Q[0][1] + 0.9, { bounds: [-39, 33, -23, 35] });
  me.a.mesh.visible = false;
  input.lock = true;
  rig.target = c;
  Object.assign(rig, { half: half || (P22() ? 5 : 7.6), dist, pitch: pitch2, up: 0.5 });
  snapCamera();
  const M = Array.from({ length: n }, () => new Actor(kind, Q[0][0], Q[0][1], { scale: s, anim: true, fps: 8 })), pos = (k) => {
    const u = clamp(k, 0, 1) * N, i = Math.min(N - 1, Math.floor(u)), t = u - i;
    return [lerp(Q[i][0], Q[i + 1][0], t), lerp(Q[i][1], Q[i + 1][1], t)];
  }, o = { g, Q, c, k: 0, M, on: true };
  onUpdate((dt) => {
    M.forEach((m, i) => {
      const p = pos(o.k - i * gap), q = pos(o.k - i * gap + 0.02);
      m.frame(dt);
      m.flip = q[0] < p[0];
      m.p.set(p[0], Math.max(0.5, groundAt(p[0], p[1])), p[1]);
    });
    if (o.on) {
      const p = pos(o.k), f = 1 - Math.exp(-2 * dt);
      c.x = lerp(c.x, p[0], f);
      c.z = lerp(c.z, p[1], f);
    }
  });
  o.to = (k, d) => {
    const k0 = o.k;
    return tween(d, (t) => o.k = lerp(k0, k, t), (t) => t);
  };
  o.name = (t, i, dy = 1.9) => talk(t, (v) => v.set(Q[i][0], dy, Q[i][1]));
  return o;
}
function jail(e, { x1 = 26, door = 20, warmK = 20 } = {}) {
  begin8({ ...DARK2, top: "#06060e", mid: "#0c0c18", bot: "#14141e", fog: "#101018", hemi: "#a8b0d0", ground: "#2c2c38", key: "#b8c8f0", hemiI: 0.9, keyI: 0.8, stars: 0, refl: 0, spark: 0, fogN: 30, fogF: 120, vig: 0.74, dof: 0.2, ...e }, { pitch: 9, up: 2.3, half: 5.2 }, true);
  const tr = makeTerrain({ x0: -14, w: x1 + 18, z0: -6, d: 34, h: () => 0.75, green: 0, sandTo: 2 }), n = Math.ceil((x1 + 18) / 12);
  for (let i = 0; i < n; i++) {
    new Actor(i % 2 ? "jail:win" : "jail:x", -8 + i * 11.94, -4, { y: 0.7, sink: 0, shadow: false });
    for (let j = 1; j < 4; j++) new Actor("jail:x:up", -8 + i * 11.94, -4.02, { y: 0.7 + j * 5.94, sink: 0, shadow: false });
  }
  const D = new Actor("jaildoor", door, -3.7, { sink: 0 }), lit = { k: 1 };
  glow(4, 5, 0.6, () => lit.k, { c: "#a8c4f4", dist: 24, k: warmK, l: lampA });
  return { tr, D, lit };
}
function hall(e, { x1 = 30, cols = [-5.6, 3.4, 12.4, 21.4, 30], warmK = 30, at: gx = 9 } = {}) {
  begin8({ ...DAY2, top: "#6a4c34", mid: "#9c7a4e", bot: "#c8a46c", fog: "#b08c58", hemi: "#ffeccc", ground: "#8a6844", key: "#ffe8b8", hemiI: 1.15, keyI: 1.3, stars: 0, refl: 0, spark: 0.1, fogN: 34, fogF: 130, vig: 0.5, dof: 0.2, ...e }, { pitch: 9, up: 2.4, half: 5.2 }, true);
  warm("hallwall", "lotus");
  const tr = makeTerrain({ x0: -16, w: x1 + 22, z0: -8, d: 34, h: () => 0.75, green: 0, sandTo: 2.4 });
  for (let i = 0; i < Math.ceil((x1 + 20) / 12); i++) {
    new Actor("hallwall", -10 + i * 11.94, -5, { y: 0.7, sink: 0, shadow: false });
    for (let j = 0; j < 3; j++) new Actor("hallup:" + (j + 1), -10 + i * 11.94, -5.02, { y: 9.9 + j * 5.94, sink: 0, shadow: false });
  }
  cols.forEach((x) => new Actor("lotus", x, -3.7, { sink: 0, scale: 1.02 }));
  const lit = { k: 1 };
  glow(gx, 4.6, 1, () => lit.k, { c: "#ffc070", dist: 26, k: warmK });
  return { tr, lit };
}
function figure(artName, x, y, z, { k: scale = 1, color = "#ffe2a0", flip = false } = {}) {
  const shape = new Actor(artName, x, z, { y, scale, shadow: false, sink: 0, birth: 1e-3, edge: color, flip });
  let level = 0;
  Object.assign(shape.mat, { transparent: true, alphaTest: 0.02, depthWrite: false });
  shape.mat.color.copy(new T.Color(color).lerp(new T.Color("#ffffff"), 0.45));
  shape.mesh.renderOrder = 11;
  shape.u.uFlip.value = flip ? 1 : 0;
  shape.u.uLit.value = 0.7;
  onUpdate(() => {
    shape.p.y = y + Math.sin(G.time * 1.3 + x) * 0.05;
  });
  const show = (value) => {
    level = value;
    shape.mesh.visible = value > 0.01;
    shape.mat.opacity = Math.min(1, 0.88 * value);
  }, change = (target, seconds) => {
    const start = level;
    return tween(seconds, (t) => show(lerp(start, target, t)));
  };
  show(0);
  return { shape, form(seconds = 1.6) {
    play("star");
    shape.birth(seconds * 0.8);
    return change(1, seconds);
  }, to: (target, seconds = 1) => change(target, seconds), fade: (seconds = 1) => change(0, seconds) };
}
function cart(kind, x, z, { sp = 2.4, flip = false, beast = "ox", s = 1, riders = [] } = {}) {
  const w = new Actor(kind, x, z, { scale: s }), ch = kind === "chariot", b = new Beast(beast, x, z + 0.1, { s: ch ? 0.92 : 0.9, sp }), o = { p: w.p, w, b, to: null, sp, flip, riders: [] }, dx = ch ? 3.3 : 4.1;
  b.rest = flip;
  riders.forEach(([k, g, rx = 0, ry = 1.5, sc = 0.84], i) => {
    const a = new Actor(`human:${k}:side:${g}`, x, z, { shadow: false, scale: sc, sink: 0 });
    a.rx = rx;
    a.ry = ry;
    a.kg = [k, g];
    a.zo = -0.06 + i * 0.01;
    o.riders.push(a);
  });
  onUpdate((dt) => {
    let mv = false;
    if (o.to !== null) {
      const d = o.to - w.p.x, m = o.sp * dt;
      if (Math.abs(d) <= m) {
        w.p.x = o.to;
        o.to = null;
      } else {
        w.p.x += Math.sign(d) * m;
        o.flip = d < 0;
        mv = true;
      }
    }
    const f = o.flip ? -1 : 1;
    w.flip = o.flip;
    w.frame(0);
    w.p.y = groundAt(w.p.x, w.p.z) + (mv ? Math.abs(Math.sin(G.time * 9)) * 0.035 : 0);
    b.p.x = w.p.x + f * dx * s;
    b.p.z = w.p.z + 0.1;
    b.to = null;
    b.a.flip = b.rest = o.flip;
    b.a.anim = mv;
    if (mv && R() < dt * 5) dustUp(w.p.x - f * 1.4, w.p.z + 0.3, 2);
    o.riders.forEach((a) => {
      a.p.set(w.p.x + f * a.rx * s, w.p.y + a.ry * s, w.p.z + a.zo);
      a.flip = o.flip;
      a.frame(0);
    });
  });
  o.go = (nx) => {
    o.to = nx;
    return until(() => o.to === null);
  };
  return o;
}
var river = (e, o = {}) => {
  const tr = field(e, { x0: -34, w: 100, n: 620, fl: 0.1, cr: 0.02, water: true, h: (x, z) => {
    const s = z + 5.6 + Math.sin(x * 0.2) * 0.5;
    return s < 0 && s > -15 ? -1.6 : 0.75;
  }, ...o });
  for (let i = 0; i < 26; i++) new Actor("reeds:" + (1 + i % 3), -16 + i * 2.3 + i % 3 * 0.4, -4.9 - i % 2 * 0.3, { sway: 0.08 });
  return tr;
};

// ../../../tmp/entry.js

export {
  Actor,
  BRO,
  Beast,
  DARK2 as DARK,
  DAWN,
  DAY2 as DAY,
  DUSK,
  DUSK22 as DUSK2,
  EVEN,
  G,
  GOLD2 as GOLD,
  Glows,
  MORN,
  NIGHT,
  NIGHT22 as NIGHT2,
  NIGHTFALL,
  NILE,
  NOISE,
  P,
  P22 as P2,
  Person,
  R,
  S,
  T,
  YB,
  above,
  age,
  altarAt,
  altarOn,
  at,
  at2,
  atlas,
  baby,
  band,
  beam,
  begin8 as begin,
  behind,
  bg,
  bird,
  brink,
  camTo8 as camTo,
  camel,
  camera,
  canaan,
  caravan,
  carry,
  cart,
  chatter,
  clamp,
  dustUp,
  easeOut,
  enter,
  env,
  eyeAt,
  face,
  fade,
  field,
  figure,
  fire,
  fit,
  flash,
  flock,
  flocks,
  fly,
  focus,
  gather,
  glint,
  glow,
  glyph,
  goal,
  groundAt,
  halfW,
  hall,
  herd,
  input,
  jail,
  lampA,
  lampB,
  lampV,
  later,
  lawn,
  lerp,
  line,
  look,
  makeCloud,
  makeFlora,
  makeRain,
  makeRidge,
  makeTerrain,
  makeWater,
  mapwalk,
  me,
  memphis,
  men,
  mk,
  moonTo,
  mouth,
  near,
  newStage,
  oaks,
  onUpdate,
  pail,
  people,
  petals,
  pitch,
  plant,
  play,
  pointer,
  presence,
  rain,
  refs,
  release,
  rider,
  ridge,
  rig,
  ripple,
  river,
  room,
  rv,
  say,
  setMood,
  shared,
  skyline,
  skyward,
  smooth,
  snapCamera,
  sodom,
  spawn,
  splash,
  spots,
  spriteMat,
  stage,
  stars,
  stepIn,
  sunOn,
  sunTo,
  tail,
  talk,
  tally,
  tentroom,
  texOf,
  title,
  toMarker,
  trail,
  tween,
  tweenEnv,
  until,
  valley,
  vanish,
  veil,
  view,
  vnoise,
  wait,
  wander,
  warm,
  waterfall,
  wind,
  word as wordOnce,
  word7 as word,
  work,
};
