// 記號：火柱、雲柱、燒不壞的荊棘、分開的海。出埃及記裡反覆出現的畫面都放在這裡
import { Actor, NOISE, P, R, T, bg, carry, clamp, env, fire, fly, glint, glow, groundAt, lampA, lerp, onUpdate, play, shared, stage, tween, warm } from './kit.js';
import { light, low, step } from './telling.js';
import { shore } from './land.js';

const VERTEX = 'varying vec2 vUv;varying vec3 vWorld;varying float vDepth;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;vec4 v=viewMatrix*w;vDepth=-v.z;gl_Position=projectionMatrix*v;}';
const FOG = 'float fogAmount=smoothstep(fogNear,fogFar,vDepth);';
const fogUniforms = () => ({ fogColour: { value: env.fog }, fogNear: { value: env.fogN }, fogFar: { value: env.fogF } });
const keepFog = uniforms => onUpdate(() => { uniforms.fogColour.value = env.fog; uniforms.fogNear.value = env.fogN; uniforms.fogFar.value = env.fogF; });

// ── 日間的雲柱、夜間的火柱 ──
// kind: 'fire' | 'cloud'；strength 0 → 1；morph(目標, 秒) 可以從雲慢慢變成火（0 = 雲，1 = 火）
export function pillar(x, z, { width = 3.4, height = 16, y = 0, heat = 1 } = {}) {
  const uniforms = { uTime: shared.uTime, strength: { value: 0 }, heat: { value: heat }, texels: { value: new T.Vector2(Math.round(width * 12), Math.round(height * 12)) }, ...fogUniforms() };
  const material = new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: VERTEX, fragmentShader: `varying vec2 vUv;varying float vDepth;uniform float uTime,strength,heat,fogNear,fogFar;uniform vec2 texels;uniform vec3 fogColour;${NOISE}
    void main(){vec2 cell=floor(vUv*texels)/texels;float across=(cell.x-.5)*2.;float sway=(vn(vec2(cell.y*3.4,uTime*.55))-.5)*.34;float d=abs(across+sway);
      float rise=mix(.35,1.5,heat);float n=vn(vec2(cell.x*7.,cell.y*texels.y/texels.x*7.-uTime*rise*2.2))*.62+vn(vec2(cell.x*15.,cell.y*texels.y/texels.x*15.-uTime*rise*3.6))*.38;
      float body=(1.-smoothstep(.34,.92,d+(1.-n)*.36))*smoothstep(1.,.62,cell.y+n*.12)*smoothstep(-.02,.03,cell.y);float hot=clamp(body*1.12*(.46+n*.78)-d*.36,0.,1.);
      vec3 flame=hot<.3?vec3(.52,.13,.05):hot<.52?vec3(.84,.31,.08):hot<.78?vec3(.96,.55,.16):vec3(1.,.8,.42);vec3 cloud=mix(vec3(.55,.60,.70),vec3(1.,.99,.95),floor((n*.8+.35-across*.22)*5.)/5.);
      float a=mix(step(.16,body)*.94,step(.2,hot),heat)*strength;if(a<.02)discard;${FOG}vec3 c=mix(cloud,flame,heat);gl_FragColor=vec4(mix(c,fogColour,fogAmount*mix(.55,.2,heat)),a);}` });
  const mesh = new T.Mesh(new T.PlaneGeometry(width, height), material); mesh.position.set(x, y + height / 2, z); mesh.renderOrder = 4; stage.add(mesh); keepFog(uniforms);
  const column = { p: mesh.position, mesh, uniforms, k: 0, heat }; column.to = (value, seconds = 2) => { const from = column.k; return tween(seconds, t => uniforms.strength.value = column.k = lerp(from, value, t)); };
  column.morph = (value, seconds = 2) => { const from = uniforms.heat.value; return tween(seconds, t => uniforms.heat.value = column.heat = lerp(from, value, t)); };
  onUpdate(dt => { if (column.k > 0.2 && column.heat > 0.5 && R() < dt * 16) P().emit({ x: column.p.x + (R() - 0.5) * width * 0.7, y: y + R() * height * 0.6, z: z + 0.2, vx: (R() - 0.5) * 0.4, vy: 1.2 + R() * 1.4, life: 2.4, size: 0.06, color: R() < 0.5 ? '#ffb050' : '#ffe2a0', bright: 1.6, sw: 0.3 }); });
  return column;
}

