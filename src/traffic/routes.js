// Зоны и быстрейшие пути. Для каждой зоны — таблица «с этой улицы дальше сюда», поэтому машине свой поиск не нужен.
// Таблицы обновляются по текущему времени проезда понемногу: budget рёбер за шаг
import { SPEED } from './net.js'
export const ZONES = 150
export function zones(net, weight, rnd, want = ZONES) {
  // Клетки, поделённые пополам там, где людно: зоны выходят примерно равного веса
  const all = []; for (let e = 0; e < net.nE; e++) if (net.live[e] && !net.inner[e] && net.len[e] > 14) { const p = (net.ptOff[e] + net.ptOff[e + 1]) >> 1; all.push([e, net.pts[p * 4], net.pts[p * 4 + 1], weight(e, net.pts[p * 4], net.pts[p * 4 + 1])]) }
  const sum = (l) => l.reduce((s, q) => s + q[3], 0); let parts = [[all, sum(all)]]
  while (parts.length < want) {
    let i = 0; parts.forEach((q, j) => { if (q[1] > parts[i][1] && q[0].length > 7) i = j }); const l = parts[i][0], ax = Math.max(...l.map((q) => q[1])) - Math.min(...l.map((q) => q[1])) > Math.max(...l.map((q) => q[2])) - Math.min(...l.map((q) => q[2])) ? 1 : 2
    l.sort((p, q) => p[ax] - q[ax]); let s = 0, cut = 0; while (cut < l.length - 4 && (cut < 4 || s < parts[i][1] / 2)) s += l[cut++][3]; const A = l.slice(0, cut), B = l.slice(cut); parts.splice(i, 1, [A, sum(A)], [B, sum(B)])
  }
  // Въезды и цели зоны — до восьми улиц
  return parts.map(([l, w]) => { const ends = new Set(); for (let i = 0; i < 40 && ends.size < Math.min(8, l.length); i++) ends.add(l[(rnd() * l.length) | 0][0]); return { w, edges: Int32Array.from(l, (q) => q[0]), ends: Int32Array.from(ends) } })
}
export function routes(net, zs) {
  const { nE, succOff, succ, from, turn, len, k, sig } = net, next = zs.map(() => new Uint8Array(nE).fill(255)), time = Float32Array.from(len, (l, e) => l / SPEED[k[e]] + (sig[e] >= 0 ? 12 : 1))
  const predOff = new Int32Array(nE + 1), pred = new Int32Array(succ.length); for (const e of succ) predOff[e + 1]++; for (let e = 0; e < nE; e++) predOff[e + 1] += predOff[e]; const fill = predOff.slice(); for (let c = 0; c < succ.length; c++) pred[fill[succ[c]]++] = c
  const cost = new Float32Array(nE), draft = new Uint8Array(nE), heap = new Int32Array(succ.length + nE + 1), key = new Float32Array(succ.length + nE + 1); let n = 0, z = -1, trees = 0
  const push = (e, w) => { let i = n++; while (i) { const p = (i - 1) >> 1; if (key[p] <= w) break; key[i] = key[p]; heap[i] = heap[p]; i = p } key[i] = w; heap[i] = e }
  const pop = () => { const e = heap[0], w = key[--n], q = heap[n]; let i = 0; for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && key[c + 1] < key[c]) c++; if (key[c] >= w) break; key[i] = key[c]; heap[i] = heap[c]; i = c } key[i] = w; heap[i] = q; return e }
  const start = (q) => { z = q; n = 0; cost.fill(1e9); draft.fill(255); for (const e of zs[z].ends) { cost[e] = 0; push(e, 0) } }
  // Дейкстра назад от целей зоны, по рёбрам: повороты стоят времени, разворотов посреди улицы нет
  const work = (budget) => {
    if (z < 0) start(0)
    while (budget-- > 0) {
      if (!n) { next[z].set(draft); trees++; start((z + 1) % zs.length); return }
      const w = key[0], e = pop(); if (w > cost[e]) continue
      for (let i = predOff[e]; i < predOff[e + 1]; i++) { const c = pred[i], p = from[c], q = w + time[p] + (turn[c] > 0 ? 6 : turn[c] < 0 ? 2 : 0) + net.pay[c]; if (q < cost[p]) { cost[p] = q; draft[p] = c - succOff[p]; push(p, q) } }
    }
  }
  return { next, time, work, get trees() { return trees }, all() { const t = trees + zs.length; while (trees < t) work(1e9) } }
}
