// Предварительная сборка тяжёлых ресурсов: sky.webp, chiangman.glb, gmask.png и бинарный data.bin.
import fs from 'node:fs'
import zlib from 'node:zlib'
import sharp from 'sharp'
import { Document, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'
import { dedup, prune, quantize, flatten, weld } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'
import { hipRoof } from '../src/roofs.js'

function dice(n) {
  let s = (n * 2654435761) >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const area = (r) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2 }
const grow = (r, d) => r.map((b, i) => { const a = r.at(i - 1), c = r[(i + 1) % r.length], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), n1 = [(b[1] - a[1]) / l1, -(b[0] - a[0]) / l1], n2 = [(c[1] - b[1]) / l2, -(c[0] - b[0]) / l2], k = d / Math.max(0.45, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [b[0] + (n1[0] + n2[0]) * k, b[1] + (n1[1] + n2[1]) * k] })

// 1. Небо: верхняя полусфера sky.hdr (2048x532, диапазон 0..6.0 в sRGB) -> web/tex/sky.webp (~37 КБ вместо 4.4 МБ)
export async function bakeSky() {
  const src = 'raw/tex/sky.hdr'
  if (!fs.existsSync(src)) return 0.609619
  const buf = fs.readFileSync(src)
  let p = 0
  while (p < buf.length) { if (buf[p] === 10 && buf[p + 1] === 10) { p += 2; break } p++ }
  const nl = buf.indexOf(10, p), [, hStr, , wStr] = buf.subarray(p, nl).toString('ascii').trim().split(/\s+/); p = nl + 1
  const w = +wStr, h = +hStr, out = new Float32Array(w * h * 3), scan = new Uint8Array(w * 4)
  for (let y = 0; y < h; y++) {
    p += 4
    for (let ch = 0; ch < 4; ch++) {
      let x = 0
      while (x < w) {
        const c = buf[p++]
        if (c > 128) { const cnt = c - 128, val = buf[p++]; for (let k = 0; k < cnt; k++) scan[(x++) * 4 + ch] = val }
        else { for (let k = 0; k < c; k++) scan[(x++) * 4 + ch] = buf[p++] }
      }
    }
    for (let x = 0; x < w; x++) {
      const e = scan[x * 4 + 3]
      if (e) { const f = Math.pow(2, e - 128) / 256, o = (y * w + x) * 3; out[o] = scan[x * 4] * f; out[o + 1] = scan[x * 4 + 1] * f; out[o + 2] = scan[x * 4 + 2] * f }
    }
  }
  let best = 0, hu = 0
  for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) {
    const v = out[(y * w + x) * 3]; if (v > best) { best = v; hu = (x + 0.5) / w }
  }
  const uh = 532
  const srgb = (v) => { const c = Math.max(0, Math.min(1, v / 6.0)); return Math.round((c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055) * 255) }
  const rgb = Buffer.alloc(w * uh * 3)
  for (let y = 0; y < uh; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 3
    rgb[o] = srgb(out[o]); rgb[o + 1] = srgb(out[o + 1]); rgb[o + 2] = srgb(out[o + 2])
  }
  await sharp(rgb, { raw: { width: w, height: uh, channels: 3 } }).webp({ quality: 92 }).toFile('web/tex/sky.webp')
  return hu
}