// ── 分開的海：兩道水牆，中間一條乾地 ──
// 沿著 z 往遠處走的路（開場用）。part(1) 分開，part(0) 合起來
export function partingSea(water, { halfWidth = 2.6, floor = -1.6, height = 4.4, shore = -1.5, far = -58, light = '#ffb45c', spread = 8, seaColours = null } = {}) {
  const uniforms = { uTime: shared.uTime, opening: { value: 0 }, floorY: { value: floor }, topY: { value: height }, halfWidth: { value: halfWidth }, shore: { value: shore }, deep: { value: new T.Color('#0a2346') }, middle: { value: new T.Color('#1f5f94') }, crest: { value: new T.Color('#bfe6f4') }, warm: { value: new T.Color(light) }, glow: { value: 0 }, spread: { value: spread }, ...fogUniforms() };
  // seaColours() 回傳海面現在的顏色，水牆就跟著天色變
  if (seaColours) { const deep = uniforms.deep.value.clone(), middle = uniforms.middle.value.clone(); onUpdate(() => { const [low, high] = seaColours(); uniforms.deep.value.copy(deep).lerp(low, 0.62); uniforms.middle.value.copy(middle).lerp(high, 0.55); }); }
  const LENGTH = 90, RISE = 26, points = [], uvs = [], index = [];
  for (let i = 0; i <= LENGTH; i++) for (let j = 0; j <= RISE; j++) { points.push(0, 0, lerp(shore, far, i / LENGTH)); uvs.push(i / LENGTH, j / RISE); if (i && j) { const a = i * (RISE + 1) + j, b = a - RISE - 1; index.push(a, a - 1, b, b, a - 1, b - 1); } }
  const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3)); geometry.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2)); geometry.setIndex(index);
  const WALL = `uniform float uTime,opening,floorY,topY,halfWidth,shore;${NOISE}
    float gapAt(float z){float k=smoothstep(0.,5.,shore-z);return opening*halfWidth*(1.+k*.18)+(vn(vec2(z*.35,uTime*.25))-.5)*.5*opening;}
    float crestAt(float z){float k=smoothstep(0.,9.,shore-z);return topY*opening*k*(.93+.12*vn(vec2(z*.22,uTime*.35)));}`;
  for (const side of [-1, 1]) {
    const material = new T.ShaderMaterial({ uniforms: { ...uniforms, side: { value: side } }, side: T.DoubleSide, vertexShader: `varying vec2 vUv;varying vec3 vWorld;varying float vDepth,vUp;uniform float side,spread;${WALL}
      void main(){vUv=uv;float z=position.z,up=uv.y,gap=gapAt(z),top=crestAt(z);vec3 q;
        if(up<.62){float t=up/.62;q=vec3(gap+(1.-t)*(1.-t)*-.25+sin(t*3.1)*.22,mix(floorY,top,t),z);vUp=t;}else{float t=(up-.62)/.38;q=vec3(gap+t*spread,top*(1.-smoothstep(0.,1.,t))-t*.12,z);vUp=1.+t;}
        q.x*=side;vec4 w=modelMatrix*vec4(q,1.);vWorld=w.xyz;vec4 v=viewMatrix*w;vDepth=-v.z;gl_Position=projectionMatrix*v;}`,
      fragmentShader: `varying vec2 vUv;varying vec3 vWorld;varying float vDepth,vUp;uniform vec3 deep,middle,crest,warm,fogColour;uniform float glow,fogNear,fogFar;${WALL}
      void main(){if(opening<.02)discard;vec3 p=floor(vWorld*12.)/12.;float n=vn(vec2(p.z*.9,p.y*.55+uTime*.9))*.55+vn(vec2(p.z*2.6,p.y*1.2+uTime*1.7))*.45;float streak=vn(vec2(p.z*5.5,p.y*.45+uTime*2.6));
        float t=clamp(vUp,0.,1.);vec3 c=mix(deep,middle,floor((n*.75+t*.45)*6.)/6.);c+=crest*.32*step(.74,streak)*smoothstep(.1,.9,t);
        float outer=step(1.,vUp);c=mix(c,mix(deep,middle,floor((n*.9+(2.-vUp)*.35)*6.)/6.)+crest*.16*step(.8,vn(vec2(p.x*.9+uTime*.5,p.z*2.4)))*(2.-vUp),outer);float foam=step(.95,t+n*.09)*step(vUp,1.012+n*.05)+step(t,.05+n*.05);c=mix(c,crest,clamp(foam,0.,1.)*.88);float nearFire=exp(-abs(p.z+46.)*.045);c+=warm*glow*nearFire*(.12+.55*step(.62,n))*(1.-t*.4);
        ${FOG}gl_FragColor=vec4(mix(c,fogColour,fogAmount),1.);}` });
    material.uniforms.uTime = shared.uTime; const wall = new T.Mesh(geometry, material); wall.frustumCulled = false; wall.renderOrder = 1; stage.add(wall);
  }
  // 中間的乾地：海底的沙，映著遠處的火光
  const floorMaterial = new T.ShaderMaterial({ uniforms: { ...uniforms, sandDark: { value: new T.Color('#4a3a3e') }, sandLight: { value: new T.Color('#a88a6c') } }, vertexShader: `varying vec3 vWorld;varying float vDepth;${WALL}
    void main(){vec3 q=position;q.y=mix(.16,floorY,smoothstep(0.,4.2,shore-q.z));vec4 w=modelMatrix*vec4(q,1.);vWorld=w.xyz;vec4 v=viewMatrix*w;vDepth=-v.z;gl_Position=projectionMatrix*v;}`,
    fragmentShader: `varying vec3 vWorld;varying float vDepth;uniform vec3 sandDark,sandLight,warm,fogColour;uniform float glow,fogNear,fogFar;${WALL}
    void main(){vec2 p=floor(vWorld.xz*12.)/12.;float wide=gapAt(p.y);if(opening<.02||abs(p.x)>wide+.3)discard;float n=vn(p*vec2(1.6,3.2))*.6+vn(p*7.)*.4;vec3 c=mix(sandDark,sandLight,floor((n*.9+.05)*5.)/5.);float middle=1.-smoothstep(0.,wide,abs(p.x));
      c+=warm*glow*(.1+.42*exp(-abs(p.y+44.)*.05))*(.35+.65*middle)*(.6+.5*n);c*=.62+.38*middle;${FOG}gl_FragColor=vec4(mix(c,fogColour,fogAmount),1.);}` });
  floorMaterial.uniforms.uTime = shared.uTime; const sand = new T.Mesh(new T.PlaneGeometry(halfWidth * 3.4, shore - far, 1, 60).rotateX(-Math.PI / 2).translate(0, 0, (shore + far) / 2), floorMaterial); sand.frustumCulled = false; stage.add(sand);
  keepFog(uniforms); water.u.gap.value.set(0, shore);
  const sea = { k: 0, uniforms }; sea.part = (value, seconds = 3) => { const from = sea.k; return tween(seconds, t => { sea.k = lerp(from, value, t); uniforms.opening.value = sea.k; water.u.gap.value.set(sea.k * halfWidth, shore); }); };
  onUpdate(dt => { if (sea.k > 0.05 && R() < dt * 40 * sea.k) { const side = R() < 0.5 ? -1 : 1, z = lerp(shore - 3, -30, R()); P().emit({ x: side * (halfWidth * sea.k + 0.1), y: R() * height * sea.k, z, vx: -side * (0.3 + R() * 0.5), vy: 0.6 + R(), g: 3.4, life: 1.3, size: 0.07, color: '#d8f2fc', bright: 1.1, solid: 0.6 }); } });
  return sea;
}

