// Новый год в Чиангмае, как его отмечают в ночь на 2027-й: салюты у моста Наварат, One Nimman и Think Park, ворота из света на мосту,
// концерт у Тха Пхэ и девять ударов гонга в храмах. Источники и предположения — в SOURCES.md. Небесных фонариков в городе в эту ночь нет.
import * as T from 'three'
import { merge, brick, glow, dice, painted, live, freeze, U } from './util.js'
import { standing } from './body.js'
import { board } from './legends.js'

const SHELLS = 32, RAYS = 96, TAIL = 4, RISE = 1.5, SPEED = 340
// Место салюта: x, z, разброс, высота, размах, пауза между залпами
const SITES = [
  { id: 'nawarat', x: 1848, z: 18, sx: 34, sz: 10, y: 118, r: 46, gap: 0.75 },
  { id: 'one', x: -1995, z: -1285, sx: 22, sz: 22, y: 112, r: 42, gap: 0.85 },
  { id: 'think', x: -2085, z: -1440, sx: 16, sz: 16, y: 104, r: 38, gap: 1.2 },
]
// Семь храмов читают молитвы через полночь; эти четыре стоят в границах города
const GONGS = [[-64, 150], [-610, -50], [-2034, 9], [-1618, -2300]]
const HUES = [[4.2, 1.5, 0.5], [4.4, 0.7, 0.5], [0.8, 2.6, 4.6], [1, 4, 1.4], [3.6, 0.9, 4.2], [4.6, 3.8, 2.6], [4.4, 2.7, 0.7]], TONES = [0xe9e4da, 0x7a9cc0, 0xc26a5a, 0x3c4656, 0xe2b45c, 0x6fa287, 0xb98fb8, 0x20242c]
export const yearOf = (d = new Date()) => d.getFullYear() + (d.getMonth() > 5 ? 1 : 0)

