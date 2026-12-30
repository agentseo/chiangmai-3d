import * as T from 'three'
import { merge, brick, glow, dice, lod, mat4, writeMat4, sphereInFrustum, patch, U, NOISE, pi, lathe, painted, live, freeze } from './util.js'
import { walker } from './body.js'
import { pairs, big } from './city.js'
import { junctions, plain, lightOf, leftOf, armKey, HALT } from './junctions.js'
const PAINT = 0xffffff, GLASS = 0x0c1420, RUBBER = 0x0a0c10, CHROME = 0x8f9aa8, HEAD = glow(0xfff0cf, 3.6), TAIL = glow(0xff1a10, 2.6)
// Кузова: профиль сбоку, протянутый на ширину (приём hull из прежнего проекта автора).
function hull(profile, half, c, tuck = () => 1) {
  const pts = profile.map((p) => new T.Vector2(...p)), pos = [], at = (p, s) => [s * half * tuck(p.y), p.y, p.x]; if (T.ShapeUtils.isClockWise(pts)) pts.reverse()
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; pos.push(...at(a, 1), ...at(b, -1), ...at(a, -1), ...at(a, 1), ...at(b, 1), ...at(b, -1)) }
  for (const [i, j, k] of T.ShapeUtils.triangulateShape(pts, [])) pos.push(...at(pts[i], -1), ...at(pts[j], -1), ...at(pts[k], -1), ...at(pts[i], 1), ...at(pts[k], 1), ...at(pts[j], 1))
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals()
  const n = g.attributes.normal, p = g.attributes.position, cc = new T.Vector3(0, profile.reduce((s, q) => s + q[1], 0) / profile.length, profile.reduce((s, q) => s + q[0], 0) / profile.length), u = new T.Vector3(), w = new T.Vector3()
  for (let i = 0; i < p.count; i += 3) { u.fromBufferAttribute(p, i).add(w.fromBufferAttribute(p, i + 1)).add(w.fromBufferAttribute(p, i + 2)).divideScalar(3).sub(cc); w.fromBufferAttribute(n, i); if (u.dot(w) < 0) for (let k = 0; k < 3; k++) n.setXYZ(i + k, -w.x, -w.y, -w.z) }
  return { geo: g, c }
}
const wheels = (tr, axles, r, w = 0.2) => axles.flatMap((z) => (tr ? [-1, 1] : [0]).flatMap((s) => [{ geo: new T.CylinderGeometry(r, r, w, 8), x: s * tr, y: r, z, rz: pi / 2, c: RUBBER }, { geo: new T.CylinderGeometry(r * 0.55, r * 0.55, w + 0.03, 6), x: s * tr, y: r, z, rz: pi / 2, c: CHROME }]))
const lamps = (f, b, y, x) => [-1, 1].flatMap((s) => [brick(s * x, y, f, 0.32, 0.15, 0.08, HEAD), brick(s * x, y + 0.05, b, 0.26, 0.16, 0.08, TAIL)])
const nr = (from, to, k) => (y) => (y < from ? 1 : 1 - Math.min(1, (y - from) / (to - from)) * k)
const human = (y, z, shirt, helmet) => [{ geo: new T.CylinderGeometry(0.15, 0.17, 0.55, 8), y: y + 0.3, z, c: shirt }, { geo: new T.SphereGeometry(0.15, 8, 6), y: y + 0.77, z, c: helmet }, brick(0, y - 0.02, z + 0.2, 0.36, 0.15, 0.5, 0x23262e), brick(-0.16, y - 0.3, z + 0.42, 0.12, 0.5, 0.13, 0x23262e), brick(0.16, y - 0.3, z + 0.42, 0.12, 0.5, 0.13, 0x23262e), brick(-0.24, y + 0.32, z + 0.26, 0.09, 0.1, 0.5, 0xc08a66), brick(0.24, y + 0.32, z + 0.26, 0.09, 0.1, 0.5, 0xc08a66)]
const bike = (rider) => [...wheels(0, [0.62, -0.62], 0.27, 0.1), hull([[0.55, 0.35], [0.5, 0.95], [0.34, 0.95], [0.26, 0.42], [-0.1, 0.4], [-0.25, 0.72], [-0.85, 0.8], [-0.88, 0.55], [-0.4, 0.3]], 0.16, PAINT), brick(0, 0.8, -0.38, 0.26, 0.09, 0.75, 0x16181c), brick(0, 1.03, 0.4, 0.62, 0.05, 0.06, 0x202226), brick(0, 0.86, 0.56, 0.18, 0.14, 0.06, rider ? HEAD : CHROME), brick(0, 0.72, -0.9, 0.16, 0.08, 0.05, rider ? TAIL : 0x6a1a16), ...(rider ? human(0.88, -0.25, 0xe8e2d4, 0x2b3340) : [])]
const KIND = {
  sedan: { w: 0.2, len: 4.3, c: [0xe9ebec, 0xf2f2f0, 0x1c1f24, 0x8d949b, 0xb7bcc0, 0x7a1f22, 0x27406b], geo: () => [hull([[1.92, 0.3], [1.95, 0.55], [1.86, 0.74], [1, 0.92], [-1.25, 0.96], [-1.9, 0.9], [-1.95, 0.55], [-1.88, 0.3]], 0.87, PAINT, nr(0.6, 0.96, 0.06)), hull([[1, 0.9], [0.3, 1.42], [-0.7, 1.45], [-1.42, 0.94]], 0.79, GLASS, nr(0.94, 1.45, 0.2)), hull([[0.34, 1.4], [0.26, 1.47], [-0.68, 1.5], [-0.78, 1.42]], 0.655, PAINT), ...lamps(1.9, -1.92, 0.68, 0.6), ...wheels(0.79, [1.18, -1.2], 0.31)] },
  pickup: { w: 0.18, len: 5.3, c: [0xf2f2f0, 0x9aa0a6, 0x1a1d22, 0x5b6268, 0x8a5a2a, 0x23395c], geo: () => [hull([[2.45, 0.42], [2.5, 0.85], [2.35, 1.05], [1.4, 1.16], [-2.5, 1.12], [-2.52, 0.5]], 0.92, PAINT, nr(0.8, 1.16, 0.05)), hull([[1.45, 1.12], [0.75, 1.7], [-0.55, 1.72], [-0.75, 1.12]], 0.85, GLASS, nr(1.15, 1.7, 0.15)), hull([[0.8, 1.67], [0.7, 1.77], [-0.52, 1.79], [-0.62, 1.69]], 0.73, PAINT), brick(0, 1.13, -1.65, 1.5, 0.03, 1.55, 0x14161a), ...lamps(2.44, -2.5, 0.86, 0.72), ...wheels(0.82, [1.6, -1.55], 0.39)] },
  songthaew: { w: 0.17, len: 5.2, c: [0xc4161c, 0xb81418, 0xcf2420], geo: () => [hull([[2.4, 0.4], [2.45, 0.8], [2.3, 1.0], [1.4, 1.12], [-2.45, 1.05], [-2.48, 0.5]], 0.9, PAINT, nr(0.8, 1.12, 0.05)), hull([[1.45, 1.08], [0.85, 1.7], [-0.1, 1.72], [-0.25, 1.08]], 0.83, GLASS, nr(1.1, 1.7, 0.13)), hull([[0.9, 1.68], [0.8, 1.78], [-0.1, 1.8], [-0.2, 1.68]], 0.73, PAINT), brick(0, 2.18, -1.25, 1.86, 0.14, 2.6, PAINT), brick(0, 2.3, -1.25, 1.6, 0.1, 2.3, PAINT), brick(0, 1.62, -0.2, 1.8, 1.0, 0.08, GLASS), ...[-1, 1].flatMap((s) => [brick(s * 0.9, 1.22, -1.3, 0.08, 0.34, 2.4, PAINT), brick(s * 0.905, 1.24, -1.3, 0.085, 0.07, 2.4, 0xf0d9a0), ...[-0.25, -0.9, -1.65, -2.45].map((z) => brick(s * 0.88, 1.75, z, 0.08, 0.8, 0.08, PAINT)), brick(s * 0.55, 1.15, -1.35, 0.4, 0.1, 2.1, 0x3a2a24)]), brick(0, 1.98, 1.02, 0.7, 0.2, 0.14, 0xf4ead0), brick(0, 0.45, -2.7, 1.3, 0.08, 0.35, CHROME), ...lamps(2.38, -2.46, 0.82, 0.7), ...wheels(0.8, [1.6, -1.5], 0.37)] },
  tuktuk: { w: 0.06, len: 3, c: [0x1f5fa8, 0x2b7a4b, 0xd9a321, 0x1b3f7a], geo: () => [hull([[1.35, 0.45], [1.2, 1.0], [0.75, 1.05], [0.55, 0.5], [-0.3, 0.5], [-0.5, 0.95], [-1.35, 1.0], [-1.4, 0.4]], 0.62, PAINT), brick(0, 1.86, -0.25, 1.36, 0.1, 2.4, PAINT), brick(0, 1.95, -0.25, 1.1, 0.08, 2.1, 0xf0c94a), ...[-1, 1].flatMap((s) => [brick(s * 0.6, 1.42, 0.85, 0.05, 0.9, 0.05, CHROME), brick(s * 0.6, 1.42, -1.3, 0.05, 0.9, 0.05, CHROME), brick(s * 0.5, 0.75, 1.3, 0.2, 0.18, 0.06, HEAD), brick(s * 0.5, 0.75, -1.41, 0.18, 0.12, 0.05, TAIL)]), brick(0, 1.0, -0.75, 1.0, 0.5, 0.16, 0x8a1f22), ...human(0.95, 0.15, 0x6f8fb0, 0x20242a), ...wheels(0, [1.05], 0.25, 0.14), ...wheels(0.58, [-0.9], 0.27, 0.14)] },
  scooter: { w: 0.39, len: 1.9, c: [0xc3242a, 0x1d1f24, 0xe8e6e0, 0x2d62a8, 0x2f8f8a, 0xe58fa0], geo: () => bike(true) },
}
const FAR = { sedan: [1.7, 3.9, 0.95, 1.45], pickup: [1.8, 5, 1.1, 1.75], songthaew: [1.8, 5, 1.1, 2.25], tuktuk: [1.25, 2.7, 1.0, 1.95], scooter: [0.4, 1.7, 0.8, 1.6] }
// Плоские фары (2 треугольника вместо 12) для средних и дальних LOD машин
const quadLamp = (x, y, z, w, h, c) => ({ geo: new T.PlaneGeometry(w, h), x, y, z, c })
const farParts = (k) => { const [w, l, h, t] = FAR[k]; return [brick(0, 0.25 + h / 2 - 0.1, 0, w, h - 0.15, l, PAINT), brick(0, (h + t) / 2, k === 'songthaew' ? -0.4 : -0.2, w * 0.86, t - h, l * 0.62, k === 'songthaew' || k === 'tuktuk' ? 0x2a1a18 : k === 'scooter' ? 0x8a9098 : GLASS), ...(k === 'scooter' ? [quadLamp(0, 0.85, l / 2 + 0.02, 0.22, 0.16, HEAD), quadLamp(0, 0.75, -l / 2 - 0.02, 0.2, 0.14, TAIL)] : [quadLamp(-w * 0.34, 0.7, l / 2 + 0.02, 0.34, 0.16, HEAD), quadLamp(w * 0.34, 0.7, l / 2 + 0.02, 0.34, 0.16, HEAD), quadLamp(-w * 0.34, 0.75, -l / 2 - 0.02, 0.28, 0.16, TAIL), quadLamp(w * 0.34, 0.75, -l / 2 - 0.02, 0.28, 0.16, TAIL)])] }
const farGeo = (k) => merge(farParts(k))
// Дальше 420 м: один корпус + 2 полоски фар/стопов (16 треуг. вместо 84, ночью фары светятся так же)
const tinyGeo = (k) => { const [w, l, , t] = FAR[k]; return merge([brick(0, 0.25 + (t - 0.25) / 2, 0, w, t - 0.25, l, PAINT), quadLamp(0, 0.72, l / 2 + 0.03, w * 0.85, 0.2, HEAD), quadLamp(0, 0.72, -l / 2 - 0.03, w * 0.8, 0.18, TAIL)]) }
// Стоячий транспорт для парковок: фары погашены
const off = (l) => l.map((p) => (p.c === HEAD ? { ...p, c: 0xd8dcdf } : p.c === TAIL ? { ...p, c: 0x6a1512 } : p))
export const stock = { bike: { near: () => merge(bike(false)), far: () => merge([brick(0, 0.5, 0, 0.28, 0.55, 1.6, PAINT), brick(0, 0.95, 0.45, 0.55, 0.1, 0.1, 0x202226)]) }, ...Object.fromEntries(['sedan', 'pickup', 'songthaew'].map((k) => [k, { c: KIND[k].c, near: () => merge(off(KIND[k].geo())), far: () => merge(off(farParts(k))) }])) }

