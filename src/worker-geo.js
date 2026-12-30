// Воркер: сборка геометрии домов (800 м чанки + дальний LOD1), дорог (1800 м) и растра карты вне главного потока.
import { junctions } from './junctions.js'
import { hipRoof } from './roofs.js'

const CH = 750, BAY = 4, FLOOR = 3.3, L_PLAIN = 13
const CellArr = typeof Float16Array !== 'undefined' ? Float16Array : Float32Array

// Таблица sRGB -> linear (точно совпадает с THREE.Color.setHex)
const LIN = new Float32Array(256)
for (let i = 0; i < 256; i++) {
  const c = i / 255
  LIN[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

function dice(n) {
  let s = (n * 2654435761) >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function area2D(r) {
  let s = 0
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]
  return s * 0.5
}

function inside2D(x, z, r) {
  let c = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    if ((r[i][1] > z) !== (r[j][1] > z) && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c
  }
  return c
}

// Простая триангуляция многоугольника без дыр (ear clipping)
function triangulate2D(pts) {
  const n = pts.length
  if (n < 3) return []
  if (n === 3) return [0, 1, 2]
  if (n === 4) {
    // Проверяем, нет ли вогнутой вершины, чтобы выбрать правильную диагональ
    const cr = (i, j, k) => (pts[j][0] - pts[i][0]) * (pts[k][1] - pts[i][1]) - (pts[j][1] - pts[i][1]) * (pts[k][0] - pts[i][0])
    const s = area2D(pts) >= 0 ? 1 : -1
    if (cr(3, 0, 1) * s < 0 || cr(1, 2, 3) * s < 0) return [0, 1, 2, 0, 2, 3]
    if (cr(0, 1, 2) * s < 0 || cr(2, 3, 0) * s < 0) return [1, 2, 3, 1, 3, 0]
    return [0, 1, 2, 0, 2, 3]
  }
  const idx = new Array(n); for (let i = 0; i < n; i++) idx[i] = i
  const sign = area2D(pts) >= 0 ? 1 : -1
  const out = []
  let guard = n * n * 2
  while (idx.length > 3 && guard-- > 0) {
    let cut = false
    const m = idx.length
    for (let i = 0; i < m; i++) {
      const ia = idx[(i + m - 1) % m], ib = idx[i], ic = idx[(i + 1) % m]
      const a = pts[ia], b = pts[ib], c = pts[ic]
      const cross = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
      if (cross * sign <= 1e-9) continue
      let empty = true
      for (let j = 0; j < m; j++) {
        const ip = idx[j]; if (ip === ia || ip === ib || ip === ic) continue
        const p = pts[ip]
        // Разрез к внутреннему двору повторяет вершины: совпавшая с углом точка ему не мешает
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        const c1 = ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) * sign
        const c2 = ((c[0] - b[0]) * (p[1] - b[1]) - (c[1] - b[1]) * (p[0] - b[0])) * sign
        const c3 = ((a[0] - c[0]) * (p[1] - c[1]) - (a[1] - c[1]) * (p[0] - c[0])) * sign
        if (c1 >= -1e-9 && c2 >= -1e-9 && c3 >= -1e-9) { empty = false; break }
      }
      if (empty) { out.push(ia, ib, ic); idx.splice(i, 1); cut = true; break }
    }
    if (!cut) break
  }
  if (idx.length === 3) out.push(idx[0], idx[1], idx[2])
  return out
}

// Упакованный растущий буфер для стен/крыш: сразу Int8 нормаль, Uint8 цвет, Int32/Uint16 индексы
class PackedBuf {
  constructor(cellSize) {
    this.cs = cellSize; this.n = 0; this.cap = 2048
    this.pos = new Float32Array(this.cap * 3)
    this.nor = new Int8Array(this.cap * 4)
    this.clr = new Uint8Array(this.cap * 4)
    this.cell = new CellArr(this.cap * cellSize)
    this.idx = new Uint32Array(4096); this.in = 0
    this.late = new Uint32Array(1024); this.ln = 0
  }
  growV(m) {
    if (this.n + m <= this.cap) return
    while (this.n + m > this.cap) this.cap *= 2
    const p = new Float32Array(this.cap * 3); p.set(this.pos); this.pos = p
    const n = new Int8Array(this.cap * 4); n.set(this.nor); this.nor = n
    const c = new Uint8Array(this.cap * 4); c.set(this.clr); this.clr = c
    const cl = new CellArr(this.cap * this.cs); cl.set(this.cell); this.cell = cl
  }
  v4(x, y, z, nx, ny, nz, r, g, b, c0, c1, c2, c3) {
    this.growV(1)
    const i = this.n++, o3 = i * 3, o4 = i * 4
    this.pos[o3] = x; this.pos[o3 + 1] = y; this.pos[o3 + 2] = z
    this.nor[o4] = (nx * 127) | 0; this.nor[o4 + 1] = (ny * 127) | 0; this.nor[o4 + 2] = (nz * 127) | 0
    this.clr[o4] = r; this.clr[o4 + 1] = g; this.clr[o4 + 2] = b; this.clr[o4 + 3] = 255
    this.cell[o4] = c0; this.cell[o4 + 1] = c1; this.cell[o4 + 2] = c2; this.cell[o4 + 3] = c3
    return i
  }
  v3(x, y, z, nx, ny, nz, r, g, b, c0, c1, c2) {
    this.growV(1)
    const i = this.n++, o3 = i * 3, o4 = i * 4
    this.pos[o3] = x; this.pos[o3 + 1] = y; this.pos[o3 + 2] = z
    this.nor[o4] = (nx * 127) | 0; this.nor[o4 + 1] = (ny * 127) | 0; this.nor[o4 + 2] = (nz * 127) | 0
    this.clr[o4] = r; this.clr[o4 + 1] = g; this.clr[o4 + 2] = b; this.clr[o4 + 3] = 255
    this.cell[o3] = c0; this.cell[o3 + 1] = c1; this.cell[o3 + 2] = c2
    return i
  }
  tri(a, b, c) {
    if (this.in + 3 > this.idx.length) { const q = new Uint32Array(this.idx.length * 2); q.set(this.idx); this.idx = q }
    this.idx[this.in++] = a; this.idx[this.in++] = b; this.idx[this.in++] = c
  }
  extra(a, b, c) {
    if (this.ln + 3 > this.late.length) { const q = new Uint32Array(this.late.length * 2); q.set(this.late); this.late = q }
    this.late[this.ln++] = a; this.late[this.ln++] = b; this.late[this.ln++] = c
  }
  finish(transfers) {
    if (!this.in && !this.ln) return null
    const core = this.ln ? this.in : 0, tot = this.in + this.ln
    const index = this.n > 65535 ? new Uint32Array(tot) : new Uint16Array(tot)
    index.set(this.idx.subarray(0, this.in), 0)
    if (this.ln) index.set(this.late.subarray(0, this.ln), this.in)
    const pos = this.pos.slice(0, this.n * 3), nor = this.nor.slice(0, this.n * 4)
    const clr = this.clr.slice(0, this.n * 4), cell = this.cell.slice(0, this.n * this.cs)
    transfers.push(pos.buffer, nor.buffer, clr.buffer, cell.buffer, index.buffer)
    return { pos, nor, clr, cell, index, core, cs: this.cs }
  }
}

// Буфер дорог: position(3), normal(3), road(4), kind(3)
class RoadBuf {
  constructor() {
    this.n = 0; this.cap = 2048
    this.pos = new Float32Array(this.cap * 3)
    this.road = new Float32Array(this.cap * 4)
    this.kind = new Float32Array(this.cap * 3)
    this.idx = new Uint32Array(4096); this.in = 0
    this.late = new Uint32Array(2048); this.ln = 0
  }
  growV(m) {
    if (this.n + m <= this.cap) return
    while (this.n + m > this.cap) this.cap *= 2
    const p = new Float32Array(this.cap * 3); p.set(this.pos); this.pos = p
    const r = new Float32Array(this.cap * 4); r.set(this.road); this.road = r
    const k = new Float32Array(this.cap * 3); k.set(this.kind); this.kind = k
  }
  v(x, y, z, r0, r1, r2, r3, k0, k1, k2) {
    this.growV(1)
    const i = this.n++, o3 = i * 3, o4 = i * 4
    this.pos[o3] = x; this.pos[o3 + 1] = y; this.pos[o3 + 2] = z
    this.road[o4] = r0; this.road[o4 + 1] = r1; this.road[o4 + 2] = r2; this.road[o4 + 3] = r3
    this.kind[o3] = k0; this.kind[o3 + 1] = k1; this.kind[o3 + 2] = k2
    return i
  }
  tri(a, b, c) {
    if (this.in + 3 > this.idx.length) { const q = new Uint32Array(this.idx.length * 2); q.set(this.idx); this.idx = q }
    this.idx[this.in++] = a; this.idx[this.in++] = b; this.idx[this.in++] = c
  }
  extra(a, b, c) {
    if (this.ln + 3 > this.late.length) { const q = new Uint32Array(this.late.length * 2); q.set(this.late); this.late = q }
    this.late[this.ln++] = a; this.late[this.ln++] = b; this.late[this.ln++] = c
  }
  finish(transfers) {
    if (!this.in && !this.ln) return null
    const core = this.ln ? this.in : 0, tot = this.in + this.ln
    const index = this.n > 65535 ? new Uint32Array(tot) : new Uint16Array(tot)
    index.set(this.idx.subarray(0, this.in), 0)
    if (this.ln) index.set(this.late.subarray(0, this.ln), this.in)
    const pos = this.pos.slice(0, this.n * 3), road = this.road.slice(0, this.n * 4), kind = this.kind.slice(0, this.n * 3)
    transfers.push(pos.buffer, road.buffer, kind.buffer, index.buffer)
    return { pos, road, kind, index, core, n: this.n }
  }
}

// Гарантированно правильный обход треугольника по нормали (для FrontSide)
function addOrientedTri(buf, a, b, c, nx, ny, nz) {
  const p = buf.pos
  const ax = p[a * 3], ay = p[a * 3 + 1], az = p[a * 3 + 2]
  const ux = p[b * 3] - ax, uy = p[b * 3 + 1] - ay, uz = p[b * 3 + 2] - az
  const vx = p[c * 3] - ax, vy = p[c * 3 + 1] - ay, vz = p[c * 3 + 2] - az
  const cx = uy * vz - uz * vy, cy = uz * vx - ux * vz, cz = ux * vy - uy * vx
  if (cx * nx + cy * ny + cz * nz >= 0) buf.tri(a, b, c)
  else buf.tri(a, c, b)
}

function addRoofFace(buf, p, r, g, b, layer, scale = 2.4) {
  let nx = 0, ny = 0, nz = 0
  const m = p.length
  for (let i = 0; i < m; i++) {
    const a = p[i], q = p[(i + 1) % m]
    nx += (a[1] - q[1]) * (a[2] + q[2]); ny += (a[2] - q[2]) * (a[0] + q[0]); nz += (a[0] - q[0]) * (a[1] + q[1])
  }
  const l = Math.hypot(nx, ny, nz); if (l < 1e-5) return
  nx /= l; ny /= l; nz /= l
  let q = p
  if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; q = p.slice().reverse() }
  let ux = 1, uz = 0
  const h = Math.hypot(nx, nz); if (h > 0.02) { ux = -nz / h; uz = nx / h }
  const vx = ny * uz, vy = nz * ux - nx * uz, vz = -ny * ux
  const o0 = q[0][0], o1 = q[0][1], o2 = q[0][2]
  const id = new Int32Array(m)
  for (let i = 0; i < m; i++) {
    const v = q[i], dx = v[0] - o0, dy = v[1] - o1, dz = v[2] - o2
    id[i] = buf.v3(v[0], v[1], v[2], nx, ny, nz, r, g, b, (dx * ux + dz * uz) / scale, Math.abs(dx * vx + dy * vy + dz * vz) / scale, layer)
  }
  if (m < 5) {
    for (let i = 2; i < m; i++) addOrientedTri(buf, id[0], id[i - 1], id[i], nx, ny, nz)
  } else {
    const flat = new Array(m)
    for (let i = 0; i < m; i++) { const v = q[i]; flat[i] = [v[0] * ux + v[2] * uz, v[0] * vx + v[1] * vy + v[2] * vz] }
    const tris = triangulate2D(flat)
    for (let i = 0; i < tris.length; i += 3) addOrientedTri(buf, id[tris[i]], id[tris[i + 1]], id[tris[i + 2]], nx, ny, nz)
  }
}

