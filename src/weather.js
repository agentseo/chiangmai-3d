// Погода: ясно, облачно, дождь, гроза, утренний туман, дымка сезона выжигания. Значения плавно перетекают из одного в другое.
import * as T from 'three'
import { U, dice } from './util.js'
export const WEATHER = ['clear', 'cloudy', 'rain', 'storm', 'fog', 'smoke']
//          облака, темнота, дождь, мокро, туман (плотность), дым, ветер
const SET = { clear: [0, 0, 0, 0, 0.0001, 0, 0.2], cloudy: [0.88, 0.12, 0, 0, 0.00016, 0, 0.5], rain: [1, 0.36, 0.6, 1, 0.0007, 0, 0.8], storm: [1, 0.72, 1, 1, 0.0011, 0, 2.2], fog: [0.5, 0.05, 0, 0.25, 0.0062, 0, 0.1], smoke: [0.12, 0.08, 0, 0, 0.00085, 1, 0.1] }
export function weather(scene, air, level) {
  const N = 7000, box = [44, 26, 44], r = dice(21), pos = new Float32Array(N * 6), end = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const q = [r(), r(), r()]; pos.set([...q, ...q], i * 6); end.set([0, 1], i * 2) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('end', new T.BufferAttribute(end, 1))
  const u = { time: U.time, eye: { value: new T.Vector3() }, box: { value: new T.Vector3(...box) }, k: { value: 0 }, wind: { value: 0.5 }, tone: { value: new T.Color() } }
  const rain = new T.LineSegments(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'attribute float end;uniform float time,k,wind;uniform vec3 eye,box;varying float a;void main(){float s=fract(position.x*91.7+position.z*37.1);vec3 v=vec3(wind*2.2,-(17.+7.*s),wind*.9);vec3 p=position*box+v*time;p=mod(p-eye+box*.5,box)-box*.5;p-=v*end*.026;a=step(s,k)*(1.-smoothstep(12.,22.,length(p.xz)))*(.2+.35*end);gl_Position=projectionMatrix*viewMatrix*vec4(p+eye,1.);}', fragmentShader: 'uniform vec3 tone;varying float a;void main(){if(a<.01)discard;gl_FragColor=vec4(tone,a);}' })); rain.frustumCulled = false; rain.visible = false; rain.renderOrder = 6; rain.name = 'rain'; scene.add(rain)
  // Молния: ломаная лента вдалеке
  const bolt = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: new T.Color(9, 10, 14), side: T.DoubleSide, fog: false, toneMapped: false })); bolt.visible = false; bolt.frustumCulled = false; scene.add(bolt)
  const strike = (eye, dir) => { const a = Math.atan2(dir.x, dir.z) + (Math.random() - 0.5) * 1.1, d = 1500 + Math.random() * 1500, X = eye.x + Math.sin(a) * d, Z = eye.z + Math.cos(a) * d, side = [Math.cos(a), -Math.sin(a)], v = [], ribbon = (x, y, w, n, drift) => { for (let i = 0; i < n && y > 0; i++) { const x1 = x + (Math.random() - 0.5 + drift) * 70, y1 = Math.max(0, y - 40 - Math.random() * 50), p = (s, h, q) => [X + side[0] * (s + q), h, Z + side[1] * (s + q)]; v.push(...p(x, y, -w), ...p(x, y, w), ...p(x1, y1, -w), ...p(x1, y1, -w), ...p(x, y, w), ...p(x1, y1, w)); if (w > 1.5 && Math.random() < 0.22) ribbon(x1, y1, w * 0.4, 5, Math.random() < 0.5 ? -0.6 : 0.6); x = x1; y = y1 } }; ribbon(0, 900, 2.6, 40, 0); bolt.geometry.dispose(); bolt.geometry = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(v, 3)) }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, w = { name: 'clear', v: SET.clear.slice() }; let from = w.v, to = w.v, k = 1, last = 0, next = 3, flash = 0
  const push = () => { const [cloud, dark, drops, wet, fog, smoke, wind] = w.v; Object.assign(air.w, { cloud, dark, fog, smoke }); U.wet.value = wet; U.rain.value = drops; u.k.value = drops; u.wind.value = wind }
  w.set = (name, now = false) => { if (!SET[name]) return; w.name = name; flash = 0; bolt.visible = false; air.flash(0); from = w.v.slice(); to = SET[name]; k = now ? 1 : 0; last = 0; if (now) { w.v = to.slice(); push() } }
  // true — небо надо пересчитать
  w.update = (dt, eye, dir) => {
    let sky = false; if (k < 1) { k = Math.min(1, k + dt / (calm ? 0.2 : 3)); const e = k * k * (3 - 2 * k); w.v = from.map((v, i) => v + (to[i] - v) * e); push(); last += dt; if (last > 0.12 || k === 1) (last = 0), (sky = true) }
    u.eye.value.copy(eye); u.tone.value.setScalar(0.16 + 0.55 * air.day); rain.visible = w.v[2] > 0.02 && !(eye.y < -0.5 && level.roof(eye.x, eye.z, eye.y - 1.5) < 1)
    // Две короткие вспышки на удар, не чаще раза в 6 секунд; при запрете анимации вспышек нет
    if (w.v[1] > 0.6 && !calm) { next -= dt; if (next < 0) { next = 6 + Math.random() * 9; flash = 0.42; strike(eye, dir) } } if (flash > 0) flash -= dt; const f = flash > 0.3 ? 1 : flash > 0.2 ? 0.15 : flash > 0.1 ? 0.7 : 0; bolt.visible = f > 0.5; air.flash(f); return sky
  }
  w.strike = (eye, dir) => { strike(eye, dir); flash = 0.42 }
  push(); return w
}
