// Быстрый разбор бинарного web/data.bin и плоские пространственные сетки (мало памяти, нет лишних массивов).
import { street as streetName } from './i18n.js'

const pad4 = (n) => (n + 3) & ~3
function undeltaPairs(arr) {
  let px = 0, pz = 0
  for (let i = 0; i < arr.length; i += 2) { px += arr[i]; pz += arr[i + 1]; arr[i] = px; arr[i + 1] = pz }
}

export async function loadCityData(url = 'data.bin') {
  const res = await fetch(url)
  const buf = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const dv = new DataView(buf)
  const magic = dv.getUint32(0, true)
  if (magic !== 0x434d3332) throw Error('неверный формат data.bin')
  const metaLen = dv.getUint32(4, true)
  let off = 8
  const take = (bytes) => { const o = off; off += pad4(bytes); return o }
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, take(metaLen), metaLen)))
  const { nb, totalBVerts, nr, totalRPts, totalRY, totalRW, nt, ns, sStrLen } = meta
  const bHd = new Uint16Array(buf, take(nb * 2), nb)
  const bLays = new Uint16Array(buf, take(nb * 2), nb)
  const bRt = new Uint8Array(buf, take(nb), nb)
  const bRc = new Uint8Array(buf, take(nb * 3), nb * 3)
  const bWc = new Uint8Array(buf, take(nb * 3), nb * 3)
  const bLen = new Uint8Array(buf, take(nb), nb)
  const bFirst = new Int32Array(buf, take(nb * 8), nb * 2)
  const bDelta = new Int16Array(buf, take((totalBVerts - nb) * 4), (totalBVerts - nb) * 2)
  const rK = new Uint8Array(buf, take(nr), nr)
  const rWd = new Uint16Array(buf, take(nr * 2), nr)
  const rKind = new Uint8Array(buf, take(nr), nr)
  const rId = new Int16Array(buf, take(nr * 2), nr)
  const rOne = new Int8Array(buf, take(nr), nr)
  const rN = new Uint8Array(buf, take(nr), nr)
  const rHasY = new Uint8Array(buf, take(nr), nr)
  const rLen = new Uint16Array(buf, take(nr * 2), nr)
  const rPts = new Int32Array(buf, take(totalRPts * 8), totalRPts * 2)
  const rYs = new Int16Array(buf, take(totalRY * 2), totalRY)
  const rHasW = new Uint8Array(buf, take(nr), nr), rWs = new Uint16Array(buf, take(totalRW * 2), totalRW), rNf = new Uint8Array(buf, take(nr), nr) // rNf — полос по ходу, если стороны неравны; ширина в каждой точке — только у улиц, где она меняется
  const tXZ = new Int32Array(buf, take(nt * 8), nt * 2)
  const tH = new Uint16Array(buf, take(nt * 2), nt)
  const sXZ = new Int32Array(buf, take(ns * 8), ns * 2)
  const sA = new Int16Array(buf, take(ns * 2), ns)
  const sW = new Uint16Array(buf, take(ns * 2), ns)
  const sNames = new TextDecoder().decode(new Uint8Array(buf, take(sStrLen), sStrLen)).split('\0')
  const demN = (meta.dem[0] + 1) * (meta.dem[1] + 1)
  const demH = new Int16Array(buf, take(demN * 2), demN)

  undeltaPairs(bFirst); undeltaPairs(rPts); undeltaPairs(tXZ); undeltaPairs(sXZ)

  // Разворачиваем координаты контуров домов в один плоский Int32Array (около 2 МБ вместо 150 МБ массивов JS)
  const bCoords = new Int32Array(totalBVerts * 2), bOff = new Uint32Array(nb + 1)
  let di = 0, ci = 0
  for (let i = 0; i < nb; i++) {
    bOff[i] = ci
    const m = bLen[i]
    let x = bFirst[i * 2], z = bFirst[i * 2 + 1]
    bCoords[ci++] = x; bCoords[ci++] = z
    for (let j = 1; j < m; j++) { x += bDelta[di++]; z += bDelta[di++]; bCoords[ci++] = x; bCoords[ci++] = z }
  }
  bOff[nb] = ci

  // Копируем долгоживущие буферы дорог и рельефа, чтобы 28 МБ исходный ArrayBuffer освободился сразу после старта
  const rPtsCopy = new Int32Array(rPts), rYsCopy = new Int16Array(rYs), demHCopy = new Int16Array(demH)
  const roads = new Array(nr)
  let rp = 0, ry = 0, rw = 0
  for (let i = 0; i < nr; i++) {
    const l = rLen[i], pd = rPtsCopy.subarray(rp, rp + l * 2); rp += l * 2
    const yd = rHasY[i] ? Array.from(rYsCopy.subarray(ry, ry + l)) : 0 /* обычный массив: yd.map((v) => v / 10) на Int16Array обрезал бы высоты */; if (yd) ry += l
    const ws = rHasW[i] ? Array.from(rWs.subarray(rw, rw + l)) : 0; if (ws) rw += l
    roads[i] = [rK[i], rWd[i], rKind[i], rId[i], pd, rOne[i], rN[i], yd, ws, rNf[i]]
  }
  // Плоский Int32Array деревьев для совместимости с places.js и nature.js (x,z,h)
  const trees = new Int32Array(nt * 3)
  for (let i = 0; i < nt; i++) { trees[i * 3] = tXZ[i * 2]; trees[i * 3 + 1] = tXZ[i * 2 + 1]; trees[i * 3 + 2] = tH[i] }

  // Копии метаданных домов (нужны только для buildingsView в legends.js, без удержания общего buf)
  const bHdC = new Uint16Array(bHd), bLaysC = new Uint16Array(bLays), bRtC = new Uint8Array(bRt)
  const bRcC = new Uint8Array(bRc), bWcC = new Uint8Array(bWc)
  const makeB = (i) => [
    bHdC[i], bLaysC[i], bRtC[i] & 7,
    (bRcC[i * 3] << 16) | (bRcC[i * 3 + 1] << 8) | bRcC[i * 3 + 2],
    (bWcC[i * 3] << 16) | (bWcC[i * 3 + 1] << 8) | bWcC[i * 3 + 2],
    bCoords.subarray(bOff[i], bOff[i + 1]),
  ]
  const buildingsView = {
    length: nb,
    filter(fn) {
      const out = [], tmp = [0, 0, 0, 0, 0, null]
      for (let i = 0; i < nb; i++) {
        tmp[0] = bHdC[i]; tmp[1] = bLaysC[i]; tmp[2] = bRtC[i] & 7
        tmp[3] = (bRcC[i * 3] << 16) | (bRcC[i * 3 + 1] << 8) | bRcC[i * 3 + 2]
        tmp[4] = (bWcC[i * 3] << 16) | (bWcC[i * 3 + 1] << 8) | bWcC[i * 3 + 2]
        tmp[5] = bCoords.subarray(bOff[i], bOff[i + 1])
        if (fn(tmp, i, this)) out.push([tmp[0], tmp[1], tmp[2], tmp[3], tmp[4], tmp[5]])
      }
      return out
    },
    map(fn) { const out = new Array(nb); for (let i = 0; i < nb; i++) out[i] = fn(makeB(i), i, this); return out },
    forEach(fn) { for (let i = 0; i < nb; i++) fn(makeB(i), i, this) },
    [Symbol.iterator]: function* () { for (let i = 0; i < nb; i++) yield makeB(i) },
  }
  const signsView = new Array(ns)
  for (let i = 0; i < ns; i++) signsView[i] = [sNames[i], sXZ[i * 2], sXZ[i * 2 + 1], sA[i], sW[i], '']

  const city = {
    box: meta.box,
    skyHu: meta.skyHu,
    dem: [...meta.dem, demHCopy],
    air: meta.air,
    lots: meta.lots,
    malls: meta.malls,
    marks: meta.marks,
    temples: meta.temples,
    chedis: meta.chedis,
    names: meta.names,
    water: meta.water,
    greens: meta.greens,
    walls: meta.walls,
    sights: meta.sights,
    furn: meta.furn,
    places: meta.places,
    yards: meta.yards,
    roads,
    trees,
    signs: signsView,
    buildings: buildingsView,
  }
  const raw = {
    nb, bHd, bLays, bRt, bRc, bWc, bLen, bCoords, bOff,
    nr, rK, rWd, rKind, rId, rOne, rN, rHasY, rLen, rPts, rYs, rHasW, rWs, rNf,
    nt, tXZ, tH, ns, sXZ, sA, sW, sNames, demH, meta,
  }
  return { raw, city }
}