// 2. Скан Ват Чианг Ман: обрезаем точно по квадрату R=7.6, объединяем 13 кусков в 1 и жмём meshopt
export async function bakeChiangMan() {
  // Исходник только из raw/: повторная обрезка уже собранного web/models/chiangman.glb сдвинула бы башню
  const src = 'raw/models/chiangman.glb'
  if (!fs.existsSync(src)) return null
  await MeshoptDecoder.ready; await MeshoptEncoder.ready
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder })
  const doc = await io.read(src)
  await doc.transform(flatten())
  let minY = 1e9, topY = -1e9, topX = 0, topZ = 0
  for (const n of doc.getRoot().listNodes()) {
    const m = n.getMesh(); if (!m) continue
    const mat = n.getWorldMatrix(), v = [0, 0, 0]
    for (const prim of m.listPrimitives()) {
      const pos = prim.getAttribute('POSITION')
      for (let i = 0; i < pos.getCount(); i++) {
        pos.getElement(i, v)
        const wx = mat[0] * v[0] + mat[4] * v[1] + mat[8] * v[2] + mat[12]
        const wy = mat[1] * v[0] + mat[5] * v[1] + mat[9] * v[2] + mat[13]
        const wz = mat[2] * v[0] + mat[6] * v[1] + mat[10] * v[2] + mat[14]
        if (wy < minY) minY = wy
        if (wy > topY) { topY = wy; topX = wx; topZ = wz }
      }
    }
  }
  const R = 7.6
  const clipPlane = (poly, axis, limit, sign) => {
    const out = []; if (!poly.length) return out
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length]
      const da = (a[axis] - limit) * sign, db = (b[axis] - limit) * sign
      if (da >= 0) out.push(a)
      if ((da >= 0) !== (db >= 0)) {
        const t = da / (da - db), m = new Array(a.length)
        for (let k = 0; k < a.length; k++) m[k] = a[k] + (b[k] - a[k]) * t
        out.push(m)
      }
    }
    return out
  }
  const clipTri = (a, b, c) => {
    let p = [a, b, c]
    p = clipPlane(p, 0, -R, 1); p = clipPlane(p, 0, R, -1)
    p = clipPlane(p, 2, -R, 1); p = clipPlane(p, 2, R, -1)
    return p
  }
  const posOut = [], norOut = [], uvOut = [], hasNormals = doc.getRoot().listMeshes().every((m) => m.listPrimitives().every((p) => p.getAttribute('NORMAL')))
  let texBuf = null, texMime = 'image/webp'
  for (const t of doc.getRoot().listTextures()) { texBuf = t.getImage(); texMime = t.getMimeType(); break }
  for (const n of doc.getRoot().listNodes()) {
    const m = n.getMesh(); if (!m) continue
    const mat = n.getWorldMatrix()
    const a00 = mat[0], a01 = mat[4], a02 = mat[8], a10 = mat[1], a11 = mat[5], a12 = mat[9], a20 = mat[2], a21 = mat[6], a22 = mat[10]
    for (const prim of m.listPrimitives()) {
      const pos = prim.getAttribute('POSITION'), nor = prim.getAttribute('NORMAL'), uv = prim.getAttribute('TEXCOORD_0'), idx = prim.getIndices()
      const cnt = idx ? idx.getCount() : pos.getCount(), vp = [0, 0, 0], vn = [0, 1, 0], vu = [0, 0]
      const getV = (i) => {
        pos.getElement(i, vp)
        const wx = mat[0] * vp[0] + mat[4] * vp[1] + mat[8] * vp[2] + mat[12] - topX
        const wy = mat[1] * vp[0] + mat[5] * vp[1] + mat[9] * vp[2] + mat[13] - minY - 0.6
        const wz = mat[2] * vp[0] + mat[6] * vp[1] + mat[10] * vp[2] + mat[14] - topZ
        let nx = 0, ny = 1, nz = 0
        if (nor) {
          nor.getElement(i, vn)
          nx = a00 * vn[0] + a01 * vn[1] + a02 * vn[2]; ny = a10 * vn[0] + a11 * vn[1] + a12 * vn[2]; nz = a20 * vn[0] + a21 * vn[1] + a22 * vn[2]
          const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l
        }
        if (uv) uv.getElement(i, vu); else { vu[0] = 0; vu[1] = 0 }
        return [wx, wy, wz, nx, ny, nz, vu[0], vu[1]]
      }
      for (let i = 0; i < cnt; i += 3) {
        const v0 = getV(idx ? idx.getScalar(i) : i), v1 = getV(idx ? idx.getScalar(i + 1) : i + 1), v2 = getV(idx ? idx.getScalar(i + 2) : i + 2)
        if (Math.min(v0[0], v1[0], v2[0]) > R || Math.max(v0[0], v1[0], v2[0]) < -R || Math.min(v0[2], v1[2], v2[2]) > R || Math.max(v0[2], v1[2], v2[2]) < -R) continue
        const poly = (Math.max(Math.abs(v0[0]), Math.abs(v1[0]), Math.abs(v2[0]), Math.abs(v0[2]), Math.abs(v1[2]), Math.abs(v2[2])) <= R) ? [v0, v1, v2] : clipTri(v0, v1, v2)
        for (let k = 2; k < poly.length; k++) {
          for (const q of [poly[0], poly[k - 1], poly[k]]) {
            const nl = Math.hypot(q[3], q[4], q[5]) || 1
            posOut.push(q[0], q[1], q[2]); norOut.push(q[3] / nl, q[4] / nl, q[5] / nl); uvOut.push(q[6], q[7])
          }
        }
      }
    }
  }
  const nd = new Document(), buf = nd.createBuffer()
  const mat = nd.createMaterial('chedi').setMetallicFactor(0).setRoughnessFactor(0.85).setDoubleSided(true)
  if (texBuf) { const tx = nd.createTexture('tex').setImage(texBuf).setMimeType(texMime); mat.setBaseColorTexture(tx) }
  const nVerts = posOut.length / 3, idxArr = new Uint32Array(nVerts); for (let i = 0; i < nVerts; i++) idxArr[i] = i
  const prim = nd.createPrimitive().setMaterial(mat)
    .setAttribute('POSITION', nd.createAccessor().setType('VEC3').setArray(new Float32Array(posOut)).setBuffer(buf))
    .setAttribute('TEXCOORD_0', nd.createAccessor().setType('VEC2').setArray(new Float32Array(uvOut)).setBuffer(buf))
    .setIndices(nd.createAccessor().setType('SCALAR').setArray(idxArr).setBuffer(buf))
  // В исходнике нормалей нет: тогда их не пишем, и three.js считает грани сам (плоская заливка)
  if (hasNormals) prim.setAttribute('NORMAL', nd.createAccessor().setType('VEC3').setArray(new Float32Array(norOut)).setBuffer(buf))
  const mesh = nd.createMesh('chiangman').addPrimitive(prim)
  nd.createScene().addChild(nd.createNode('chiangman').setMesh(mesh))
  await nd.transform(weld({ tolerance: 0.0005 }), dedup(), quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 }), prune())
  nd.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER })
  await io.write('web/models/chiangman.glb', nd)
  return { tris: nVerts / 3, kb: Math.round(fs.statSync('web/models/chiangman.glb').size / 1024) }
}