// ── 燒不壞的荊棘 ──
export function burningBush(x, z, { scale = 1 } = {}) {
  const bush = new Actor('thornbush', x, z, { scale, sway: 0.03 }), flames = [[-1.1, 0.7, 0.8], [0.9, 0.9, 0.85], [-0.4, 1.5, 0.95], [0.5, 1.9, 0.8], [0, 0.5, 1], [-1.4, 1.5, 0.6], [1.4, 1.6, 0.62], [0.1, 2.5, 0.66]].map(([dx, dy, size], index) => fire(x + dx * scale, z + (index % 2 ? 0.12 : -0.06), bush.p.y + dy * scale, size * scale * 1.25, 0));
  const burning = { k: 0, bush, p: bush.p }; glow(x, bush.p.y + 2.4, z + 1.4, () => burning.k, { k: 34, dist: 20, c: '#ffa850', l: lampA });
  burning.to = (value, seconds = 2) => { const from = burning.k; return tween(seconds, t => { burning.k = lerp(from, value, t); flames.forEach((flame, index) => { flame.k = Math.max(0, Math.min(1, burning.k * 1.6 - index * 0.08)); }); bush.u.uTint.value.set('#ff8a2a').multiplyScalar(0.16 * burning.k); }); };
  return burning;
}

// ── 杖變作蛇，又變回杖 ──（person.staff 是手裡的杖，person.holdStaff() 再拿起一根）
export const giveStaff = person => { person.holdStaff = () => { person.staff = carry('staff', person, 0.42, 0.1, { scale: 0.8, sink: 0 }); return person.staff; }; person.holdStaff(); return person; };
export async function throwStaff(person, snakeX) {
  person.staff.off(); const staff = person.staff; await fly(staff, () => [snakeX, groundAt(snakeX, 0.2) - 0.3, 0.2], 0.6, 1.2); staff.remove(); play('thud'); const snake = new Actor('snake:crawl', snakeX, 0.2, { anim: true, fps: 7, birth: 0.2, edge: '#a8f0a0' }); bg(snake.birth(0.5)); let direction = 1; onUpdate(dt => { snake.frame(dt); if (!snake.held) { snake.p.x += dt * 0.5 * direction; if (Math.abs(snake.p.x - snakeX) > 1) direction = snakeX > snake.p.x ? 1 : -1; snake.flip = direction < 0; } }); person.snake = snake; }
export async function takeSnake(person) {
  const { snake } = person; snake.held = true; await tween(0.8, t => { snake.p.y = groundAt(snake.p.x, 0.2) + t * 0.8; snake.u.uBirth.value = Math.max(0.001, 1 - t); }); snake.remove(); person.holdStaff(); glint(person.p.x + 0.5, person.p.y + 1.4, person.p.z + 0.3, '#ffe2a0', 16); play('chime'); }