// Запись матрицы YXZ(-tilt, yaw, 0) + (x, y, z) без аллокаций Three.js
function writeCarMat(arr, o, x, y, z, yaw, tilt) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw)
  if (tilt > -1e-4 && tilt < 1e-4) {
    arr[o] = cy; arr[o + 1] = 0; arr[o + 2] = -sy; arr[o + 3] = 0
    arr[o + 4] = 0; arr[o + 5] = 1; arr[o + 6] = 0; arr[o + 7] = 0
    arr[o + 8] = sy; arr[o + 9] = 0; arr[o + 10] = cy; arr[o + 11] = 0
  } else {
    const cx = Math.cos(-tilt), sx = Math.sin(-tilt)
    arr[o] = cy; arr[o + 1] = 0; arr[o + 2] = -sy; arr[o + 3] = 0
    arr[o + 4] = sy * sx; arr[o + 5] = cx; arr[o + 6] = cy * sx; arr[o + 7] = 0
    arr[o + 8] = sy * cx; arr[o + 9] = -sx; arr[o + 10] = cy * cx; arr[o + 11] = 0
  }
  arr[o + 12] = x; arr[o + 13] = y; arr[o + 14] = z; arr[o + 15] = 1
}

// Сеть улиц: активные рёбра, сортировка вставками, отсечение по пирамиде камеры, 3 уровня LOD
// Цифры отсчёта на светофоре одной картинкой. В проверках страницы нет, там картинка не нужна
const figures = () => {
  if (typeof document === 'undefined') return new T.Texture()
  const sheet = document.createElement('canvas'); sheet.width = 640; sheet.height = 96; const g = sheet.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 640, 96); g.fillStyle = '#fff'; g.font = '700 92px "Arial Narrow", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 10; i++) g.fillText(i, i * 64 + 32, 52)
  const x = new T.CanvasTexture(sheet); x.generateMipmaps = false; x.minFilter = T.LinearFilter; return x // без уменьшенных копий: на стыке двух цифр они дают серую полосу
}
const TURN = 3.1 // метров от конца тупика до точки разворота; столько же держит свободным tools/clear.mjs
export function traffic(scene, city, info, count = 3200) {
  const edges = [], from = new Map(), W = [5, 6, 4.5, 2.4, 0.5, 0.6], K = (x, z) => x + ',' + z
  const cross = info.cross || junctions(plain(city.roads), city.furn.traffic_signals)
  for (const [k, wd, kind, , pd, one, n0, yd, W0, nf] of city.roads) {
    if (k > 5) continue; const np = pd.length >> 1; let sIdx = 0, a = K(pd[0], pd[1])
    const pushEdge = (on, rev, i0, i1, s, e) => {
      if (!on) return; const near = (i) => K(pd[i * 2], pd[i * 2 + 1]), A = cross.stop.get(armKey(s, rev ? near(i1 - 1) : near(i0 + 1))), B = cross.stop.get(armKey(e, rev ? near(i0 + 1) : near(i1 - 1)))
      const m = i1 - i0 + 1, pts = new Float32Array(m * 3), ls = new Float32Array(m), hs = new Float32Array(m)
      let len = 0
      for (let j = 0; j < m; j++) {
        const idx = rev ? i1 - j : i0 + j
        const x = pd[idx * 2] / 10, z = pd[idx * 2 + 1] / 10, y = yd ? yd[idx] / 10 : 0
        pts[j * 3] = x; pts[j * 3 + 1] = z; pts[j * 3 + 2] = y
        if (j) len += Math.hypot(x - pts[(j - 1) * 3], z - pts[(j - 1) * 3 + 1])
        ls[j] = len; hs[j] = (W0 ? W0[idx] : wd) / 20
      }
      const lo = (m - 1) * 3, p0o = (m - 2) * 3
      const dx = pts[lo] - pts[p0o], dz = pts[lo + 1] - pts[p0o + 1], dl = Math.hypot(dx, dz) || 1
      const dx0 = pts[3] - pts[0], dz0 = pts[4] - pts[1], dl0 = Math.hypot(dx0, dz0) || 1
      const ex = pts[lo], ez = pts[lo + 1]
      const E = {
        pts, ls, hs, m, len: Math.max(0.05, len), hw: wd / 20, n: n0 || 1, mine: one ? n0 || 1 : nf ? (rev ? n0 - nf : nf) : Math.max(1, n0 >> 1), k, kind, one: !!one, s, e, cars: [], active: -1, dead: undefined, nextPlan: null, ahead: false, behind: false, // все поля сразу: иначе движок браузера считает улицы разными и тормозит

        // Где начинается и кончается сам проезд: до края перекрёстка с каждой стороны
        in: Math.min(A?.edge || 0, len * 0.45), out: Math.min(B?.edge || 0, len * 0.45), sig: B?.phase || null, halt: B?.halt ?? (B?.edge || 0) + HALT,
        outX: dx / dl, outZ: dz / dl, inX: dx0 / dl0, inZ: dz0 / dl0,
      }
      edges.push(E); (from.get(s) || from.set(s, []).get(s)).push(E)
    }
    for (let i = 1; i < np; i++) {
      const q = K(pd[i * 2], pd[i * 2 + 1])
      if (i < np - 1 && (info.arms.get(q) || 0) <= 2) continue
      pushEdge(one >= 0, false, sIdx, i, a, q)
      pushEdge(one <= 0, true, sIdx, i, q, a)
      sIdx = i; a = q
    }
  }
  const activeEdges = []
  const addCarToEdge = (E, c) => { if (!E.cars.length) { E.active = activeEdges.length; activeEdges.push(E) } E.cars.push(c) }
  const remCarFromEdge = (E, c) => {
    const l = E.cars, i = l.indexOf(c); if (i >= 0) l.splice(i, 1) // порядок сохраняем: по нему ищут последнюю в ряду
    if (!l.length && E.active >= 0) { const last = activeEdges.pop(); if (last !== E) { activeEdges[E.active] = last; last.active = E.active } E.active = -1 }
  }
  const ROWS = new Map(), lanes = (E) => { const q = E.n * 32 + E.mine * 2 + (E.one ? 1 : 0); if (!ROWS.has(q)) ROWS.set(q, [...Array(E.mine)].map((_, i) => (E.n < 2 && !E.one ? 0.4 : 1 - (2 * i + 1) / E.n) * 0.96)) ; return ROWS.get(q) }
  const rnd = dice(77), cars = [], kinds = Object.keys(KIND), kindCap = Object.fromEntries(kinds.map((k) => [k, 0])), cum = []; let sum = 0; for (const E of edges) cum.push((sum += E.len * W[E.k]))
  const pickKind = () => { let q = rnd(); for (const k of kinds) if ((q -= KIND[k].w) < 0) return k; return 'scooter' }
  const tmpC = new T.Color()
  for (let i = 0; i < count; i++) {
    const v = rnd() * sum; let lo = 0, hi = cum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; cum[m] < v ? (lo = m + 1) : (hi = m) }
    const E = edges[lo], k = pickKind(), K2 = KIND[k]; kindCap[k]++
    tmpC.setHex(K2.c[(rnd() * K2.c.length) | 0])
    const c = { k, E, s: Math.min(E.len / 2, TURN) + rnd() * Math.max(0, E.len - 2 * TURN), v: 6, idle: 0.001, turn: 0, bent: 0, spin: false, fromSide: 0.001, old: false, next: null, from: null, lane: (rnd() * lanes(E).length) | 0, side: 0, x: 0, y: 0, z: 0, tilt: 0, yaw: 0, len: K2.len, go: false, vmax: (k === 'scooter' ? 11 : 9.5) * (0.8 + rnd() * 0.4), cr: tmpC.r, cg: tmpC.g, cb: tmpC.b, r: rnd(), j: 2 }
    c.side = lanes(E)[c.lane]; addCarToEdge(E, c); cars.push(c)
  }
  const m = painted('car', { paint: true, flood: 0.06, roughness: 0.38, metalness: 0.25 }), mesh = {}
  for (const k of kinds) {
    const cap = Math.max(16, kindCap[k])
    mesh[k] = [merge(KIND[k].geo()), farGeo(k), tinyGeo(k)].map((g, i) => {
      const q = new T.InstancedMesh(g, m, cap)
      q.instanceColor = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3)
      q.name = 'car' + i; q.frustumCulled = false; q.castShadow = i === 0; q.count = 0
      live(q); scene.add(q); return q
    })
  }
  // Предрасчёт весов переходов на перекрёстках (без .filter/.map на каждый выезд машины)
  // Тупик: дальше ехать некуда, только назад. Разворот — за полкорпуса до конца, иначе бампер окажется в стене
  const dead = (E) => (E.dead ??= !(from.get(E.e) || []).some((q) => q.e !== E.s)), endOf = (c) => (dead(c.E) ? c.E.len - Math.min(c.E.len / 2, TURN) : c.E.len)
  const ways = (E) => { const all = from.get(E.e) || [], o = all.filter((q) => q.e !== E.s); return o.length ? o : all }
  // Улицы, с которых можно вернуться в город: у края карты односторонняя дорога обрывается, и машины копились бы там навсегда
  { const back = new Map(), seed = edges.reduce((a, b) => (b.k <= 2 && b.len > a.len && ways(b).length > 1 ? b : a), edges[0]), walk = (next, mark) => { const q = [seed]; seed[mark] = true; while (q.length) for (const n of next(q.pop())) if (!n[mark]) (n[mark] = true), q.push(n) }; for (const E of edges) { E.ahead = E.behind = false; for (const n of ways(E)) (back.get(n) || back.set(n, []).get(n)).push(E) } walk(ways, 'ahead'); walk((E) => back.get(E) || [], 'behind') }
  const nextEdge = (E) => {
    let plan = E.nextPlan
    if (!plan) {
      const w0 = ways(E), core = w0.filter((q) => q.ahead && q.behind), o = E.ahead && E.behind && core.length ? core : w0
      let t = 0; const w = new Float32Array(o.length)
      for (let i = 0; i < o.length; i++) { const q = o[i], d = q.inX * E.outX + q.inZ * E.outZ; w[i] = (t += W[q.k] * (d > 0.7 ? 5 : d > -0.4 ? 1 : 0.05)) }
      plan = E.nextPlan = { o, w, t }
    }
    if (!plan.o.length) return null
    const v = rnd() * plan.t, w = plan.w
    for (let i = 0; i < w.length; i++) if (w[i] >= v) return plan.o[i]
    return plan.o[plan.o.length - 1]
  }
  // В какой ряд следующей улицы она попадёт
  const goal = (c) => { const l = lanes(c.next); return l[c.turn < 0 ? 0 : c.turn > 0 ? l.length - 1 : Math.min(c.lane, l.length - 1)] }
  // Куда свернёт машина, решаем заранее: она успевает занять нужный ряд
  const plan = (c) => { const E = c.E, n = nextEdge(E); c.next = n; c.turn = 0; if (!n) return; const d = n.inX * E.outX + n.inZ * E.outZ, w = E.outX * n.inZ - E.outZ * n.inX; if (d < 0.8 && E.nextPlan.o.length > 1) c.turn = w < 0 ? -1 : 1; /* выезд один — это изгиб улицы, а не поворот: каждый едет в своём ряду */ if (n.e !== E.s) { const m = lanes(E).length; if (c.turn < 0) c.lane = 0; else if (c.turn > 0) c.lane = m - 1 } }
  // Последняя машина в том ряду следующей улицы, куда едет эта
  const tail = (c) => { const l = c.next.cars, g = goal(c); for (let j = l.length - 1; j >= 0 && j > l.length - 9; j--) if (l[j] !== c && Math.abs(l[j].side - g) * c.next.hw < 1.9) return l[j]; return null }
  // Встанет ли машина целиком за перекрёстком — вместе с теми, кто уже проехал стоп-линию перед ней
  const room = (c, l, i, line) => { let need = c.next.in + c.len + 1, more = false; for (let j = i - 1; j >= 0; j--) { const o = l[j]; if (o.s > line && o.next === c.next && Math.abs(o.side - c.side) * c.E.hw < 1.9) (need += o.len + 1), (more = true) } const o = tail(c); return o ? o.s - o.len * 0.5 + o.v * 1.5 > need : !more || !c.next.sig || c.next.len - c.next.halt > need }
  const step = (dt, t) => {
    for (let ei = 0; ei < activeEdges.length; ei++) {
      const E = activeEdges[ei], l = E.cars, len = l.length
      if (len > 1) {
        // Сортировка вставками по убыванию s (почти отсортирована, 0 аллокаций)
        for (let i = 1; i < len; i++) {
          const cur = l[i], cs = cur.s; let j = i - 1
          while (j >= 0 && l[j].s < cs) { l[j + 1] = l[j]; j-- }
          l[j + 1] = cur
        }
      }
      const light = E.sig ? lightOf(E.sig, t) : 2, stop = light < 2, left = light === 1 ? leftOf(E.sig, t) : 0, elen = E.len, hw = E.hw, slowK = E.k > 3 ? 0.55 : 1
      for (let i = 0; i < len; i++) {
        const c = l[i]; let gap = 1e9
        const isSc = c.k === 'scooter'
        for (let j = i - 1; j >= 0 && j > i - 7; j--) {
          const o = l[j]
          if (Math.abs(o.side - c.side) * hw < (isSc || o.k === 'scooter' ? 0.9 : 1.9)) { gap = o.s - c.s - (o.len + c.len) * 0.5 - 1; break }
        }
        const head = gap > 1e8 // впереди на этой улице никого
        // Первый в ряду смотрит, есть ли место за перекрёстком
        if (gap > 1e8 && c.next && elen - c.s < 40 && c.idle < 8 && !c.go) { const o = tail(c); if (o) gap = elen - c.s + o.s - (o.len + c.len) * 0.5 - 1 }
        if (E.sig) {
          const d = elen - E.halt - c.len * 0.5 - c.s, late = c.v * c.v > 6 * d // late — спокойно уже не остановиться
          if (d > -0.05) {
            if (stop) c.go = false
            // На жёлтый проезжает тот, кто уже не остановится, но до красного линию минует, и никто ему не мешает. На зелёный не выезжаем, если за перекрёстком нет места: иначе встанем на переходе
            if (stop ? !(light === 1 && late && c.v * left > d + 2 && gap > d + 2) : d < 40 && c.next && !late && !c.go && !room(c, l, i, elen - E.halt - c.len * 0.5) && !(head && c.idle >= 8 && (c.go = true))) gap = Math.min(gap, Math.max(0, d))
          } else if (light === 0 && c.v < 1.5 && c.s + c.len * 0.5 < elen - E.out) gap = 0 // застряла за линией до красного: на перекрёсток уже не выезжает
        }
        // Следующий кусок улицы короткий, а в конце светофор: смотрим на него заранее, иначе не затормозить
        if (c.next?.sig && c.next.len < 25 && elen - c.s < 40) { const n = c.next, d = elen - c.s + n.len - n.halt - c.len * 0.5, l2 = lightOf(n.sig, t); if (l2 < 2 && !(l2 === 1 && c.v * c.v > 6 * d && c.v * leftOf(n.sig, t) > d + 2 && gap > d + 2)) gap = Math.min(gap, Math.max(0, d)) }
        if (!c.next && elen - c.s < 60) plan(c)
        let want = c.vmax * slowK
        if (dead(E)) { if (c.s > elen - 10) want = Math.min(want, 2.5) } else if (c.next && elen - c.s < E.out + 8) want = Math.min(want, c.turn ? 4.5 : 8)
        else if (c.from && c.s < E.in) want = Math.min(want, c.bent ? 4.5 : 8)
        if (gap < 1e8) want = Math.min(want, Math.max(0, gap * 0.75))
        let dv = want - c.v; if (dv < -9 * dt) dv = -9 * dt; else if (dv > 2.4 * dt) dv = 2.4 * dt
        c.v += dv; if (c.v > 0) c.s += c.v * dt; c.idle = c.v > 1.5 ? 0 : stop ? c.idle : c.idle + dt // ждём не вечно: иначе кольцо машин запирает само себя
      }
    }
    for (let ci = 0; ci < cars.length; ci++) {
      const c = cars[ci]
      if (c.s >= endOf(c)) {
        if (!c.next) plan(c); const E = c.E, n = c.next || edges[(rnd() * edges.length) | 0], back = n.e === E.s && n.s === E.e
        remCarFromEdge(E, c)
        c.s = n.e === E.s && n.s === E.e ? Math.min(Math.max(0, E.len - c.s), n.len * 0.9) : dead(E) ? Math.min(TURN, n.len / 2) : Math.min(c.s - E.len, n.len * 0.9); c.E = n; c.go = false
        // Поворот налево — в крайний левый ряд, направо — в крайний правый, прямо — в свой
        const ls = lanes(n), side = c.turn; c.lane = back || !c.next ? Math.min(c.lane, ls.length - 1) : side < 0 ? 0 : side > 0 ? ls.length - 1 : Math.min(c.lane, ls.length - 1)
        if (c.next && !back && !dead(E)) { c.from = E; c.fromSide = c.side; c.bent = side; c.side = ls[c.lane] } else (c.from = null), (c.spin = back || dead(E)); c.next = null; c.turn = 0
        addCarToEdge(n, c)
      }
    }
  }
  // Точка на улице: s метров от начала, side — доля полуширины влево от хода
  const onEdge = (E, s, side, o) => { const l = E.ls, p = E.pts; let i = 1; while (i < l.length - 1 && l[i] < s) i++; const a = (i - 1) * 3, q = l[i] - l[i - 1] || 1, dx = (p[i * 3] - p[a]) / q, dz = (p[i * 3 + 1] - p[a + 1]) / q, r = s - l[i - 1], w = side * (E.hs[i - 1] + (E.hs[i] - E.hs[i - 1]) * Math.max(0, Math.min(1, r / q))); o[0] = p[a] + dx * r + dz * w; o[1] = p[a + 1] + dz * r - dx * w; o[2] = dx; o[3] = dz; return o }
  // Дуга через перекрёсток: от края одной улицы до края другой, касаясь обеих
  const P1 = [0, 0, 0, 0], P2 = [0, 0, 0, 0], ARC = [0, 0, 0, 0], arc = (E, n, sideE, sideN, k) => { onEdge(E, E.len - E.out, sideE, P1); onEdge(n, n.in, sideN, P2); const D = P1[2] * P2[3] - P1[3] * P2[2], ex = P2[0] - P1[0], ez = P2[1] - P1[1]; let cx = (P1[0] + P2[0]) / 2, cz = (P1[1] + P2[1]) / 2; if (Math.abs(D) > 0.17) { const u = (ex * P2[3] - ez * P2[2]) / D, v = (ex * P1[3] - ez * P1[2]) / D; if (u > 0 && v < 0 && u < 60) (cx = P1[0] + P1[2] * u), (cz = P1[1] + P1[3] * u) } const q = 1 - k; ARC[0] = q * q * P1[0] + 2 * q * k * cx + k * k * P2[0]; ARC[1] = q * q * P1[1] + 2 * q * k * cz + k * k * P2[1]; ARC[2] = q * (cx - P1[0]) + k * (P2[0] - cx); ARC[3] = q * (cz - P1[1]) + k * (P2[1] - cz); return ARC }
  const pos = (c, dt, snap) => {
    const E = c.E, lsE = E.ls, pts = E.pts; let i = 1; while (i < lsE.length - 1 && lsE[i] < c.s) i++
    const ao = (i - 1) * 3, bo = i * 3, ax = pts[ao], az = pts[ao + 1], ay = pts[ao + 2], bx = pts[bo], bz = pts[bo + 1], by = pts[bo + 2]
    const l = lsE[i] - lsE[i - 1] || 1, t = (c.s - lsE[i - 1]) / l
    const dx = (bx - ax) / l, dz = (bz - az) / l, ls = lanes(E)
    const sd = ls[c.lane < ls.length ? c.lane : ls.length - 1] + (c.k === 'scooter' ? (c.r - 0.5) * 0.3 : 0)
    // В узкий переулок машина въезжает с широкой улицы прижатой к краю: сразу берёт ближе к середине, иначе цепляет углы домов
    if (E.n < 2 && c.side > 0.55) c.side = 0.55
    const dtSide = dt * (E.n < 2 ? 2 : 0.8); c.side += (sd - c.side) * (dtSide > 1 ? 1 : dtSide)
    // Разворот в тупике: пока кузов не докрутился, держимся оси улицы. Место для круга есть только там, в своём ряду нос задевает угол дома
    if (c.spin && (snap || Math.cos(c.yaw - Math.atan2(dx, dz)) > 0.993)) c.spin = false
    const o = (c.spin ? 0 : c.side) * (E.hs[i - 1] + (E.hs[i] - E.hs[i - 1]) * (t < 0 ? 0 : t > 1 ? 1 : t)); let x = ax + dx * l * t + dz * o, z = az + dz * l * t - dx * o, yaw = Math.atan2(dx, dz), quick = 7
    // Внутри перекрёстка едем по дуге, а не по ломаной осей
    const n = c.next, leave = n && !dead(E) && n.e !== E.s && c.s > E.len - E.out, enter = !leave && c.from && c.s < E.in
    if (leave || enter) { const F = leave ? E : c.from, G = leave ? n : E, span = F.out + G.in; if (span > 1) { const r = arc(F, G, leave ? c.side : c.fromSide, leave ? goal(c) : c.side, Math.max(0, Math.min(1, (leave ? c.s - (F.len - F.out) : F.out + c.s) / span))); x = r[0]; z = r[1]; if (Math.hypot(r[2], r[3]) > 0.01) yaw = Math.atan2(r[2], r[3]); quick = 14 } } else if (c.from && c.s >= E.in) c.from = null
    const ex = x - c.x, ez = z - c.z, far = ex * ex + ez * ez > 196
    const k = snap || far ? 1 : Math.min(1, dt * quick)
    c.x += ex * k; c.z += ez * k; c.y = ay + (by - ay) * t
    const dy = by - ay
    if (dy !== 0 || c.tilt !== 0) c.tilt += (Math.atan2(dy, l) - c.tilt) * (snap || far ? 1 : Math.min(1, dt * 4))
    let d = yaw - c.yaw; if (d > pi) d -= 2 * pi; else if (d < -pi) d += 2 * pi
    c.yaw += d * (snap || far ? 1 : Math.min(1, dt * 5))
  }
  // Светофоры
  const poles = [], heads = [], LAMP = [[4, 0.15, 0.08], [4, 2, 0.1], [0.1, 3, 0.9]]
  for (const q of cross.poles) { poles.push([mat4(q.x, 0, q.z, q.yaw)]); heads.push({ sig: q.phase, yaw: q.yaw, x: q.x + Math.sin(q.yaw) * 0.25, z: q.z + Math.cos(q.yaw) * 0.25 }) }
  const pm = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })
  lod(scene, 'signal', pm, poles, [[600, merge([{ geo: new T.CylinderGeometry(0.08, 0.1, 3.6, 8), y: 1.8, c: 0x3a3f44 }, brick(0, 4.1, 0, 0.42, 1.25, 0.3, 0x14161a), brick(0, 5.02, 0, 0.72, 0.56, 0.24, 0x14161a), brick(0, 0.4, 0, 0.3, 0.8, 0.3, 0xd8a820)])]], { shadow: 1 })
  const hm = new T.InstancedMesh(new T.SphereGeometry(0.17, 6, 4), new T.MeshBasicMaterial({ toneMapped: false }), heads.length)
  hm.frustumCulled = false; hm.instanceColor = new T.InstancedBufferAttribute(new Float32Array(heads.length * 3), 3)
  heads.forEach((h, i) => { writeMat4(hm.instanceMatrix.array, i * 16, h.x, 4.1, h.z, 0, 1); hm.instanceColor.array[i * 3] = 4 })
  scene.add(live(hm))
  // Отсчёт секунд над сигналом: две цифры из общей картинки. На жёлтый табло пустое
  const digits = figures(), board = new T.PlaneGeometry(0.62, 0.46), num = new T.InstancedBufferAttribute(new Float32Array(heads.length), 1).setUsage(T.DynamicDrawUsage); board.setAttribute('num', num)
  const dm = new T.InstancedMesh(board, patch(new T.MeshBasicMaterial({ toneMapped: false }), 'count', { uniforms: { digits: { value: digits } }, vert: 'attribute float num;varying float vN;varying vec2 vQ;', vertex: { begin_vertex: '#include <begin_vertex>\n vN=num;vQ=uv;' }, frag: 'uniform sampler2D digits;varying float vN;varying vec2 vQ;', fragment: { color_fragment: '#include <color_fragment>\n {float n=floor(vN+.5),r=step(.5,vQ.x),d=r>.5?mod(n,10.):floor(n/10.);float on=r<.5&&n<10.?0.:texture2D(digits,vec2((d+clamp(fract(vQ.x*2.),.02,.98))/10.,vQ.y)).r;diffuseColor.rgb=mix(vec3(.012),diffuseColor.rgb,on);}' } }), heads.length)
  dm.name = 'count'; dm.frustumCulled = false; dm.count = 0; dm.instanceColor = new T.InstancedBufferAttribute(new Float32Array(heads.length * 3), 3); scene.add(live(dm))
  let last = -9
  for (let i = 0; i < 160; i++) step(0.35, 4 + i * 0.35)
  for (let i = 0; i < cars.length; i++) pos(cars[i], 1, true)
  const nArr = {}; for (const k of kinds) nArr[k] = [0, 0, 0]
  let beat = 0, accDt = 0
  return {
    edges, cars,
    nearCount() { let s = 0; for (let i = 0; i < kinds.length; i++) s += mesh[kinds[i]][0].count; return s },
    update(dt, t, eye) {
      // Физику перекрёстков шагаем через кадр (30-60 Гц), ближние машины едут плавно каждый кадр
      accDt += dt
      const doStep = (++beat & 1) === 1 || accDt > 0.045
      if (doStep) { step(accDt, t + 60); accDt = 0 }
      const fresh = beat % 4 === 1
      for (let i = 0; i < kinds.length; i++) { const q = nArr[kinds[i]]; q[0] = q[1] = 0; if (fresh) q[2] = 0 }
      const ex = eye.x, ey = eye.y, ez = eye.z
      for (let ci = 0; ci < cars.length; ci++) {
        const c = cars[ci], pts = c.E.pts, lim = 3300 + c.E.len
        if (Math.abs(pts[0] - ex) > lim || Math.abs(pts[1] - ez) > lim) { c.old = true; continue }
        // Издалека машину не двигали: ставим сразу на место, иначе она поплывёт туда напрямик через дома
        if (c.old) { c.old = false; pos(c, dt, true) }
        const dx0 = c.x - ex, dz0 = c.z - ez, d20 = dx0 * dx0 + dz0 * dz0
        const nearRough = d20 < 440 * 440
        if (nearRough) pos(c, dt, false)
        else if (fresh) pos(c, dt * 4, false)
        const dx = c.x - ex, dz = c.z - ez, d2 = dx * dx + ey * ey + dz * dz
        if (d2 > 3200 * 3200) continue
        if (!sphereInFrustum(c.x, c.y + 1, c.z, d2 < 120 * 120 ? 30 : 6)) continue
        const j = d2 < 95 * 95 ? 0 : d2 < 420 * 420 ? 1 : 2
        if (j === 2 && !fresh) continue
        const ms = mesh[c.k][j], idx = nArr[c.k][j]++
        writeCarMat(ms.instanceMatrix.array, idx * 16, c.x, c.y + 0.08, c.z, c.yaw, c.tilt)
        const ca = ms.instanceColor.array, o3 = idx * 3; ca[o3] = c.cr; ca[o3 + 1] = c.cg; ca[o3 + 2] = c.cb
      }
      for (let ki = 0; ki < kinds.length; ki++) {
        const k = kinds[ki], maxJ = fresh ? 3 : 2
        for (let j = 0; j < maxJ; j++) {
          const ms = mesh[k][j], cnt = nArr[k][j]
          ms.count = cnt
          if (cnt) {
            const im = ms.instanceMatrix; im.clearUpdateRanges(); im.addUpdateRange(0, cnt * 16); im.needsUpdate = true
            const ic = ms.instanceColor; ic.clearUpdateRanges(); ic.addUpdateRange(0, cnt * 3); ic.needsUpdate = true
          }
        }
      }
      if (heads.length && t - last > 0.4) {
        last = t; let shown = 0
        const ma = hm.instanceMatrix.array, ca = hm.instanceColor.array
        for (let i = 0; i < heads.length; i++) {
          const h = heads[i], g = lightOf(h.sig, t + 60), c = LAMP[g], o3 = i * 3
          ma[i * 16 + 13] = 4.48 - g * 0.38; ca[o3] = c[0]; ca[o3 + 1] = c[1]; ca[o3 + 2] = c[2]
          if (g !== 1 && Math.hypot(h.x - ex, h.z - ez) < 180) { writeMat4(dm.instanceMatrix.array, shown * 16, h.x + Math.sin(h.yaw) * -0.12, 5.02, h.z + Math.cos(h.yaw) * -0.12, h.yaw, 1); num.array[shown] = Math.min(99, Math.ceil(leftOf(h.sig, t + 60))); dm.instanceColor.array.set(c, shown * 3); shown++ }
        }
        dm.count = shown; dm.instanceMatrix.needsUpdate = dm.instanceColor.needsUpdate = num.needsUpdate = true
        hm.instanceColor.needsUpdate = hm.instanceMatrix.needsUpdate = true
      }
    },
  }
}