// ── Плоская сетка столкновений с домами и памятниками (экономит ~150 МБ памяти) ──
export function buildHitGrid(raw, extraPolys) {
  const nb = raw.nb, ne = extraPolys.length, total = nb + ne
  let totalPts = raw.bCoords.length >> 1
  for (let i = 0; i < ne; i++) totalPts += extraPolys[i][1].length
  const px = new Float32Array(totalPts), pz = new Float32Array(totalPts)
  const off = new Uint32Array(total + 1), hArr = new Float32Array(total), low = new Float32Array(total) // low — низ препятствия: под перекрытием можно пройти
  const box = new Float32Array(total * 4) // minX, maxX, minZ, maxZ
  const grid = new Map()
  const addCell = (id, a, b, c, d) => {
    const i0 = Math.floor(a / 40), i1 = Math.floor(b / 40), j0 = Math.floor(c / 40), j1 = Math.floor(d / 40)
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const k = i * 4096 + j, arr = grid.get(k)
      if (arr) arr.push(id); else grid.set(k, [id])
    }
  }
  let pt = 0
  const bc = raw.bCoords, bo = raw.bOff, bhd = raw.bHd
  for (let i = 0; i < nb; i++) {
    off[i] = pt; hArr[i] = bhd[i] / 10
    const s = bo[i], e = bo[i + 1]
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9
    for (let j = s; j < e; j += 2) {
      const x = bc[j] / 10, z = bc[j + 1] / 10
      px[pt] = x; pz[pt] = z; pt++
      if (x < a) a = x; if (x > b) b = x; if (z < c) c = z; if (z > d) d = z
    }
    const o4 = i * 4; box[o4] = a; box[o4 + 1] = b; box[o4 + 2] = c; box[o4 + 3] = d
    addCell(i, a, b, c, d)
  }
  for (let e = 0; e < ne; e++) {
    const id = nb + e, [h, ring, y0 = 0] = extraPolys[e]
    off[id] = pt; hArr[id] = h; low[id] = y0
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9
    for (let j = 0; j < ring.length; j++) {
      const x = ring[j][0], z = ring[j][1]
      px[pt] = x; pz[pt] = z; pt++
      if (x < a) a = x; if (x > b) b = x; if (z < c) c = z; if (z > d) d = z
    }
    const o4 = id * 4; box[o4] = a; box[o4 + 1] = b; box[o4 + 2] = c; box[o4 + 3] = d
    addCell(id, a, b, c, d)
  }
  off[total] = pt
  // Переводим массивы ячеек в компактные Int32Array
  for (const [k, arr] of grid) grid.set(k, new Int32Array(arr))
  const hitRes = { h: 0 }
  // up — рост того, кто проходит: что висит выше y + up, не мешает. Без up препятствие считается от земли
  const hit = (x, z, y = 1, up = 1e9) => {
    const cell = grid.get(Math.floor(x / 40) * 4096 + Math.floor(z / 40))
    if (!cell) return null
    for (let ci = 0; ci < cell.length; ci++) {
      const id = cell[ci]
      if (y >= hArr[id] || low[id] >= y + up) continue
      const o4 = id * 4
      if (x < box[o4] || x > box[o4 + 1] || z < box[o4 + 2] || z > box[o4 + 3]) continue
      const s = off[id], e = off[id + 1]
      let ins = false
      for (let i = s, j = e - 1; i < e; j = i++) {
        const zi = pz[i], zj = pz[j]
        if ((zi > z) !== (zj > z) && x < ((px[j] - px[i]) * (z - zi)) / (zj - zi) + px[i]) ins = !ins
      }
      if (ins) { hitRes.h = hArr[id]; return hitRes }
    }
    return null
  }
  return { hit }
}

