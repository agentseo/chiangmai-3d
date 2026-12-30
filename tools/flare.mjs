// Ширина улицы меняется плавно. На карте улица разрезана там, где меняется число полос; без этого шага на стыке был бы уступ.
// Каждой улице с переменной шириной добавляется девятое поле: полная ширина в дециметрах в каждой точке. Остальные получают 0.
const STEP = 4 // метров между точками там, где ширина меняется
const SLOPE = (k) => (k <= 3 ? 0.14 : 0.35) // метров ширины на метр пути: 3,3 м прибавляются за 24 м, в переулке за 10 м
const MEDIAN = 0.6, LANE = 2.4 // разделительная между встречными полотнами и самая узкая полоса
const hyp = Math.hypot, KEY = (x, z) => x + ',' + z

// roads: [класс, ширина дм, вид, имя, точки дм, одностороннее, полос, высоты]
export function flare(roads) {
  const free = (r) => r[0] <= 5 && r[2] <= 1 && !r[7] // мосты и съезды держат свою ширину: у них перила и стенки
  // ── Точки через четыре метра ──
  const V = [], rows = roads.map((r) => {
    if (r[0] > 5) return null; const p = r[4], a = [], add = (x, z, own) => { a.push(V.length); V.push({ x, z, own, w: r[1] / 10, least: free(r) ? Math.min(r[1] / 10, r[6] * LANE) : 0, cap: 1e9, k: r[0], to: [] }) }
    add(p[0], p[1], true)
    for (let i = 2; i < p.length; i += 2) { const dx = p[i] - p[i - 2], dz = p[i + 1] - p[i - 1], n = free(r) ? Math.max(1, Math.round(hyp(dx, dz) / 10 / STEP)) : 1; for (let j = 1; j <= n; j++) j === n ? add(p[i], p[i + 1], true) : add(Math.round(p[i - 2] + (dx * j) / n), Math.round(p[i - 1] + (dz * j) / n), false) }
    if (free(r)) for (let i = 1; i < a.length; i++) { const l = hyp(V[a[i]].x - V[a[i - 1]].x, V[a[i]].z - V[a[i - 1]].z) / 10; V[a[i]].to.push([a[i - 1], l]); V[a[i - 1]].to.push([a[i], l]) }
    return a
  })
  // ── Где улица продолжается ── стык двух кусков или прямой ход через мелкий перекрёсток
  const node = new Map(); roads.forEach((r, id) => { if (r[0] > 6) return; const p = r[4], n = p.length / 2; for (let i = 0; i < n; i++) { const k = KEY(p[i * 2], p[i * 2 + 1]), l = node.get(k) || node.set(k, []).get(k), arm = (j) => { const x = p[j * 2] - p[i * 2], z = p[j * 2 + 1] - p[i * 2 + 1], d = hyp(x, z) || 1; l.push({ id, end: i === 0 ? 0 : i === n - 1 ? 1 : -1, x: x / d, z: z / d, k: r[0] }) }; if (i) arm(i - 1); if (i < n - 1) arm(i + 1) } })
  const joints = []
  for (const l of node.values()) for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
    const a = l[i], b = l[j]; if (a.end < 0 || b.end < 0 || a.k > 5 || b.k > 5 || a.id === b.id) continue
    if (l.some((q) => q !== a && q !== b && q.k <= 5) && (a.x * b.x + a.z * b.z > -0.9 || l.some((q) => q !== a && q !== b && q.k <= 3) || ((a.k > 3 || b.k > 3) && (roads[a.id][3] < 0 || roads[a.id][3] !== roads[b.id][3])))) continue // проезд во двор перекрёстком не считаем
    const u = a.end ? rows[a.id].at(-1) : rows[a.id][0], v = b.end ? rows[b.id].at(-1) : rows[b.id][0], fa = free(roads[a.id]), fb = free(roads[b.id])
    joints.push([a.id, b.id]); if (fa && fb) V[u].to.push([v, 0]), V[v].to.push([u, 0])
    // Мост или съезд не меняется: к его ширине подходит соседний кусок
    else if (fa) V[u].cap = Math.min(V[u].cap, roads[b.id][1] / 10), (V[u].w = Math.max(V[u].w, roads[b.id][1] / 10)); else if (fb) V[v].cap = Math.min(V[v].cap, roads[a.id][1] / 10), (V[v].w = Math.max(V[v].w, roads[a.id][1] / 10))
  }
  // ── Полотна рядом ── встречные и попутные (дублёр) не налезают друг на друга: делят расстояние между осями пропорционально ширине.
  // У острой развилки они обязаны сходиться, там не трогаем
  const forks = []; for (const [k, l] of node) if (l.some((a, i) => l.some((b, j) => j > i && a.k <= 4 && b.k <= 4 && a.x * b.x + a.z * b.z > 0.8))) forks.push(k.split(',').map((v) => v / 10)); const FG = new Map(); for (const f of forks) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const k = KEY(Math.floor(f[0] / 35) + a, Math.floor(f[1] / 35) + b); (FG.get(k) || FG.set(k, []).get(k)).push(f) }
  const forked = (x, z) => (FG.get(KEY(Math.floor(x / 35), Math.floor(z / 35))) || []).some((f) => hyp(f[0] - x, f[1] - z) < 35)
  const S = 30, G = new Map(), two = (r) => free(r) && r[0] <= 4; let squeezed = 0
  // ── Ширина и предел расходятся от каждой точки с ограниченной скоростью ──
  const spread = (f, sign) => {
    // Очередь по значению: двоичная куча пар [значение, точка]
    const H = V.map((v, i) => [v[f] * sign, i]).filter((q) => Math.abs(q[0]) < 1e8).sort((a, b) => b[0] - a[0])
    const push = (q) => { let i = H.push(q) - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] >= q[0]) break; H[i] = H[p]; i = p } H[i] = q }
    const pop = () => { const top = H[0], q = H.pop(); if (H.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] > H[c][0]) c++; if (H[c][0] <= q[0]) break; H[i] = H[c]; i = c } H[i] = q } return top }
    while (H.length) { const [q, i] = pop(), v = V[i]; if (q < v[f] * sign - 1e-9) continue; for (const [j, l] of v.to) { const n = q - l * SLOPE(V[j].k); if (n > V[j][f] * sign + 1e-6) (V[j][f] = n * sign), push([n, j]) } }
  }
  spread('w', 1)
  // Сравниваем уже расширенные полотна: на исходной ширине соседи могли и не касаться
  roads.forEach((r, id) => { if (!two(r)) return; const row = rows[id]; for (let i = 1; i < row.length; i++) { const A = V[row[i - 1]], B = V[row[i]], s = { id, A, B, ax: A.x / 10, az: A.z / 10, bx: B.x / 10, bz: B.z / 10 }; s.l = hyp(s.bx - s.ax, s.bz - s.az); if (s.l < 0.01) continue; s.dx = (s.bx - s.ax) / s.l; s.dz = (s.bz - s.az) / s.l; for (let a = Math.floor(Math.min(s.ax, s.bx) / S) - 1; a <= Math.floor(Math.max(s.ax, s.bx) / S) + 1; a++) for (let b = Math.floor(Math.min(s.az, s.bz) / S) - 1; b <= Math.floor(Math.max(s.az, s.bz) / S) + 1; b++) { const k = KEY(a, b); (G.get(k) || G.set(k, []).get(k)).push(s) } } })
  roads.forEach((r, id) => { if (!two(r)) return; const a = rows[id]; a.forEach((v, i) => {
    const o = V[v], u = V[a[Math.max(0, i - 1)]], w = V[a[Math.min(a.length - 1, i + 1)]], l = hyp(w.x - u.x, w.z - u.z) || 1, dx = (w.x - u.x) / l, dz = (w.z - u.z) / l, x = o.x / 10, z = o.z / 10; let best = 25, theirs = 0, floor = 0; if (forked(x, z)) return
    for (const s of G.get(KEY(Math.floor(x / S), Math.floor(z / S))) || []) { if (s.id === id || Math.abs(s.dx * dx + s.dz * dz) < 0.96) continue; const t = (x - s.ax) * s.dx + (z - s.az) * s.dz; if (t < 0 || t > s.l) continue; const d = Math.abs((x - s.ax) * s.dz - (z - s.az) * s.dx); if (d > 2 && d < best) (best = d), (theirs = s.A.w + ((s.B.w - s.A.w) * t) / s.l), (floor = Math.max(s.A.least, s.B.least)) } // ближе двух метров — это продолжение той же улицы
    if (!theirs || (o.w + theirs) / 2 + MEDIAN <= best) return
    const room = (best - MEDIAN) * 2, cap = Math.max(o.least, Math.min((room * o.w) / (o.w + theirs), room - floor)); if (cap < o.cap) (o.cap = cap), squeezed++
  }) })
  spread('cap', -1); for (const v of V) v.w = Math.max(v.least, Math.min(v.w, v.cap))
  spread('w', 1) // тесный сосед не должен сузить улицу до нитки: полосы держат хотя бы 2,4 м, а сужается он сам по ту сторону стыка
  // ── Лишние точки убираем: где ширина ложится на прямую, хватает исходных ──
  let bent = 0; const out = roads.map((r, id) => {
    const a = rows[id]; if (!a || !free(r) || a.every((v) => Math.abs(V[v].w - r[1] / 10) < 0.05)) return [...r.slice(0, 8), 0, r[9] || 0]
    const keep = new Set(a.map((v, i) => (V[v].own ? i : -1)).filter((i) => i >= 0)), at = [0]; for (let i = 1; i < a.length; i++) at.push(at[i - 1] + hyp(V[a[i]].x - V[a[i - 1]].x, V[a[i]].z - V[a[i - 1]].z))
    const cut = (i, j) => { let far = 0.06, m = -1; for (let q = i + 1; q < j; q++) { const t = (at[q] - at[i]) / (at[j] - at[i] || 1), d = Math.abs(V[a[q]].w - V[a[i]].w - (V[a[j]].w - V[a[i]].w) * t); if (d > far) (far = d), (m = q) } if (m > 0) keep.add(m), cut(i, m), cut(m, j) }
    const own = [...keep].sort((x, y) => x - y); for (let i = 1; i < own.length; i++) cut(own[i - 1], own[i])
    const l = [...keep].sort((x, y) => x - y).map((i) => V[a[i]]); bent++
    return [r[0], r[1], r[2], r[3], l.flatMap((v) => [v.x, v.z]), r[5], r[6], r[7], l.map((v) => Math.round(v.w * 10)), r[9] || 0]
  })
  return { roads: out, report: { 'улиц с плавной шириной': bent, 'точек, где полотна разведены': squeezed, стыков: joints.length } }
}