// ── Фонари, столбы с проводами (чанки 400 м, только вблизи < 320 м), припаркованные скутеры ──
export function street(scene, city, blocked, onRoad, level, posts = []) {
  // Река, канал, ров, пруд, бассейн: байк над водой не ставим
  const pools = city.water.map((w) => { const p = pairs(w[1]), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]); return { p, a: Math.min(...xs), b: Math.max(...xs), c: Math.min(...zs), d: Math.max(...zs) } })
  const wet = (x, z) => pools.some((m) => { if (x < m.a || x > m.b || z < m.c || z > m.d) return false; let v = false; for (let i = 0, n = m.p.length, j = n - 1; i < n; j = i++) { const [xi, zi] = m.p[i], [xj, zj] = m.p[j]; if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) v = !v } return v })
  const L1 = [], L2 = [], L3 = [], L4 = [], pool = [], pole = [], park = [], wireCells = new Map(), r = dice(5)
  const addWire = (x0, y0, z0, x1, y1, z1) => {
    const k = Math.floor(x0 / 800) + ':' + Math.floor(z0 / 800)
    let a = wireCells.get(k); if (!a) wireCells.set(k, (a = []))
    a.push(x0, y0, z0, x1, y1, z1)
  }
  const walk = (p, gap, start, f) => { let left = start, l; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1e-3) continue; const d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; while (left < l) { f(a[0] + d[0] * left, a[1] + d[1] * left, d, i, left / l); left += gap } left -= l } }
  for (const [k, wd, kind, , pd, one, , yd, W] of city.roads) {
    if (kind === 5 || kind === 4) continue; const p = pairs(pd), hw = (W ? Math.max(...W) : wd) / 20, deck = kind === 2 || kind === 3; let s = 1
    if (big(k)) walk(p, k === 3 ? 38 : 31, 12, (x, z, d) => { s = -s; const h = yd ? level.deck(x, z) : 0, up = h > 0.3 && kind !== 2, pit = h < -0.3, o = hw + (up ? 0.42 : pit ? 1.12 : 0.9), X = x + d[1] * o * s, Z = z - d[0] * o * s; if (blocked(X, Z) || (kind !== 2 && kind !== 3 && onRoad(X, Z, 0.3))) return; L1.push([mat4(X, pit ? 0.1 : h, Z, Math.atan2(-d[1] * s, d[0] * s))]); if (up || pit) pool.push(mat4(x, h + 0.12, z, 0, Math.min(13, hw * 1.25))); else { const e = Math.max(2, Math.min(6, hw * 0.55)); pool.push(mat4(X - d[1] * s * e, h + 0.12, Z + d[0] * s * e, 0, Math.max(13, hw * 1.5))) } })
    // Проезды и дворовые улочки: простой столб с лампой, на той стороне, где есть место
    if (k === 6 && !deck && !yd && wd >= 30 && p.length > 1) walk(p, 42, 14, (x, z, d) => { for (const q of [1, -1]) { const o = hw + 0.45, X = x + d[1] * o * q, Z = z - d[0] * o * q; if (blocked(X, Z) || onRoad(X, Z, 0.15)) continue; L4.push([mat4(X, 0, Z, Math.atan2(-d[1] * q, d[0] * q))]); pool.push(mat4(X - d[1] * q * 1.3, 0.12, Z + d[0] * q * 1.3, 0, 8)); return } })
    if (!deck && !yd && (k === 3 || k === 4 || k === 5)) {
      let prev = null; const sd = r() < 0.5 ? 1 : -1, o = hw + (k === 3 ? 1.9 : 0.5)
      walk(p, 33, 6, (x, z, d) => {
        const X = x + d[1] * o * sd, Z = z - d[0] * o * sd
        if (blocked(X, Z) || onRoad(X, Z, 0.1)) { prev = null; return }
        pole.push([mat4(X, 0, Z, Math.atan2(d[0], d[1]))])
        // Светильник висит на самом столбе и смотрит на улицу: раньше свет на земле был, а лампы над ним нет
        if (k > 3) { L3.push([mat4(X, 0, Z, Math.atan2(-d[1] * sd, d[0] * sd))]); pool.push(mat4(X - d[1] * sd * 1.5, 0.12, Z + d[0] * sd * 1.5, 0, 9)) }
        if (prev) {
          for (const [h, q] of [[8.3, -0.7], [8.3, 0], [8.3, 0.7], [6.4, 0.1], [6.2, 0.15], [5.9, 0.1]]) {
            let ux = 0, uy = 0, uz = 0
            // 3 сегмента провисания вместо 5: кривая та же, вершин на 40% меньше
            for (let i = 0; i <= 3; i++) {
              const t = i / 3, vx = prev[0] + (X - prev[0]) * t + d[1] * q, vy = h - (h > 7 ? 2 : 3.4) * t * (1 - t), vz = prev[1] + (Z - prev[1]) * t - d[0] * q
              if (i) addWire(ux, uy, uz, vx, vy, vz)
              ux = vx; uy = vy; uz = vz
            }
          }
        }
        prev = [X, Z]
      })
    }
    // Байки стоят за бордюром: носом к дому, если влезают, иначе вдоль улицы. На крупной односторонней — только слева по ходу: справа разделительная
    if (!kind && !yd && (k === 3 || k === 4 || k === 2) && wd < 120) walk(p, 1.0, r() * 30, (x, z, d, i, f) => {
      if (r() > (k === 4 ? 0.05 : 0.09)) return; const c = [0xc3242a, 0x1d1f24, 0xe8e6e0, 0x2d62a8, 0x3a3d42][(r() * 5) | 0], turn = (r() - 0.5) * 0.3, q = one && k <= 3 ? Math.sign(one) : r() < 0.5 ? 1 : -1, edge = W ? (W[i - 1] + (W[i] - W[i - 1]) * f) / 20 : hw
      for (const [o, half, yaw] of [[edge + 1.2, 0.95, Math.atan2(d[1] * q, -d[0] * q) + turn], [edge + 0.5, 0.35, Math.atan2(d[0] * q, d[1] * q) + turn * 0.4]]) {
        const X = x + d[1] * o * q, Z = z - d[0] * o * q, a = Math.sin(yaw) * 0.95, b = Math.cos(yaw) * 0.95
        if ([-1, -0.5, 0, 0.5, 0.947, 1].some((e) => blocked(X + a * e, Z + b * e) || onRoad(X + a * e, Z + b * e, e < 0 ? 0.12 : 0.32) || wet(X + a * e, Z + b * e)) || [0.31, -0.31].some((u) => { const bx = X + a * 0.421 + (b / 0.95) * u, bz = Z + b * 0.421 - (a / 0.95) * u; return blocked(bx, bz) || wet(bx, bz) }) || onRoad(X, Z, half - 0.85) || posts.some((v) => Math.abs(v[0] - X) < 7 && Math.abs(v[1] - Z) < 7)) continue
        park.push([mat4(X, 0.05, Z, yaw), c]); return
      }
    })
  }
  const real = city.furn.street_lamp; for (let i = 0; i < real.length; i += 2) { L2.push([mat4(real[i] / 10, 0, real[i + 1] / 10)]); pool.push(mat4(real[i] / 10, 0.12, real[i + 1] / 10, 0, 9)) }
  for (const w of city.water) if (w[0] === 2) { const p = pairs(w[1]); p.push(p[0]); walk(p, 24, 5, (x, z, d) => { const X = x + d[1] * 1.7, Z = z - d[0] * 1.7; if (blocked(X, Z) || onRoad(X, Z, 0.6)) return; L2.push([mat4(X, 0, Z)]); pool.push(mat4(X, 0.12, Z, 0, 8)) }) }
  const m = painted('lamp', { flood: 0, roughness: 0.6, metalness: 0.3 }), bulb = glow(0xffc27a, 7)
  const prism = (r, h, y, c) => ({ geo: new T.CylinderGeometry(r, r, h, 3, 1, true), y, c })
  lod(scene, 'lampA', m, L1, [[220, merge([{ geo: new T.CylinderGeometry(0.06, 0.11, 8.2, 6, 1, true), y: 4.1, c: 0x7d8286 }, { geo: new T.CylinderGeometry(0.045, 0.045, 2.2, 5, 1, true), y: 8.4, z: 1, rx: pi / 2 - 0.2, c: 0x7d8286 }, brick(0, 8.6, 2.1, 0.26, 0.12, 0.7, 0x5a5f64), brick(0, 8.52, 2.1, 0.32, 0.07, 0.78, bulb)])], [2600, merge([prism(0.09, 8.2, 4.1, 0x7d8286), brick(0, 8.52, 2, 0.34, 0.12, 0.7, bulb)])]])
  lod(scene, 'lampC', m, L3, [[200, merge([brick(0, 7.3, 0.7, 0.05, 0.05, 1.3, 0x7d8286), brick(0, 7.32, 1.45, 0.2, 0.1, 0.5, 0x5a5f64), brick(0, 7.25, 1.45, 0.27, 0.06, 0.58, bulb)])], [2400, merge([brick(0, 7.28, 1.45, 0.34, 0.12, 0.62, bulb)])]])
  lod(scene, 'lampD', m, L4, [[160, merge([{ geo: new T.CylinderGeometry(0.045, 0.07, 5.4, 6, 1, true), y: 2.7, c: 0x7d8286 }, brick(0, 5.38, 0.45, 0.05, 0.05, 0.95, 0x7d8286), brick(0, 5.4, 0.95, 0.18, 0.09, 0.42, 0x5a5f64), brick(0, 5.34, 0.95, 0.25, 0.05, 0.5, bulb)])], [1700, merge([prism(0.06, 5.4, 2.7, 0x7d8286), brick(0, 5.36, 0.95, 0.3, 0.1, 0.52, bulb)])]])
  lod(scene, 'lampB', m, L2, [[200, merge([lathe([[0.2, 0], [0.2, 0.3], [0.1, 0.4], [0.07, 2.9], [0.14, 3.0], [0.05, 3.1]], 8, 0, 0, 0, 0xe8e2d2), { geo: new T.SphereGeometry(0.21, 8, 6), y: 3.28, c: bulb }, { geo: new T.ConeGeometry(0.16, 0.3, 6), y: 3.6, c: 0xd0a040 }, { geo: new T.TorusGeometry(0.13, 0.03, 4, 8).rotateX(pi / 2), y: 2.2, c: 0xd0a040 }])], [2200, merge([prism(0.08, 3, 1.5, 0xe8e2d2), { geo: new T.OctahedronGeometry(0.22, 0), y: 3.28, c: bulb }])]])
  const poleMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })
  lod(scene, 'pole', poleMat, pole, [[240, merge([brick(0, 4.4, 0, 0.24, 8.8, 0.24, 0xa8a398), brick(0, 8.2, 0, 1.7, 0.12, 0.12, 0x8a857a), brick(0, 6.2, 0.02, 0.5, 0.5, 0.3, 0x33363a)])], [900, merge([prism(0.15, 8.8, 4.4, 0xa8a398), brick(0, 8.2, 0, 1.7, 0.12, 0.12, 0x8a857a)])]], { shadow: 1 })
  // Провода разложены по чанкам 400 м и рисуются только в пределах 340 м от камеры
  const wMat = new T.LineBasicMaterial({ color: 0x15171a, transparent: true, opacity: 0.75 }), wireList = []
  for (const arr of wireCells.values()) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(arr, 3)); g.computeBoundingSphere()
    const l = new T.LineSegments(g, wMat); l.name = 'wire'; l.matrixAutoUpdate = false; l.visible = false
    scene.add(freeze(l)); wireList.push([l, g.boundingSphere])
  }
  const wEye = new T.Vector3(1e9, 0, 0)
  const updateWires = (eye, force = false) => {
    if (!force && eye.distanceTo(wEye) < 16) return
    wEye.copy(eye)
    const high = eye.y > 220
    for (let i = 0; i < wireList.length; i++) {
      const [l, s] = wireList[i]
      l.visible = !high && eye.distanceTo(s.center) - s.radius < 340
    }
  }
  lod(scene, 'parked', painted('car', { paint: true, flood: 0.06, roughness: 0.38, metalness: 0.25 }), park, [[70, merge(bike(false))], [260, merge([brick(0, 0.5, 0, 0.28, 0.55, 1.6, PAINT), brick(0, 0.95, 0.45, 0.55, 0.1, 0.1, 0x202226)])]], { shadow: 1 })
  // Пятна света под фонарями. Асфальт нарисован со сдвигом глубины −5 и под острым углом закрывал свет, поэтому сдвиг пятна больше
  const pmtl = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -7, polygonOffsetUnits: -42, blending: T.AdditiveBlending, uniforms: { night: U.night }, vertexShader: 'varying vec2 v;varying float f;void main(){v=uv-.5;vec4 p=viewMatrix*instanceMatrix*vec4(position,1.);f=1.-smoothstep(300.,3000.,-p.z);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float night;varying vec2 v;varying float f;void main(){float r=length(v)*2.;gl_FragColor=vec4(vec3(1.,.6,.27)*pow(max(0.,1.-r),2.)*night*.23*(.35+.65*f),1.);}' })
  const pg = new T.PlaneGeometry(1, 1).rotateX(-pi / 2), pi2 = new T.InstancedMesh(pg, pmtl, pool.length)
  for (let i = 0; i < pool.length; i++) {
    const e = pool[i].elements
    writeMat4(pi2.instanceMatrix.array, i * 16, e[12], e[13], e[14], 0, e[0] * 1.6, 1, e[10] * 1.6)
  }
  pi2.instanceMatrix.needsUpdate = true
  pi2.frustumCulled = false; pi2.renderOrder = 3; scene.add(pi2)
  return { pools: pi2, lamps: [L1, L2, L3, L4], updateWires, count: { фонари: L1.length + L2.length + L3.length + L4.length, столбы: pole.length, скутеры: park.length }, park }
}