function addFlatRoof(buf, ring, y, r, g, b, layer) {
  const m = ring.length, id = new Int32Array(m), ox = ring[0][0], oz = ring[0][1]
  for (let i = 0; i < m; i++) { const p = ring[i]; id[i] = buf.v3(p[0], y, p[1], 0, 1, 0, r, g, b, (p[0] - ox) * 0.25, (p[1] - oz) * 0.25, layer) }
  const tris = triangulate2D(ring)
  for (let i = 0; i < tris.length; i += 3) addOrientedTri(buf, id[tris[i]], id[tris[i + 1]], id[tris[i + 2]], 0, 1, 0)
}

function growRing(r, d) {
  const n = r.length, out = new Array(n)
  for (let i = 0; i < n; i++) {
    const a = r[(i + n - 1) % n], b = r[i], c = r[(i + 1) % n]
    const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, l2 = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1e-6
    const n1x = (b[1] - a[1]) / l1, n1z = -(b[0] - a[0]) / l1, n2x = (c[1] - b[1]) / l2, n2z = -(c[0] - b[0]) / l2
    const k = d / Math.max(0.45, 1 + n1x * n2x + n1z * n2z)
    out[i] = [b[0] + (n1x + n2x) * k, b[1] + (n1z + n2z) * k]
  }
  return out
}