export function newYear(scene, { wall, street, calm }) {
  const rnd = dice(2027), group = new T.Group(), year = yearOf(); group.name = 'newyear'; group.visible = false; scene.add(group)
  // ── Салюты: все заряды в одном наборе точек, движение считает видеокарта ──
  const A = [], B = [], C = [], D = []; for (let i = 0; i < SHELLS; i++) { A.push(new T.Vector4(0, 0, 0, -99)); B.push(new T.Vector4(1, 0, 3, 0)); C.push(new T.Vector3()); D.push(new T.Vector3()) }
  const now = { value: 0 }, px = { value: 900 }, n = SHELLS * RAYS * TAIL, dir = new Float32Array(n * 4), info = new Float32Array(n * 2); let k = 0
  for (let s = 0; s < SHELLS; s++) for (let i = 0; i < RAYS; i++) {
    const y = 1 - (2 * (i + 0.5)) / RAYS, a = i * 2.39996 + s, q = Math.sqrt(1 - y * y), w = rnd(), v = 0.9 + 0.1 * rnd()
    for (let l = 0; l < TAIL; l++, k++) { dir.set([Math.cos(a) * q * v, y * v, Math.sin(a) * q * v, w], k * 4); info.set([s, l / TAIL], k * 2) }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('dir', new T.BufferAttribute(dir, 4)); g.setAttribute('info', new T.BufferAttribute(info, 2))
  const fire = new T.Points(g, new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { A: { value: A }, B: { value: B }, C: { value: C }, D: { value: D }, now, px },
    // A: точка разрыва и его время; B: размах, вид (0 пион, 1 ива, 2 кольцо, 3 треск), жизнь; C и D: цвет внутри и снаружи
    vertexShader: `attribute vec4 dir;attribute vec2 info;uniform vec4 A[${SHELLS}],B[${SHELLS}];uniform vec3 C[${SHELLS}],D[${SHELLS}];uniform float now,px;varying vec3 col;
void main(){int i=int(info.x+.5);vec4 a=A[i],b=B[i];float t=now-a.w,kind=b.y;vec3 p=a.xyz,d=dir.xyz;float on=0.,size=1.;col=mix(C[i],D[i],step(.5,fract(dir.w*7.)));
 if(t<0.&&t>-${RISE.toFixed(1)}&&dir.w<.16){float u=clamp((t+${RISE.toFixed(1)}-dir.w*1.4-info.y*.12)/${RISE.toFixed(1)},0.,1.);p.y=mix(4.,a.y,1.-(1.-u)*(1.-u));p.x+=sin(u*9.+a.x)*.8;on=.5*(1.-dir.w*6.)*step(.001,u);col=vec3(3.4,1.9,.8);size=.7;}
 else if(t>=0.&&t<b.z){if(kind>1.5&&kind<2.5){d=normalize(vec3(d.x,d.y*.06,d.z));float c=cos(a.x),s=sin(a.x);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);}
  float l=t-info.y*(kind==1.?.5:.2);on=step(0.,l);l=max(l,0.);p+=d*b.x*(1.-exp(-(kind==1.?1.7:2.7)*l));p.y-=(kind==1.?3.4:2.4)*l*l;
  float f=max(0.,1.-t/b.z);on*=pow(f,1.3)*(1.-info.y*.75);if(kind>2.5)on*=mix(1.,step(.55,fract(dir.w*91.+now*7.))*2.2,smoothstep(.25,.5,t/b.z));col=mix(col,vec3(4.5,4.,3.2),exp(-t*7.));size=kind==1.?.85:1.;}
 vec4 v=viewMatrix*vec4(p,1.);float s=size*1.5*px/max(1.,-v.z);col*=on*min(1.,s*s*.45+.12);gl_PointSize=on>0.?clamp(s,2.,16.):0.;gl_Position=on>0.?projectionMatrix*v:vec4(2.,2.,2.,1.);}`,
    fragmentShader: 'varying vec3 col;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(col*pow(max(0.,1.-r),1.6)*1.5,1.);}',
  })); fire.frustumCulled = false; fire.renderOrder = 6; group.add(fire)
  // Отблеск в реке: отражённый от ряби взгляд сравниваем с направлением на последние разрывы над Пингом
  const E = Array.from({ length: 6 }, () => new T.Vector4(0, 0, 0, -99)), F = Array.from({ length: 6 }, () => new T.Vector3()); let ei = 0
  const river = new T.Mesh(new T.PlaneGeometry(190, 760).rotateX(-Math.PI / 2), new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { E: { value: E }, F: { value: F }, now }, vertexShader: 'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader: 'uniform vec4 E[6];uniform vec3 F[6];uniform float now;varying vec3 w;void main(){vec3 v=normalize(w-cameraPosition),c=vec3(0.);vec3 n=normalize(vec3(sin(w.x*1.7+now*1.3)*.03+sin(w.x*.6-w.z*.9+now)*.03,1.,sin(w.z*2.1-now*1.7)*.05+sin(w.z*.7+w.x*.4+now*.8)*.05));vec3 r=reflect(v,n);for(int i=0;i<6;i++){float t=now-E[i].w;if(t<0.||t>3.)continue;float a=max(0.,dot(r,normalize(E[i].xyz-w)));c+=F[i]*pow(a,38.)*exp(-t*1.3)*.2;}gl_FragColor=vec4(c*(.3+.7*pow(1.-abs(v.y),2.)),1.);}',
  })); river.position.set(1846, -1.2, 60); river.renderOrder = 4; group.add(river)

  // ── Ворота из света на мосту: ярусы, завитки облаков, световые панели и четыре сторожа ──
  const GOLD = glow(0xffb850, 3.4), ROSE = glow(0xff6a7c, 3), PEARL = glow(0xfff0d8, 2.6), SKY = new T.Color(1.7, 2.7, 3.4), DARK = 0x3a2c22, parts = [], bar = (x0, y0, x1, y1, w, c, z = 0) => { const L = Math.hypot(x1 - x0, y1 - y0); parts.push({ geo: new T.BoxGeometry(L, w, w), x: (x0 + x1) / 2, y: (y0 + y1) / 2, z, rz: Math.atan2(y1 - y0, x1 - x0), c }) }
  const tube = (pts, r, c, z = 0) => parts.push({ geo: new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, 0))), pts.length * 5, r, 5), z, c })
  const curl = (x, y, s, side, c, z) => tube(Array.from({ length: 13 }, (_, i) => { const a = i * 0.62, r = s * (1 - i / 15); return [x + side * (Math.cos(a) * r - s), y + Math.sin(a) * r] }), 0.06, c, z)
  const W = 7.75
  for (const s of [-1, 1]) {
    parts.push(brick(s * W, 3.3, 0, 0.75, 6.6, 1.5, DARK)); for (const z of [-0.8, 0.8]) { for (const e of [-0.4, 0.4]) bar(s * W + e, 0, s * W + e, 6.7, 0.09, GOLD, z); for (let y = 0.9; y < 6.5; y += 1.4) { curl(s * W + 0.3, y, 0.3, 1, y % 2.8 < 1.4 ? PEARL : ROSE, z) } }
  }
  for (const z of [-0.8, 0.8]) {
    // Три яруса крыши, как у ложа для статуи Будды, и шпиль
    for (const [i, h, w] of [[0, 6.7, 9.4], [1, 8.5, 6.4], [2, 10.1, 3.6]]) { bar(-w, h, w, h, 0.13, GOLD, z); bar(-w * 0.94, h + 0.35, w * 0.94, h + 0.35, 0.07, ROSE, z); for (const s of [-1, 1]) { tube([[s * w, h], [s * (w + 0.7), h + 0.35], [s * (w + 0.9), h + 1.1], [s * (w + 0.6), h + 1.6]], 0.09, GOLD, z); tube([[s * w, h + 0.35], [s * w * 0.8, h + 0.9], [s * w * 0.66, h + 1.6 - i * 0.1]], 0.08, PEARL, z) } for (let x = -w + 0.9; x < w - 0.5; x += 1.25) if (Math.abs(x) > 3.4 || i === 2) curl(x + 0.5, h + 0.95, 0.3, x < 0 ? 1 : -1, SKY, z) }
    tube([[-2.4, 11.2], [-1.2, 11.9], [-0.45, 13], [0, 15.4], [0.45, 13], [1.2, 11.9], [2.4, 11.2]], 0.1, GOLD, z)
    tube(Array.from({ length: 15 }, (_, i) => { const a = (i / 14) * Math.PI; return [-Math.cos(a) * 7.2, 4.5 + Math.sin(a) * 1.9] }), 0.08, PEARL, z)
  }
  parts.push(brick(0, 7.6, 0, 6.6, 1.35, 0.5, DARK))
  // Сторожа-«мом»: приземистый зверь из света на постаменте, по одному на угол
  const ball = (x, y, z, sx, sy, sz, c) => ({ geo: new T.SphereGeometry(1, 10, 7), x, y, z, sx, sy, sz, c })
  const mom = (x, z, f) => { const q = (a, b, c, sx, sy, sz, col) => parts.push(ball(x + a, b, z + c * f, sx, sy, sz, col)); parts.push(brick(x, 0.45, z, 0.9, 0.9, 1.5, DARK), brick(x, 0.92, z, 0.96, 0.06, 1.56, GOLD)); q(0, 1.45, -0.1, 0.3, 0.33, 0.55, PEARL); q(0, 2, 0.42, 0.26, 0.27, 0.3, PEARL); q(0, 1.94, 0.68, 0.17, 0.13, 0.16, ROSE); for (const s of [-1, 1]) { q(s * 0.2, 2.26, 0.36, 0.06, 0.16, 0.05, GOLD); q(s * 0.12, 2.08, 0.68, 0.045, 0.045, 0.045, 0x101010); q(s * 0.22, 1.15, 0.3, 0.09, 0.26, 0.1, PEARL); q(s * 0.24, 1.15, -0.45, 0.1, 0.24, 0.13, PEARL) } q(0, 1.95, -0.62, 0.07, 0.42, 0.09, GOLD) }
  for (const s of [-1, 1]) for (const f of [-1, 1]) mom(s * 7.75, f * 5, f)
  // Световые панели вдоль тротуаров
  for (const s of [-1, 1]) for (const z of [-22, -15, 15, 22]) { parts.push(brick(s * 8.25, 1.5, z, 0.12, 2, 4.4, DARK)); for (const y of [0.5, 2.5]) parts.push(brick(s * 8.2, y, z, 0.1, 0.07, 4.5, GOLD)); for (let i = -1; i < 2; i++) parts.push({ geo: new T.TorusGeometry(0.5, 0.05, 5, 14).rotateY(Math.PI / 2), x: s * 8.12, y: 1.5, z: z + i * 1.35, c: [ROSE, SKY, GOLD][i + 1] }) }
  const mat = painted('newyear', { paint: true, flood: 0.4, decay: 6, roughness: 0.8 }), gate = new T.Group(), gm = new T.Mesh(merge(parts), mat); gate.position.set(1833, 1.3, 73.55); gate.rotation.y = Math.PI / 2 + 0.0648; gm.name = 'gate'; gate.add(gm)
  const title = [`เชียงใหม่ ${year + 543}`, `CHIANG MAI ${year}`]; for (const s of [-1, 1]) { const b = board(title, 6.4, 1.25, { bg: '#4a1420', fg: '#ffe2a0', edge: '#ffb850', light: 1.5 }); b.position.set(0, 7.6, s * 0.27); if (s < 0) b.rotation.y = Math.PI; gate.add(b) }
  group.add(gate)

  // ── Тха Пхэ: гирлянды над площадью ──
  const lights = [], mast = [], free = (x, z, m = 0.4) => !wall(x, z) && !street(x, z, m), spot = (x, z, far = 14) => { for (let d = 0; d < far; d += 0.7) for (let i = 0; i < (d ? 16 : 1); i++) { const p = [x + Math.cos(i * 0.3927) * d, z + Math.sin(i * 0.3927) * d]; if (free(...p, 0.6)) return p } return null }
  const hub = spot(693, 84), ends = hub ? Array.from({ length: 7 }, (_, i) => spot(hub[0] + Math.cos(i * 0.8976) * 17, hub[1] + Math.sin(i * 0.8976) * 17, 5)).filter((p) => p && Math.hypot(p[0] - hub[0], p[1] - hub[1]) > 9) : []
  if (hub) { mast.push({ geo: new T.CylinderGeometry(0.07, 0.11, 9, 7), x: hub[0], y: 4.5, z: hub[1], c: 0x5a5f64 }, ball(hub[0], 9.2, hub[1], 0.5, 0.5, 0.5, GOLD)); for (const p of ends) { mast.push({ geo: new T.CylinderGeometry(0.05, 0.07, 5, 6), x: p[0], y: 2.5, z: p[1], c: 0x5a5f64 }); for (let i = 1; i < 22; i++) { const t = i / 22; lights.push(ball(hub[0] + (p[0] - hub[0]) * t, 9 - 4 * t - 1.6 * 4 * t * (1 - t) * 0.5, hub[1] + (p[1] - hub[1]) * t, 0.085, 0.1, 0.085, [GOLD, ROSE, PEARL, SKY][i % 4])) } } }
  if (mast.length) { const m = new T.Mesh(merge([...mast, ...lights]), mat); m.name = 'garland'; group.add(m) }

  // ── Люди: на площади Тха Пхэ и на тротуарах моста ──
  const crew = [], stand = (x, z, y, ry) => crew.push({ x, z, y, ry, h: 0.92 + rnd() * 0.14, c: TONES[(rnd() * 8) | 0], p: rnd() * 6 })
  if (hub) for (let i = 0; i < 1500 && crew.length < 70; i++) { const a = rnd() * 6.283, d = 1.5 + Math.sqrt(rnd()) * 19, x = hub[0] + Math.cos(a) * d, z = hub[1] + Math.sin(a) * d; if (free(x, z) && !crew.some((c) => Math.hypot(c.x - x, c.z - z) < 0.8)) stand(x, z, 0, rnd() * 6.283) }
  const plaza = crew.length; for (let i = 0; i < 60; i++) { const s = i % 2 ? 1 : -1, u = (rnd() - 0.5) * 76, v = s * (7.35 + rnd() * 0.35); if (Math.abs(u) < 7 || crew.slice(plaza).some((c) => Math.sign(c.v) === s && Math.abs(c.u - u) < 0.75)) continue; const X = 1833 + u * 0.9979 + v * 0.0648, Z = 73.55 - u * 0.0648 + v * 0.9979; stand(X, Z, 1.3, Math.PI + (rnd() - 0.5) * 1.4); Object.assign(crew.at(-1), { u, v }) }
  const kinds = standing(), folk = kinds.map((p) => { const m = live(new T.InstancedMesh(merge(p), mat, crew.length)); m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(crew.length * 3), 3); m.frustumCulled = false; m.count = 0; m.castShadow = true; m.name = 'party'; group.add(m); return m })
  const M = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), S = new T.Vector3(), UP = new T.Vector3(0, 1, 0), tone = new T.Color()
  gate.updateMatrixWorld(true); freeze(gm)

  // ── Звук: хлопок доходит со скоростью звука и глохнет с расстоянием; гонг слышно у храма ──
  let ac = null, out, noise, wanted = false, awake = false
  const make = () => { ac = new AudioContext(); const c = ac.createDynamicsCompressor(), m = ac.createGain(); c.threshold.value = -16; c.ratio.value = 6; m.gain.value = 0.75; c.connect(m); m.connect(ac.destination); out = c; noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { awake = true; if (wanted && ac?.state === 'suspended' && !document.hidden) ac.resume().catch(() => {}) }); addEventListener('visibilitychange', () => { if (document.hidden && ac?.state === 'running') ac.suspend() })
  const hiss = (at, hz, vol, len, pan, type = 'lowpass') => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(), p = ac.createStereoPanner(); s.buffer = noise; f.type = type; f.frequency.setValueAtTime(hz, at); f.frequency.exponentialRampToValueAtTime(Math.max(40, hz * 0.25), at + len); v.gain.setValueAtTime(0.0001, at); v.gain.exponentialRampToValueAtTime(vol, at + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, at + len); p.pan.value = pan; s.connect(f); f.connect(v); v.connect(p); p.connect(out); s.start(at, Math.random()); s.stop(at + len + 0.05) }
  const side = (cam, x, z) => { const e = cam.matrixWorld.elements, dx = x - cam.position.x, dz = z - cam.position.z; return Math.max(-0.8, Math.min(0.8, ((dx * e[0] + dz * e[2]) / Math.max(1, Math.hypot(dx, dz))) * 0.8)) }
  const boom = (cam, p, r, kind, wait) => { if (ac?.state !== 'running') return; const d = Math.hypot(p.x - cam.position.x, p.y - cam.position.y, p.z - cam.position.z), v = (0.9 * r) / 45 / (1 + (d / 330) ** 1.5); if (v < 0.012) return; const at = ac.currentTime + wait + d / SPEED, w = side(cam, p.x, p.z); hiss(at, 90 + 900 * Math.exp(-d / 500), v, 0.9 + d / 1600, w); if (kind > 2 && d < 900) for (let i = 0; i < 9; i++) hiss(at + 0.7 + Math.random() * 1.1, 2600, v * 0.16, 0.05, w, 'highpass') }
  const gong = (vol) => { const at = ac.currentTime + 0.05; for (const [k, a, len] of [[1, 1, 5], [1.48, 0.5, 3.6], [2.09, 0.42, 3], [2.71, 0.24, 2.1], [3.9, 0.12, 1.2]]) { const o = ac.createOscillator(), v = ac.createGain(); o.frequency.setValueAtTime(104 * k, at); o.frequency.exponentialRampToValueAtTime(101 * k, at + 0.5); v.gain.setValueAtTime(0.0001, at); v.gain.exponentialRampToValueAtTime(a * vol, at + 0.02); v.gain.exponentialRampToValueAtTime(0.0001, at + len); o.connect(v); v.connect(out); o.start(at); o.stop(at + len + 0.1) } }

  const api = {
    on: false, year, fire, get fired() { return api.count }, count: 0, crew, gate, hub, ends, get state() { return ac?.state || 'none' }, strikes: 0, sites: SITES, A,
    // left: сколько секунд до полуночи; onTick(10…1), onMidnight()
    start(left, hooks = {}) { api.on = group.visible = true; api.left = left; api.hooks = hooks; api.said = 99; api.strikes = 0; api.count = 0; rest = 0; since = 0; for (const s of SITES) s.next = 0.2 + rnd() * 0.6; for (const a of A) a.w = -99; for (const e of E) e.w = -99 },
    // Отменить отсчёт: салют идёт сразу, если на улице темно
    skip() { api.left = 0 },
    // Контекст закрываем целиком: в приостановленном остались бы хлопки прошлого салюта
    stop() { api.on = group.visible = false; wanted = false; ac?.close(); ac = null },
    quiet() { wanted = false; if (ac?.state === 'running') ac.suspend() },
    update(dt, cam, sound) {
      if (!api.on) return
      wanted = sound; if (sound && awake && !document.hidden) { if (!ac) make(); if (ac.state === 'suspended') ac.resume().catch(() => {}) } else if (!sound && ac?.state === 'running') ac.suspend()
      now.value += dt; px.value = innerHeight
      if (api.left > 0) { api.left -= dt; const c = Math.ceil(api.left); if (c !== api.said && c > 0 && c <= 10) { api.said = c; api.hooks.onTick?.(c) } if (api.left <= 0) api.hooks.onMidnight?.() } else {
        since += dt
        // Первая минута самая густая, дальше залпы реже; при просьбе системы о покое — ещё реже
        const pace = (since < 60 ? 1 : 2.1) * (calm ? 2.5 : 1)
        if (U.night.value > 0.5) for (const s of SITES) { s.next -= dt; if (s.next > 0) continue; const volley = !calm && rnd() < 0.14 ? 3 : 1; s.next = s.gap * pace * (0.5 + rnd() * 1.1) * volley; const hue = (rnd() * 7) | 0; for (let v = 0; v < volley; v++) launch(s, cam, volley > 1 ? hue : -1, v * 0.18, volley > 1 ? (v - 1) * s.sx : null) }
        // Девять ударов гонга: начинаются в полночь у ближайшего храма, если мы рядом
        if (api.strikes < 9 && U.night.value > 0.5 && ac?.state === 'running') { const d = Math.min(...GONGS.map((q) => Math.hypot(q[0] - cam.position.x, cam.position.y - 2, q[1] - cam.position.z))); rest -= dt; if (d < 260 && rest <= 0) { rest = 4; api.strikes++; gong(0.5 / (1 + (d / 90) ** 1.6)) } }
      }
      // Толпа видна только вблизи
      const e = cam.position, near = (x, z) => Math.hypot(x - e.x, e.y, z - e.z) < 190; for (const m of folk) m.count = 0
      const a = hub && near(...hub), b = near(1833, 73); if (a || b) { for (let i = 0; i < crew.length; i++) { const c = crew[i]; if (!(i < plaza ? a : b)) continue; const m = folk[i % folk.length], o = m.count++; Q.setFromAxisAngle(UP, c.ry + Math.sin(now.value * 0.5 + c.p) * 0.15); M.compose(P.set(c.x, c.y + (calm ? 0 : Math.abs(Math.sin(now.value * 3 + c.p)) * 0.04), c.z), Q, S.setScalar(c.h)); M.toArray(m.instanceMatrix.array, o * 16); tone.setHex(c.c).toArray(m.instanceColor.array, o * 3) } for (const m of folk) m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true }
    },
  }
  let at = 0, since = 0, rest = 0
  function launch(s, cam, hue, wait, off) {
    const i = at++ % SHELLS, kind = [0, 0, 0, 1, 1, 2, 3, 3][(rnd() * 8) | 0], r = s.r * (0.75 + rnd() * 0.5), h = hue < 0 ? (rnd() * 7) | 0 : hue; api.count++
    A[i].set(s.x + (off ?? (rnd() - 0.5) * 2 * s.sx), s.y + (rnd() - 0.4) * 46, s.z + (rnd() - 0.5) * 2 * s.sz, now.value + RISE + wait); B[i].set(r, kind, kind === 1 ? 4 : 2.6 + rnd() * 0.6, 0)
    C[i].fromArray(kind === 1 ? HUES[0] : HUES[h]); D[i].fromArray(kind === 1 ? HUES[6] : HUES[rnd() < 0.5 ? h : (h + 3) % 7])
    if (s.id === 'nawarat') { E[ei].copy(A[i]); F[ei].copy(C[i]); ei = (ei + 1) % 6 }
    boom(cam, A[i], r, kind, RISE + wait)
  }
  return api
}
// Карточка праздника: программа города на 29–31 декабря 2026 года
export const NEWYEAR = [
  ['The city party of 29–31 December 2026 is on Nawarat Bridge: a show on the water, fireworks over the Ping and Lanna bands, free for everyone.', 'งานเคาท์ดาวน์ของเมืองวันที่ 29–31 ธันวาคม 2569 อยู่ที่สะพานนวรัฐ มีการแสดงทางน้ำ พลุเหนือแม่น้ำปิง และดนตรีล้านนา เข้าชมฟรี', 'Городской праздник 29–31 декабря 2026 года идёт у моста Наварат: шоу на воде, салют над Пингом и ланнская музыка. Вход свободный.'],
  ['A victory gate made of light stands across the bridge, with flowing Lanna clouds and four guardian beasts called mom. The gate here is our own simplified version.', 'บนสะพานมีประตูชัยล้านนาประดับไฟ ลายเมฆไหล และตัวมอมเฝ้าทั้งสี่ทิศ ประตูในเมืองจำลองนี้เป็นแบบย่อที่เราทำขึ้นเอง', 'Поперёк моста стоят ворота победы из света: ланнские облака и четыре зверя-сторожа, их зовут «мом». Здесь ворота упрощённые, наши.'],
  ['For the party the real bridge closes to cars at 4 pm: until 2 am on the first two nights and until 3 am on New Year’s Eve. Our drivers have not heard about it.', 'ช่วงงานสะพานจริงปิดไม่ให้รถผ่านตั้งแต่ 16.00 น. วันที่ 29–30 ปิดถึง 02.00 น. วันที่ 31 ปิดถึง 03.00 น. แต่คนขับในเมืองนี้ยังไม่รู้ข่าว', 'Настоящий мост закрывают для машин с 16:00: 29 и 30 декабря до 2:00, а 31-го до 3:00. Наши водители об этом не слышали.'],
  ['Nimman has its own fireworks: One Nimman promises more than 1,400 shots, and Think Park opposite Maya counts down too. Fly over and look.', 'ฝั่งนิมมานก็มีพลุ วันนิมมานบอกว่าจะจุดกว่า 1,400 นัด และธิงค์พาร์คตรงข้ามเมญ่าก็มีเคาท์ดาวน์ ลองบินไปดู', 'На Ниммане свои салюты: One Nimman обещает больше 1400 залпов, отсчёт идёт и в Think Park напротив Maya. Слетай посмотреть.'],
  ['Others meet the year in silence. Seven royal temples chant across midnight, then a gong or a flat bell is struck nine times. Listen at Wat Chedi Luang, Phra Singh, Suan Dok or Chet Yot.', 'บางคนต้อนรับปีใหม่อย่างสงบ พระอารามหลวงเจ็ดแห่งสวดมนต์ข้ามปี แล้วตีฆ้องหรือกังสดาลเก้าครั้งตอนเที่ยงคืน ลองไปฟังที่วัดเจดีย์หลวง วัดพระสิงห์ วัดสวนดอก หรือวัดเจ็ดยอด', 'Другие встречают год в тишине: семь королевских храмов читают молитвы через полночь, а потом девять раз бьют в гонг или плоский колокол. Послушай у Чеди Луанг, Пхра Синг, Суан Док или Чет Йот.'],
]