// ── Прохожие: индексированная геометрия + запись матриц без аллокаций ──
export function people(scene, city, blocked, level, count = 140) {
  const shops = new Map(), sq = (x, z) => Math.floor(x / 100) * 4096 + Math.floor(z / 100); for (const s of city.signs) { const k = sq(s[1] / 10, s[2] / 10); shops.set(k, (shops.get(k) || 0) + 1) }
  const crowd = (x, z) => { let n = 0; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) n += shops.get(sq(x + i * 100, z + j * 100)) || 0; return 2 + Math.min(26, n * 0.16) }
  const gait = { value: 0 }, paths = [], r = dice(41); let sum = 0
  for (const [k, wd, kind, , pd, , , yd] of city.roads) { if (k > 9 || (k <= 1 && kind !== 2) || k === 6 || kind === 5 || kind === 3 || (yd && kind !== 2 && kind !== 4)) continue; const p = pairs(pd).map((q, i) => [q[0], q[1], yd ? yd[i] / 10 : 0]), hw = wd / 20, w = kind === 4 ? 0.2 : k === 7 ? 4 : k > 7 ? 1.5 : k <= 2 ? 0.15 : 0.5, ls = [0]; for (let i = 1; i < p.length; i++) ls.push(ls[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const old = Math.hypot(p[0][0], p[0][1]) < 1000 ? 3 : 1; if (ls.at(-1) > 15) paths.push([(sum += ls.at(-1) * w * old), p, ls, k >= 7 ? 0 : hw + 0.9, w]) }
  // merge() теперь индексированный: атрибут limb по числу вершин position.count
  const part = (list) => { const n = []; list.forEach(([p, limb]) => { const c = p.geo.attributes.position.count; for (let i = 0; i < c; i++) n.push(limb) }); const g = merge(list.map((q) => q[0])); g.setAttribute('limb', new T.Float32BufferAttribute(n, 1)); return g }
  const geo = part(walker())
  const m = painted('people', { paint: true, flood: 0.3, decay: 4, roughness: 0.9 }), base = m.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); s.uniforms.gait = gait; s.vertexShader = 'attribute float limb;uniform float gait;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position;{float sw=sin(gait*5.6+instanceMatrix[3].x*.0+float(gl_InstanceID))*limb*.5;float pv=abs(limb)>.9?.88:1.4;if(abs(limb)>.1){transformed.z+=(pv-position.y)*sw;}}') }; m.customProgramCacheKey = () => 'people2'
  const geo2 = part([[brick(0, 1.17, 0, 0.4, 0.66, 0.26, 0xffffff), 0], [brick(0, 1.65, 0, 0.22, 0.27, 0.23, 0x6b4a38), 0], ...[-1, 1].map((s) => [brick(s * 0.09, 0.45, 0, 0.13, 0.85, 0.15, 0x2c3442), s])]), im2 = live(new T.InstancedMesh(geo2, m, count)); im2.name = 'people2'; im2.frustumCulled = false; im2.castShadow = true; im2.instanceColor = new T.InstancedBufferAttribute(new Float32Array(count * 3), 3).setUsage(T.DynamicDrawUsage); scene.add(im2)
  const im = new T.InstancedMesh(geo, m, count), list = [], S = [0xe9e4da, 0x7a9cc0, 0xc26a5a, 0x3c4656, 0xe2b45c, 0x6fa287, 0xb98fb8, 0xf2f2ee]; im.name = 'people'; im.frustumCulled = false; im.castShadow = true; im.instanceColor = new T.InstancedBufferAttribute(new Float32Array(count * 3), 3)
  for (let i = 0; i < count; i++) { const v = r() * sum; let lo = 0, hi = paths.length - 1; while (lo < hi) { const q = (lo + hi) >> 1; paths[q][0] < v ? (lo = q + 1) : (hi = q) } const [, p, ls, o] = paths[lo]; list.push({ p, ls, o: (o + (r() - 0.5) * 1.4) * (r() < 0.5 ? 1 : -1), s: r() * ls.at(-1), v: (0.9 + r() * 0.6) * (r() < 0.5 ? 1 : -1), h: 0.9 + r() * 0.15 }); const tone = new T.Color(S[(r() * S.length) | 0]); list.at(-1).c = tone.toArray() }
  const um = new T.InstancedMesh(merge([{ geo: new T.ConeGeometry(0.56, 0.26, 8, 1, true), y: 2.02, x: 0.16, c: 0xffffff }, brick(0.16, 1.55, 0.06, 0.025, 0.95, 0.025, 0x2a2a2a)]), painted('umb', { paint: true, roughness: 0.6 }), count); um.frustumCulled = false; um.castShadow = true; um.visible = false; um.instanceColor = new T.InstancedBufferAttribute(new Float32Array(count * 3), 3); for (let i = 0; i < count; i++) list[i].u = new T.Color([0xc22f35, 0x1f3f6e, 0x23262b, 0xe0b23a, 0x2f7d6a, 0xe7e2d6, 0x8a4f9e][(r() * 7) | 0]).toArray(); scene.add(um)
  scene.add(live(im)); live(um)
  const cell = new Map(); for (const q of paths) { const [, p, ls] = q; for (let i = 0; i < p.length; i++) { const k = Math.floor(p[i][0] / 120) + ':' + Math.floor(p[i][1] / 120), a = cell.get(k) || cell.set(k, []).get(k); if (a.at(-1)?.[0] !== q) a.push([q, ls[i]]) } }
  const back = (c, e) => { for (let t = 0; t < 6; t++) { const a = Math.random() * 6.283, d = 25 + Math.random() * 160, l = cell.get(Math.floor((e.x + Math.cos(a) * d) / 120) + ':' + Math.floor((e.z + Math.sin(a) * d) / 120)); if (!l) continue; const [q, s] = l[(Math.random() * l.length) | 0]; if (Math.random() * 1.5 > q[4]) continue; c.p = q[1]; c.ls = q[2]; c.o = (q[3] + (Math.random() - 0.5) * 1.6) * (Math.random() < 0.5 ? 1 : -1); c.s = Math.max(0, Math.min(q[2].at(-1), s + (Math.random() - 0.5) * 110)); return } }
  let near = 0
  return {
    gait,
    get near() { return near },
    visibleCount() { return im.count + im2.count },
    update(dt, eye) {
      gait.value += dt; const most = crowd(eye.x, eye.z); let round = 0, n = 0, n2 = 0, u = 0; const low = eye.y < 160; um.visible = U.rain.value > 0.25
      for (let idx = 0; idx < list.length; idx++) {
        const c = list[idx]
        if (low && c.x !== undefined) { if (Math.hypot(c.x - eye.x, c.z - eye.z) <= 230) round++; else if (near < most) { back(c, eye); near++; round++ } }
        const L = c.ls[c.ls.length - 1]; c.s += c.v * dt; if (c.s < 0 || c.s > L) { c.v = -c.v; c.s = Math.max(0, Math.min(L, c.s)); c.o = -c.o }
        let i = 1; while (i < c.ls.length - 1 && c.ls[i] < c.s) i++
        const a = c.p[i - 1], b = c.p[i], l = c.ls[i] - c.ls[i - 1] || 1, t = (c.s - c.ls[i - 1]) / l, dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, sg = Math.sign(c.v)
        const x = (c.x = a[0] + dx * l * t + dz * c.o), z = (c.z = a[1] + dz * l * t - dx * c.o), d = Math.hypot(x - eye.x, eye.y - 1, z - eye.z)
        if (d > 190) continue
        const w = d < 40 ? im : im2, i1 = d < 40 ? n++ : n2++
        const ca = w.instanceColor.array; ca[i1 * 3] = c.c[0]; ca[i1 * 3 + 1] = c.c[1]; ca[i1 * 3 + 2] = c.c[2]
        const y = 0.05 + a[2] + (b[2] - a[2]) * t, yaw = Math.atan2(dx * sg, dz * sg), sc = blocked(x, z) || level.deck(x, z) < -0.3 ? 0 : c.h
        writeMat4(w.instanceMatrix.array, i1 * 16, x, y, z, yaw, sc)
        if (um.visible) {
          const ua = um.instanceColor.array; ua[u * 3] = c.u[0]; ua[u * 3 + 1] = c.u[1]; ua[u * 3 + 2] = c.u[2]
          writeMat4(um.instanceMatrix.array, u * 16, x, y, z, yaw, sc); u++
        }
      }
      near = round; im.count = n; im2.count = n2; um.count = u
      for (const w of [im, im2, um]) if (w.count && (w !== um || um.visible)) {
        w.instanceMatrix.clearUpdateRanges(); w.instanceMatrix.addUpdateRange(0, w.count * 16); w.instanceMatrix.needsUpdate = true
        w.instanceColor.clearUpdateRanges(); w.instanceColor.addUpdateRange(0, w.count * 3); w.instanceColor.needsUpdate = true
      }
    },
  }
}

