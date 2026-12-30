// Перекрёстки: одна и та же геометрия для разметки, светофоров и движения. Без графики, работает и в воркере, и в проверках (tools/cross.mjs).
// Подъезд — кусок улицы от узла до следующего узла. Его край перекрёстка — там, где полотно выходит из-под всех других улиц; отсюда отсчитываются переход, стоп-линия и светофор
export const ZEBRA = 1, WALK = 3, LINE = ZEBRA + WALK + 1, HALT = LINE + 0.9 // метры за краем: переход, его ширина, стоп-линия, место бампера
export const PHASE = 20, CLEAR = 4 // секунды зелёного одному направлению и пауза, пока перекрёсток пустеет: настоящих программ светофоров в открытых данных нет
export const armKey = (node, next) => node + '|' + next
// roads: [класс, полуширина, точки в дециметрах, высоты или null, одностороннее, полос, полуширина по точкам или null]; signals: пары в дециметрах
export function junctions(roads, signals) {
  const S = 40, grid = new Map(), arms = new Map(), list = [], cells = (x0, z0, x1, z1, f) => { for (let i = Math.floor(x0 / S); i <= Math.floor(x1 / S); i++) for (let j = Math.floor(z0 / S); j <= Math.floor(z1 / S); j++) f(i * 4096 + j) }
  for (const [k, , p] of roads) if (k <= 6) for (let i = 0, n = p.length >> 1; i < n; i++) { const q = p[i * 2] + ',' + p[i * 2 + 1]; arms.set(q, (arms.get(q) || 0) + (i && i < n - 1 ? 2 : 1)) }
  roads.forEach(([k, hw0, p, y, , , W], id) => { if (k > 6) return; for (let i = 1, n = p.length >> 1; i < n; i++) { const ha = W ? W[i - 1] : hw0, hb = W ? W[i] : hw0, hw = Math.max(ha, hb, hw0), s = { id, i, k, hw, hw0, ha, hb, ax: p[i * 2 - 2] / 10, az: p[i * 2 - 1] / 10, bx: p[i * 2] / 10, bz: p[i * 2 + 1] / 10, y: y ? (y[i] + y[i - 1]) / 20 : 0 }; s.l = Math.hypot(s.bx - s.ax, s.bz - s.az) || 1e-3; cells(Math.min(s.ax, s.bx) - hw, Math.min(s.az, s.bz) - hw, Math.max(s.ax, s.bx) + hw, Math.max(s.az, s.bz) + hw, (c) => (grid.get(c) || grid.set(c, []).get(c)).push(s)) } })
  const at = (x, z) => grid.get(Math.floor(x / S) * 4096 + Math.floor(z / S)) || []
  // Лежит ли точка на полотне другой улицы (own — свои отрезки)
  // Где соседи сузили улицу, держим обычную ширину: переходы и столбы встают с запасом
  const under = (x, z, y, own, top, pad = 0) => at(x, z).some((s) => { if (s.k > top || own(s) || Math.abs(s.y - y) > 1.5) return false; const dx = (s.bx - s.ax) / s.l, dz = (s.bz - s.az) / s.l, u = (x - s.ax) * dx + (z - s.az) * dz; return u > -pad && u < s.l + pad && Math.abs((x - s.ax) * dz - (z - s.az) * dx) < Math.max(s.hw0, s.ha + (s.hb - s.ha) * Math.max(0, Math.min(1, u / s.l))) + pad })
  const stop = new Map()
  roads.forEach(([k, hw0, p, y, one, n, W], id) => {
    if (k > 5) return; const m = p.length >> 1, cut = []; for (let i = 0; i < m; i++) if (!i || i === m - 1 || arms.get(p[i * 2] + ',' + p[i * 2 + 1]) > 2) cut.push(i)
    for (let c = 1; c < cut.length; c++) for (const d of [1, -1]) {
      const a = cut[d > 0 ? c - 1 : c], b = cut[d > 0 ? c : c - 1], node = p[a * 2] + ',' + p[a * 2 + 1]; if ((arms.get(node) || 0) < 2) continue // два куска одной улицы встык — тоже узел: стоп-линия может уйти на второй
      const q = [], ls = [0], hs = []; for (let i = a; ; i += d) { hs.push(W ? W[i] : hw0); q.push([p[i * 2] / 10, p[i * 2 + 1] / 10, y ? y[i] / 10 : 0]); if (q.length > 1) ls.push(ls.at(-1) + Math.hypot(q.at(-1)[0] - q.at(-2)[0], q.at(-1)[1] - q.at(-2)[1])); if (i === b) break }
      const len = ls.at(-1), lo = Math.min(a, b), hi = Math.max(a, b), own = (s) => s.id === id && s.i > lo && s.i <= hi, spot = (s, t) => { let i = 1; while (i < q.length - 1 && ls[i] < s) i++; const l = ls[i] - ls[i - 1] || 1, dx = (q[i][0] - q[i - 1][0]) / l, dz = (q[i][1] - q[i - 1][1]) / l, r = s - ls[i - 1]; return [q[i - 1][0] + dx * r + dz * t, q[i - 1][1] + dz * r - dx * t, q[i - 1][2] + ((q[i][2] - q[i - 1][2]) * r) / l, dx, dz] }
      const half = (s) => { if (!W) return hw0; let i = 1; while (i < q.length - 1 && ls[i] < s) i++; return hs[i - 1] + (hs[i] - hs[i - 1]) * Math.max(0, Math.min(1, (s - ls[i - 1]) / (ls[i] - ls[i - 1] || 1))) }
      let edge = 0, open = false; const top = Math.min(44, len - 0.4); for (let s = 0.25, free = 0; s < top && free < 5; s += 0.5) { let hit = false; const hw = half(s); for (let e = -1; e <= 1 && !hit; e += 0.25) { const v = spot(s, e * (hw - 0.25)); hit = under(v[0], v[1], v[2], own, 5) } if (hit) (edge = s + 0.25), (free = 0); else free += 0.5; open = free > 4 }
      const hw = Math.min(half(edge + ZEBRA), half(edge + LINE)), g = spot(0.01, 0), t = spot(Math.min(len, edge + 6), 0), A = { key: armKey(node, p[(a + d) * 2] + ',' + p[(a + d) * 2 + 1]), node, far: p[b * 2] + ',' + p[b * 2 + 1], k, hw, len, edge: open ? edge : Math.min(edge, len * 0.48), comes: !one || (d > 0 ? one < 0 : one > 0), one: !!one, n, open, dx: t[3], dz: t[4], x: g[0], z: g[1], flat: Math.abs(g[2]) < 0.05 && Math.abs(t[2]) < 0.3, spot, own }
      list.push(A); stop.set(A.key, { edge: A.edge, sig: 0, line: 0 })
    }
  })
  // ── Светофоры ── узлы рядом с точкой светофора на карте собираем в один перекрёсток
  const nodes = new Map(); for (const a of list) if (a.flat) (nodes.get(a.node) || nodes.set(a.node, []).get(a.node)).push(a)
  const lit = [...nodes].filter(([, l]) => { if (!l.some((a) => a.k <= 3 && a.edge > 1)) return false; for (let i = 0; i < signals.length; i += 2) if (Math.hypot(signals[i] / 10 - l[0].x, signals[i + 1] / 10 - l[0].z) < 24) return true; return false }).map(([node, l]) => ({ node, l, x: l[0].x, z: l[0].z })), up = lit.map((_, i) => i), root = (i) => (up[i] === i ? i : (up[i] = root(up[i])))
  for (let i = 0; i < lit.length; i++) for (let j = i + 1; j < lit.length; j++) if (Math.hypot(lit[i].x - lit[j].x, lit[i].z - lit[j].z) < 45) up[root(j)] = root(i)
  const sets = new Map(); lit.forEach((q, i) => (sets.get(root(i)) || sets.set(root(i), []).get(root(i))).push(q)); const poles = [], groups = []
  const owner = new Map(), gone = new Set(); for (const s of sets.values()) for (const q of s) owner.set(q.node, s)
  for (const set of sets.values()) {
    if (gone.has(set)) continue
    // Перемычки внутри перекрёстка и короткие хвосты светофора не получают: стоять там негде
    const mine = new Set(set.map((q) => q.node)), mx = set.reduce((s, q) => s + q.x, 0) / set.length, mz = set.reduce((s, q) => s + q.z, 0) / set.length, outer = () => [...mine].flatMap((n) => nodes.get(n) || []).filter((a) => !mine.has(a.far)), fits = (a) => a.open && a.len - a.edge > HALT + 9
    // Въезд слишком короткий, чтобы встать перед ним: узел за ним тоже часть перекрёстка, стоп-линия уходит дальше
    for (let go = true; go; ) { go = false; for (const a of outer()) if (a.comes && !fits(a) && !mine.has(a.far)) { const f = nodes.get(a.far); if (!f || Math.hypot(f[0].x - mx, f[0].z - mz) > 110) continue; const o = owner.get(a.far); if (o && o !== set) { gone.add(o); for (const q of o) mine.add(q.node), owner.set(q.node, set) } mine.add(a.far); owner.set(a.far, set); go = true } }
    const all = outer().filter(fits), go = all.filter((a) => a.comes); if (go.length < 2) continue
    // Направления, откуда едут: близкие по углу подъезды (две проезжие части одной улицы) получают зелёный вместе
    const phases = []; for (const a of go.sort((p, q) => Math.atan2(p.dx, p.dz) - Math.atan2(q.dx, q.dz))) { const f = phases.find((g) => g.every((b) => b.dx * a.dx + b.dz * a.dz > 0.7)); f ? f.push(a) : phases.push([a]) } if (phases.length < 2) continue
    const shift = Math.abs(Math.round(set[0].x * 7 + set[0].z * 13)) % 80, group = { x: set.reduce((s, q) => s + q.x, 0) / set.length, z: set.reduce((s, q) => s + q.z, 0) / set.length, n: phases.length, shift, arms: go, mine, outer: outer() }, clear = Math.min(10, CLEAR + 0.08 * Math.max(...go.map((a) => Math.hypot(a.x - mx, a.z - mz)))); groups.push(group)
    for (const a of all) Object.assign(stop.get(a.key), { sig: 1, line: a.comes ? 1 : 0 })
    phases.forEach((f, i) => f.forEach((a) => { const w = { i, n: phases.length, shift, clear }; stop.get(a.key).phase = w; a.phase = w
      // Столб — слева от едущего, у стоп-линии; если там чужое полотно, отходим дальше от перекрёстка
      let best = null; for (let e = 1; e < 9 && !best; e += 0.75) for (let s = a.edge + LINE; s < Math.min(a.len - 1, a.edge + LINE + (e > 4 ? 26 : 14)); s += 1) { const v = a.spot(s, -(a.hw + e)); if (!under(v[0], v[1], v[2], () => false, 6, 0.35)) { best = v; break } } if (best) poles.push({ x: best[0], z: best[1], yaw: Math.atan2(best[3], best[4]), key: a.key, phase: w }) }))
  }
  return { stop, poles, groups, arms: list }
}
export const green = (w, t) => { const c = PHASE + w.clear, q = (((t + w.shift) % (c * w.n)) + c * w.n) % (c * w.n); return q >= c * w.i && q < c * w.i + PHASE }
// Дорога с карты в вид, понятный junctions()
export const plain = (roads) => roads.map(([k, wd, , , p, one, n, y, W]) => [k, wd / 20, p, y || null, one, n, W ? W.map((v) => v / 20) : null])
