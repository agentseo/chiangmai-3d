// Сеть для модели движения: направленные рёбра, ряды, пути через узлы и кто кому уступает. Без графики, работает в Node и в потоке.
// Координаты в метрах: x — восток, z — юг. Движение левостороннее, ряд 0 — у левого тротуара
import { plain, armsOf, junctions, armKey, bendOf, HALT } from '../junctions.js'
export const SPEED = [16.7, 15.3, 13.9, 11.1, 8.3, 7] // м/с по классу улицы; настоящих ограничений в карте почти нет, это допущение
const K = (x, z) => x + ',' + z
const TURN = 3.1 // метров от конца тупика до точки разворота; столько же держит свободным tools/clear.mjs
const csr = (lists) => { const off = new Int32Array(lists.length + 1); lists.forEach((l, i) => { off[i + 1] = off[i] + l.length }); return [off, Int32Array.from(lists.flat())] }
// Место поперёк улицы: номер ряда (дробный у байков между рядами) → доля полуширины влево от оси
export const across = (n, one, q) => (n < 2 && !one ? 0.4 - 0.6 * q : 1 - (2 * q + 1) / n) * 0.96
// Байки между рядами. Сколько таких проездов на улице и где они: на многорядной — посередине между своими рядами, на однорядной — слева, у обочины.
// Кузов машины 0,9 м в сторону от оси ряда, байк с локтями 0,37, просвет 0,05. Не помещается — проезда нет
const CAR = 0.93, BIKE = 0.37
export const gaps = (L, n, one, W) => (L > 1 ? ((2 * W * 0.96) / n >= 2 * (CAR + BIKE) ? L - 1 : 0) : across(n, one, 0) * W + CAR + 2 * BIKE + 0.06 <= W ? 1 : 0)
// Номер ряда (дробный) для проезда f; у обочины он отрицательный
export const between = (L, n, one, W, f) => { if (L > 1) return f + 0.5; const w = (across(n, one, 0) + (CAR + BIKE + 0.05) / W) / 0.96; return n < 2 && !one ? (0.4 - w) / 0.6 : ((1 - w) * n - 1) / 2 }
// Ряд на следующей улице: m рядов здесь, n там, g — проездов там. Нет проезда — байк встаёт в обычный ряд
export const rowTo = (m, n, g, turn, r) => { const f = r >= m, q = f ? r - m : r, o = turn < 0 ? 0 : turn > 0 ? n - 1 : Math.min(q, n - 1); return f && g ? n + Math.min(o, g - 1) : o }
// Точка улицы: at метров от начала, side — доля полуширины влево от хода. o: x, z, ход, высота, уклон
// Замыкание, а не поля сети: вызывается по три раза на машину за шаг
export const pointer = (ptOff, pts, wide) => (e, at, side, o) => {
  let p = ptOff[e]; const z = ptOff[e + 1] - 2; while (p < z && pts[p * 4 + 7] < at) p++
  const a = p * 4, l = pts[a + 7] - pts[a + 3] || 1, k = (at - pts[a + 3]) / l, dx = (pts[a + 4] - pts[a]) / l, dz = (pts[a + 5] - pts[a + 1]) / l, w = side * (wide[p] + (wide[p + 1] - wide[p]) * Math.max(0, Math.min(1, k)))
  o[0] = pts[a] + dx * l * k + dz * w; o[1] = pts[a + 1] + dz * l * k - dx * w; o[2] = dx; o[3] = dz; o[4] = pts[a + 2] + (pts[a + 6] - pts[a + 2]) * k; o[5] = (pts[a + 6] - pts[a + 2]) / l
}
// Средняя точка дуги через узел: касается обеих улиц. По этой дуге машина и рисуется (sim.js), и считается просвет
export function knee(A, B, o) {
  const D = A[2] * B[3] - A[3] * B[2], ex = B[0] - A[0], ez = B[1] - A[1]; o[0] = (A[0] + B[0]) / 2; o[1] = (A[1] + B[1]) / 2
  if (Math.abs(D) > 0.17) { const u = (ex * B[3] - ez * B[2]) / D, m = (ex * A[3] - ez * A[2]) / D; if (u > 0 && m < 0 && u < 60) (o[0] = A[0] + A[2] * u), (o[1] = A[1] + A[3] * u) }
}
export function buildNet(city) {
  const P = plain(city.roads), X = junctions(P, city.furn.traffic_signals), arms = X.arms ? armsOf(P) : null, ids = new Map(), id = (k) => ids.get(k) ?? (ids.set(k, ids.size), ids.size - 1), E = [], phases = [], phaseId = new Map()
  // Пешеходный переход режет улицу так же, как перекрёсток
  const cuts = new Map(arms); for (const w of X.walks) for (const n of w.nodes) cuts.set(n, 9)
  const phase = (p) => { if (!p) return -1; const k = `${p.group}|${p.cycle}|${p.shift}|${p.at}|${p.len}`; if (!phaseId.has(k)) phaseId.set(k, phases.push({ group: p.group, i: p.i, cycle: p.cycle, shift: p.shift, at: p.at, len: p.len }) - 1); return phaseId.get(k) }
  for (const [k, wd, kind, , pd, one, n0, yd, W0, nf] of city.roads) {
    if (k > 5) continue
    const np = pd.length >> 1, n = n0 || 1
    const add = (rev, i0, i1) => {
      const at = (i) => (rev ? i1 - i : i0 + i), m = i1 - i0 + 1, key = (i) => K(pd[at(i) * 2], pd[at(i) * 2 + 1]), pts = [], wide = []; let len = 0
      for (let i = 0; i < m; i++) { const x = pd[at(i) * 2] / 10, z = pd[at(i) * 2 + 1] / 10; if (i) len += Math.hypot(x - pts[(i - 1) * 4], z - pts[(i - 1) * 4 + 1]); pts.push(x, z, yd ? yd[at(i)] / 10 : 0, len); wide.push((W0 ? W0[at(i)] : wd) / 20) }
      const A = X.stop.get(armKey(key(0), key(1))), B = X.stop.get(armKey(key(m - 1), key(m - 2))), a = pts.length - 8, dir = (i) => { const x = pts[i + 4] - pts[i], z = pts[i + 5] - pts[i + 1], l = Math.hypot(x, z) || 1; return [x / l, z / l] }
      len = Math.max(0.5, len)
      E.push({ kind, a: id(key(0)), b: id(key(m - 1)), k, len, hw: wd / 20, one: !!one, n, L: Math.min(4, one ? n : nf ? Math.max(1, rev ? n - nf : nf) : Math.max(1, n >> 1)), in: Math.min(A?.edge || 0, len * 0.45), out: Math.min(B?.edge || 0, len * 0.45), halt: Math.min(len * 0.6, B?.phase ? (B.halt ?? (B.edge || 0) + HALT) : (B?.edge || 0) + 1), sig: phase(B?.phase), light: B?.phase || null, arm: armKey(key(m - 1), key(m - 2)), mate: B?.mate || null, wide, d0: dir(0), d1: dir(a), pts })
    }
    let from = 0; for (let i = 1; i < np; i++) { if (i < np - 1 && (cuts.get(K(pd[i * 2], pd[i * 2 + 1])) || 0) <= 2) continue; if (one >= 0) add(false, from, i); if (one <= 0) add(true, from, i); from = i }
  }
  // Куда можно ехать дальше. Разворот — только в тупике
  const nN = ids.size, outs = Array.from({ length: nN }, () => []), ins = Array.from({ length: nN }, () => []); E.forEach((e, i) => { outs[e.a].push(i); ins[e.b].push(i) })
  const ways = E.map((e) => { const all = outs[e.b], o = all.filter((q) => E[q].b !== e.a); return o.length ? o : all })
  // Край района: где дорога обрывается, одна машина уезжает из города, а другая въезжает по ближайшей. Без этого односторонние половины шоссе никуда не ведут
  const [X0, Z0, X1, Z1] = city.box, edgeOf = (x, z) => Math.min(x - X0, X1 - x, z - Z0, Z1 - z) < 60, last = (e) => e.pts.slice(-4), leaves = [], enters = [], away = new Map()
  E.forEach((e, i) => { const q = last(e); if (!outs[e.b].length && edgeOf(q[0], q[1])) leaves.push(i); if (!ins[e.a].length && edgeOf(e.pts[0], e.pts[1])) enters.push(i) })
  { const d = (i, j) => { const q = last(E[i]); return Math.hypot(q[0] - E[j].pts[0], q[1] - E[j].pts[1]) }, link = (i, j) => { if (!ways[i].includes(j)) ways[i].push(j), away.set(i + ':' + j, 40 + d(i, j) / 8) }; if (leaves.length && enters.length) { for (const i of leaves) link(i, enters.reduce((a, b) => (d(i, b) < d(i, a) ? b : a))); for (const j of enters) link(leaves.reduce((a, b) => (d(b, j) < d(a, j) ? b : a)), j) } }
  // Тупик: разворот за TURN метров до конца
  E.forEach((e) => { e.tail = !outs[e.b].length || outs[e.b].some((q) => E[q].b !== e.a) ? 0 : Math.min(e.len / 2, TURN) })
  // Оставляем только улицы, между которыми есть проезд в обе стороны: иначе у края карты машины копились бы навсегда
  const back = E.map(() => []); ways.forEach((l, i) => l.forEach((q) => back[q].push(i)))
  const reach = (next, s) => { const seen = new Uint8Array(E.length), q = [s]; seen[s] = 1; while (q.length) for (const n of next[q.pop()]) if (!seen[n]) (seen[n] = 1), q.push(n); return seen }
  let seed = 0; E.forEach((e, i) => { if (e.k <= 2 && e.len > E[seed].len && ways[i].length > 1) seed = i }); const f = reach(ways, seed), g = reach(back, seed), live = Uint8Array.from(E, (_, i) => f[i] & g[i])
  const [succOff, succ] = csr(ways.map((l, i) => (live[i] ? l.filter((q) => live[q]) : []))), nC = succ.length, from = new Int32Array(nC), turn = new Int8Array(nC), bend = new Int8Array(nC)
  // Узлы одного большого перекрёстка: по коротким перемычкам внутри нельзя останавливаться
  const group = new Int32Array(nN).fill(-1); X.groups.forEach((q, i) => { for (const a of q.arms) if (ids.has(a.node)) group[ids.get(a.node)] = i })
  const inner = Uint8Array.from(E, (e) => (group[e.a] >= 0 && group[e.a] === group[e.b] ? 1 : 0))
  // Кольцо: короткие односторонние куски, по которым можно вернуться туда же. Внутри не останавливаются, въезжающий уступает
  const ring = new Uint8Array(E.length)
  E.forEach((e, i) => { if (!e.one || e.len > 60 || ring[i]) return; const seen = new Map([[i, -1]]), q = [[i, e.len]]; while (q.length) { const [j, w] = q.shift(); for (const n of ways[j]) { if (n === i) { for (let v = j; v >= 0; v = seen.get(v)) ring[v] = 1; return } if (E[n].one && !seen.has(n) && w + E[n].len < 160) seen.set(n, j), q.push([n, w + E[n].len]) } } })
  E.forEach((e, i) => { if (ring[i] && !e.light) inner[i] = 1; else ring[i] = 0 })
  // И там, где между двумя узлами машина не помещается: встав, она перекрыла бы оба
  E.forEach((e, i) => { if (!e.light && !e.tail && e.len - e.in - e.out < 5.5) inner[i] = 1 })
  // Путь через узел: от стоп-линии к началу следующей улицы, по своей стороне
  const path = new Array(nC), left = (d, o) => [d[1] * o, -d[0] * o], end = (e, t) => { const p = e.pts, l = p.length, a = t ? l - 4 : 0, d = t ? e.d1 : e.d0, s = t ? -Math.max(2, e.out) : Math.max(2, e.in), o = left(d, e.one ? 0 : e.hw / 2); return [p[a] + d[0] * s + o[0], p[a + 1] + d[1] * s + o[1]] }
  for (let i = 0; i < E.length; i++) for (let c = succOff[i]; c < succOff[i + 1]; c++) {
    const a = E[i], b = E[succ[c]], dot = a.d1[0] * b.d0[0] + a.d1[1] * b.d0[1], cr = a.d1[0] * b.d0[1] - a.d1[1] * b.d0[0]; from[c] = i; bend[c] = bendOf(dot, cr)
    turn[c] = away.has(i + ':' + succ[c]) || succOff[i + 1] - succOff[i] < 2 || dot > 0.8 ? 0 : cr < 0 ? -1 : 1
    const p = end(a, 1), q = end(b, 0), r = []; const l = a.pts.length, mx = [a.pts[l - 4], a.pts[l - 3]]; for (let t = 0; t <= 5; t++) { const u = t / 5, v = 1 - u; r.push(v * v * p[0] + 2 * u * v * mx[0] + u * u * q[0], v * v * p[1] + 2 * u * v * mx[1] + u * u * q[1]) } path[c] = r
  }
  const cross = (a, b) => { const o = (x0, z0, x1, z1, x, z) => (x1 - x0) * (z - z0) - (z1 - z0) * (x - x0); for (let i = 0; i < 10; i += 2) for (let j = 0; j < 10; j += 2) if (o(a[i], a[i + 1], a[i + 2], a[i + 3], b[j], b[j + 1]) * o(a[i], a[i + 1], a[i + 2], a[i + 3], b[j + 2], b[j + 3]) < 0 && o(b[j], b[j + 1], b[j + 2], b[j + 3], a[i], a[i + 1]) * o(b[j], b[j + 1], b[j + 2], b[j + 3], a[i + 2], a[i + 3]) < 0) return true; return false }
  const ptOff = new Int32Array(E.length + 1); E.forEach((e, i) => { ptOff[i + 1] = ptOff[i] + e.pts.length / 4 }); const pts = new Float32Array(ptOff[E.length] * 4); const wide = new Float32Array(ptOff[E.length]); E.forEach((e) => { e.W = Math.min(...e.wide); e.gaps = gaps(e.L, e.n, e.one, e.W) }); const latOf = (e, r) => (r >= e.L ? between(e.L, e.n, e.one, e.W, r - e.L) : r); E.forEach((e, i) => { pts.set(e.pts, ptOff[i] * 4); wide.set(e.wide, ptOff[i]) })
  // Дуги, по которым через узел едут на самом деле: каждый ряд, которым сюда попадают, и байки между рядами
  const point = pointer(ptOff, pts, wide), NP = 24, P0 = new Float64Array(6), Q0 = new Float64Array(6), M0 = new Float64Array(2), arcs = (c) => { const e = from[c], g = succ[c], A = E[e], B = E[g], l = []; for (let r = 0; r < A.L + A.gaps; r++) { const m = r < A.L ? A.L : A.gaps, q = r < A.L ? r : r - A.L; if ((turn[c] < 0 && q) || (turn[c] > 0 && q < m - 1)) continue; const o = rowTo(A.L, B.L, B.gaps, turn[c], r); { point(e, A.len - A.out, across(A.n, A.one, latOf(A, r)), P0); point(g, B.in, across(B.n, B.one, latOf(B, o)), Q0); knee(P0, Q0, M0); for (let i = 0; i <= NP; i++) { const k = i / NP, h = 1 - k; l.push([h * h * P0[0] + 2 * h * k * M0[0] + k * k * Q0[0], h * h * P0[1] + 2 * h * k * M0[1] + k * k * Q0[1], k]) } } } return l }
  // Где пути ближе near: последняя доля дуги a и первая доля дуги b; −1 — не сближаются
  const close = (a, b, near) => { let out = -1, into = 2; for (const p of arcs(a)) for (const q of arcs(b)) if (Math.hypot(p[0] - q[0], p[1] - q[1]) < near) { if (p[2] > out) out = p[2]; if (q[2] < into) into = q[2] } return out < 0 ? null : [out, into] }
  // Мягкая пара у светофора, где встречные едут вместе: 1 — еду прямо или налево, мне уступают; 3 — обычная бронь, но не бросаюсь перед носом у того, кто подъезжает на ходу; 2 — поворачиваю направо и уступаю, тогда clear — где мой хвост ушёл с чужого пути, enter — где встречный на него входит (метры от конца своей улицы)
  const soft = Array.from({ length: nC }, () => []), clear = Array.from({ length: nC }, () => []), enter = Array.from({ length: nC }, () => []), add = (a, b, k = 0, x = 0, y = 0) => { hits[a].push(b); soft[a].push(k); clear[a].push(x); enter[a].push(y) }, spot = (c, k) => k * (E[from[c]].out + E[succ[c]].in) - E[from[c]].out
  const facingPair = (a, b) => {
    const R = bend[a] > 0, Q = bend[b] > 0
    if (R && Q) return void (close(a, b, 3) && add(a, b))
    if (succ[a] === succ[b]) { const w = close(a, b, 3); return void ((w || E[succ[a]].L < 2) && (R ? add(a, b, 3, spot(a, 1), spot(b, w ? w[1] : 0)) : add(a, b))) } // в один ряд — кто первый занял
    if (!R && !Q) return void (close(a, b, 1.5) && add(a, b))
    const w = R ? close(a, b, 2.6) : close(b, a, 2.6); if (w) R ? add(a, b, 2, spot(a, w[0]), spot(b, w[1])) : add(a, b, 1)
  }
  // hit — с кем нельзя быть внутри одновременно; give — из них те, кого пропускаем
  const hits = Array.from({ length: nC }, () => []), give = Array.from({ length: nC }, () => [])
  for (const l of ins) {
    const cs = l.flatMap((e) => { const o = []; for (let c = succOff[e]; c < succOff[e + 1]; c++) o.push(c); return o })
    for (const a of cs) for (const b of cs) {
      const A = E[from[a]], B = E[from[b]]; if (A !== B && A.mate && A.mate === B.arm) { facingPair(a, b); continue } if (A === B || (succ[a] !== succ[b] && !cross(path[a], path[b]))) continue; add(a, b)
      const facing = A.d1[0] * B.d1[0] + A.d1[1] * B.d1[1] < -0.7, side = A.d1[0] * B.d1[1] - A.d1[1] * B.d1[0]
      // Главная улица шире классом; встречному уступает правый поворот; на равных пропускаем того, кто слева (закон сверить на этапе 3)
      if (ring[from[a]] !== ring[from[b]] ? ring[from[b]] : A.k !== B.k ? A.k > B.k : facing ? turn[a] > turn[b] : side > 0) give[a].push(b)
    }
  }
  const [hitOff, hit] = csr(hits), [giveOff, gives] = csr(give), num = (k, T = Float32Array) => T.from(E, (e) => e[k]), rowOff = new Int32Array(E.length + 1); E.forEach((e, i) => { rowOff[i + 1] = rowOff[i] + e.L * 2 })
  const into = E.map(() => []); succ.forEach((e, c) => into[e].push(c)); const [feedOff, feed] = csr(into)
  return { edges: E, pay: Float32Array.from(succ, (q, c) => away.get(from[c] + ':' + q) || 0), kind: num('kind', Uint8Array), nE: E.length, tail: num('tail'), wide, W: num('W'), gaps: num('gaps', Uint8Array), nN, nC, len: num('len'), hw: num('hw'), k: num('k', Uint8Array), L: num('L', Uint8Array), n: num('n', Uint8Array), one: Uint8Array.from(E, (e) => +e.one), in: num('in'), out: num('out'), halt: num('halt'), sig: num('sig', Int16Array), a: num('a', Int32Array), b: num('b', Int32Array), live, inner, ring, succOff, succ, from, turn, bend, feedOff, feed, soft: Uint8Array.from(soft.flat()), clear: Float32Array.from(clear.flat()), enter: Float32Array.from(enter.flat()), hitOff, hit, giveOff, give: gives, rowOff, ptOff, pts, phases }
}