// ── Вывески: пространственная сетка 120 м + порционная отрисовка и частичная загрузка тайлов 256x64 на GPU ──
const SEVEN = /^(7[\s/-]*(eleven|11)|เซเว่น)/i // категории в готовых данных нет, узнаём по имени
export function signs(scene, list, renderer = null, before = null) {
  const N = 256, CELL = 120
  const taken = new Map(), grid = new Map()
  let all = []
  for (let idx = 0; idx < list.length; idx++) {
    const [name, x, z, a, w, cat] = list[idx]
    const k = Math.round(x / 35) + ':' + Math.round(z / 35), n = taken.get(k) || 0
    if (n > 2) continue
    // В младших 6 битах ширина места, выше — высота свеса крыши, дм. Доска, которая не влезает под крышу, остаётся только в поиске
    const top = (w >> 6) / 10, W = Math.min((w & 63) / 10, 1.3 + name.length * 0.24), h = Math.min(0.95, W * 0.3, top - 1.8), yaw = a / 100
    const sx = x / 10 + Math.sin(yaw) * 0.21, sz = z / 10 + Math.cos(yaw) * 0.21, sy = Math.min(3.25, top - h / 2 - 0.05) + n * 0.98
    if (sy + h / 2 > top || h < 0.35) continue; taken.set(k, n + 1)
    const obj = { name, cat, x: sx, z: sz, y: sy, yaw, W, h, seven: SEVEN.test(name), m: mat4(sx, sy, sz, yaw, W, h, 0.14) }
    all.push(obj)
    const ck = Math.floor(sx / CELL) * 4096 + Math.floor(sz / CELL)
    const cell = grid.get(ck); if (cell) cell.push(obj); else grid.set(ck, [obj])
  }
  // До отрисовки: дверь магазина может занять место его вывески
  if (before) { before(all); all = all.filter((s) => !s.gone); for (const [k, c] of grid) grid.set(k, c.filter((s) => !s.gone)) }
  const PAL = [['#b3261e', '#fff4d6'], ['#0f5132', '#f6f2df'], ['#1d3557', '#ffffff'], ['#f3ead7', '#3a2415'], ['#e0a21b', '#2a1a08'], ['#16181d', '#ffd27a'], ['#ffffff', '#b3261e'], ['#5b2a6b', '#ffe9c9'], ['#0b7285', '#ffffff'], ['#fbf7ee', '#14532d']]
  const pal = (s) => { if (s.seven) return ['#ffffff', '#0f8a4c']; let h = 7; for (const q of s.name) h = (h * 31 + q.charCodeAt(0)) >>> 0; return PAL[h % PAL.length] }
  const boardM = patch(new T.MeshStandardMaterial({ roughness: 0.6 }), 'board', { fragment: { emissivemap_fragment: ' totalEmissiveRadiance+=diffuseColor.rgb*night*.6;' } })
  lod(scene, 'board', boardM, all.map((s) => [s.m, pal(s)[0]]), [[650, new T.BoxGeometry(1, 1, 1)]])
  // Основная текстура 2048x2048 выделяется на GPU 1 раз; новые таблички дорисовываем через маленький 256x64 буфер и copyTextureToTexture
  const tx = new T.DataTexture(new Uint8Array(2048 * 2048 * 4), 2048, 2048)
  tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; tx.minFilter = T.LinearMipmapLinearFilter; tx.magFilter = T.LinearFilter; tx.generateMipmaps = true; tx.needsUpdate = true
  const tileCv = document.createElement('canvas'); tileCv.width = 256; tileCv.height = 64
  const tc = tileCv.getContext('2d')
  const tileTx = new T.CanvasTexture(tileCv); tileTx.colorSpace = T.SRGBColorSpace; tileTx.generateMipmaps = false; tileTx.minFilter = T.LinearFilter
  const dstPos = new T.Vector2()

  const g = new T.PlaneGeometry(1, 1).translate(0, 0, 0.56), slot = new T.InstancedBufferAttribute(new Float32Array(N), 1); g.setAttribute('slot', slot)
  const m = patch(new T.MeshStandardMaterial({ map: tx, roughness: 0.55, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), 'signs', { vert: 'attribute float slot;\n', vertex: { uv_vertex: '#include <uv_vertex>\n vMapUv=(vec2(mod(slot,8.),floor(slot/8.))+vec2(uv.x,1.-uv.y)*vec2(.99,.98)+.005)*vec2(.125,.03125);' }, fragment: { emissivemap_fragment: ' totalEmissiveRadiance+=diffuseColor.rgb*night*.75;' } })
  const im = new T.InstancedMesh(g, m, N); im.frustumCulled = false; im.count = 0; scene.add(live(im))
  const eye = new T.Vector3(1e9, 0, 0), slots = new Array(N).fill(null), of = new Map(), pending = []
  let txReady = false

  const drawTile = (s, i) => {
    const [bg, fg] = pal(s)
    tc.fillStyle = bg; tc.fillRect(0, 0, 256, 64)
    tc.strokeStyle = fg; tc.globalAlpha = 0.5; tc.lineWidth = 2; if (!s.seven) tc.strokeRect(4, 4, 248, 56); tc.globalAlpha = 1
    if (s.seven) [['#f08a24', 0], ['#0f8a4c', 50], ['#d8322a', 57]].forEach(([c, y]) => { tc.fillStyle = c; tc.fillRect(0, y, 256, 7) }) // полосы 7-Eleven
    tc.fillStyle = fg; tc.textAlign = 'center'; tc.textBaseline = 'middle'
    const r = s.W / s.h / 4; let f = 34
    tc.font = `600 ${f}px "Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif`
    const w = tc.measureText(s.name).width / r; if (w > 236) f = Math.max(11, (f * 236) / w)
    tc.font = `600 ${f}px "Noto Sans Thai","Leelawadee UI",Tahoma,sans-serif`
    tc.save(); tc.translate(128, 33); tc.scale(1 / r, 1); tc.fillText(s.name, 0, 0, 240 * r); tc.restore()
    if (renderer) {
      if (!txReady) { renderer.initTexture(tx); tx.image.data = null; txReady = true }
      tileTx.needsUpdate = true
      dstPos.set((i & 7) * 256, (i >> 3) * 64)
      renderer.copyTextureToTexture(tileTx, tx, null, dstPos)
    }
  }
  const rebuildInstances = () => {
    let n = 0
    for (let k = 0; k < N; k++) {
      const s = slots[k]; if (!s) continue
      im.instanceMatrix.array.set(s.m.elements, n * 16)
      slot.array[n++] = k
    }
    im.count = n
    if (n) {
      im.instanceMatrix.clearUpdateRanges(); im.instanceMatrix.addUpdateRange(0, n * 16); im.instanceMatrix.needsUpdate = true
      slot.clearUpdateRanges(); slot.addUpdateRange(0, n); slot.needsUpdate = true
    }
  }

  return {
    count: all.length, all,
    update(e, allNow = false) {
      if (e.y > 170) { if (im.count) im.count = 0; pending.length = 0; eye.set(1e9, 0, 0); return }
      const moved = allNow || e.distanceTo(eye) >= 12
      if (moved) {
        eye.copy(e)
        const near = [], cx = Math.floor(e.x / CELL), cz = Math.floor(e.z / CELL), lim2 = 170 * 170 - e.y * e.y
        if (lim2 > 0) {
          for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
            const listC = grid.get((cx + dx) * 4096 + (cz + dz))
            if (!listC) continue
            for (let j = 0; j < listC.length; j++) {
              const s = listC[j], d = (s.x - e.x) ** 2 + (s.z - e.z) ** 2
              if (d < lim2) near.push([d, s])
            }
          }
        }
        near.sort((a, b) => a[0] - b[0])
        const keep = new Set()
        const cap = Math.min(N, near.length)
        for (let j = 0; j < cap; j++) keep.add(near[j][1])
        for (let i = 0; i < N; i++) if (slots[i] && !keep.has(slots[i])) { of.delete(slots[i]); slots[i] = null }
        pending.length = 0
        for (const s of keep) if (!of.has(s)) pending.push(s)
        if (!pending.length) rebuildInstances()
      }
      if (!pending.length) return
      // В обычном режиме не больше 6 табличек за кадр (0.3 мс вместо 400 мс рывка), на контрольных кадрах — все сразу
      const budget = allNow ? pending.length : Math.min(6, pending.length)
      let i = 0, did = false
      for (let b = 0; b < budget; b++) {
        const s = pending.shift(); if (of.has(s)) continue
        while (i < N && slots[i]) i++
        if (i >= N) break
        slots[i] = s; of.set(s, i); drawTile(s, i); did = true
      }
      if (did) {
        if (renderer) {
          const gl = renderer.getContext(), props = renderer.properties.get(tx)
          if (props?.__webglTexture) {
            const prev = gl.getParameter(gl.TEXTURE_BINDING_2D)
            gl.bindTexture(gl.TEXTURE_2D, props.__webglTexture)
            gl.generateMipmap(gl.TEXTURE_2D)
            gl.bindTexture(gl.TEXTURE_2D, prev)
          }
        }
        rebuildInstances()
      }
    },
  }
}