// Упрощённый прямоугольник для дальнего LOD1 сложных контуров (>4 вершин, >600 м)
function fastOBB(r) {
  let bx = 1, bz = 0, bl = 0
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], dx = b[0] - a[0], dz = b[1] - a[1], l = dx * dx + dz * dz
    if (l > bl) { bl = l; const s = Math.sqrt(l); bx = dx / s; bz = dz / s }
  }
  let s0 = 1e9, s1 = -1e9, t0 = 1e9, t1 = -1e9
  for (let i = 0; i < r.length; i++) {
    const x = r[i][0], z = r[i][1], s = x * bx + z * bz, t = -x * bz + z * bx
    if (s < s0) s0 = s; if (s > s1) s1 = s; if (t < t0) t0 = t; if (t > t1) t1 = t
  }
  const pt = (s, t) => [s * bx - t * bz, s * bz + t * bx]
  const q = [pt(s0, t0), pt(s1, t0), pt(s1, t1), pt(s0, t1)]
  if (area2D(q) < 0) q.reverse()
  return q
}

// Место для надстройки: прямоугольник целиком на крыше. У домов с двором и уголком середина контура — пустота
function onRoof(ring, x, z, c, s, w, d, tanks) {
  if (!inside2D(x, z, ring)) return false
  const hw = w / 2, hd = d / 2
  // Баки с водой уже стоят: 0.75 м — их радиус с запасом
  for (const [a, b] of tanks) { const u = Math.max(0, Math.abs(c * (a - x) - s * (b - z)) - hw), v = Math.max(0, Math.abs(s * (a - x) + c * (b - z)) - hd); if (u * u + v * v < 0.5625) return false }
  for (let i = 0; i < ring.length; i++) {
    // Ребро контура в осях прямоугольника: пересекает его — значит, часть надстройки висит за краем
    const a = ring[i], b = ring[(i + 1) % ring.length], ax = a[0] - x, az = a[1] - z, bx = b[0] - x, bz = b[1] - z
    const u0 = c * ax - s * az, v0 = s * ax + c * az, du = c * bx - s * bz - u0, dv = s * bx + c * bz - v0
    let t0 = 0, t1 = 1
    for (const [p, q] of [[-du, u0 + hw], [du, hw - u0], [-dv, v0 + hd], [dv, hd - v0]]) {
      if (Math.abs(p) < 1e-9) { if (q < 0) { t0 = 2; break } } else if (p < 0) t0 = Math.max(t0, q / p); else t1 = Math.min(t1, q / p)
    }
    if (t0 <= t1) return false
  }
  return true
}
function roofSpot(ring, x, z, yaw, w, d, tanks = []) {
  const c = Math.cos(yaw), s = Math.sin(yaw)
  if (onRoof(ring, x, z, c, s, w, d, tanks)) return [x, z]
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, best = null, bd = 1e9
  for (const p of ring) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]) }
  const st = Math.max(1, (x1 - x0) / 24, (z1 - z0) / 24)
  for (let i = x0 + st / 2; i < x1; i += st) for (let j = z0 + st / 2; j < z1; j += st) {
    const q = (i - x) ** 2 + (j - z) ** 2
    if (q < bd && onRoof(ring, i, j, c, s, w, d, tanks)) { bd = q; best = [i, j] }
  }
  return best
}

function pushMat4(out, x, y, z, ry, sx, sy, sz) {
  const c = Math.cos(ry), s = Math.sin(ry)
  out.push(c * sx, 0, -s * sx, 0, 0, sy, 0, 0, s * sz, 0, c * sz, 0, x, y, z, 1)
}

