// Сеть для модели движения: направленные рёбра, ряды, пути через узлы и кто кому уступает. Без графики, работает в Node и в потоке.
// Координаты в метрах: x — восток, z — юг. Движение левостороннее, ряд 0 — у левого тротуара
import { plain, armsOf, junctions, armKey, HALT } from '../junctions.js'
export const SPEED = [16.7, 15.3, 13.9, 11.1, 8.3, 7] // м/с по классу улицы; настоящих ограничений в карте почти нет, это допущение
const K = (x, z) => x + ',' + z
const TURN = 3.1 // метров от конца тупика до точки разворота; столько же держит свободным tools/clear.mjs
const csr = (lists) => { const off = new Int32Array(lists.length + 1); lists.forEach((l, i) => { off[i + 1] = off[i] + l.length }); return [off, Int32Array.from(lists.flat())] }
export function buildNet(city) {
  const P = plain(city.roads), X = junctions(P, city.furn.traffic_signals), arms = X.arms ? armsOf(P) : null, ids = new Map(), id = (k) => ids.get(k) ?? (ids.set(k, ids.size), ids.size - 1), E = [], phases = [], phaseId = new Map()
  // Пешеходный переход режет улицу так же, как перекрёсток
  const cuts = new Map(arms); for (const w of X.walks) for (const n of w.nodes) cuts.set(n, 9)
  const phase = (p) => { if (!p) return -1; const k = `${p.cycle}|${p.shift}|${p.at}|${p.len}`; if (!phaseId.has(k)) phaseId.set(k, phases.push({ cycle: p.cycle, shift: p.shift, at: p.at, len: p.len }) - 1); return phaseId.get(k) }
  for (const [k, wd, kind, , pd, one, n0, yd, W0, nf] of city.roads) {
    if (k > 5) continue
    const np = pd.length >> 1, n = n0 || 1
    const add = (rev, i0, i1) => {
      const at = (i) => (rev ? i1 - i : i0 + i), m = i1 - i0 + 1, key = (i) => K(pd[at(i) * 2], pd[at(i) * 2 + 1]), pts = [], wide = []; let len = 0
      for (let i = 0; i < m; i++) { const x = pd[at(i) * 2] / 10, z = pd[at(i) * 2 + 1] / 10; if (i) len += Math.hypot(x - pts[(i - 1) * 4], z - pts[(i - 1) * 4 + 1]); pts.push(x, z, yd ? yd[at(i)] / 10 : 0, len); wide.push((W0 ? W0[at(i)] : wd) / 20) }
      const A = X.stop.get(armKey(key(0), key(1))), B = X.stop.get(armKey(key(m - 1), key(m - 2))), a = pts.length - 8, dir = (i) => { const x = pts[i + 4] - pts[i], z = pts[i + 5] - pts[i + 1], l = Math.hypot(x, z) || 1; return [x / l, z / l] }
      len = Math.max(0.5, len)
      E.push({ kind, a: id(key(0)), b: id(key(m - 1)), k, len, hw: wd / 20, one: !!one, n, L: Math.min(4, one ? n : nf ? Math.max(1, rev ? n - nf : nf) : Math.max(1, n >> 1)), in: Math.min(A?.edge || 0, len * 0.45), out: Math.min(B?.edge || 0, len * 0.45), halt: Math.min(len * 0.6, B?.phase ? (B.halt ?? (B.edge || 0) + HALT) : (B?.edge || 0) + 1), sig: phase(B?.phase), light: B?.phase || null, wide, d0: dir(0), d1: dir(a), pts })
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
  const [succOff, succ] = csr(ways.map((l, i) => (live[i] ? l.filter((q) => live[q]) : []))), nC = succ.length, from = new Int32Array(nC), turn = new Int8Array(nC)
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
    const a = E[i], b = E[succ[c]], dot = a.d1[0] * b.d0[0] + a.d1[1] * b.d0[1], cr = a.d1[0] * b.d0[1] - a.d1[1] * b.d0[0]; from[c] = i
    turn[c] = away.has(i + ':' + succ[c]) || succOff[i + 1] - succOff[i] < 2 || dot > 0.8 ? 0 : cr < 0 ? -1 : 1
    const p = end(a, 1), q = end(b, 0), r = []; const l = a.pts.length, mx = [a.pts[l - 4], a.pts[l - 3]]; for (let t = 0; t <= 5; t++) { const u = t / 5, v = 1 - u; r.push(v * v * p[0] + 2 * u * v * mx[0] + u * u * q[0], v * v * p[1] + 2 * u * v * mx[1] + u * u * q[1]) } path[c] = r
  }
  const cross = (a, b) => { const o = (x0, z0, x1, z1, x, z) => (x1 - x0) * (z - z0) - (z1 - z0) * (x - x0); for (let i = 0; i < 10; i += 2) for (let j = 0; j < 10; j += 2) if (o(a[i], a[i + 1], a[i + 2], a[i + 3], b[j], b[j + 1]) * o(a[i], a[i + 1], a[i + 2], a[i + 3], b[j + 2], b[j + 3]) < 0 && o(b[j], b[j + 1], b[j + 2], b[j + 3], a[i], a[i + 1]) * o(b[j], b[j + 1], b[j + 2], b[j + 3], a[i + 2], a[i + 3]) < 0) return true; return false }
  // hit — с кем нельзя быть внутри одновременно; give — из них те, кого пропускаем
  const hits = Array.from({ length: nC }, () => []), give = Array.from({ length: nC }, () => [])
  for (const l of ins) {
    const cs = l.flatMap((e) => { const o = []; for (let c = succOff[e]; c < succOff[e + 1]; c++) o.push(c); return o })
    for (const a of cs) for (const b of cs) {
      const A = E[from[a]], B = E[from[b]]; if (A === B || (succ[a] !== succ[b] && !cross(path[a], path[b]))) continue; hits[a].push(b)
      const facing = A.d1[0] * B.d1[0] + A.d1[1] * B.d1[1] < -0.7, side = A.d1[0] * B.d1[1] - A.d1[1] * B.d1[0]
      // Главная улица шире классом; встречному уступает правый поворот; на равных пропускаем того, кто слева (закон сверить на этапе 3)
      if (ring[from[a]] !== ring[from[b]] ? ring[from[b]] : A.k !== B.k ? A.k > B.k : facing ? turn[a] > turn[b] : side > 0) give[a].push(b)
    }
  }
  const [hitOff, hit] = csr(hits), [giveOff, gives] = csr(give), num = (k, T = Float32Array) => T.from(E, (e) => e[k]), rowOff = new Int32Array(E.length + 1); E.forEach((e, i) => { rowOff[i + 1] = rowOff[i] + e.L * 2 })
  const ptOff = new Int32Array(E.length + 1); E.forEach((e, i) => { ptOff[i + 1] = ptOff[i] + e.pts.length / 4 }); const pts = new Float32Array(ptOff[E.length] * 4); const wide = new Float32Array(ptOff[E.length]); E.forEach((e, i) => { pts.set(e.pts, ptOff[i] * 4); wide.set(e.wide, ptOff[i]) })
  return { edges: E, pay: Float32Array.from(succ, (q, c) => away.get(from[c] + ':' + q) || 0), kind: num('kind', Uint8Array), nE: E.length, tail: num('tail'), wide, nN, nC, len: num('len'), hw: num('hw'), k: num('k', Uint8Array), L: num('L', Uint8Array), n: num('n', Uint8Array), one: Uint8Array.from(E, (e) => +e.one), in: num('in'), out: num('out'), halt: num('halt'), sig: num('sig', Int16Array), a: num('a', Int32Array), b: num('b', Int32Array), live, inner, ring, succOff, succ, from, turn, hitOff, hit, giveOff, give: gives, rowOff, ptOff, pts, phases }
}
