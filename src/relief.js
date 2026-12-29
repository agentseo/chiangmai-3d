// Объём фасадов рядом с игроком: рамы, подоконники, балконы, козырьки, маркизы, кондиционеры.
// Рисунок пролёта живёт в атласе (src/facades.js), здесь те же детали стоят настоящими брусками поверх него, в тех же местах.
// Далеко их не видно, поэтому хранить их по всему городу незачем: набор пересобирается вокруг игрока.
import * as T from 'three'
import { merge, brick } from './util.js'
import { L } from './facades.js'
const BAY = 4, FLOOR = 3.3, NEAR = 58, FAR = 120, CELL = 40
const FRAME = 0xe9e6df, BROWN = 0x7b4f33, CLAY = 0x8a5238, STEEL = 0xd8d8d2, DARK = 0x2a2d30
// Прямоугольник в точках атласа (256×256, y сверху вниз) → брусок, который выступает из стены от z0 на d метров
const at = (x, y, w, h, z0, d, c) => brick(BAY - ((x + w / 2) / 256) * BAY, FLOOR - ((y + h / 2) / 256) * FLOOR, z0 + d / 2, (w / 256) * BAY, (h / 256) * FLOOR, d, c)
const frame = (x, y, w, h, c = FRAME, d = 0.08, b = 5) => [at(x - b, y - b, w + 2 * b, b, 0, d, c), at(x - b, y, b, h, 0, d, c), at(x + w, y, b, h, 0, d, c), at(x - b - 2, y + h, w + 2 * b + 4, b + 1, 0, d + 0.07, c)]
const bars = (x, y, w, h, n, c = FRAME) => Array.from({ length: n - 1 }, (_, i) => at(x + (w * (i + 1)) / n - 2, y, 4, h, 0, 0.05, c))
const ac = (x, y) => [at(x, y, 46, 30, 0.04, 0.3, STEEL), at(x + 6, y + 4, 22, 22, 0.34, 0.012, 0x8b8b86), at(x + 4, y + 30, 3, 5, 0, 0.32, 0x77777a), at(x + 39, y + 30, 3, 5, 0, 0.32, 0x77777a)]
// Навес: пластина с наклоном наружу
const shed = (x, y, w, d, c, drop = 0.22, t = 0.05) => ({ geo: new T.BoxGeometry((w / 256) * BAY, t, Math.hypot(d, drop)), x: BAY - ((x + w / 2) / 256) * BAY, y: FLOOR - (y / 256) * FLOOR - drop / 2, z: d / 2, rx: Math.atan2(drop, d), c })
const W = 0xffffff
// Лицо вывески в 28 см от стены: что выступает дальше 20 см, держим в far — под вывеской эти детали не строим
// fix — свои цвета, tint — красится цветом дома; near — мелочь, видна только вблизи, far — крупное
const KIT = {
  louvre: { near: { fix: [22, 98, 174].flatMap((x) => [...frame(x, 64, 60, 122, 0xf0ede6), at(x + 29, 64, 2, 122, 0, 0.05, 0x4c665c)]).concat(at(12, 194, 232, 10, 0, 0.16, 0xe8e4da)) } },
  hotel: { near: { fix: [26, 142].flatMap((x) => [...frame(x, 54, 88, 134, 0x6b4a34), ...bars(x, 54, 88, 134, 2, 0x6b4a34), at(x - 10, 192, 108, 9, 0, 0.2, 0xe4d8c0)]), tint: [at(0, 238, 256, 18, 0, 0.12, W)] } },
  balcony: {
    near: { fix: Array.from({ length: 15 }, (_, i) => at(8 + i * 16.6, 164, 3, 66, 0.83, 0.03, 0xefece4)) },
    far: { fix: [[34, 84], [142, 80]].flatMap(([x, w]) => [at(x, 48, w, 182, 0.01, 0.03, DARK), ...frame(x, 48, w, 182, BROWN, 0.09), at(x + w / 2 - 3, 48, 6, 182, 0.03, 0.05, BROWN)]).concat(at(0, 156, 256, 6, 0.81, 0.08, 0xefece4), at(0, 156, 5, 74, 0.81, 0.08, 0xefece4), at(251, 156, 5, 74, 0.81, 0.08, 0xefece4), at(0, 156, 4, 5, 0, 0.82, 0xefece4), at(252, 156, 4, 5, 0, 0.82, 0xefece4)), tint: [at(0, 230, 256, 14, 0, 0.92, W), at(0, 150, 29, 80, 0, 0.02, W), at(123, 150, 14, 80, 0, 0.02, W), at(227, 150, 29, 80, 0, 0.02, W)] },
  },
  house: { near: { fix: [...frame(54, 62, 148, 108), ...bars(54, 62, 148, 108, 3)] }, far: { fix: [shed(40, 44, 176, 0.5, CLAY, 0.12), ...ac(6, 184)] } },
  houseDoor: { near: { fix: [...frame(20, 70, 90, 92), ...bars(20, 70, 90, 92, 2), at(136, 48, 6, 208, 0, 0.1, 0x55331d), at(230, 48, 6, 208, 0, 0.1, 0x55331d), at(136, 48, 100, 6, 0, 0.1, 0x55331d), at(178, 156, 4, 12, 0, 0.07, 0xc9b27a)] }, far: { fix: [shed(126, 38, 120, 0.75, CLAY, 0.16, 0.07)] } },
  teak: { near: { fix: [40, 142].flatMap((x) => [...frame(x, 68, 74, 112, 0x4a2c1a, 0.09, 6), at(x + 35, 68, 4, 112, 0, 0.06, 0x4a2c1a)]).concat(at(0, 0, 256, 10, 0, 0.14, 0x3d2617)) } },
  small: { near: { fix: [...frame(96, 74, 62, 62), ...bars(96, 74, 62, 62, 2)] } },
  condo: { far: { tint: [at(0, 224, 256, 14, 0, 0.95, W), at(0, 20, 5, 204, 0, 0.95, W)], fix: [at(5, 166, 251, 58, 0.88, 0.03, 0x7fa0a8), at(5, 162, 251, 5, 0.86, 0.07, 0xd8dcdc)] } },
  condoAC: { near: { fix: [...frame(20, 60, 126, 150, 0xbcc3c4), ...bars(20, 60, 126, 150, 2, 0xbcc3c4)] }, far: { fix: [...ac(182, 64), ...ac(182, 128)], tint: [at(0, 234, 256, 14, 0, 0.32, W)] } },
  school: { near: { fix: [...frame(8, 70, 240, 96, 0xe8e4da), ...bars(8, 70, 240, 96, 6, 0xe8e4da)] }, far: { tint: [at(0, 56, 256, 10, 0, 0.3, W)] } },
  shopglass: { near: { fix: [at(8, 68, 6, 188, 0, 0.09, 0xc8c6c0), at(242, 68, 6, 188, 0, 0.09, 0xc8c6c0), at(122, 74, 12, 178, 0, 0.07, 0xc8c6c0), at(14, 68, 228, 6, 0, 0.09, 0xc8c6c0), at(14, 246, 228, 10, 0, 0.12, 0x8d8a84)], tint: [at(0, 30, 8, 226, 0, 0.16, W), at(248, 30, 8, 226, 0, 0.16, W)] } },
  open: { near: { fix: [at(0, 34, 256, 13, 0, 0.12, 0x7a5a3a)], tint: [at(0, 47, 10, 209, 0, 0.18, W), at(246, 47, 10, 209, 0, 0.18, W)] } },
  shutter: { far: { fix: [at(12, 44, 232, 18, 0, 0.24, 0x5d6266)] }, near: { fix: [at(10, 62, 6, 194, 0, 0.09, 0x6b7074), at(240, 62, 6, 194, 0, 0.09, 0x6b7074), at(14, 246, 228, 8, 0, 0.06, 0x5d6266)] } },
  curtain: { near: { fix: [0, 64, 128, 192].map((x) => at(x, 0, 4, 218, 0, 0.1, 0x8fa3ac)).concat(at(0, 218, 256, 8, 0, 0.14, 0x9fb1b8)) } },
  mall: { near: { fix: [0, 64, 128, 192].map((x) => at(x, 0, 5, 250, 0, 0.12, 0xd9d6cf)) } },
  brick: { near: { fix: [34, 146].flatMap((x) => [...frame(x, 62, 76, 128, 0xe9e0cc, 0.09, 7), at(x + 37, 62, 2, 128, 0, 0.05, 0x3c4a3e), at(x - 12, 196, 100, 10, 0, 0.2, 0xe9e0cc)]).concat(at(0, 0, 256, 12, 0, 0.14, 0xe4dac4)) } },
}
const AWN = [0xb8452f, 0x2f6b4f, 0x31557f, 0xd9a13a, 0xe8e2d2, 0x7a3f2b, 0x3e8a8a]
const hash = (n) => { n = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); n ^= n >>> 13; n = Math.imul(n, 0xc2b2ae35); return ((n ^ (n >>> 16)) >>> 0) / 4294967296 }