// 3. Маска земли шириной 6144 -> web/gmask.png. Рисуем через SVG: края сглажены, как на прежнем холсте браузера.
// Красный — земли нет (вода, выемки), зелёный — трава, синий — дворы и площади.
export async function bakeGroundMask(city) {
  const [x0, z0, x1, z1] = city.box, W = x1 - x0, H = z1 - z0, N = 6144, V = Math.round((N * H) / W)
  const d = (a, close = true) => { let s = ''; for (let i = 0; i < a.length; i += 2) s += (i ? 'L' : 'M') + a[i] / 10 + ' ' + a[i + 1] / 10; return s + (close ? 'Z' : '') }
  const layer = (body) => sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${V}"><rect width="${N}" height="${V}" fill="#000"/><g transform="matrix(${N / W} 0 0 ${V / H} ${(-x0 * N) / W} ${(-z0 * V) / H})" fill="#fff" stroke="none" stroke-miterlimit="10">${body}</g></svg>`), { unlimited: true }).extractChannel(0).raw().toBuffer()
  const fill = (a) => `<path d="${d(a)}"/>`
  const banks = city.water.filter((w) => w[0] === 2 || w[0] === 3).map((w) => `<path d="${d(w[1])}" fill="none" stroke="#fff" stroke-width="${w[0] === 3 ? 26 : 11}"/>`).join('')
  const pits = []
  for (const [, w, kind, , pd, , , yd] of city.roads) if (yd && kind !== 5) for (let i = 1; i < yd.length; i++) if (Math.min(yd[i], yd[i - 1]) < -3) pits.push(`<path d="${d(pd.slice(i * 2 - 2, i * 2 + 2), false)}" stroke="#fff" stroke-width="${w / 10 + 1.5}"/>`)
  const [R, G, B] = await Promise.all([
    layer(city.water.map((w) => `<path fill-rule="evenodd" d="${w.slice(1).map((r) => d(r)).join('')}"/>`).join('') + pits.join('')),
    layer(city.greens.map((g) => fill(g[1])).join('') + banks),
    layer(city.yards.map(fill).join('')),
  ])
  const buf = Buffer.alloc(N * V * 3), q = (v) => Math.round(v / 17) * 17
  for (let i = 0; i < N * V; i++) { const r = R[i], k = 1 - r / 255; buf[i * 3] = q(r); buf[i * 3 + 1] = q(G[i] * k); buf[i * 3 + 2] = q(B[i] * k) }
  await sharp(buf, { raw: { width: N, height: V, channels: 3 } }).png({ compressionLevel: 9 }).toFile('web/gmask.png')
  return Math.round(fs.statSync('web/gmask.png').size / 1024)
}

