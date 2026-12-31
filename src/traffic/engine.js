// Модель движения для сцены: в браузере считает отдельный поток, в проверках (Node) — прямо здесь, теми же правилами.
import { buildNet, SPEED } from './net.js'
import { zones, routes } from './routes.js'
import { signals } from './signals.js'
import { sim, DT, KINDS, STRIDE, kindOf } from './sim.js'
export { KINDS, kindOf }
// Машин в час пик и доля по часам. Подобрано под TomTom за 2025 год: на крупных улицах утром 24,3 км/ч, вечером 20,2, ночью 37–38 (tools/traffic.mjs night, morning, evening).
// Середина дня — допущение: суточного графика по Чиангмаю в открытых данных не нашли
export const RUSH = 11500
const DAY = [[0, 0.12], [3, 0.06], [5, 0.1], [6, 0.3], [7, 0.65], [8, 0.75], [9, 0.65], [10, 0.45], [12, 0.5], [15, 0.5], [16, 0.75], [17, 1], [18.5, 1], [19.5, 0.7], [21, 0.45], [22, 0.3], [24, 0.12]]
export const crowdAt = (h) => { let i = 1; while (i < DAY.length - 1 && DAY[i][0] < h) i++; const [a, p] = DAY[i - 1], [b, q] = DAY[i]; return p + ((q - p) * (h - a)) / (b - a) }
// Сеть, зоны и разгон: warm секунд до момента t. Одно зерно — один и тот же результат
export function build(city, count, want, t, warm = 60) {
  let q = 77; const rnd = () => ((q = (q * 1664525 + 1013904223) >>> 0), q / 4294967296), net = buildNet(city), key = (x, z) => Math.round(x / 100) + ':' + Math.round(z / 100), shops = new Map()
  for (const s of city.signs) { const k = key(s[1] / 10, s[2] / 10); shops.set(k, (shops.get(k) || 0) + 1) }
  // Вес места: длина улицы и вывески рядом. Крупные улицы у края района — въезды в город: на них четверть всех поездок (допущение)
  const [X0, Z0, X1, Z1] = city.box, base = (e, x, z) => net.len[e] / 60 + (shops.get(key(x, z)) || 0) * 0.3, gate = (e, x, z) => net.k[e] <= 2 && Math.min(x - X0, X1 - x, z - Z0, Z1 - z) < 300, all = [0, 0]
  for (let e = 0; e < net.nE; e++) if (net.live[e] && !net.inner[e] && net.len[e] > 14) { const p = ((net.ptOff[e] + net.ptOff[e + 1]) >> 1) * 4, x = net.pts[p], z = net.pts[p + 1]; all[0] += base(e, x, z); if (gate(e, x, z)) all[1] += net.len[e] }
  const zs = zones(net, (e, x, z) => base(e, x, z) + (gate(e, x, z) ? (net.len[e] / all[1]) * all[0] * 0.33 : 0), rnd), R = routes(net, zs); R.all()
  const S = sim(net, zs, R, count, rnd); S.crowd(want, true); S.skip(t - warm); const H = heat(net, S), C = signals(net, S, R); S.st.rule = C.step; for (let i = 0; i < warm / DT; i++) S.step(DT), H.note(); S.skip(t)
  return { S, net, R, H, C }
}
// ── Скорость на улицах для карты ── Отрезки улицы между перекрёстками собираем в куски до 200 м, считая от светофора назад (отрезок длиннее 200 м остаётся целым): иначе короткий отрезок у стоп-линии красный всегда, а в длинном очередь не видна
export function heat(net, S) {
  const { nE, k, len, live, succOff, succ, turn, from, sig, feedOff, feed, one, hw, pts, ptOff } = net, part = new Int32Array(nE).fill(-1), far = new Float32Array(nE); let n = 0
  const on = (c) => turn[c] === 0 && k[from[c]] === k[succ[c]] && sig[from[c]] < 0
  const back = (e) => { const q = [e]; while (q.length) { const b = q.pop(); for (let j = feedOff[b]; j < feedOff[b + 1]; j++) { const c = feed[j], a = from[c]; if (part[a] >= 0 || !on(c)) continue; if (far[b] + len[a] > 200) (part[a] = n++), (far[a] = len[a]); else (part[a] = part[b]), (far[a] = far[b] + len[a]); q.push(a) } } }
  for (let e = 0; e < nE; e++) if (live[e] && part[e] < 0) { let last = true; for (let c = succOff[e]; c < succOff[e + 1]; c++) if (on(c)) last = false; if (last) (part[e] = n++), (far[e] = len[e]), back(e) }
  for (let e = 0; e < nE; e++) if (live[e] && part[e] < 0) (part[e] = n++), (far[e] = len[e]), back(e) // замкнутые кольца
  const way = new Float32Array(n), time = new Float32Array(n), show = Int32Array.from({ length: nE }, (_, e) => e).filter((e) => live[e] && k[e] <= 4); let at = 0
  return {
    clear() { way.fill(0); time.fill(0); at = -1e9 },
    // Раз в секунду; старое забывается за две минуты: это примерно цикл светофора
    note() { if (S.st.t - at < 1 && S.st.t >= at) return; at = S.st.t; for (let i = 0; i < n; i++) (way[i] *= 0.992), (time[i] *= 0.992); for (let i = 0; i < S.count; i++) { const e = S.edge[i]; if (e >= 0) (way[part[e]] += S.v[i]), time[part[e]]++ } },
    speed: (e) => (time[part[e]] < 2 ? NaN : way[part[e]] / time[part[e]]), part,
    // Линии крупных улиц: класс, полуширина, точки. Отдаём один раз
    lines: () => show.reduce((l, e) => { const p = []; for (let i = ptOff[e]; i < ptOff[e + 1]; i++) p.push(pts[i * 4], pts[i * 4 + 1]); l.push([k[e], one[e] ? 0 : hw[e] / 2, Float32Array.from(p)]); return l }, []),
    // 0 — свободно, 1 — медленно, 2 — пробка, 3 — давно никто не ехал; доля от скорости пустой улицы
    levels() { const o = new Uint8Array(show.length); for (let i = 0; i < show.length; i++) { const e = show[i], q = this.speed(e) / SPEED[k[e]]; o[i] = q < 0.25 ? 2 : q < 0.55 ? 1 : q >= 0.55 ? 0 : 3 } return o }
  }
}
const ON = [...Array(9)].map((_, kind) => ({ kind })), wrap = (a) => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI
// all — все места под машины; у каждой есть x, y, z, yaw, tilt. Нет в городе — y = −999
export function local(city, all, want, start) {
  const { S, net, H, C } = build(city, all.length, want, start), E = net.edges.map((e) => ({ k: e.k, kind: e.kind, hw: e.hw, len: e.len, in: e.in, out: e.out, halt: e.halt, sig: e.light, inX: e.d0[0], inZ: e.d0[1], outX: e.d1[0], outZ: e.d1[1] }))
  const read = () => { for (let i = 0; i < all.length; i++) { const c = all[i], e = S.edge[i]; c.E = e < 0 ? null : E[e]; c.s = S.s[i]; c.v = S.v[i]; c.x = S.X[i]; c.y = e < 0 ? -999 : S.Y[i]; c.z = S.Z[i]; c.yaw = S.yaw[i]; c.tilt = S.tilt[i] } }
  let roads = null; read(); return { S, net, edges: E, ready: true, crowd: (n, now) => { S.crowd(n, now); if (now || n !== want) C.clear(); want = n }, limit: () => Infinity, lamps: C.lamps, signal: C.set, watch: C.watch, report: C.report, streets: () => (roads ||= { lines: H.lines(), levels: null }, (roads.levels = H.levels()), roads), frame(dt, t, eye) { S.st.eye = [eye.x, eye.z]; S.step(dt, t); H.note(); read() } }
}
// Ускоренные часы: не назад и не дальше последнего снимка
export const tick = (was, want, limit) => Math.max(was, Math.min(want, limit))
export function remote(city, all, want, start) {
  const w = new Worker('traffic.js', { type: 'module' }), q = [], me = { ready: false, crowd(n, now) { next = { want: n, now: now || next?.now } }, frame, get settled() { return me.failed || (me.ready && !next && !asked && q.length > 1) } }; let next = null, asked = false, map = null, askedAt = -9, drawn = false, last = start, spot = null, rate = 1, seen = null, told = null
  const { roads, signs, furn, box } = city; w.postMessage({ city: { box, roads, signs, furn: { traffic_signals: furn.traffic_signals } }, count: all.length, want, t: start })
  w.onerror = (e) => { console.error('поток движения:', e.message || e.type); w.terminate(); me.failed = true }
  w.onmessage = ({ data: d }) => { if (d.ready) { me.ready = true; return } if (d.report) { told = d.report; return } if (d.levels) { map = { lines: d.lines || map.lines, levels: d.levels }; return } asked = false; q.push(d); if (!seen) seen = d.lamps }
  // Рисуем момент t между двумя снимками модели
  function frame(dt, t, eye, fast = 1) {
    if (!me.ready || me.failed) return; rate = fast; last = t; spot = [eye.x, eye.z]; while (q.length > 2 && q[1].t <= t) drop()
    if (q.length > 1 && q[1].t - q[0].t > 2) drop() // часы переставлены: между такими снимками не едем, ждём следующий
    if (!asked && q.length < 4 && (q.length < 2 || q.at(-1).t < t + 0.12 * rate)) send(t)
    if (q.length < 2) return; const A = q[0].cars, B = q[1].cars, k = Math.max(0, Math.min(1, (t - q[0].t) / (q[1].t - q[0].t || 1))), hop = Math.max(14, 25 * (q[1].t - q[0].t)) ** 2; seen = (k < 1 ? q[0] : q[1]).lamps
    for (let i = 0, j = 0; i < all.length; i++, j += STRIDE) {
      const c = all[i]; if (B[j + 1] < -900) { c.y = -999; continue } const dx = B[j] - A[j], dz = B[j + 2] - A[j + 2], n = A[j + 1] < -900 || dx * dx + dz * dz > hop ? 1 : k // появилась или переставлена — сразу на место
      c.x = A[j] + dx * n; c.y = n === 1 ? B[j + 1] : A[j + 1] + (B[j + 1] - A[j + 1]) * n; c.z = A[j + 2] + dz * n; c.yaw = A[j + 3] + wrap(B[j + 3] - A[j + 3]) * n; c.tilt = A[j + 4] + (B[j + 4] - A[j + 4]) * n; c.E = ON[B[j + 5]]
    }
  }
  const drop = () => { const o = q.shift().cars; w.postMessage({ cars: o }, [o.buffer]) }
  // Снимков всего четыре: пока все у нас, просить нечего — ответа не будет. Час переставили — прежние снимки не нужны, возвращаем
  const send = (t) => { if (next?.now) while (q.length) drop(); asked = true; w.postMessage({ t, eye: spot, rate, ...next }); next = null }
  // Дальше последнего снимка ускоренным часам идти нельзя: иначе машины прыгали бы
  me.limit = () => (q.length > 1 ? q.at(-1).t : -Infinity)
  me.lamps = () => seen || []; me.report = () => told; me.signal = (g, cmd) => w.postMessage({ signal: g, cmd }); me.watch = (g) => { told = null; w.postMessage({ watch: g }) }
  // Скорости улиц: карта спрашивает каждый кадр, поток — не чаще раза в две секунды. Линии приходят с первым ответом
  // Пока карта открыта, сцена стоит и frame не зовут: новый час, выбранный перед самым открытием, отдаём потоку отсюда
  me.streets = () => {
    if (!me.ready || me.failed) return map; const now = performance.now()
    if (next && !asked) { while (q.length > 2) drop(); send(last); askedAt = -9e9 }
    if (now - askedAt > 2000) { askedAt = now; w.postMessage({ streets: drawn ? 1 : 2 }); drawn = true } return map
  }
  return me
}
