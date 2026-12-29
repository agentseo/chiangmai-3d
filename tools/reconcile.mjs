// Сверка контуров домов со спутником (Google Open Buildings 2.5D, лето 2023).
// Контуры OSM и Overture местами старые: часть домов на них не нанесена, часть снесена. Находим и то и другое по всему городу.
const G = 2
// Растр высот сдвинут относительно контуров: лучшее совпадение (86 % площади домов) при таком сдвиге, м
export const SHIFT = [-1, -3]
const area = (r) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return Math.abs(s / 2) }

// Прямоугольники, которыми можно накрыть пятно клеток: если один накрывает плохо, режем пятно и повторяем
export function rects(cells, depth = 0) {
  let best = null
  for (let q = 0; q < 18; q++) {
    const a = (q * Math.PI) / 36, c = Math.cos(a), s = Math.sin(a); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9
    for (const [x, z] of cells) { const u = x * c + z * s, v = -x * s + z * c; if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v }
    const k = (Math.abs(c) + Math.abs(s)) * G * 0.5, A = (u1 - u0 + k) * (v1 - v0 + k); if (!best || A < best.A) best = { A, a, c, s, u0, u1, v0, v1, k }
  }
  const { A, c, s, u0, u1, v0, v1, k } = best, fill = (cells.length * G * G) / A, w = u1 - u0 + k, d = v1 - v0 + k
  if (fill >= 0.8 || depth > 4 || cells.length < 30) {
    if (fill < 0.6 || Math.min(w, d) < 5 || cells.length < 15) return []
    // Растр размыт: стены чуть внутрь
    const e = 0.4 - k / 2, P = (u, v) => [u * c - v * s, u * s + v * c]
    return [{ r: [P(u0 + e, v0 + e), P(u1 - e, v0 + e), P(u1 - e, v1 - e), P(u0 + e, v1 - e)], n: cells.length, fill, w, d, a: best.a }]
  }
  let cut = null
  for (const ax of [0, 1]) for (let i = 1; i < 12; i++) {
    const t = ax ? v0 + ((v1 - v0) * i) / 12 : u0 + ((u1 - u0) * i) / 12, b = [[1e9, -1e9, 1e9, -1e9, 0], [1e9, -1e9, 1e9, -1e9, 0]]
    for (const [x, z] of cells) { const u = x * c + z * s, v = -x * s + z * c, m = b[(ax ? v : u) > t ? 1 : 0]; m[0] = Math.min(m[0], u); m[1] = Math.max(m[1], u); m[2] = Math.min(m[2], v); m[3] = Math.max(m[3], v); m[4]++ }
    if (!b[0][4] || !b[1][4]) continue; const sum = b.reduce((q, m) => q + (m[1] - m[0] + k) * (m[3] - m[2] + k), 0); if (!cut || sum < cut.sum) cut = { sum, ax, t }
  }
  if (!cut) return []
  const side = [[], []]; for (const p of cells) side[(cut.ax ? -p[0] * s + p[1] * c : p[0] * c + p[1] * s) > cut.t ? 1 : 0].push(p)
  return side.flatMap((l) => rects(l, depth + 1))
}

export const offRoad = (r, closed) => {
  const L = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
  // Сторона за стороной: двигаем внутрь ту, у которой больше всего точек на дороге
  for (let step = 0; step < 24; step++) {
    const w = L(r[0], r[1]), d = L(r[1], r[2]); if (Math.min(w, d) < 5) return null
    const at = (u, v) => [r[0][0] + (r[1][0] - r[0][0]) * u + (r[3][0] - r[0][0]) * v, r[0][1] + (r[1][1] - r[0][1]) * u + (r[3][1] - r[0][1]) * v], nu = Math.ceil(w / 0.7), nv = Math.ceil(d / 0.7), bad = [0, 0, 0, 0]; let any = 0
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) if (closed(...at(i / nu, j / nv))) { any++; const e = [j / nv * d, (1 - i / nu) * w, (1 - j / nv) * d, i / nu * w]; bad[e.indexOf(Math.min(...e))]++ }
    if (!any) return r
    const k = bad.indexOf(Math.max(...bad)), u = 0.6 / w, v = 0.6 / d, [a, b, c, e] = k === 0 ? [0, 1, v, 1] : k === 1 ? [0, 1 - u, 0, 1] : k === 2 ? [0, 1, 0, 1 - v] : [u, 1, 0, 1]
    r = [at(a, c), at(b, c), at(b, e), at(a, e)]
  }
  return null
}