// Дельта-кодирование Int32Array для лучшего сжатия gzip
function deltaPairs(arr) {
  let px = 0, pz = 0
  for (let i = 0; i < arr.length; i += 2) { const x = arr[i], z = arr[i + 1]; arr[i] = x - px; arr[i + 1] = z - pz; px = x; pz = z }
}

// Вывески сверяем с настоящей геометрией крыш из воркера, включая соседние дома: в старших битах ширины — высота, до которой доска не задевает скат
let onmessage = null
async function clearSigns(signs, msg) {
  let got = null
  globalThis.self = { postMessage: (m) => { got = m } }
  // Модуль выполняется один раз за процесс: обработчик запоминаем
  if (onmessage) globalThis.self.onmessage = onmessage; else { await import('../src/worker-geo.js'); onmessage = globalThis.self.onmessage }
  await onmessage({ data: { task: 'buildings', wid: 0, nWorkers: 1, ...msg } })
  delete globalThis.self
  if (!got?.payload) throw Error('крыши для вывесок не построились: ' + got?.error)
  const C = 20, grid = new Map(), tris = []
  for (const { roof } of got.payload.chunks) if (roof) for (let i = 0; i < roof.index.length; i += 3) {
    const t = [0, 1, 2].map((k) => { const o = roof.index[i + k] * 3; return [roof.pos[o], roof.pos[o + 1], roof.pos[o + 2]] })
    if (Math.min(t[0][1], t[1][1], t[2][1]) > 9) continue
    const xs = t.map((p) => p[0]), zs = t.map((p) => p[2]), n = tris.push(t) - 1
    for (let a = Math.floor(Math.min(...xs) / C); a <= Math.floor(Math.max(...xs) / C); a++) for (let b = Math.floor(Math.min(...zs) / C); b <= Math.floor(Math.max(...zs) / C); b++) { const k = a + ':' + b; (grid.get(k) || grid.set(k, []).get(k)).push(n) }
  }
  let lowered = 0
  const res = signs.map(([name, x, z, a, w]) => {
    const yaw = a / 100, c = Math.cos(yaw), s = Math.sin(yaw), W = Math.min((w & 63) / 10, 1.3 + name.length * 0.24), px = x / 10, pz = z / 10, r = W / 2 + 0.5
    const near = new Set(); for (const i of [px - r, px + r]) for (const j of [pz - r, pz + r]) for (const n of grid.get(Math.floor(i / C) + ':' + Math.floor(j / C)) || []) near.add(n)
    let top = (w >> 6) / 10
    for (const n of near) {
      // Скат в осях доски (вдоль стены, от стены), обрезанный по её следу; нижняя точка обрезка и есть предел
      let poly = tris[n].map(([X, y, Z]) => [(X - px) * c - (Z - pz) * s, y, (X - px) * s + (Z - pz) * c])
      for (const [k, sg, lim] of [[0, 1, W / 2 + 0.05], [0, -1, W / 2 + 0.05], [2, 1, 0.3], [2, -1, -0.05]]) {
        const out = []
        for (let i = 0; i < poly.length; i++) {
          const p = poly[i], q = poly[(i + 1) % poly.length], dp = lim - sg * p[k], dq = lim - sg * q[k]
          if (dp >= 0) out.push(p)
          if (dp >= 0 !== dq >= 0) { const f = dp / (dp - dq); out.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f]) }
        }
        poly = out; if (!poly.length) break
      }
      for (const p of poly) top = Math.min(top, p[1] - 0.03)
    }
    const cap = Math.max(0, Math.floor(top * 10 + 1e-6)); if (cap < w >> 6) lowered++
    return (w & 63) + (cap << 6)
  })
  return { res, lowered }
}