// ── Плоская сетка улиц для onRoad и streetAt (без десятков тысяч мелких массивов) ──
export function buildRoadGrid(roads, names) {
  let nSeg = 0
  for (let i = 0; i < roads.length; i++) nSeg += (roads[i][4].length >> 1) - 1
  const ax = new Float32Array(nSeg), az = new Float32Array(nSeg), bx = new Float32Array(nSeg), bz = new Float32Array(nSeg)
  const hw = new Float32Array(nSeg), rid = new Int16Array(nSeg), fl = new Uint8Array(nSeg)
  const lanes = new Map()
  let si = 0
  for (let r = 0; r < roads.length; r++) {
    const [k, w, kind, id, pd, , , , ws] = roads[r], street = (!kind && (k <= 6 || k === 13)) ? 1 : 0
    for (let i = 2; i < pd.length; i += 2) {
      const x0 = pd[i - 2] / 10, z0 = pd[i - 1] / 10, x1 = pd[i] / 10, z1 = pd[i + 1] / 10
      const idx = si++
      ax[idx] = x0; az[idx] = z0; bx[idx] = x1; bz[idx] = z1; hw[idx] = (ws ? Math.max(ws[i / 2], ws[i / 2 - 1]) : w) / 20; rid[idx] = id; fl[idx] = street
      const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 20) || 1
      let prevQ = -1e15
      for (let j = 0; j <= n; j++) {
        const q = Math.floor((x0 + ((x1 - x0) * j) / n) / 40) * 4096 + Math.floor((z0 + ((z1 - z0) * j) / n) / 40)
        if (q === prevQ) continue
        prevQ = q
        const l = lanes.get(q)
        if (l) { if (l[l.length - 1] !== idx) l.push(idx) } else lanes.set(q, [idx])
      }
    }
  }
  for (const [k, arr] of lanes) lanes.set(k, new Int32Array(arr))
  const onRoad = (x, z, m = 0, flat = false) => {
    const i = Math.floor(x / 40), j = Math.floor(z / 40)
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const cell = lanes.get((i + a) * 4096 + j + b)
      if (!cell) continue
      for (let c = 0; c < cell.length; c++) {
        const s = cell[c]
        if (flat && !fl[s]) continue
        const x0 = ax[s], z0 = az[s], dx = bx[s] - x0, dz = bz[s] - z0
        const len2 = dx * dx + dz * dz || 1
        let t = ((x - x0) * dx + (z - z0) * dz) / len2
        if (t < 0) t = 0; else if (t > 1) t = 1
        const ex = x - x0 - dx * t, ez = z - z0 - dz * t, lim = hw[s] + m
        if (ex * ex + ez * ez < lim * lim) return true
      }
    }
    return false
  }
  const streetAt = (x, z) => {
    const i = Math.floor(x / 40), j = Math.floor(z / 40)
    let best2 = 28 * 28, n = -1
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const cell = lanes.get((i + a) * 4096 + j + b)
      if (!cell) continue
      for (let c = 0; c < cell.length; c++) {
        const s = cell[c], id = rid[s]
        if (id < 0) continue
        const x0 = ax[s], z0 = az[s], dx = bx[s] - x0, dz = bz[s] - z0
        const len2 = dx * dx + dz * dz || 1
        let t = ((x - x0) * dx + (z - z0) * dz) / len2
        if (t < 0) t = 0; else if (t > 1) t = 1
        const ex = x - x0 - dx * t, ez = z - z0 - dz * t, d2 = ex * ex + ez * ez
        if (d2 < best2) { best2 = d2; n = id }
      }
    }
    return n < 0 ? '' : streetName(names[n])
  }
  return { onRoad, streetAt }
}