export function relief(scene, raw, eaves, hit) {
  const mtl = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 }), nb = raw.nb
  // Свои копии: общий буфер data.bin после старта освобождается
  const lays = new Uint16Array(raw.bLays), wc = new Uint8Array(raw.bWc), xy = raw.bCoords, off = raw.bOff
  const kinds = [], byLayer = new Map()
  const add = (parts, far, tint, cap) => { const m = new T.InstancedMesh(merge(parts), mtl, cap); m.name = 'relief'; m.frustumCulled = false; m.count = 0; m.castShadow = far; m.receiveShadow = true; m.matrixAutoUpdate = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); if (tint) { m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3); m.instanceColor.setUsage(T.DynamicDrawUsage) } scene.add(m); return kinds.push({ m, far, tint, cap, n: 0 }) - 1 }
  for (const [name, k] of Object.entries(KIT)) byLayer.set(L[name], ['near', 'far'].flatMap((r) => ['fix', 'tint'].filter((q) => k[r]?.[q]).map((q) => add(k[r][q], r === 'far', q === 'tint', r === 'far' ? 2600 : 2200))))
  // out — выступает из стены: крупные детали и прутья балкона, они без плиты не висят
  for (const k of kinds) k.out = k.far; for (const k of byLayer.get(L.balcony)) kinds[k].out = true
  // Маркиза: белая геометрия, цвет ткани у каждого дома свой; бахрома по краю
  const awning = add([shed(2, 44, 252, 0.8, W, 0.36, 0.03), brick(2, 2.27, 0.79, 3.92, 0.16, 0.025, W)], true, true, 1600)
  const grid = new Map(), mid = new Float32Array(nb * 2)
  for (let i = 0; i < nb; i++) { let x = 0, z = 0; const n = (off[i + 1] - off[i]) / 2; for (let j = off[i]; j < off[i + 1]; j += 2) { x += xy[j]; z += xy[j + 1] } mid[i * 2] = x / n / 10; mid[i * 2 + 1] = z / n / 10; const k = Math.floor(mid[i * 2] / CELL) * 4096 + Math.floor(mid[i * 2 + 1] / CELL); (grid.get(k) || grid.set(k, []).get(k)).push(i) }
  // Пролёты дома: [вид, x, z, y, nx, nz, sx, sy, крупное?]. Глухие стены между соседями пропускаем
  const cache = new Map()
  // Над лавкой с вывеской балкон и навес не строим: они закрывают надпись
  const shown = new Map(), key = (x, z) => Math.floor(x / 10) * 4096 + Math.floor(z / 10)
  const board = (x, z, tx, tz, bw, y0, y1) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const s of shown.get(key(x + i * 10, z + j * 10)) || []) { const dx = s.x - x, dz = s.z - z; if (Math.abs(dx * tz - dz * tx) < 0.6 && Math.abs(dx * tx + dz * tz) < (bw + s.W) / 2 + 0.3 && s.y + s.h / 2 > y0 && s.y - s.h / 2 < y1) return true } return false }
  // Вывеска во внутреннем углу: детали боковой стены, которые выступают на d метров, не должны заходить перед ней
  const beside = (ax, az, bx, bz, nx, nz, d, y0, y1) => { const x = (ax + bx) / 2, z = (az + bz) / 2; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const s of shown.get(key(x + i * 10, z + j * 10)) || []) { const sx = Math.sin(s.yaw), sz = Math.cos(s.yaw); if (Math.abs(sx * nx + sz * nz) > 0.8 || s.y + s.h / 2 < y0 || s.y - s.h / 2 > y1) continue; for (const e of [0, d / 2, d]) for (const q of [0, 0.25, 0.5, 0.75, 1]) { const px = ax + (bx - ax) * q + nx * e - s.x, pz = az + (bz - az) * q + nz * e - s.z, f = px * sx + pz * sz; if (f > -0.1 && f < 4 && Math.abs(px * sz - pz * sx) < s.W / 2 + 0.05) return true } } return false }
  const cells = (b) => {
    const o = [], eave = eaves[b]; if (!(eave > 0)) return o
    const s = off[b], m = (off[b + 1] - s) / 2, n = Math.max(1, Math.round(eave / FLOOR)), fh = eave / Math.max(0.01, n - 0.02), lay = lays[b] & 31, gr = lays[b] >> 5, awn = eave > 3.9 && (gr === L.shopglass || gr === L.open) && hash(b) < 0.7
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m, ax = xy[s + i * 2] / 10, az = xy[s + i * 2 + 1] / 10, dx = xy[s + j * 2] / 10 - ax, dz = xy[s + j * 2 + 1] / 10 - az, l = Math.hypot(dx, dz); if (l < 2) continue
      const nx = dz / l, nz = -dx / l, u = Math.max(1, Math.round(l / BAY)), bw = l / u
      for (let q = 0; q < u; q++) {
        const mx = ax + (dx * (q + 0.5)) / u, mz = az + (dz * (q + 0.5)) / u, ex = ax + (dx * (q + 1)) / u, ez = az + (dz * (q + 1)) / u
        for (let v = 0; v < n; v++) {
          const y = v * fh, near = hit(mx + nx * 0.4, mz + nz * 0.4, y + 1.5), wide = !near && [-0.45, 0, 0.45].every((t) => !hit(mx + nx * 1.1 + (dx / l) * bw * t, mz + nz * 1.1 + (dz / l) * bw * t, y + 1.5)); if (near) continue
          const sign = board(mx, mz, dx / l, dz / l, bw, y - 0.2, y + fh), s0 = [ax + (dx * q) / u, az + (dz * q) / u, ex, ez, nx, nz], side = beside(...s0, 1, y - 0.6, y + fh), tight = side && beside(...s0, 0.2, y - 0.6, y + fh)
          for (const k of byLayer.get(v ? lay : gr) || []) if (kinds[k].out ? wide && !sign && !side : !tight) o.push([k, ex, ez, y, nx, nz, bw / BAY, fh / FLOOR])
          if (!v && awn && wide && !side && !board(mx, mz, dx / l, dz / l, bw, 2, 2.95)) o.push([awning, ex, ez, y, nx, nz, bw / BAY, 1])
        }
      }
    }
    return o
  }
  let px = 1e9, py = 0, pz = 0, pend = false; const tc = new T.Color()
  const lin = new Float32Array(256); for (let i = 0; i < 256; i++) lin[i] = tc.setRGB(i / 255, 0, 0, T.SRGBColorSpace).r
  const awnC = AWN.map((c) => { const q = new T.Color(c); return [q.r, q.g, q.b] })
  return {
    cells, kinds,
    boards(list) { shown.clear(); cache.clear(); for (const s of list) { const k = key(s.x, s.z); (shown.get(k) || shown.set(k, []).get(k)).push(s) } },
    update(eye, now = false) {
      const moved = Math.hypot(eye.x - px, eye.z - pz) > 5 || Math.abs(eye.y - py) > 5
      if (!moved && !pend && !now) return
      px = eye.x; py = eye.y; pz = eye.z; pend = false
      for (const k of kinds) k.n = 0
      if (eye.y < FAR) {
        let fresh = now ? 1e9 : 40; const r = FAR + 25, i0 = Math.floor((px - r) / CELL), i1 = Math.floor((px + r) / CELL), j0 = Math.floor((pz - r) / CELL), j1 = Math.floor((pz + r) / CELL)
        // Ближние дома — первыми: если за кадр всё не посчитать, пустота останется вдали
        const list = []; for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (const b of grid.get(i * 4096 + j) || []) { const d = Math.hypot(mid[b * 2] - px, mid[b * 2 + 1] - pz); if (d < r) list.push([d, b]) }
        list.sort((a, b) => a[0] - b[0])
        for (const [, b] of list) {
          let c = cache.get(b); if (!c) { if (fresh-- <= 0) { pend = true; continue } cache.set(b, (c = cells(b))) }
          for (const [k, x, z, y, nx, nz, sx, sy] of c) {
            const K = kinds[k], dx = px - x, dz = pz - z, dy = py - y; if (dx * nx + dz * nz < -4) continue
            const lim = K.far ? FAR : NEAR; if (dx * dx + dz * dz + dy * dy > lim * lim || K.n >= K.cap) continue
            const o = K.n * 16, a = K.m.instanceMatrix.array
            // Своя ось x идёт против обхода контура, z — наружу
            a[o] = nz * sx; a[o + 1] = 0; a[o + 2] = -nx * sx; a[o + 3] = 0; a[o + 4] = 0; a[o + 5] = sy; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = nx; a[o + 9] = 0; a[o + 10] = nz; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1
            if (K.tint) { const q = K.m.instanceColor.array, p = K.n * 3; if (k === awning) { const w = awnC[(hash(b + 7) * AWN.length) | 0]; q[p] = w[0]; q[p + 1] = w[1]; q[p + 2] = w[2] } else for (let e = 0; e < 3; e++) q[p + e] = lin[wc[b * 3 + e]] * 0.82 }
            K.n++
          }
        }
        if (cache.size > 6000) cache.clear()
      }
      for (const K of kinds) { if (K.m.count === 0 && K.n === 0) continue; K.m.count = K.n; K.m.visible = K.n > 0; const a = K.m.instanceMatrix; a.clearUpdateRanges(); a.addUpdateRange(0, K.n * 16); a.needsUpdate = true; if (K.tint) { const q = K.m.instanceColor; q.clearUpdateRanges(); q.addUpdateRange(0, K.n * 3); q.needsUpdate = true } }
    },
  }
}