// ── Небесные фонарики Йи Пенг ──
export function lanterns(scene, n = 700) {
  const g = merge([{ geo: new T.CylinderGeometry(0.55, 0.42, 1.25, 10, 1, true), y: 0.6, c: 0xffffff }, { geo: new T.SphereGeometry(0.55, 10, 5, 0, 7, 0, pi / 2), y: 1.2, sy: 0.5, c: 0xffffff }]), r = dice(9), a = new Float32Array(n * 4); for (let i = 0; i < n; i++) a.set([r(), r(), r(), r()], i * 4); g.setAttribute('q', new T.InstancedBufferAttribute(a, 4))
  const m = new T.ShaderMaterial({ side: T.DoubleSide, transparent: true, uniforms: { time: U.time, night: U.night, on: { value: 0 }, c0: { value: new T.Vector3(657, 0, 80) } }, vertexShader: 'attribute vec4 q;uniform float time,on;uniform vec3 c0;varying float y,f;void main(){float t=fract(q.z+time*.0052*(.7+.6*q.w));y=position.y;f=smoothstep(0.,.03,t)*(1.-smoothstep(.85,1.,t))*on;float R=30.+t*620.*(.35+q.y);float a=q.x*6.283;vec3 p=c0+vec3(cos(a)*R*.6*q.y+t*260.+sin(time*.2+q.x*40.)*5.,4.+t*430.*(.6+.6*q.w),sin(a)*R*.6-t*90.);gl_Position=projectionMatrix*viewMatrix*vec4(p+position*(1.15+t*1.2)*step(.01,f),1.);}', fragmentShader: 'uniform float night;varying float y,f;void main(){gl_FragColor=vec4(mix(vec3(3.4,1.35,.3),vec3(1.5,.5,.12),clamp(y/1.5,0.,1.))*(.35+.65*night)*1.1,f*.96);}' })
  const s = new T.InstancedMesh(g, m, n); for (let i = 0; i < n; i++) s.setMatrixAt(i, new T.Matrix4()); s.frustumCulled = false; s.visible = false; scene.add(s); return s
}