// 4. Бинарный пакет web/data.bin (gzip): типизированные массивы + флаг hipFail
export async function bakeDataBin(city, skyHu) {
  const B = city.buildings, nb = B.length
  const bHd = new Uint16Array(nb), bLays = new Uint16Array(nb), bRt = new Uint8Array(nb)
  const bRc = new Uint8Array(nb * 3), bWc = new Uint8Array(nb * 3), bLen = new Uint8Array(nb)
  let totalBVerts = 0
  for (let i = 0; i < nb; i++) totalBVerts += B[i][5].length >> 1
  const bFirst = new Int32Array(nb * 2), bDelta = new Int16Array((totalBVerts - nb) * 2)
  let di = 0, hipFails = 0
  for (let bi = 0; bi < nb; bi++) {
    const [hd, lays, rt0, rc, wc, ringD] = B[bi], m = ringD.length >> 1
    let rt = rt0
    const rnd = dice(bi + 1), pitched = rt0 > 3, mat = rt0 & 3
    if (pitched) {
      const ring = new Array(m); for (let j = 0; j < m; j++) ring[j] = [ringD[j * 2] / 10, ringD[j * 2 + 1] / 10]
      const A = area(ring), slope = mat === 2 ? 0.2 + rnd() * 0.12 : 0.42 + rnd() * 0.24, over = Math.min(0.75, 0.25 + Math.sqrt(Math.max(0, A)) * 0.04)
      const rect = m === 4 && A > 12
      if (!(rect && rnd() < (mat === 2 ? 0.85 : 0.5))) {
        const out = grow(ring, over)
        const r = m < 26 ? hipRoof([out]) : null
        if (!(r && r.faces?.length)) { rt |= 8; hipFails++ }
      }
    }
    bHd[bi] = hd; bLays[bi] = lays; bRt[bi] = rt
    bRc[bi * 3] = (rc >> 16) & 255; bRc[bi * 3 + 1] = (rc >> 8) & 255; bRc[bi * 3 + 2] = rc & 255
    bWc[bi * 3] = (wc >> 16) & 255; bWc[bi * 3 + 1] = (wc >> 8) & 255; bWc[bi * 3 + 2] = wc & 255
    bLen[bi] = m
    let px = ringD[0], pz = ringD[1]
    bFirst[bi * 2] = px; bFirst[bi * 2 + 1] = pz
    for (let j = 1; j < m; j++) {
      const x = ringD[j * 2], z = ringD[j * 2 + 1]
      bDelta[di++] = x - px; bDelta[di++] = z - pz
      px = x; pz = z
    }
  }
  deltaPairs(bFirst)
  // Дороги
  const R = city.roads, nr = R.length
  const rK = new Uint8Array(nr), rWd = new Uint16Array(nr), rKind = new Uint8Array(nr), rId = new Int16Array(nr)
  const rOne = new Int8Array(nr), rN = new Uint8Array(nr), rHasY = new Uint8Array(nr), rLen = new Uint16Array(nr)
  let totalRPts = 0, totalRY = 0
  for (let i = 0; i < nr; i++) { const l = R[i][4].length >> 1; totalRPts += l; if (R[i][7]) totalRY += l }
  const rPts = new Int32Array(totalRPts * 2), rYs = new Int16Array(totalRY)
  let rp = 0, ry = 0
  for (let i = 0; i < nr; i++) {
    const [k, wd, kind, id, pd, one, n, yd] = R[i], l = pd.length >> 1
    rK[i] = k; rWd[i] = wd; rKind[i] = kind; rId[i] = id; rOne[i] = one; rN[i] = n; rHasY[i] = yd ? 1 : 0; rLen[i] = l
    for (let j = 0; j < pd.length; j++) rPts[rp++] = pd[j]
    if (yd) for (let j = 0; j < yd.length; j++) rYs[ry++] = yd[j]
  }
  const rHasW = new Uint8Array(nr), rWs = new Uint16Array(R.reduce((s, r) => s + (r[8] ? r[8].length : 0), 0)); for (let i = 0, o = 0; i < nr; i++) if (R[i][8]) { rHasW[i] = 1; rWs.set(R[i][8], o); o += R[i][8].length }
  deltaPairs(rPts)
  // Деревья
  const T0 = city.trees, nt = (T0.length / 3) | 0
  const tXZ = new Int32Array(nt * 2), tH = new Uint16Array(nt)
  for (let i = 0; i < nt; i++) { tXZ[i * 2] = T0[i * 3]; tXZ[i * 2 + 1] = T0[i * 3 + 1]; tH[i] = T0[i * 3 + 2] }
  deltaPairs(tXZ)
  // Вывески
  const S0 = city.signs, ns = S0.length
  const sXZ = new Int32Array(ns * 2), sA = new Int16Array(ns), sW = new Uint16Array(ns), sNames = []
  for (let i = 0; i < ns; i++) { const [name, x, z, a, w] = S0[i]; sNames.push(name); sXZ[i * 2] = x; sXZ[i * 2 + 1] = z; sA[i] = a; sW[i] = w }
  const bOff = new Uint32Array(nb + 1), bCoords = new Int32Array(totalBVerts * 2)
  for (let i = 0, o = 0; i < nb; i++) { bOff[i] = o; bCoords.set(B[i][5], o); o += B[i][5].length; bOff[i + 1] = o }
  const { res, lowered } = await clearSigns(S0, { nb, bHd, bLays, bRt, bRc, bWc, bCoords, bOff })
  sW.set(res)
  deltaPairs(sXZ)
  const sStr = Buffer.from(sNames.join('\0'), 'utf8')
  const [dnx, dnz, dx0, dz0, dx1, dz1, dh] = city.dem
  const demH = new Int16Array(dh)
  const meta = Buffer.from(JSON.stringify({
    skyHu, box: city.box, dem: [dnx, dnz, dx0, dz0, dx1, dz1],
    nb, totalBVerts, nr, totalRPts, totalRY, totalRW: rWs.length, nt, ns, sStrLen: sStr.length,
    air: city.air, lots: city.lots, malls: city.malls, marks: city.marks, temples: city.temples, chedis: city.chedis,
    names: city.names, water: city.water, greens: city.greens, walls: city.walls,
    sights: city.sights, furn: city.furn, places: city.places, yards: city.yards,
  }), 'utf8')
  const pad4 = (n) => (n + 3) & ~3
  const chunks = [
    meta,
    Buffer.from(bHd.buffer), Buffer.from(bLays.buffer), Buffer.from(bRt.buffer),
    Buffer.from(bRc.buffer), Buffer.from(bWc.buffer), Buffer.from(bLen.buffer),
    Buffer.from(bFirst.buffer), Buffer.from(bDelta.buffer),
    Buffer.from(rK.buffer), Buffer.from(rWd.buffer), Buffer.from(rKind.buffer),
    Buffer.from(rId.buffer), Buffer.from(rOne.buffer), Buffer.from(rN.buffer),
    Buffer.from(rHasY.buffer), Buffer.from(rLen.buffer), Buffer.from(rPts.buffer), Buffer.from(rYs.buffer),
    Buffer.from(rHasW.buffer), Buffer.from(rWs.buffer), Buffer.from(Uint8Array.from(R, (r) => r[9] || 0).buffer),
    Buffer.from(tXZ.buffer), Buffer.from(tH.buffer),
    Buffer.from(sXZ.buffer), Buffer.from(sA.buffer), Buffer.from(sW.buffer), sStr,
    Buffer.from(demH.buffer),
  ]
  const hdr = Buffer.alloc(8); hdr.writeUInt32LE(0x434d3332, 0); hdr.writeUInt32LE(meta.length, 4)
  const parts = [hdr]
  for (const ch of chunks) {
    parts.push(ch)
    const rem = pad4(ch.length) - ch.length
    if (rem) parts.push(Buffer.alloc(rem))
  }
  const raw = Buffer.concat(parts), gz = zlib.gzipSync(raw, { level: 9 })
  fs.writeFileSync('web/data.bin', gz)
  return { rawMB: (raw.length / 1e6).toFixed(2), gzMB: (gz.length / 1e6).toFixed(2), hipFails, 'вывесок опущено или убрано под скат': lowered }
}

export async function bakeAll(city) {
  const skyHu = await bakeSky()
  const cm = await bakeChiangMan()
  const gmKb = await bakeGroundMask(city)
  const db = await bakeDataBin(city, skyHu)
  return { skyHu: +skyHu.toFixed(4), chiangman: cm, gmaskKB: gmKb, dataBin: db }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const t0 = Date.now()
  const city = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin')))
  console.log('bake готов за', ((Date.now() - t0) / 1000).toFixed(1), 'с:', await bakeAll(city))
}
