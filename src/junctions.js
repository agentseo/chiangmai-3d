// Перекрёстки: одна и та же геометрия для разметки, светофоров и движения. Без графики, работает и в воркере, и в проверках (tools/cross.mjs).
// Подъезд — кусок улицы от узла до следующего узла. Его край перекрёстка — там, где полотно выходит из-под всех других улиц; отсюда отсчитываются переход, стоп-линия и светофор
export const ZEBRA = 1, WALK = 3, LINE = ZEBRA + WALK + 1, HALT = LINE + 0.9 // метры за краем: переход, его ширина, стоп-линия, место бампера
import { JUNCTIONS, CROSSINGS } from './signals-list.js'
// Программа — наше допущение: настоящих программ светофоров в открытых данных нет. Секунды зелёного по классу самой крупной улицы фазы, потом жёлтый и общая красная пауза, пока перекрёсток пустеет
export const GREEN = [25, 25, 20, 16, 12, 12], YELLOW = 3
// Встречные вместе: столько секунд каждая сторона едет одна — первая до зелёного второй, вторая после жёлтого первой. В это время свободен её правый поворот
export const OWN = 9
// Поворот по углу между улицами: −1 налево, 1 направо, 0 прямо
export const bendOf = (dot, cross) => (dot > 0.8 ? 0 : cross < 0 ? -1 : 1)
export const armKey = (node, next) => node + '|' + next
// Пешеходный переход посреди улицы: узел улицы, от которого отсчитываем край, и дальняя стоп-линия без зебры
const NEAR = 0.5, SHORT = 1, dm = (v) => Math.round(v[0] * 10) + ',' + Math.round(v[1] * 10), PED = new Map(CROSSINGS.flatMap((c) => c.nodes.map((v) => [dm(v), c])))
// Сколько подъездов сходится в каждой точке улиц. Больше двух — улицу здесь режем, и режут все одинаково: разметка, движение, проверки.
// Переход добавляет своей точке один. Служебные проезды рядом с ним улицу не режут: машин на них нет, а встать перед линией было бы негде
export function armsOf(roads) {
  const all = new Map(), main = new Map(), add = (m, q, v) => m.set(q, (m.get(q) || 0) + v)
  for (const [k, , p] of roads) if (k <= 6) for (let i = 0, n = p.length >> 1; i < n; i++) { const q = p[i * 2] + ',' + p[i * 2 + 1], v = i && i < n - 1 ? 2 : 1; add(all, q, v); if (k <= 5) add(main, q, v) }
  for (const [k, , p] of roads) if (k <= 5) for (let i = 0, n = p.length >> 1; i < n; i++) if (PED.has(p[i * 2] + ',' + p[i * 2 + 1])) for (const d of [1, -1]) for (let j = i + d, s = 0; j >= 0 && j < n; j += d) { s += Math.hypot(p[j * 2] - p[(j - d) * 2], p[j * 2 + 1] - p[(j - d) * 2 + 1]) / 10; const q = p[j * 2] + ',' + p[j * 2 + 1]; if (s > 45 || main.get(q) > 2) break; all.set(q, main.get(q)) }
  for (const q of PED.keys()) if (main.has(q)) all.set(q, main.get(q) + 1)
  return all
}
// roads: [класс, полуширина, точки в дециметрах, высоты или null, одностороннее, полос, полуширина по точкам или null, полос по ходу линии, если стороны неравны]; signals: пары в дециметрах
export function junctions(roads, points) {
  const signals = [...points, ...JUNCTIONS.flatMap((j) => j.nodes.flatMap((v) => [v[0] * 10, v[1] * 10]))]
  const S = 40, grid = new Map(), arms = armsOf(roads), list = [], cells = (x0, z0, x1, z1, f) => { for (let i = Math.floor(x0 / S); i <= Math.floor(x1 / S); i++) for (let j = Math.floor(z0 / S); j <= Math.floor(z1 / S); j++) f(i * 4096 + j) }
  roads.forEach(([k, hw0, p, y, , , W], id) => { if (k > 6) return; for (let i = 1, n = p.length >> 1; i < n; i++) { const ha = W ? W[i - 1] : hw0, hb = W ? W[i] : hw0, hw = Math.max(ha, hb, hw0), s = { id, i, k, hw, hw0, ha, hb, ax: p[i * 2 - 2] / 10, az: p[i * 2 - 1] / 10, bx: p[i * 2] / 10, bz: p[i * 2 + 1] / 10, y: y ? (y[i] + y[i - 1]) / 20 : 0 }; s.l = Math.hypot(s.bx - s.ax, s.bz - s.az) || 1e-3; cells(Math.min(s.ax, s.bx) - hw, Math.min(s.az, s.bz) - hw, Math.max(s.ax, s.bx) + hw, Math.max(s.az, s.bz) + hw, (c) => (grid.get(c) || grid.set(c, []).get(c)).push(s)) } })
  const at = (x, z) => grid.get(Math.floor(x / S) * 4096 + Math.floor(z / S)) || []
  // Лежит ли точка на полотне другой улицы (own — свои отрезки)
  // Где соседи сузили улицу, держим обычную ширину: переходы и столбы встают с запасом
  const under = (x, z, y, own, top, pad = 0) => at(x, z).some((s) => { if (s.k > top || own(s) || Math.abs(s.y - y) > 1.5) return false; const dx = (s.bx - s.ax) / s.l, dz = (s.bz - s.az) / s.l, u = (x - s.ax) * dx + (z - s.az) * dz; return u > -pad && u < s.l + pad && Math.abs((x - s.ax) * dz - (z - s.az) * dx) < Math.max(s.hw0, s.ha + (s.hb - s.ha) * Math.max(0, Math.min(1, u / s.l))) + pad })
  const stop = new Map()
  roads.forEach(([k, hw0, p, y, one, n, W, nf], id) => {
    if (k > 5) return; const m = p.length >> 1, cut = []; for (let i = 0; i < m; i++) if (!i || i === m - 1 || arms.get(p[i * 2] + ',' + p[i * 2 + 1]) > 2) cut.push(i)
    for (let c = 1; c < cut.length; c++) for (const d of [1, -1]) {
      const a = cut[d > 0 ? c - 1 : c], b = cut[d > 0 ? c : c - 1], node = p[a * 2] + ',' + p[a * 2 + 1]; if ((arms.get(node) || 0) < 2) continue // два куска одной улицы встык — тоже узел: стоп-линия может уйти на второй
      const q = [], ls = [0], hs = []; for (let i = a; ; i += d) { hs.push(W ? W[i] : hw0); q.push([p[i * 2] / 10, p[i * 2 + 1] / 10, y ? y[i] / 10 : 0]); if (q.length > 1) ls.push(ls.at(-1) + Math.hypot(q.at(-1)[0] - q.at(-2)[0], q.at(-1)[1] - q.at(-2)[1])); if (i === b) break }
      const len = ls.at(-1), lo = Math.min(a, b), hi = Math.max(a, b), own = (s) => s.id === id && s.i > lo && s.i <= hi, spot = (s, t) => { let i = 1; while (i < q.length - 1 && ls[i] < s) i++; const l = ls[i] - ls[i - 1] || 1, dx = (q[i][0] - q[i - 1][0]) / l, dz = (q[i][1] - q[i - 1][1]) / l, r = s - ls[i - 1]; return [q[i - 1][0] + dx * r + dz * t, q[i - 1][1] + dz * r - dx * t, q[i - 1][2] + ((q[i][2] - q[i - 1][2]) * r) / l, dx, dz] }
      const half = (s) => { if (!W) return hw0; let i = 1; while (i < q.length - 1 && ls[i] < s) i++; return hs[i - 1] + (hs[i] - hs[i - 1]) * Math.max(0, Math.min(1, (s - ls[i - 1]) / (ls[i] - ls[i - 1] || 1))) }
      const ped = PED.get(node) || null; let edge = ped ? NEAR : 0, open = !!ped; const top = Math.min(44, len - 0.4); for (let s = 0.25, free = 0; !ped && s < top && free < 5; s += 0.5) { let hit = false; const hw = half(s); for (let e = -1; e <= 1 && !hit; e += 0.25) { const v = spot(s, e * (hw - 0.25)); hit = under(v[0], v[1], v[2], own, 5) } if (hit) (edge = s + 0.25), (free = 0); else free += 0.5; open = free > 4 }
      const hw = Math.min(half(edge + ZEBRA), half(edge + LINE)), g = spot(0.01, 0), t = spot(Math.min(len, edge + 6), 0), A = { key: armKey(node, p[(a + d) * 2] + ',' + p[(a + d) * 2 + 1]), node, far: p[b * 2] + ',' + p[b * 2 + 1], k, hw, len, edge: open ? edge : Math.min(edge, len * 0.48), comes: !one || (d > 0 ? one < 0 : one > 0), one: !!one, n, ni: one ? n || 1 : nf ? (d > 0 ? n - nf : nf) : Math.max(1, n >> 1), no: one ? n || 1 : nf ? (d > 0 ? nf : n - nf) : Math.max(1, n >> 1), open, ped, dx: t[3], dz: t[4], x: g[0], z: g[1], flat: Math.abs(g[2]) < 0.05 && Math.abs(t[2]) < 0.3, spot, own }
      list.push(A); stop.set(A.key, { edge: A.edge, sig: 0, line: 0 })
    }
  })
  // ── Светофоры ── узлы рядом с точкой светофора на карте собираем в один перекрёсток
  const nodes = new Map(); for (const a of list) if (a.flat && !a.ped) (nodes.get(a.node) || nodes.set(a.node, []).get(a.node)).push(a)
  const lit = [...nodes].filter(([, l]) => { if (!l.some((a) => a.k <= 3 && a.edge > 1)) return false; for (let i = 0; i < signals.length; i += 2) if (Math.hypot(signals[i] / 10 - l[0].x, signals[i + 1] / 10 - l[0].z) < 24) return true; return false }).map(([node, l]) => ({ node, l, x: l[0].x, z: l[0].z })), up = lit.map((_, i) => i), root = (i) => (up[i] === i ? i : (up[i] = root(up[i])))
  for (let i = 0; i < lit.length; i++) for (let j = i + 1; j < lit.length; j++) if (Math.hypot(lit[i].x - lit[j].x, lit[i].z - lit[j].z) < 45) up[root(j)] = root(i)
  const sets = new Map(); lit.forEach((q, i) => (sets.get(root(i)) || sets.set(root(i), []).get(root(i))).push(q)); const poles = [], groups = []
  const owner = new Map(), gone = new Set(); for (const s of sets.values()) for (const q of s) owner.set(q.node, s)
  // Столб — слева от едущего, у стоп-линии; если там чужое полотно, отходим дальше от перекрёстка
  const pole = (a, line, phase) => { for (let e = 1; e < 9; e += 0.75) for (let s = line; s < Math.min(a.len - 1, line + (e > 4 ? 26 : 14)); s += 1) { const v = a.spot(s, -(a.hw + e)); if (!under(v[0], v[1], v[2], () => false, 6, 0.35)) return poles.push({ x: v[0], z: v[1], yaw: Math.atan2(v[3], v[4]), key: a.key, phase }) } }
  for (const set of sets.values()) {
    if (gone.has(set)) continue
    // Перемычки внутри перекрёстка и короткие хвосты светофора не получают: стоять там негде
    const mine = new Set(set.map((q) => q.node)), mx = set.reduce((s, q) => s + q.x, 0) / set.length, mz = set.reduce((s, q) => s + q.z, 0) / set.length, outer = () => [...mine].flatMap((n) => nodes.get(n) || []).filter((a) => !mine.has(a.far)), fits = (a) => a.open && a.len - a.edge > HALT + (PED.has(a.far) ? 3 : 9)
    // Въезд слишком короткий, чтобы встать перед ним: узел за ним тоже часть перекрёстка, стоп-линия уходит дальше
    for (let go = true; go; ) { go = false; for (const a of outer()) if (a.comes && !fits(a) && !mine.has(a.far)) { const f = nodes.get(a.far); if (!f || Math.hypot(f[0].x - mx, f[0].z - mz) > 110) continue; const o = owner.get(a.far); if (o && o !== set) { gone.add(o); for (const q of o) mine.add(q.node), owner.set(q.node, set) } mine.add(a.far); owner.set(a.far, set); go = true } }
    const all = outer().filter(fits), go = all.filter((a) => a.comes); if (go.length < 2) continue
    // Вместе едут подъезды одного направления из разных узлов, если их пути через перекрёсток нигде не сходятся
    const exits = outer().filter((a) => !a.one || !a.comes), ways = new Map(go.map((a) => [a, paths(a, exits)])), phases = []; for (const a of go.sort((p, q) => Math.atan2(p.dx, p.dz) - Math.atan2(q.dx, q.dz))) { const f = phases.find((g) => g.every((b) => b.node !== a.node && b.dx * a.dx + b.dz * a.dz > 0.85 && !meet(ways.get(a), ways.get(b)))); f ? f.push(a) : phases.push([a]) } if (phases.length < 2) continue
    // и встречные на перекрёстке из одного узла, если сходятся только пути с правым поворотом: он уступает (sim.js)
    const own = (a) => ways.get(a).filter((l) => l.bend < 1), mates = new Map(); if (mine.size === 1 && phases.length > 2) for (const [a, ...x] of phases) for (const [b, ...y] of phases) if (a !== b && !x.length && !y.length && !mates.has(a) && !mates.has(b) && a.dx * b.dx + a.dz * b.dz < -0.85 && !meet(own(a), own(b))) mates.set(a, b).set(b, a)
    const pause = Math.min(7, 1 + 0.08 * Math.max(...go.map((a) => Math.hypot(a.x - mx, a.z - mz)))), plan = []; let cycle = 0; for (const f of phases) { if (plan.some((w) => w.f === f)) continue; /* из пары первой едет сторона с улицей крупнее классом */ const b = mates.get(f[0]), C = GREEN[Math.min(...f.map((a) => a.k), b ? b.k : 9)]; if (!b) { plan.push({ f, at: cycle, len: C }); cycle += C + YELLOW + pause; continue }
      const g = phases.find((q) => q[0] === b), [p, q] = b.k < f[0].k ? [g, f] : [f, g]; plan.push({ f: p, at: cycle, len: OWN + C }, { f: q, at: cycle + OWN, len: C + YELLOW + OWN }); cycle += 2 * OWN + C + 2 * YELLOW + pause }
    const shift = Math.abs(Math.round(set[0].x * 7 + set[0].z * 13)) % Math.round(cycle), group = { x: set.reduce((s, q) => s + q.x, 0) / set.length, z: set.reduce((s, q) => s + q.z, 0) / set.length, n: phases.length, cycle, shift, arms: go, mine, outer: outer(), mates }; groups.push(group)
    for (const a of all) Object.assign(stop.get(a.key), { sig: 1, line: a.comes ? 1 : 0 })
    plan.forEach(({ f, at, len }, i) => f.forEach((a) => { const w = { i, group: groups.length - 1, cycle, shift, at, len }; stop.get(a.key).phase = w; stop.get(a.key).mate = mates.get(a)?.key; a.phase = w
      pole(a, a.edge + LINE, w) }))
  }
  // ── Пешеходные светофоры ── две фазы: едут машины, потом идут люди. Зебра одна, её рисует более длинный подъезд; на коротком только стоп-линия
  const walks = [], missed = []
  for (const c of CROSSINGS) {
    const all = list.filter((a) => a.ped === c), go = [], bad = []
    for (const v of c.nodes) { const l = all.filter((a) => a.node === dm(v) && a.comes && a.k <= 4 && a.flat).sort((p, q) => q.len - p.len); if (!l.length || l.length > 2) bad.push(`${v}: подъездов ${l.length}`); l.forEach((a, i) => { const halt = NEAR + (i ? SHORT + 0.9 : HALT); a.len > halt + (i ? 2 : 3) ? go.push([a, i ? 2 : 1, halt]) : bad.push(`${v}: подъезд ${a.len.toFixed(1)} м`) }) }
    if (bad.length) { missed.push(...bad); continue }
    const walk = Math.ceil((2 * Math.max(...go.map(([a]) => a.hw))) / 1.2) + 4, cycle = c.go + YELLOW + 2 + walk + 2, phase = { i: 0, group: -1, cycle, shift: Math.abs(Math.round(go[0][0].x * 7 + go[0][0].z * 13)) % cycle, at: 0, len: c.go }
    for (const [a, line, halt] of go) { Object.assign(stop.get(a.key), { sig: 1, line, halt, phase }); a.phase = phase; a.line = line; a.bar = line > 1 ? NEAR + SHORT : a.edge + LINE; pole(a, a.bar, phase) }
    walks.push({ x: go[0][0].x, z: go[0][0].z, cycle, walk, arms: go.map(([a]) => a), nodes: c.nodes.map(dm) })
  }
  return { stop, poles, groups, walks, missed, arms: list }
}
// Что горит в момент t: 0 — красный, 1 — жёлтый, 2 — зелёный
// Ровно на границе цикла округление даёт то чуть меньше нуля, то сам cycle: и то и другое — начало фазы
const phaseAt = (w, t) => { let q = (t + w.shift - w.at) % w.cycle; if (q < 0) q += w.cycle; return q > w.cycle - 1e-6 ? 0 : q }
export const lightOf = (w, t) => { const q = phaseAt(w, t); return q < w.len ? 2 : q < w.len + YELLOW ? 1 : 0 }
export const green = (w, t) => lightOf(w, t) === 2
// Сколько секунд осталось до смены сигнала
export const leftOf = (w, t) => { const q = phaseAt(w, t); return q < w.len ? w.len - q : q < w.len + YELLOW ? w.len + YELLOW - q : w.cycle - q }
// ── Пути через перекрёсток ── от въезда ко всем выездам, кроме разворота: налево из левого ряда в левый, направо из правого в правый, прямо — оба края потока
// Середина левого или правого ряда, как в life.js: ряды считаем от левого по ходу края
const rowAt = (a, out, left) => (out ? 1 : -1) * a.hw * (a.n < 2 && !a.one ? 0.4 : 1 - (2 * (left ? 0 : (out ? a.no : a.ni) - 1) + 1) / Math.max(1, a.n))
function paths(a, exits) {
  const l = [], ix = -a.dx, iz = -a.dz
  for (const b of exits) {
    const d = b.dx * ix + b.dz * iz, w = ix * b.dz - iz * b.dx; if (b === a || d < -0.7) continue
    for (const left of d > 0.8 ? [true, false] : [w < 0]) {
      const p = a.spot(a.edge, rowAt(a, false, left)), e = b.spot(b.edge, rowAt(b, true, left)), ex = e[0] - p[0], ez = e[1] - p[1], u = Math.abs(w) > 0.17 ? (ex * b.dz - ez * b.dx) / w : -1, v = Math.abs(w) > 0.17 ? (ex * iz - ez * ix) / w : 1, bent = u > 0 && u < 60 && v < 0, cx = bent ? p[0] + ix * u : (p[0] + e[0]) / 2, cz = bent ? p[1] + iz * u : (p[1] + e[1]) / 2, line = []
      const m = Math.max(20, Math.ceil(Math.hypot(cx - p[0], cz - p[1]) + Math.hypot(e[0] - cx, e[1] - cz))); for (let i = 0; i <= m; i++) { const k = i / m, s = 1 - k; line.push([s * s * p[0] + 2 * s * k * cx + k * k * e[0], s * s * p[1] + 2 * s * k * cz + k * k * e[1]]) }
      line.bend = bendOf(d, w); l.push(line)
    }
  }
  return l
}
const meet = (A, B) => A.some((p) => B.some((q) => p.some((u) => q.some((v) => Math.hypot(u[0] - v[0], u[1] - v[1]) < 1.9))))
// Дорога с карты в вид, понятный junctions()
export const plain = (roads) => roads.map(([k, wd, , , p, one, n, y, W, nf]) => [k, wd / 20, p, y || null, one, n, W ? W.map((v) => v / 20) : null, nf || 0])