function buildBuildings(msg) {
  const { wid, nWorkers, nb, bHd, bLays, bRt, bRc, bWc, bCoords, bOff } = msg
  const chunks = new Map()
  const getCh = (cx, cz) => {
    const k = cx + ':' + cz
    let c = chunks.get(k)
    if (!c) chunks.set(k, (c = { key: k, wall: new PackedBuf(4), roof: new PackedBuf(3), wallFar: new PackedBuf(4), roofFar: new PackedBuf(3) }))
    return c
  }
  const tankM = [], boxM = [], boxC = [], eaveI = [], eaveV = []
  const blank = L_PLAIN * 33
  for (let bi = 0; bi < nb; bi++) {
    const s0 = bOff[bi], s1 = bOff[bi + 1]
    const x0 = bCoords[s0] / 10, z0 = bCoords[s0 + 1] / 10
    const cx = Math.floor(x0 / CH), cz = Math.floor(z0 / CH)
    // Детерминированное распределение чанков по воркерам без пересечений
    if ((((cx * 73856093) ^ (cz * 19349663)) >>> 0) % nWorkers !== wid) continue

    const ch = getCh(cx, cz)
    const m = (s1 - s0) >> 1
    const ring = new Array(m)
    for (let j = 0; j < m; j++) ring[j] = [bCoords[s0 + j * 2] / 10, bCoords[s0 + j * 2 + 1] / 10]
    const rnd = dice(bi + 1), rtRaw = bRt[bi], rt = rtRaw & 7, hipFail = (rtRaw & 8) !== 0
    const pitched = rt > 3, mat = rt & 3, h = bHd[bi] / 10, A = area2D(ring)
    const wr = Math.min(255, (LIN[bWc[bi * 3]] * 255 + 0.5) | 0), wg = Math.min(255, (LIN[bWc[bi * 3 + 1]] * 255 + 0.5) | 0), wb = Math.min(255, (LIN[bWc[bi * 3 + 2]] * 255 + 0.5) | 0)
    const pr = Math.min(255, (LIN[bWc[bi * 3]] * 0.96 * 255 + 0.5) | 0), pg = Math.min(255, (LIN[bWc[bi * 3 + 1]] * 0.96 * 255 + 0.5) | 0), pb = Math.min(255, (LIN[bWc[bi * 3 + 2]] * 0.96 * 255 + 0.5) | 0)
    const rr = Math.min(255, (LIN[bRc[bi * 3]] * 255 + 0.5) | 0), rg = Math.min(255, (LIN[bRc[bi * 3 + 1]] * 255 + 0.5) | 0), rb = Math.min(255, (LIN[bRc[bi * 3 + 2]] * 255 + 0.5) | 0)

    let faces = null, eave = h, rise = 0, gableData = null
    if (pitched) {
      const slope = mat === 2 ? 0.2 + rnd() * 0.12 : 0.42 + rnd() * 0.24
      const over = Math.min(0.75, 0.25 + Math.sqrt(Math.max(0, A)) * 0.04)
      const rect = m === 4 && A > 12
      if (rect && rnd() < (mat === 2 ? 0.85 : 0.5)) {
        const out = growRing(ring, over)
        const d01 = Math.hypot(ring[1][0] - ring[0][0], ring[1][1] - ring[0][1])
        const d12 = Math.hypot(ring[2][0] - ring[1][0], ring[2][1] - ring[1][1])
        const o = d01 >= d12 ? 0 : 1
        const a = (i) => out[(i + o) & 3], b = (i) => ring[(i + o) & 3]
        const mid = (p, q) => [(p[0] + q[0]) * 0.5, (p[1] + q[1]) * 0.5]
        rise = (Math.min(d01, d12) * 0.5) * slope; eave = Math.max(2.5, h - rise * 0.6)
        const ov = over * slope, top = eave + rise
        const m1 = mid(a(1), a(2)), m0 = mid(a(3), a(0)), g1 = mid(b(1), b(2)), g0 = mid(b(3), b(0))
        faces = [
          [[a(0)[0], eave - ov, a(0)[1]], [a(1)[0], eave - ov, a(1)[1]], [m1[0], top, m1[1]], [m0[0], top, m0[1]]],
          [[a(2)[0], eave - ov, a(2)[1]], [a(3)[0], eave - ov, a(3)[1]], [m0[0], top, m0[1]], [m1[0], top, m1[1]]],
        ]
        gableData = [[b(1), b(2), g1, top], [b(3), b(0), g0, top]]
        for (const [p, q, g, topY] of gableData) {
          const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-5, nx = (q[1] - p[1]) / l, nz = -(q[0] - p[0]) / l
          const v0 = ch.wall.v4(p[0], eave, p[1], nx, 0, nz, wr, wg, wb, 0, 1, blank, 1)
          const v1 = ch.wall.v4(q[0], eave, q[1], nx, 0, nz, wr, wg, wb, l / BAY, 1, blank, 1)
          const v2 = ch.wall.v4(g[0], topY - 0.02, g[1], nx, 0, nz, wr, wg, wb, l / BAY * 0.5, 1 + (topY - 0.02 - eave) / FLOOR, blank, 1)
          ch.wall.tri(v0, v2, v1)
        }
      } else if (!hipFail && m < 26) {
        const out = growRing(ring, over)
        let perim = 0; for (let i = 0; i < m; i++) perim += Math.hypot(ring[i][0] - ring[(i + 1) % m][0], ring[i][1] - ring[(i + 1) % m][1])
        const inr = (2 * A) / (perim || 1), r = hipRoof([out])
        if (r && r.faces?.length) {
          let maxT = inr * 0.5
          for (const f of r.faces) for (const q of f.poly) if (q[2] > maxT) maxT = q[2]
          rise = maxT * slope; eave = Math.max(2.5, h - rise * 0.55)
          const y0 = eave - over * slope
          faces = r.faces.map((f) => f.poly.map(([x, z, t]) => [x, y0 + t * slope, z]))
        }
      }
    }

    eaveI.push(bi); eaveV.push(eave)
    const n = Math.max(1, Math.round(eave / FLOOR)), top = faces ? eave : eave + (A > 60 ? 0.55 : 0.15)
    const seed = (bi % 997) + 1, lays = bLays[bi], lay = lays & 31, gr = lays >> 5, code = lay + gr * 32
    const vn = Math.max(0.01, n - 0.02)
    for (let i = 0; i < m; i++) {
      const a = ring[i], b = ring[(i + 1) % m], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) continue
      const nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l, u = Math.max(1, Math.round(l / BAY)), k = l < 2 ? blank : code
      const i0 = ch.wall.v4(a[0], 0, a[1], nx, 0, nz, wr, wg, wb, 0, 0, k, seed + i)
      const i1 = ch.wall.v4(b[0], 0, b[1], nx, 0, nz, wr, wg, wb, u, 0, k, seed + i)
      const i2 = ch.wall.v4(b[0], eave, b[1], nx, 0, nz, wr, wg, wb, u, vn, k, seed + i)
      const i3 = ch.wall.v4(a[0], eave, a[1], nx, 0, nz, wr, wg, wb, 0, vn, k, seed + i)
      ch.wall.tri(i0, i2, i1); ch.wall.tri(i0, i3, i2)
      if (!faces) {
        const j0 = ch.wall.v4(a[0], eave, a[1], nx, 0, nz, pr, pg, pb, 0, 1.85, blank, seed)
        const j1 = ch.wall.v4(b[0], eave, b[1], nx, 0, nz, pr, pg, pb, u, 1.85, blank, seed)
        const j2 = ch.wall.v4(b[0], top, b[1], nx, 0, nz, pr, pg, pb, u, 1.98, blank, seed)
        const j3 = ch.wall.v4(a[0], top, a[1], nx, 0, nz, pr, pg, pb, 0, 1.98, blank, seed)
        ch.wall.extra(j0, j2, j1); ch.wall.extra(j0, j3, j2)
        // Внутренняя сторона бортика: материал стен односторонний, а с высоты её видно
        const q0 = ch.wall.v4(a[0], eave, a[1], -nx, 0, -nz, pr, pg, pb, 0, 1.85, blank, seed)
        const q1 = ch.wall.v4(b[0], eave, b[1], -nx, 0, -nz, pr, pg, pb, u, 1.85, blank, seed)
        const q2 = ch.wall.v4(b[0], top, b[1], -nx, 0, -nz, pr, pg, pb, u, 1.98, blank, seed)
        const q3 = ch.wall.v4(a[0], top, a[1], -nx, 0, -nz, pr, pg, pb, 0, 1.98, blank, seed)
        ch.wall.extra(q0, q1, q2); ch.wall.extra(q0, q2, q3)
      }
    }
    if (faces) for (const f of faces) addRoofFace(ch.roof, f, rr, rg, rb, mat)
    else {
      addFlatRoof(ch.roof, ring, eave, rr, rg, rb, mat)
      if (A > 50) {
        let cx0 = 0, cz0 = 0; for (let i = 0; i < m; i++) { cx0 += ring[i][0]; cz0 += ring[i][1] }
        cx0 /= m; cz0 /= m
        const e = ring[(rnd() * m) | 0], x = cx0 * 0.6 + e[0] * 0.4, z = cz0 * 0.6 + e[1] * 0.4
        const yaw = Math.atan2(ring[1][0] - ring[0][0], ring[1][1] - ring[0][1])
        const tanks = []
        if (rnd() < 0.55) {
          const cnt = 1 + ((rnd() * 3) | 0)
          for (let q = 0; q < cnt; q++) if (inside2D(x + q * 1.5, z, ring)) { tanks.push([x + q * 1.5, z]); pushMat4(tankM, x + q * 1.5, eave, z, yaw, 1, 1, 1) }
        }
        if (A > 130 && h > 9) {
          const w = 3 + rnd() * 2, d = 3 + rnd() * 3, at = roofSpot(ring, cx0, cz0, yaw, w, d, tanks)
          if (at) {
            pushMat4(boxM, at[0], eave, at[1], yaw, w, 2.6, d)
            boxC.push((bWc[bi * 3] << 16) | (bWc[bi * 3 + 1] << 8) | bWc[bi * 3 + 2])
          }
        }
      }
    }

    // Дальний LOD1 (> 220 м от края чанка): крупные ориентиры (A>600) хранят точный контур, мелкие дома упрощены до OBB
    // (дом с двором узнаём по разрезу — повторным вершинам; прямоугольник залил бы двор)
    const yard = m > 7 && new Set(ring.map((p) => p[0] + ',' + p[1])).size < m
    const fr = (m > 4 && A <= 600 && !yard) ? fastOBB(ring) : ring
    const fy = faces ? eave + rise * 0.45 : eave
    for (let i = 0; i < fr.length; i++) {
      const a = fr[i], b = fr[(i + 1) % fr.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) continue
      const nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l, u = Math.max(1, Math.round(l / BAY)), k = l < 2 ? blank : code
      const i0 = ch.wallFar.v4(a[0], 0, a[1], nx, 0, nz, wr, wg, wb, 0, 0, k, seed + i)
      const i1 = ch.wallFar.v4(b[0], 0, b[1], nx, 0, nz, wr, wg, wb, u, 0, k, seed + i)
      const i2 = ch.wallFar.v4(b[0], eave, b[1], nx, 0, nz, wr, wg, wb, u, vn, k, seed + i)
      const i3 = ch.wallFar.v4(a[0], eave, a[1], nx, 0, nz, wr, wg, wb, 0, vn, k, seed + i)
      ch.wallFar.tri(i0, i2, i1); ch.wallFar.tri(i0, i3, i2)
    }
    if (gableData && faces && faces.length === 2) {
      for (const f of faces) addRoofFace(ch.roofFar, f, rr, rg, rb, mat)
      for (const [p, q, g, topY] of gableData) {
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-5, nx = (q[1] - p[1]) / l, nz = -(q[0] - p[0]) / l
        const v0 = ch.wallFar.v4(p[0], eave, p[1], nx, 0, nz, wr, wg, wb, 0, 1, blank, 1)
        const v1 = ch.wallFar.v4(q[0], eave, q[1], nx, 0, nz, wr, wg, wb, l / BAY, 1, blank, 1)
        const v2 = ch.wallFar.v4(g[0], topY - 0.02, g[1], nx, 0, nz, wr, wg, wb, l / BAY * 0.5, 1 + (topY - 0.02 - eave) / FLOOR, blank, 1)
        ch.wallFar.tri(v0, v2, v1)
      }
    } else if (faces) {
      // Пирамидка/упрощённая крыша для дальнего LOD
      const box4 = fr.length === 4 ? fr : fastOBB(ring)
      const cx0 = (box4[0][0] + box4[1][0] + box4[2][0] + box4[3][0]) * 0.25
      const cz0 = (box4[0][1] + box4[1][1] + box4[2][1] + box4[3][1]) * 0.25
      const topY = eave + rise
      for (let i = 0; i < 4; i++) {
        const a = box4[i], b = box4[(i + 1) & 3]
        addRoofFace(ch.roofFar, [[a[0], eave, a[1]], [b[0], eave, b[1]], [cx0, topY, cz0]], rr, rg, rb, mat)
      }
    } else {
      addFlatRoof(ch.roofFar, fr, fy, rr, rg, rb, mat)
    }
  }

  const transfers = [], outChunks = []
  for (const ch of chunks.values()) {
    outChunks.push({
      key: ch.key,
      wall: ch.wall.finish(transfers),
      roof: ch.roof.finish(transfers),
      wallFar: ch.wallFar.finish(transfers),
      roofFar: ch.roofFar.finish(transfers),
    })
  }
  const tArr = new Float32Array(tankM), bArr = new Float32Array(boxM), cArr = new Uint32Array(boxC), eI = new Uint32Array(eaveI), eV = new Float32Array(eaveV)
  transfers.push(eI.buffer, eV.buffer, tArr.buffer, bArr.buffer, cArr.buffer)
  return { payload: { wid, chunks: outChunks, tankM: tArr, boxM: bArr, boxC: cArr, eaveI: eI, eaveV: eV }, transfers }
}

