// Пустыри. Всё, что есть на карте и видно со спутника, уже стоит; здесь — что делать с землёй, про которую карта молчит.
// Клетка 4 м: 0 занято (дом, дорога, вода, площадка), 1 трава, 2 голая земля, 3 твёрдое покрытие. Класс — по цвету снимка Sentinel-2.
// Кусты и стоянки на таких местах типовые: место настоящее, а какой именно куст там растёт, не знает никто.
export const CELL = 4
export function emptyLand({ BOX, solids, lines, colorAt, skip, trees, hash, inside, big, clear, room }) {
  const C = CELL, W = Math.ceil((BOX.x1 - BOX.x0) / C), H = Math.ceil((BOX.z1 - BOX.z0) / C), g = new Uint8Array(W * H), X = (i) => BOX.x0 + (i + 0.5) * C, Z = (j) => BOX.z0 + (j + 0.5) * C
  const cellsIn = (r, pad, f) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const p of r) { a = Math.min(a, p[0]); b = Math.max(b, p[0]); c = Math.min(c, p[1]); d = Math.max(d, p[1]) } for (let j = Math.max(0, Math.floor((c - pad - BOX.z0) / C)); j <= Math.min(H - 1, Math.floor((d + pad - BOX.z0) / C)); j++) for (let i = Math.max(0, Math.floor((a - pad - BOX.x0) / C)); i <= Math.min(W - 1, Math.floor((b + pad - BOX.x0) / C)); i++) f(i, j, X(i), Z(j)) }
  const dist = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) }
  g.fill(9)
  for (const [r, pad] of solids) { cellsIn(r, 0, (i, j, x, z) => { if (g[j * W + i] && inside(x, z, r)) g[j * W + i] = 0 }); r.forEach((a, k) => { const b = r[(k + 1) % r.length]; cellsIn([a, b], pad, (i, j, x, z) => { if (g[j * W + i] && dist(x, z, a, b) < pad) g[j * W + i] = 0 }) }) }
  for (const [p, w] of lines) for (let k = 1; k < p.length; k++) cellsIn([p[k - 1], p[k]], w, (i, j, x, z) => { if (g[j * W + i] && dist(x, z, p[k - 1], p[k]) < w) g[j * W + i] = 0 })
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const o = j * W + i; if (!g[o]) continue; const x = X(i), z = Z(j); if (skip(x, z)) { g[o] = 0; continue } const [r, q, b] = colorAt(x, z), lum = (r + q + b) / 3; g[o] = q > r * 1.03 && q > b * 1.06 ? 1 : lum > 118 && r - b < 45 ? 3 : 2 }
  const at = (x, z) => { const i = Math.floor((x - BOX.x0) / C), j = Math.floor((z - BOX.z0) / C); return i < 0 || j < 0 || i >= W || j >= H ? 0 : g[j * W + i] }
  // Стоянки: прямоугольник на твёрдой или голой земле рядом с большим домом, вдоль ближайшей улицы
  const lots = [], used = new Uint8Array(W * H)
  for (let j = 3; j < H - 3; j++) for (let i = 3; i < W - 3; i++) {
    const o = j * W + i; if (g[o] < 2 || used[o]) continue; const x = X(i), z = Z(j), q = big(x, z); if (!q) continue
    let best = null
    for (const turn of [0, Math.PI / 2]) { const c = Math.cos(q.a + turn), s = Math.sin(q.a + turn), ok = (u, v) => { const px = x + u * c - v * s, pz = z + u * s + v * c, k = at(px, pz); return k > 1 && !used[Math.floor((pz - BOX.z0) / C) * W + Math.floor((px - BOX.x0) / C)] }, row = (v, L) => { for (let u = -L; u <= L; u += 3) if (!ok(u, v)) return false; return true }
      for (const D of [8.5, 17, 30]) { let v = row(D, 9); for (let t = -D; t <= D && v; t += 3) v = row(t, 9); if (!v) break; let L = 9; for (; L < 45; L += 3) { let k = ok(L + 3, D) && ok(-L - 3, D); for (let t = -D; t <= D && k; t += 3) k = ok(L + 3, t) && ok(-L - 3, t); if (!k) break } if (!best || L * D > best.L * best.D) best = { L, D, c, s } } }
    if (!best || best.L * best.D * 4 < 330) continue
    const { L, D, c, s } = best, r = [[-L, -D], [L, -D], [L, D], [-L, D]].map(([u, v]) => [x + u * c - v * s, z + u * s + v * c])
    // Клетка 4 м грубее стены: готовый прямоугольник сверяем с настоящими контурами
    let fits = true; for (let u = -L; u <= L && fits; u += 1) for (let v = -D; v <= D + 0.01 && fits; v += 1) if ((Math.abs(u) > L - 6 || Math.abs(v) > D - 6) && !clear(x + u * c - v * s, z + u * s + v * c)) fits = false
    if (!fits) continue
    lots.push(r); cellsIn(r, 6, (a, b, px, pz) => { const u = (px - x) * c + (pz - z) * s, v = -(px - x) * s + (pz - z) * c; if (Math.abs(u) < L + 6 && Math.abs(v) < D + 6) { used[b * W + a] = 1; if (Math.abs(u) < L + 1 && Math.abs(v) < D + 1) g[b * W + a] = 0 } })
  }
  // Кусты и молодая поросль: гуще там, где зелено, и пятнами — заросли, а не горошек
  const tall = new Set(); for (let i = 0; i < trees.length; i += 3) tall.add(Math.floor(trees[i] / 40) + ':' + Math.floor(trees[i + 1] / 40))
  const noise = (x, z) => { const f = (a, b) => hash(Math.floor(a) * 7349 + Math.floor(b) * 9151), u = x / 26, v = z / 26, p = u - Math.floor(u), q = v - Math.floor(v), w = (t) => t * t * (3 - 2 * t); return (f(u, v) * (1 - w(p)) + f(u + 1, v) * w(p)) * (1 - w(q)) + (f(u, v + 1) * (1 - w(p)) + f(u + 1, v + 1) * w(p)) * w(q) }
  const bushes = []; let ha = [0, 0, 0, 0]
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = g[j * W + i]; ha[k] += (C * C) / 1e4; if (!k || k === 3) continue; const n = j * W + i, d = noise(X(i), Z(j)), p = k === 1 ? 0.012 + 1.5 * Math.max(0, d - 0.6) : 0.006 + 0.9 * Math.max(0, d - 0.66); if (hash(n * 3 + 1) > p) continue; const x = X(i) + (hash(n * 3 + 2) - 0.5) * C, z = Z(j) + (hash(n * 3 + 5) - 0.5) * C; if (tall.has(Math.floor(x / 4) + ':' + Math.floor(z / 4))) continue; const h = 0.7 + 2 * hash(n * 3 + 7) ** 2 + Math.max(0, d - 0.6) * 6 * hash(n * 3 + 8); if (room(x, z, h)) bushes.push(x, z, h) }
  return { W, H, grid: g, lots, bushes, ha: ha.map(Math.round) }
}