// rings — контуры домов с карты; keep(i) — дом нельзя убирать; closed(x, z) — здесь дома не добавляем (дороги, вода, храмы, модели)
export function reconcile({ box, rings, keep, height, canopy, closed }) {
  const { x0, z0, x1, z1 } = box, W = Math.ceil((x1 - x0) / G), H = Math.ceil((z1 - z0) / G), h = new Float32Array(W * H), foot = new Uint8Array(W * H), gone = new Set()
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) h[j * W + i] = height(x0 + (i + 0.5) * G, z0 + (j + 0.5) * G)
  const fill = (r, f) => {
    let a = 1e9, b = -1e9; for (const p of r) { a = Math.min(a, p[1]); b = Math.max(b, p[1]) }
    for (let j = Math.max(0, Math.floor((a - z0) / G)); j <= Math.min(H - 1, Math.floor((b - z0) / G)); j++) {
      const z = z0 + (j + 0.5) * G, X = []; for (let i = 0, q = r.length - 1; i < r.length; q = i++) if (r[i][1] > z !== r[q][1] > z) X.push(r[i][0] + ((z - r[i][1]) / (r[q][1] - r[i][1])) * (r[q][0] - r[i][0])); X.sort((u, v) => u - v)
      for (let t = 0; t + 1 < X.length; t += 2) for (let i = Math.max(0, Math.ceil((X[t] - x0) / G - 0.5)); i <= Math.min(W - 1, Math.floor((X[t + 1] - x0) / G - 0.5)); i++) f(j * W + i)
    }
  }
  rings.forEach((r, i) => {
    let n = 0, seen = 0, crown = 0, blind = 0; const l = []; fill(r, (t) => { l.push(t); n++; if (!(h[t] >= 0)) blind++; if (h[t] > 1.5) seen++ })
    // Снесённый дом: на снимке 2023 года под контуром пусто, и это не крона дерева, закрывшая крышу
    if (n >= 12 && !blind && seen / n < 0.05 && !keep(i)) { for (const t of l) crown += canopy(x0 + ((t % W) + 0.5) * G, z0 + (Math.floor(t / W) + 0.5) * G) > 3 ? 1 : 0; if (crown / n < 0.25) { gone.add(i); return } }
    for (const t of l) foot[t] = 1
  })
  // Пятна выше 3 м, которые не накрыты ни одним контуром (с запасом 2 м на размытие)
  const m = new Uint8Array(W * H); let built = 0, bare = 0
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const t = j * W + i; if (!(h[t] >= 3)) continue; built++; let near = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) near |= foot[t + a * W + b]; if (near) continue; bare++; if (!closed(x0 + (i + 0.5) * G, z0 + (j + 0.5) * G)) m[t] = 1 }
  // Размыкание 3×3 убирает кайму у стен соседних домов
  const er = new Uint8Array(W * H), op = new Uint8Array(W * H)
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const t = j * W + i; let all = m[t]; for (let a = -1; a <= 1 && all; a++) for (let b = -1; b <= 1; b++) all &= m[t + a * W + b]; er[t] = all }
  for (let t = W; t < W * (H - 1); t++) if (er[t]) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) op[t + a * W + b] = 1
  const added = []
  for (let s = 0; s < W * H; s++) {
    if (!op[s]) continue; const st = [s], l = []; op[s] = 0
    // Перепад выше 2,5 м между клетками — граница двух домов разной высоты
    while (st.length) { const t = st.pop(); l.push(t); for (const d of [1, -1, W, -W]) if (op[t + d] && Math.abs(h[t + d] - h[t]) < 2.5) { op[t + d] = 0; st.push(t + d) } }
    if (l.length < 15) continue
    for (const q of rects(l.map((t) => [x0 + ((t % W) + 0.5) * G, z0 + (Math.floor(t / W) + 0.5) * G]))) {
      // Ни один угол и ни одна точка дома не заходят на дорогу: поджимаем стены, а если не помогло — дома не будет
      if (!(q.r = offRoad(q.r, closed))) continue
      let n = 0, hitF = 0; const hs = []; fill(q.r, (t) => { n++; hitF += foot[t] || closed(x0 + ((t % W) + 0.5) * G, z0 + (Math.floor(t / W) + 0.5) * G) ? 1 : 0; hs.push(h[t]) }); if (!n || hitF / n > 0.1) continue
      fill(q.r, (t) => (foot[t] = 1)); hs.sort((a, b) => a - b); added.push({ r: q.r, h: hs[Math.floor(hs.length * 0.75)], A: area(q.r) })
    }
  }
  return { gone, added, built: (built * G * G) / 1e4, bare: (bare * G * G) / 1e4 }
}