// ── Дороги в воркере: чанки 1800 м, объединённые тротуары/тропы, дедупликация 8-угольных дисков ──
function buildRoads(msg) {
  const { nr, rK, rWd, rKind, rLen, rHasY, rPts, rYs, rOne, rN, rHasW, rWs, rNf, signals } = msg
  const big = (k) => k <= 3
  const arms = new Map(), mainAt = new Set(), net = []

  // Проход 1: перекрёстки и главные узлы
  let rp = 0
  const rOff = new Uint32Array(nr), ryOff = new Uint32Array(nr), wide = new Array(nr) // полуширина в каждой точке или null
  let ry = 0, rw = 0
  for (let r = 0; r < nr; r++) {
    rOff[r] = rp; ryOff[r] = ry
    const l = rLen[r], k = rK[r]
    wide[r] = rHasW[r] ? Array.from(rWs.subarray(rw, (rw += l)), (v) => v / 20) : null
    net.push([k, rWd[r] / 20, rPts.subarray(rp, rp + l * 2), rHasY[r] ? rYs.subarray(ry, ry + l) : null, rOne[r], rN[r], wide[r], rNf[r]])
    if (k <= 6) {
      for (let i = 0; i < l; i++) {
        const key = rPts[rp + i * 2] + ',' + rPts[rp + i * 2 + 1]
        arms.set(key, (arms.get(key) || 0) + (i === 0 || i === l - 1 ? 1 : 2))
        if (k <= 3) mainAt.add(key)
      }
    }
    rp += l * 2
    if (rHasY[r]) ry += l
  }

  const cross = junctions(net, signals)
  const RCH = 1400
  const mk = () => {
    const m = new Map(), discs = new Map()
    return {
      m, discs,
      at(x, z) { const k = Math.floor(x / RCH) + ':' + Math.floor(z / RCH); return m.get(k) || m.set(k, new RoadBuf()).get(k) },
      // w и kind — как у полотна, которое диск закрывает: оттенок тот же. Диск на 12 мм ниже полотна, иначе они мерцают
      addDisc(x, z, r, y, w, kind, crown = 0) {
        const k = Math.round(x * 5) + ':' + Math.round(z * 5) + ':' + Math.round(y * 10) + ':' + kind
        const prev = discs.get(k)
        if (!prev || r > prev[2]) discs.set(k, [x, z, r, y - 0.012, w, kind, crown])
      },
    }
  }
  const walk = mk(), asph = mk()
  // crown — выпуклость полотна, как у настоящей дороги: середина выше краёв. Где две дороги расходятся под острым углом,
  // их полотна лежат друг на друге; середина одной закрывает бордюр другой, и полосы не мерцают
  const CROWN = 0.05
  // half — полуширина: одна на всю ленту или своя в каждой точке
  const ribbon = (buf, pts, half, y, k0, k1, k2, ys, v0 = 0, v1 = 0, crown = 0) => {
    const m = pts.length; if (m < 2) return
    let len = v0; const ls = new Float32Array(m); ls[0] = v0
    for (let i = 1; i < m; i++) ls[i] = (len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
    if (len - v0 < 0.2) return
    len += v1
    let p0 = -1, p1 = -1, pm = -1
    for (let i = 0; i < m; i++) {
      const a = pts[i > 0 ? i - 1 : 0], b = pts[i], c = pts[i < m - 1 ? i + 1 : m - 1]
      let n1x = b[1] - a[1], n1z = a[0] - b[0], n2x = c[1] - b[1], n2z = b[0] - c[0]
      let l1 = Math.hypot(n1x, n1z), l2 = Math.hypot(n2x, n2z)
      if (l1 < 1e-4) { n1x = n2x; n1z = n2z; l1 = l2 }
      if (l2 < 1e-4) { n2x = n1x; n2z = n1z; l2 = l1 }
      l1 = l1 || 1; l2 = l2 || 1
      const px = n1x / l1, pz = n1z / l1, qx = n2x / l2, qz = n2z / l2
      const hw = typeof half === 'number' ? half : half[i], k = hw / Math.max(0.5, 1 + px * qx + pz * qz)
      const ox = (px + qx) * k, oz = (pz + qz) * k, h = y + (ys ? ys[i] : 0)
      const i0 = buf.v(b[0] - ox, h, b[1] - oz, -hw, ls[i], len, hw, k0, k1, k2)
      const i1 = buf.v(b[0] + ox, h, b[1] + oz, hw, ls[i], len, hw, k0, k1, k2)
      if (crown) {
        const im = buf.v(b[0], h + crown, b[1], 0, ls[i], len, hw, k0, k1, k2)
        if (p0 >= 0) { buf.tri(p0, i0, pm); buf.tri(i0, im, pm); buf.tri(pm, im, p1); buf.tri(im, i1, p1) }
        pm = im
      } else if (p0 >= 0) { buf.tri(p0, i0, p1); buf.tri(i0, i1, p1) }
      p0 = i0; p1 = i1
    }
  }
  const emitDiscs = (layer) => {
    const N = 12, step = (2 * Math.PI) / N
    const cos = new Float32Array(N), sin = new Float32Array(N)
    for (let i = 0; i < N; i++) { cos[i] = Math.cos(i * step); sin[i] = Math.sin(i * step) }
    for (const [x, z, r, y, w, kind, crown] of layer.discs.values()) {
      const buf = layer.at(x, z)
      const c = buf.v(x, y + crown, z, 0, 0, 0, w, kind, 0, 0)
      const first = buf.v(x + cos[0] * r, y, z + sin[0] * r, 0, 0, 0, w, kind, 0, 0)
      let prev = first
      for (let i = 1; i < N; i++) {
        const v = buf.v(x + cos[i] * r, y, z + sin[i] * r, 0, 0, 0, w, kind, 0, 0)
        buf.extra(c, v, prev); prev = v
      }
      buf.extra(c, first, prev)
    }
  }

  const SIDE = { 1: 2.4, 2: 1.7 }
  for (let r = 0; r < nr; r++) {
    const k = rK[r], wd = rWd[r], kind = rKind[r], one = rOne[r], n = rN[r], l = rLen[r]
    const ro = rOff[r], hasY = rHasY[r], yo = ryOff[r]
    const p = new Array(l); for (let i = 0; i < l; i++) p[i] = [rPts[ro + i * 2] / 10, rPts[ro + i * 2 + 1] / 10]
    const Y = hasY ? new Float32Array(l) : null
    if (Y) for (let i = 0; i < l; i++) Y[i] = rYs[yo + i] / 10
    // Вид разметки: 2 — в одну сторону, около 1 — в две; десятые доли сдвигают разделительную, если полос в стороны не поровну
    const split = 1 + (rNf[r] ? (n - 2 * rNf[r]) * 0.1 : 0)
    const hw = wd / 20, W = wide[r], half = (i) => (W ? W[i] : hw), end = (i) => (Y ? Y[i ? l - 1 : 0] : 0)
    if (k > 6 && k !== 13) {
      const f = walk.at(p[0][0], p[0][1])
      ribbon(f, p, hw, 0.034, k === 7 ? 1 : 0, 0, 0, Y)
      if (!Y) { const t = k === 7 ? 1 : 0; walk.addDisc(p[0][0], p[0][1], hw, 0.034, hw, t); walk.addDisc(p[l - 1][0], p[l - 1][1], hw, 0.034, hw, t) }
      continue
    }
    const sw = kind === 1 && !big(k) ? 0 : SIDE[kind] ?? (kind || !big(k) ? 0 : k === 3 ? 1.6 : 2.4)
    if (sw) {
      const flat = (i) => !Y || kind === 2 || Math.abs(Y[i]) < 0.06
      let a = []
      const put = () => {
        if (a.length > 1) ribbon(walk.at(p[0][0], p[0][1]), a.map((i) => p[i]), W ? a.map((i) => W[i] + sw) : hw + sw, 0.03, 1, 0, 0, kind === 2 ? a.map((i) => Y[i]) : null)
        a = []
      }
      for (let i = 0; i < l; i++) flat(i) ? a.push(i) : put()
      put()
      if (!kind) {
        if (Math.abs(end(0)) < 0.06) walk.addDisc(p[0][0], p[0][1], half(0) + sw, 0.03, half(0) + sw, 1)
        if (Math.abs(end(1)) < 0.06) walk.addDisc(p[l - 1][0], p[l - 1][1], half(l - 1) + sw, 0.03, half(l - 1) + sw, 1)
      }
    }
    const layer = asph, buf = layer.at(p[0][0], p[0][1]), y = big(k) ? 0.05 : 0.055, crown = big(k) ? CROWN : 0
    let run = [p[0]], ryA = [end(0)], start = 0; const dmKey = (i) => rPts[ro + i * 2] + ',' + rPts[ro + i * 2 + 1]
    const lit = (i, j) => j >= 0 && j < l && !!cross.stop.get(dmKey(i) + '|' + dmKey(j))?.sig // у светофора разметка есть и на малой улице
    const cut = (i) => { const q = rPts[ro + i * 2] + ',' + rPts[ro + i * 2 + 1]; return (big(k) && (arms.get(q) || 0) > 2 && mainAt.has(q)) || lit(i, i - 1) || lit(i, i + 1) }
    const node = (i) => cut(i) || (arms.get(rPts[ro + i * 2] + ',' + rPts[ro + i * 2 + 1]) || 0) < 2
    let from = node(0)
    for (let i = 1; i < l; i++) {
      run.push(p[i]); ryA.push(Y ? Y[i] : 0)
      const last = i === l - 1
      if (last || cut(i)) {
        const to = node(i)
        // Край перекрёстка в полуметрах и что на нём нарисовано: 1 — переход и стоп-линия, 2 — только переход
        const side = (on, a, b) => { const q = on ? cross.stop.get(dmKey(a) + '|' + dmKey(b)) : null; return q && (big(k) || q.sig) ? Math.max(1, Math.min(120, Math.round(q.edge * 2))) + 128 * (q.sig ? (q.line ? 1 : 2) : 0) : 0 }
        ribbon(buf, run, W ? W.slice(start, i + 1) : hw, y, big(k) ? (one ? 2 : split) : (from && lit(start, start + 1)) || (to && lit(i, i - 1)) ? (one ? 2 : 1) : 0, (big(k) ? n || 1 : 1) + (k <= 2 ? 0.5 : 0) + 16 * side(to, i, i - 1), side(from, start, start + 1), ryA, from ? 0 : 9, to ? 0 : 9, crown)
        layer.addDisc(run[0][0], run[0][1], half(start), y + ryA[0], half(start), 0, crown)
        layer.addDisc(run[run.length - 1][0], run[run.length - 1][1], half(i), y + ryA[ryA.length - 1], half(i), 0, crown)
        run = [p[i]]; ryA = [Y ? Y[i] : 0]; from = to; start = i
      }
    }
  }
  emitDiscs(walk); emitDiscs(asph)

  const transfers = []
  const packLayer = (layer) => {
    const out = []
    for (const b of layer.m.values()) { const g = b.finish(transfers); if (g) out.push(g) }
    return out
  }
  return {
    payload: { walk: packLayer(walk), asph: packLayer(asph), arms: [...arms], cross: { stop: [...cross.stop], poles: cross.poles } },
    transfers,
  }
}

// ── Фоновый рендер растра карты города на OffscreenCanvas (0 мс блокировки главного потока) ──
async function buildMapTiers(msg) {
  const { box, air, greens, yards, water, walls, malls, temples, chedis, nb, bCoords, bOff, nr, rK, rLen, rPts } = msg
  const [x0, z0, x1, z1] = box, S = 0.75, W = Math.round((x1 - x0) * S), H = Math.round((z1 - z0) * S)
  const cv = new OffscreenCanvas(W, H), c = cv.getContext('2d')
  c.fillStyle = '#2a211b'; c.fillRect(0, 0, W, H)
  c.setTransform(S, 0, 0, S, -x0 * S, -z0 * S)
  const ring = (p) => { for (let i = 0; i < p.length; i += 2) i ? c.lineTo(p[i] / 10, p[i + 1] / 10) : c.moveTo(p[i] / 10, p[i + 1] / 10); c.closePath() }
  c.fillStyle = '#3c5232'; c.beginPath(); for (const g of greens) ring(g[1]); c.fill()
  c.fillStyle = '#4b3a28'; c.beginPath(); for (const y of yards) ring(y); c.fill()
  c.fillStyle = '#3f8696'; c.beginPath(); for (const w of water) for (let i = 1; i < w.length; i++) ring(w[i]); c.fill('evenodd')
  c.lineCap = c.lineJoin = 'round'
  if (air) { c.fillStyle = '#6d655a'; c.beginPath(); for (const a of air.aprons) ring(a); c.fill(); for (const [l, col] of [[air.taxi, '#5f584f'], [air.runway, '#8d867a']]) { c.strokeStyle = col; for (const [w, p] of l) { c.lineWidth = w / 10; c.beginPath(); for (let i = 0; i < p.length; i += 2) i ? c.lineTo(p[i] / 10, p[i + 1] / 10) : c.moveTo(p[i] / 10, p[i + 1] / 10); c.stroke() } } }
  const Wd = [1.6, 3.4, 5.4, 11], M = [0, 0.5, 0.9, 1.8], Al = [0.55, 0.6, 0.9, 0.9]
  for (let g = 1; g < 4; g++) {
    c.strokeStyle = g === 3 ? '#e2c594' : '#a58c6c'; c.globalAlpha = Al[g]; c.lineWidth = Math.max(Wd[g], M[g] / S)
    c.beginPath()
    let rp = 0
    for (let r = 0; r < nr; r++) {
      const k = rK[r], l = rLen[r], grp = k <= 3 ? 3 : k <= 5 || k === 13 ? 2 : k === 6 ? 1 : 0
      if (grp === g) {
        c.moveTo(rPts[rp] / 10, rPts[rp + 1] / 10)
        for (let i = 1; i < l; i++) c.lineTo(rPts[rp + i * 2] / 10, rPts[rp + i * 2 + 1] / 10)
      }
      rp += l * 2
    }
    c.stroke()
  }
  c.globalAlpha = 1
  c.fillStyle = '#6b5545'; c.beginPath()
  for (let i = 0; i < nb; i++) {
    if (i % 500 === 499) { c.fill(); c.beginPath() } // порциями: один контур на все дома заливался 18 с, и мини-карта стояла пустой
    const s0 = bOff[i], s1 = bOff[i + 1]
    c.moveTo(bCoords[s0] / 10, bCoords[s0 + 1] / 10)
    for (let j = s0 + 2; j < s1; j += 2) c.lineTo(bCoords[j] / 10, bCoords[j + 1] / 10)
    c.closePath()
  }
  for (const m of malls) ring(m[2])
  c.fill()
  c.fillStyle = '#f0b64a'; c.beginPath()
  const boxP = (x, z, w, d, a) => {
    const cs = Math.cos(a), sn = Math.sin(a)
    for (let q = 0; q < 4; q++) {
      const i = q === 0 || q === 3 ? -1 : 1, j = q < 2 ? -1 : 1
      const X = x + (i * w * cs - j * d * sn) * 0.5, Z = z + (i * w * sn + j * d * cs) * 0.5
      q ? c.lineTo(X, Z) : c.moveTo(X, Z)
    }
    c.closePath()
  }
  for (const t of temples) boxP(t[0] / 10, t[1] / 10, t[2] / 10, t[3] / 10, t[4] / 1000)
  for (const t of chedis) boxP(t[0] / 10, t[1] / 10, t[2] / 10, t[2] / 10, t[4] / 1000)
  boxP(219.8, -607.7, 11, 11, 0)
  c.fill()
  c.fillStyle = '#d2764a'; c.strokeStyle = '#d2764a'; c.lineWidth = 1.5 / S
  c.beginPath(); for (const w of walls) ring(w[1]); c.fill(); c.stroke()

  const b0 = cv.transferToImageBitmap()
  const tiers = [b0]
  let w = W, h = H
  for (let i = 1; i < 4; i++) {
    w >>= 1; h >>= 1
    const q = new OffscreenCanvas(w, h), qc = q.getContext('2d')
    qc.imageSmoothingQuality = 'high'
    qc.drawImage(tiers[i - 1], 0, 0, w, h)
    tiers.push(q.transferToImageBitmap())
  }
  return { payload: { tiers }, transfers: tiers }
}

self.onmessage = async (e) => {
  const { task, id } = e.data
  try {
    if (task === 'buildings') {
      const { payload, transfers } = buildBuildings(e.data)
      self.postMessage({ id, task, payload }, transfers)
    } else if (task === 'roads') {
      const { payload, transfers } = buildRoads(e.data)
      self.postMessage({ id, task, payload }, transfers)
    } else if (task === 'map') {
      const { payload, transfers } = await buildMapTiers(e.data)
      self.postMessage({ id, task, payload }, transfers)
    }
  } catch (err) {
    self.postMessage({ id, task, error: err.message || String(err) })
  }
}
