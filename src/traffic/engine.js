// Модель движения для сцены: в браузере считает отдельный поток, в проверках (Node) — прямо здесь, теми же правилами.
import { buildNet } from './net.js'
import { zones, routes } from './routes.js'
import { sim, DT, KINDS, STRIDE, kindOf } from './sim.js'
export { KINDS, kindOf }
// Сколько машин в городе по часам, доля от часа пик. Допущение: настоящего суточного графика по Чиангмаю в открытых данных не нашли
const DAY = [[0, 0.14], [3, 0.07], [5, 0.12], [6, 0.35], [7, 0.8], [8, 1], [9, 0.75], [10, 0.5], [12, 0.55], [15, 0.55], [16, 0.8], [17, 1], [18.5, 1], [19.5, 0.75], [21, 0.5], [22, 0.35], [24, 0.14]]
export const crowdAt = (h) => { let i = 1; while (i < DAY.length - 1 && DAY[i][0] < h) i++; const [a, p] = DAY[i - 1], [b, q] = DAY[i]; return p + ((q - p) * (h - a)) / (b - a) }
// Сеть, зоны и разгон: warm секунд до момента t. Одно зерно — один и тот же результат
export function build(city, count, want, t, warm = 60) {
  let q = 77; const rnd = () => ((q = (q * 1664525 + 1013904223) >>> 0), q / 4294967296), net = buildNet(city), key = (x, z) => Math.round(x / 100) + ':' + Math.round(z / 100), shops = new Map()
  for (const s of city.signs) { const k = key(s[1] / 10, s[2] / 10); shops.set(k, (shops.get(k) || 0) + 1) }
  // Вес места: длина улицы и вывески рядом. Крупные улицы у края района — въезды в город: на них четверть всех поездок (допущение)
  const [X0, Z0, X1, Z1] = city.box, base = (e, x, z) => net.len[e] / 60 + (shops.get(key(x, z)) || 0) * 0.3, gate = (e, x, z) => net.k[e] <= 2 && Math.min(x - X0, X1 - x, z - Z0, Z1 - z) < 300, all = [0, 0]
  for (let e = 0; e < net.nE; e++) if (net.live[e] && !net.inner[e] && net.len[e] > 14) { const p = ((net.ptOff[e] + net.ptOff[e + 1]) >> 1) * 4, x = net.pts[p], z = net.pts[p + 1]; all[0] += base(e, x, z); if (gate(e, x, z)) all[1] += net.len[e] }
  const zs = zones(net, (e, x, z) => base(e, x, z) + (gate(e, x, z) ? (net.len[e] / all[1]) * all[0] * 0.33 : 0), rnd), R = routes(net, zs); R.all()
  const S = sim(net, zs, R, count, rnd); S.crowd(want, true); S.skip(t - warm); for (let i = 0; i < warm / DT; i++) S.step(DT); S.skip(t)
  return { S, net, R }
}
const ON = [...Array(9)].map((_, kind) => ({ kind })), wrap = (a) => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI
// all — все места под машины; у каждой есть x, y, z, yaw, tilt. Нет в городе — y = −999
export function local(city, all, want, start) {
  const { S, net } = build(city, all.length, want, start), E = net.edges.map((e) => ({ k: e.k, kind: e.kind, hw: e.hw, len: e.len, in: e.in, out: e.out, halt: e.halt, sig: e.light, inX: e.d0[0], inZ: e.d0[1], outX: e.d1[0], outZ: e.d1[1] }))
  const read = () => { for (let i = 0; i < all.length; i++) { const c = all[i], e = S.edge[i]; c.E = e < 0 ? null : E[e]; c.s = S.s[i]; c.v = S.v[i]; c.x = S.X[i]; c.y = e < 0 ? -999 : S.Y[i]; c.z = S.Z[i]; c.yaw = S.yaw[i]; c.tilt = S.tilt[i] } }
  read(); return { S, net, edges: E, ready: true, crowd: S.crowd, frame(dt, t, eye) { S.st.eye = [eye.x, eye.z]; S.step(dt, t); read() } }
}
export function remote(city, all, want, start) {
  const w = new Worker('traffic.js', { type: 'module' }), q = [], me = { ready: false, crowd(n, now) { next = { want: n, now: now || next?.now } }, frame, get settled() { return me.failed || (me.ready && !next && !asked && q.length > 1) } }; let next = null, asked = false
  const { roads, signs, furn, box } = city; w.postMessage({ city: { box, roads, signs, furn: { traffic_signals: furn.traffic_signals } }, count: all.length, want, t: start })
  w.onerror = (e) => { console.error('поток движения:', e.message || e.type); w.terminate(); me.failed = true }
  w.onmessage = ({ data: d }) => { if (d.ready) { me.ready = true; return } asked = false; q.push(d) }
  // Рисуем момент t между двумя снимками модели
  function frame(dt, t, eye) {
    if (!me.ready || me.failed) return; while (q.length > 2 && q[1].t <= t) drop()
    if (q.length > 1 && q[1].t - q[0].t > 2) drop() // часы переставлены: между такими снимками не едем, ждём следующий
    if (!asked && (q.length < 2 || q.at(-1).t < t + 0.12)) { asked = true; w.postMessage({ t, eye: [eye.x, eye.z], ...next }); next = null }
    if (q.length < 2) return; const A = q[0].cars, B = q[1].cars, k = Math.max(0, Math.min(1, (t - q[0].t) / (q[1].t - q[0].t || 1)))
    for (let i = 0, j = 0; i < all.length; i++, j += STRIDE) {
      const c = all[i]; if (B[j + 1] < -900) { c.y = -999; continue } const dx = B[j] - A[j], dz = B[j + 2] - A[j + 2], n = A[j + 1] < -900 || dx * dx + dz * dz > 196 ? 1 : k // появилась или переставлена — сразу на место
      c.x = A[j] + dx * n; c.y = n === 1 ? B[j + 1] : A[j + 1] + (B[j + 1] - A[j + 1]) * n; c.z = A[j + 2] + dz * n; c.yaw = A[j + 3] + wrap(B[j + 3] - A[j + 3]) * n; c.tilt = A[j + 4] + (B[j + 4] - A[j + 4]) * n; c.E = ON[B[j + 5]]
    }
  }
  const drop = () => { const o = q.shift().cars; w.postMessage({ cars: o }, [o.buffer]) }
  return me
}
