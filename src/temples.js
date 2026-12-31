import * as T from 'three'
import { merge, mergeSteps, thin, brick, lathe, glow, painted, dice, pi, tau, mat4, lod, area, span, freeze } from './util.js'
import { face, pairs } from './city.js'
import { stupa } from './stupas.js'
import { dress } from './looks.js'
// Место, размер и поворот — с карты и спутника. Ланнский облик (ярусы крыш, наги, чофа) — построен по типу.
const GOLD = 0xc98d35, GOLD2 = 0xdfab4c, RED = 0x7c1d1a, WHITE = 0xf2ece0, TEAK = 0x4a2a1a, BRICK = 0xb08468, BRICK2 = 0xc49c7c
const lin = (h) => { const c = new T.Color(h); return [c.r, c.g, c.b] }
// Фото снято на солнце, а в игре черепицу ещё раз освещает солнце: гасим цвет и насыщенность
const tileOf = (h) => { const [r, g, b] = lin(h), m = (r + g + b) / 3; return [(r * 0.82 + m * 0.18) * 0.5, (g * 0.82 + m * 0.18) * 0.62, (b * 0.82 + m * 0.18) * 0.56] }
const rod = (a, b, r, c, seg = 6, r2 = r) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), g = new T.CylinderGeometry(r2, r, l, seg).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(...d).divideScalar(l))); return { geo: g, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, z: (a[2] + b[2]) / 2, c } }
const flatTri = (pts, c, both = true) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3)); g.computeVertexNormals(); return { geo: g, c } }
// Змей-нага вдоль лестницы: волнистое тело и поднятая голова.
function naga(p0, p1, r, c) {
  const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new T.Vector3(p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t + r * (1.4 + 0.5 * Math.sin(t * 19)), p0[2] + (p1[2] - p0[2]) * t)) }
  const d = new T.Vector3(p1[0] - p0[0], 0, p1[2] - p0[2]).normalize(), e = pts.at(-1); pts.push(e.clone().addScaledVector(d, r * 2.4).add(new T.Vector3(0, r * 1.6, 0)), e.clone().addScaledVector(d, r * 2.6).add(new T.Vector3(0, r * 5, 0)), e.clone().addScaledVector(d, r * 4).add(new T.Vector3(0, r * 6.2, 0)))
  const h = pts.at(-1), out = [{ geo: new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, r, 7), c }]
  for (let i = -2; i <= 2; i++) out.push(rod([h.x - d.x * r, h.y, h.z - d.z * r], [h.x - d.x * r * 1.4 - d.z * i * r, h.y + r * (3.4 - Math.abs(i) * 0.7), h.z - d.z * r * 1.4 + d.x * i * r], r * 0.42, GOLD2, 4, 0.02))
  return out
}
// Каменный лев на тумбе у входа
const lion = (P, x, z, k) => { const c = 0xb9b2a4, at = (dx, y, dz = 0) => { const q = P(x + dx * k, y * k, z + dz * k); return { x: q[0], y: q[1], z: q[2] } }, ball = (dx, y, sx, sy, sz, dz = 0) => ({ geo: new T.SphereGeometry(1, 10, 8), ...at(dx, y, dz), sx: sx * k, sy: sy * k, sz: sz * k, c }); return [{ ...brick(0, 0, 0, 2 * k, 1 * k, 1.5 * k, 0xd8d0c2), ...at(0, 0.5) }, ball(-0.45, 1.45, 0.5, 0.45, 0.45), ball(0, 1.95, 0.42, 0.75, 0.42), ball(0.2, 2.75, 0.42, 0.45, 0.4), ball(0.55, 2.62, 0.25, 0.2, 0.24), ...[-0.26, 0.26].map((dz) => rod(P(x + 0.35 * k, 1 * k, z + dz * k), P(x + 0.3 * k, 2 * k, z + dz * k), 0.13 * k, c)), ...[-0.3, 0.3].map((dz) => ball(0.15, 3.15, 0.1, 0.2, 0.1, dz))] }
// Высота конька: одна формула для модели и для столкновений
const viharnTop = (D, hd, look) => (look?.r ? Math.min(18.5, 3.3 + D * (look.tall ?? 0.88)) : Math.max(Math.min(16, (hd / 10) * 0.75), (D < 7 ? 0.5 : 0.9) + 2.4 + D * 0.72))
// Твёрдые тела выступающих частей: [высота, контур]. Лестницы тоже преграда, подняться по ним нельзя
const boxAt = (X, Z, a, x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => [X + x * Math.cos(a) - z * Math.sin(a), Z + x * Math.sin(a) + z * Math.cos(a)])
export function solids(city) {
  const out = []
  for (const [xd, zd, wd, dd, am, hd, , look] of city.temples) { if (wd < 45 || dd < 30) continue; const X = xd / 10, Z = zd / 10, L = wd / 10, D = dd / 10; let a = am / 1000; if (Math.cos(a) < 0) a += pi; const up = look?.lift || 0; out.push([viharnTop(D, hd, look) + up, boxAt(X, Z, a, -L / 2 - 0.7, (L > 22 ? L * 0.6 : L / 2) + 0.7, -D / 2 - 0.7, D / 2 + 0.7)]); if (D >= 7 && !up) { const f = L * (L > 22 ? 0.6 : 0.5); out.push([1.6, boxAt(X, Z, a, f, f + 2.7, -D * 0.21, D * 0.21)]) } }
  for (const c of city.chedis) { const X = c[0] / 10, Z = c[1] / 10, S = c[2] / 20, a = c[4] / 1000; out.push([chediHeight(c), boxAt(X, Z, a, -S, S, -S, S)]); if (/Chedi Luang/.test(c[5])) { const k = S / 29; for (let f = 0; f < 4; f++) for (let i = 0; i < 6; i++) out.push([(18.7 * (1 - i / 6) + 0.6) * k, boxAt(X, Z, a + (f * pi) / 2, (22 + i * 2.8) * k, (22 + (i + 1) * 2.8) * k, -4.4 * k, 4.4 * k)]) } }
  for (const w of city.walls) out.push([6.4, pairs(w[1])])
  const [x, z, gap] = GATE; for (const s of [-1, 1]) { const c = z + s * (gap / 2 + 1.45); out.push([9, boxAt(x, c, 0, -2.75, 2.75, -1.65, 1.65)], [5, boxAt(x, c, 0, -3.6, -2.2, Math.min(s * 1.6, s * 8.5), Math.max(s * 1.6, s * 8.5))]) }
  return out
}
const GATE = [657.7, 59.3, 5.2]
export function viharn(parts, buf, [xd, zd, wd, dd, am, hd, name = '', K = {}], seed, coarse = false) { // coarse: без мелкой резьбы, она всё равно нужна только вблизи
  const X = xd / 10, Z = zd / 10, r = dice(seed + 5), L = wd / 10, D = dd / 10; let a = am / 1000; if (Math.cos(a) < 0) a += pi // вход на восток
  const ca = Math.cos(a), sa = Math.sin(a), P = (x, y, z) => [X + x * ca - z * sa, y, Z + x * sa + z * ca], put = (p) => { p.ry = (p.ry || 0) - a; const [x, , z] = P(p.x || 0, 0, p.z || 0); p.x = x; p.z = z; parts.push(p) }, raw = (list) => parts.push(...list)
  const up = K.lift || 0, small = D < 7, base = (small ? 0.5 : 0.9) + up, foot = base - up, eave = base + (small ? 2.4 : 3.1), H = viharnTop(D, hd, K) + up, hw = D / 2, dark = r() < 0.35, lai = /Lai Kham/.test(name), grand = /Viharn Luang/.test(name)
  const tile = (K.r === undefined ? lin : tileOf)(K.r ?? (lai ? 0x7a3f2a : grand ? 0x8c4326 : dark ? 0x4b342c : [0x80402a, 0x8a4c32, 0x6c3526][(r() * 3) | 0])), trim0 = r() < 0.3 && !lai && !grand ? 0x2f6b4f : GOLD, trim = K.t ?? (K.r ? GOLD : trim0), HORN = K.k ?? GOLD2, POST = K.p ?? RED, FRAME = K.silver || K.door ? K.k ?? GOLD : GOLD, DOOR = K.door ?? RED
  put(brick(0, up + foot / 2, 0, L + 1.4, foot, D + 1.4, WHITE)); put(brick(0, up + foot * 0.9, 0, L + 1.8, foot * 0.2, D + 1.8, 0xd8cdb8))
  // Крыльцо под передним портиком: на нём стоят колонны и к нему ведёт лестница
  if (L > 22 && !up) { const x0 = L / 2, x1 = L * 0.6 + 0.4; put(brick((x0 + x1) / 2, base / 2, 0, x1 - x0, base, D * 0.9, WHITE)); put(brick((x0 + x1) / 2 + 0.1, base * 0.9, 0, x1 - x0 + 0.2, base * 0.2, D * 0.9 + 0.4, 0xd8cdb8)) }
  const wall0 = lai ? 0x6e2219 : r() < 0.3 && !grand ? TEAK : WHITE, wallC = K.w ?? (K.r ? WHITE : wall0), wl = L * 0.8, ww = D * 0.78
  if (up) {
    // Зал на втором этаже: внизу стены с арками, вокруг настил на столбах с балюстрадой
    put(brick(0, up / 2, 0, L * 0.92, up, D * 0.8, wallC)); put(brick(0, up + 0.1, 0, L * 1.1, 0.3, D + 2.2, 0xe4d9c2)); for (const s of [-1, 1]) { const n = Math.round(L / 3.2), z = s * (D / 2 + 0.95); for (let i = 0; i <= n; i++) { const x = -L * 0.53 + (i * L * 1.06) / n; put(brick(x, up / 2, z, 0.34, up, 0.34, K.p ?? GOLD)); put(brick(x, up + 0.75, z, 0.2, 1, 0.2, WHITE)); if (i < n) { put(brick(x + L * 0.53 / n, up * 0.45, s * D * 0.405, 1.3, up * 0.74, 0.16, FRAME)); put(brick(x + L * 0.53 / n, up * 0.42, s * D * 0.41, 0.9, up * 0.62, 0.18, DOOR)) } } put(brick(0, up + 1.2, z, L * 1.06, 0.16, 0.26, WHITE)); put(brick(s * L * 0.535, up + 1.2, 0, 0.26, 0.16, D + 1.9, WHITE)); put(brick(s * L * 0.535, up + 0.7, 0, 0.12, 0.7, D + 1.9, 0xd9c79c)) }
  }
  put(brick(-L * 0.06, base + (eave - base) * 0.62, 0, wl, (eave - base) * 1.24, ww, wallC)); put(brick(-L * 0.06, eave + 0.9, 0, wl * 0.98, 1.8, ww * 0.62, K.silver ? wallC : RED))
  for (let i = 0; i < Math.max(2, Math.round(wl / 3.4)); i++) { const n = Math.max(2, Math.round(wl / 3.4)), x = -L * 0.06 - wl / 2 + ((i + 0.5) * wl) / n; for (const s of [-1, 1]) { put(brick(x, base + 1.55, (s * ww) / 2, 1.05, 1.7, 0.16, DOOR)); put(brick(x, base + 1.55, s * (ww / 2 + 0.05), 0.75, 1.4, 0.12, glow(0xffb45a, 1.6))); put(brick(x, base + 2.55, (s * ww) / 2, 1.3, 0.3, 0.2, FRAME)) } }
  if (K.rib) for (let i = 0, n = Math.round(wl / 1.2); i <= n; i++) for (const s of [-1, 1]) put(brick(-L * 0.06 - wl / 2 + (i * wl) / n, base + (eave - base) * 0.6, (s * ww) / 2, 0.16, (eave - base) * 1.2, 0.22, i % 3 ? 0x5e4334 : 0x33231a))
  put(brick(-L * 0.06 + wl / 2, base + 1.5, 0, 0.2, 2.9, D * 0.24, DOOR)); put(brick(-L * 0.06 + wl / 2 + 0.06, base + 1.4, 0, 0.2, 2.5, D * 0.18, glow(0xffa848, 1.7)))
  // Три уступа по длине, в каждом верхний крутой скат и нижняя «юбка».
  const secs = small ? [[-L * 0.5, L * 0.5, 0]] : [[-L * 0.36, L * 0.3, 0], [L * 0.3 - 0.4, L * 0.47, 1], [-L * 0.5, -L * 0.36 + 0.4, 1]]; if (L > 22 && !up) secs.push([L * 0.47 - 0.4, L * 0.6, 2])
  for (const [x0, x1, k] of secs) {
    const dy = k * H * 0.075, ns = k ? 1 : 1, top = H - dy, e = eave - k * 0.25, mid = hw * (0.56 - k * 0.03), my = e + (top - e) * 0.43, o0 = x0 - (k && x0 < 0 ? 0.9 : 0.3), o1 = x1 + (x1 > 0 ? 0.9 : 0.3), lowH = hw * (1.1 - k * 0.03), c2 = e + (my - e) * 0.42 - 0.12
    for (const s of [-1, 1]) {
      const sag = [mid * 0.48, my + (top - my) * 0.44], q = (x, z, y) => P(x, y, s * z)
      face(buf, [q(o0, 0, top), q(o1, 0, top), q(o1, sag[0], sag[1]), q(o0, sag[0], sag[1])], tile, 0, 1.6); face(buf, [q(o0, sag[0], sag[1]), q(o1, sag[0], sag[1]), q(o1, mid, my), q(o0, mid, my)], tile, 0, 1.6)
      face(buf, [q(o0, mid * 0.9, my - 0.35), q(o1, mid * 0.9, my - 0.35), q(o1, lowH * 0.8, c2 + 0.1), q(o0, lowH * 0.8, c2 + 0.1)], tile, 0, 1.6); face(buf, [q(o0, lowH * 0.8, c2 + 0.1), q(o1, lowH * 0.8, c2 + 0.1), q(o1, lowH, e - 0.15), q(o0, lowH, e - 0.15)], tile, 0, 1.6)
      // Кромки: позолоченные доски с нагами и завитком внизу
      for (const [x, dir] of [[o0, -1], [o1, 1]]) {
        const w = [[q(x, 0, top + 0.05), q(x, sag[0], sag[1] + 0.08)], [q(x, sag[0], sag[1] + 0.08), q(x, mid, my + 0.06)], [q(x, mid * 0.9, my - 0.28), q(x, lowH * 0.8, c2 + 0.16)], [q(x, lowH * 0.8, c2 + 0.16), q(x, lowH, e - 0.1)]]
        raw(w.map(([m, n]) => rod(m, n, 0.17, trim, 5)))
        for (const [z, y] of [[mid, my], [lowH, e - 0.1]]) raw([rod(q(x, z, y), q(x + dir * 0.1, z + 0.55, y + 0.35), 0.15, HORN, 5), rod(q(x + dir * 0.1, z + 0.55, y + 0.35), q(x + dir * 0.15, z + 0.55, y + 1.05), 0.12, HORN, 5, 0.01)])
      }
    }
    raw([rod(P(o0, top + 0.08, 0), P(o1, top + 0.08, 0), 0.13, 0xcfc3ae, 5)])
    for (const [x, dir] of [[o0, -1], [o1, 1]]) {
      if (Math.abs(x) < L * 0.33 && k) continue
      // Чофа на коньке и резной золотой фронтон
      raw([rod(P(x, top, 0), P(x + dir * 0.35, top + 0.8, 0), 0.14, HORN, 5, 0.1), rod(P(x + dir * 0.35, top + 0.8, 0), P(x + dir * 0.15, top + 1.9, 0), 0.1, HORN, 5, 0.01)])
      const back = K.b ?? (lai ? 0x2e160e : 0x5e1c15), g = x - dir * 0.5; raw([flatTri([P(g, top - 0.2, 0), P(g, my, mid * 0.96), P(g, my, -mid * 0.96)], back), flatTri([P(g, my - 0.3, mid), P(g, e, lowH * 0.9), P(g, e, -lowH * 0.9), P(g, my - 0.3, mid), P(g, e, -lowH * 0.9), P(g, my - 0.3, -mid)], back)])
      // Фронтон из резных позолоченных филёнок в тёмной раме, как у Вихарн Лай Кхам
      const gold = K.g ?? (lai ? [0x7d5526, 0x694419] : [0xa06f2b, 0x875a22]), panel = (y, h, z, w) => { const q = P(g + dir * 0.06, y, z), i = P(g + dir * 0.1, y, z), n = gold[(r() * 2) | 0]; if (!K.r) { raw([{ ...brick(q[0], y, q[2], 0.08, h, w, n), ry: -a }, { ...brick(i[0], y, i[2], 0.08, h * 0.52, w * 0.52, back), ry: -a }]); if (w > 0.45) raw([{ geo: new T.OctahedronGeometry(Math.min(h, w) * 0.22, 0), ...((v) => ({ x: v[0], y: v[1], z: v[2] }))(P(g + dir * 0.14, y, z)), c: HORN }]); return }
        // Завиток: ромб в рамке и четыре листа, фон виден только щелями
        raw([{ ...brick(q[0], y, q[2], 0.08, h * 1.06, w * 0.98, n), ry: -a }]); const t = Math.min(h, w); raw([{ geo: new T.OctahedronGeometry(1, 0), x: i[0], y, z: i[2], sx: 0.09, sy: t * 0.42, sz: t * 0.34, ry: -a, c: gold[0] }]); for (const u of [-1, 1]) { const [lx, , lz] = P(g + dir * 0.12, 0, z + u * w * 0.36); raw([{ geo: LEAF, x: lx, y: y + h * 0.3, z: lz, sx: 0.06, sy: h * 0.24, sz: w * 0.14, ry: -a, c: back }, { geo: LEAF, x: lx, y: y - h * 0.3, z: lz, sx: 0.06, sy: h * 0.24, sz: w * 0.14, ry: -a, c: back }]) } }
      const fill = (y0, y1, half) => { const rows = Math.max(1, Math.round((y1 - y0) / 0.7)), dh = (y1 - y0) / rows; for (let i = 0; i < rows; i++) { const y = y0 + (i + 0.5) * dh, wz = half(y + dh / 2); if (wz < 0.35) continue; const n = Math.max(1, Math.round((2 * wz) / 0.85)), dw = (2 * wz) / n; for (let j = 0; j < n; j++) panel(y, dh * 0.8, -wz + (j + 0.5) * dw, dw * 0.86) } }
      if (!coarse) { fill(my + 0.2, top - 0.5, (y) => mid * 0.88 * (1 - (y - my) / (top - my)) * 0.92); fill(e + 0.25, my - 0.45, (y) => mid + (lowH * 0.9 - mid) * (1 - (y - e) / Math.max(0.1, my - 0.3 - e)) ** 1 * 0.9 - 0.1) }
      raw([rod(P(g + dir * 0.06, my - 0.1, -mid), P(g + dir * 0.06, my - 0.1, mid), 0.13, FRAME, 4), rod(P(g + dir * 0.06, e, -lowH * 0.9), P(g + dir * 0.06, e, lowH * 0.9), 0.14, FRAME, 4)])
      if (K.r && dir > 0 && k === secs.length - 2 && !up) {
        const px = x - 0.85, y0 = e - 0.55; for (const [z0, z1, h] of [[-0.72, -0.26, 1.1], [-0.26, 0.26, 1.9], [0.26, 0.72, 1.1]]) { const m = ((z0 + z1) / 2) * hw, w = ((z1 - z0) / 2) * hw - 0.2, n = 9; for (let i = 0; i < n; i++) { const u = ((i + 0.5) / n) * 2 - 1, d = 0.25 + h * Math.abs(u) ** 1.7 + (i % 2 ? 0.12 : 0), [bx, , bz] = P(px, 0, m + u * w); raw([{ ...brick(bx, y0 + (h > 1.5 ? 0.7 : 0) - d / 2 + 0.35, bz, 0.14, d + 0.5, (2 * w) / n + 0.02, i % 2 ? gold[0] : gold[1]), ry: -a }]) } }
      }
      if (dir > 0 && !(k === 0 && secs.length > 1)) for (const z of [-0.72, -0.26, 0.26, 0.72]) { const px = x - 0.9; raw([rod(P(px, base, z * hw), P(px, Math.abs(z) < 0.5 ? my - 0.2 : e + 0.3, z * hw), 0.24, POST, 8), rod(P(px, base, z * hw), P(px, base + 0.6, z * hw), 0.3, FRAME, 8), rod(P(px, e - 0.9, z * hw), P(px, e - 0.4, z * hw), 0.28, FRAME, 8)]) }
    }
  }
  // Корона на середине конька: маленькие ярусные зонтики
  if (K.crown) for (const [i, k] of [[0, 1.5], [-1, 1.1], [1, 1.1], [-2, 0.75], [2, 0.75]]) { const x = -L * 0.03 + i * 0.6; raw([rod(P(x, H, 0), P(x, H + 1.5 * k, 0), 0.07, HORN, 5, 0.02)]); for (let j = 0; j < 3; j++) { const [u, , v] = P(x, 0, 0); raw([{ geo: new T.ConeGeometry(0.3 * k * (1 - j * 0.25), 0.22 * k, 8), x: u, y: H + (0.45 + j * 0.34) * k, z: v, c: HORN }]) } }
  if (!small && !up) { const f = L * (L > 22 ? 0.6 : 0.5); for (let i = 0; i < 4; i++) put(brick(f + 0.6 + i * 0.4, base * (1 - (i + 1) / 5) / 2 + 0.01, 0, 0.42, base * (1 - (i + 0.2) / 5), D * 0.34, 0xe0d6c4)); for (const s of [-1, 1]) raw(naga(P(f, base * 0.9, s * D * 0.19), P(f + 2.6, 0.1, s * D * 0.19), 0.17, K.s ?? (K.r ? 0xcf9a38 : lai ? 0xc9c2b2 : trim === GOLD ? 0xcf9a38 : 0x3d7a56))); if (L > 22) for (const s of [-1, 1]) raw(lion(P, f + 3.4, s * D * 0.3, 0.85)) }
}
const LEAF = new T.OctahedronGeometry(1, 0)
// Грани плоские: со сглаженными нормалями цилиндра свет на углах скруглялся, а кирпич брался не с той стороны и тянулся чёрточками
const flat = (g) => { const q = g.toNonIndexed(); g.dispose(); q.computeVertexNormals(); return q }
const sq = (r, y0, y1, r2 = r) => ({ geo: flat(new T.CylinderGeometry(r2 * Math.SQRT2, r * Math.SQRT2, y1 - y0, 4, 1).rotateY(pi / 4)), y: (y0 + y1) / 2 })
export const chediHeight = ([, , sd, hd, , name, , look]) => (look?.h ? look.h : /Chedi Luang/.test(name) ? 60 : Math.max((hd / 10) * 1.25, (sd / 10) * (sd < 90 ? 1.9 : 1.55)))
export function chedi(parts, [xd, zd, sd, hd, am, name, ruin, look], seed) {
  const X = xd / 10, Z = zd / 10, S = sd / 10, r = dice(seed + 31), a = am / 1000, s = S / 2, H = chediHeight([xd, zd, sd, hd, 0, '', 0, look]), pick = { half: 0, gold: 1, white: 3 }[look?.c]
  if (look && pick === undefined && stupa(parts, X, Z, s, H, a, look, seed)) return
  const style = pick ?? (ruin ? 2 : /พระธาตุ|Phra That/i.test(name) || r() < 0.42 ? 1 : 0)
  const body = [look?.tone?.[0] ?? WHITE, GOLD, BRICK, WHITE][style], alt = [0xe2d8c4, 0xe9b94e, BRICK2, 0xe2dccd][style], gold = style === 2 ? BRICK2 : style === 3 ? 0xf0ebe0 : GOLD2, add = (p, c) => parts.push({ ...p, x: X, z: Z, ry: -a, c })
  add(sq(s, 0, H * 0.05), alt); add(sq(s * 0.92, H * 0.05, H * 0.11), body); add(sq(s * 0.97, H * 0.11, H * 0.125), alt)
  add(sq(s * 0.8, H * 0.125, H * 0.27, s * 0.76), body); for (const q of [0.62, 0.88]) for (const [u, v] of [[1, 0.6], [0.6, 1]]) parts.push({ ...brick(X, H * 0.2, Z, s * 1.66 * u * (q + 0.1), H * 0.145, s * 1.66 * v * (q + 0.1), body), ry: -a })
  add(sq(s * 0.86, H * 0.27, H * 0.285), alt); add(sq(s * 0.72, H * 0.285, H * 0.32, s * 0.64), body)
  if (style === 2) { add(sq(s * 0.55, H * 0.32, H * 0.46, s * 0.4), BRICK); add({ geo: new T.DodecahedronGeometry(s * 0.42, 1), y: H * 0.47, sy: 0.7 }, BRICK2); return }
  const oct = (r0, r1, y0, y1, c, n = 8) => add({ geo: new T.CylinderGeometry(s * r1, s * r0, H * (y1 - y0), n), y: (H * (y0 + y1)) / 2 }, c)
  oct(0.62, 0.6, 0.32, 0.345, alt); oct(0.54, 0.5, 0.345, 0.38, body); oct(0.55, 0.52, 0.38, 0.4, alt); oct(0.47, 0.44, 0.4, 0.43, body)
  add(lathe([[0.46, 0.43], [0.44, 0.45], [0.36, 0.5], [0.31, 0.555], [0.27, 0.59], [0.18, 0.605], [0.0, 0.61]].map(([p, y]) => [p * s, y * H]), 20), gold); add(sq(s * 0.17, H * 0.6, H * 0.635), gold)
  for (let i = 0; i < 9; i++) { const y = 0.635 + i * 0.022, k = 0.155 - i * 0.0135; add({ geo: new T.TorusGeometry(s * k, H * 0.009, 5, 14).rotateX(pi / 2), y: H * (y + 0.011) }, gold) }
  add({ geo: new T.ConeGeometry(s * 0.09, H * 0.34, 10), y: H * 0.8 }, gold); for (let i = 0; i < 4; i++) add({ geo: new T.CylinderGeometry(s * (0.09 - i * 0.018), s * (0.13 - i * 0.025), H * 0.008, 12), y: H * (0.88 + i * 0.022) }, 0xffd978)
  if (S > 9) for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const c = Math.cos(a), n = Math.sin(a), px = i * s * 1.15, pz = j * s * 1.15, x = X + px * c - pz * n, z = Z + px * n + pz * c; parts.push(rod([x, 0, z], [x, 3.4, z], 0.06, GOLD), { geo: new T.ConeGeometry(0.75, 0.5, 10), x, y: 3.5, z, c: GOLD2 }, { geo: new T.ConeGeometry(0.4, 0.4, 10), x, y: 3.95, z, c: GOLD2 }) }
}
// Чеди Луанг: кирпичный квадрат 58 м по карте, высота около 60 м по справочникам, слоны, наги, ниши с Буддами.
// Пропорции и детали сверены по фото: уступчатый план, белые стрельчатые порталы, балюстрада, сбитый набок верх.
export function chediLuang([xd, zd, sd, , am]) {
  const p = [], X = xd / 10, Z = zd / 10, S = sd / 10 / 2, r = dice(1391), k = S / 29, OLD = 0x8f7a68, B1 = 0xb87a56, B2 = 0xc98e68, PALE = 0xd2b594, STUCCO = 0xe4dccd
  const T4 = (w, y0, y1, c, w2 = w) => p.push({ ...sq(w, y0, y1, w2), c })
  // Призма с уступами на углах: w — полуширина, n уступов по s метров
  const red = (w, y0, y1, c, s = 1.5, n = 3) => { const q = []; for (let i = 0; i <= n; i++) { q.push([w - i * s, w - (n - i) * s]); if (i < n) q.push([w - (i + 1) * s, w - (n - i) * s]) } const all = []; for (let f = 0; f < 4; f++) { const C = [1, 0, -1, 0][f], N = [0, 1, 0, -1][f]; for (const [x, z] of q) all.push(new T.Vector2(x * C - z * N, x * N + z * C)) } p.push({ geo: new T.ExtrudeGeometry(new T.Shape(all), { depth: y1 - y0, bevelEnabled: false }).rotateX(-pi / 2), y: y0, c }) }
  // Тёмные ступени цоколя, терраса с карнизами
  for (let i = 0; i < 5; i++) T4(29 - i * 0.85, i * 1.05, (i + 1) * 1.05, i % 2 ? 0x84715f : OLD); T4(24.8, 5.2, 8.6, PALE, 24.2); T4(25.2, 8.6, 9.2, 0x9c8772); T4(24.6, 9.2, 9.8, PALE); T4(23.6, 9.8, 15.6, B1, 23); T4(23.7, 15.6, 16.2, OLD); T4(24.1, 16.2, 16.8, PALE); T4(23.5, 16.8, 17.4, B2)
  // Балюстрада с овальными просветами
  for (let f = 0; f < 4; f++) { const C = Math.cos((f * pi) / 2), N = Math.sin((f * pi) / 2), put = (x, y, z, w, h, d, c) => p.push({ ...brick(x * C - z * N, y, x * N + z * C, w, h, d, c), ry: (-f * pi) / 2 }); for (const s of [-1, 1]) { put(23.2, 17.55, s * 13.9, 0.6, 0.3, 19, B2); put(23.2, 18.75, s * 13.9, 0.75, 0.3, 19, PALE); for (let i = 0; i < 13; i++) put(23.2, 18.15, s * (4.6 + i * 1.55), 0.5, 0.95, 0.62, B1) } }
  red(17.6, 17.4, 18.6, PALE); red(17, 18.6, 20, 0x9c8772); red(16.4, 20, 34.4, B1); red(16.7, 27, 27.4, B2); red(16.8, 34.4, 35.2, PALE); red(17.4, 35.2, 36, 0x9c8772)
  for (const [w, y0, y1, c] of [[16, 36, 37.6, B2], [15.2, 37.6, 39, 0x9c8772], [14.4, 39, 40.8, B1], [13.4, 40.8, 42, PALE], [12.6, 42, 44, B1], [11.6, 44, 45, 0x9c8772], [10.8, 45, 46.6, B2]]) red(w, y0, y1, c, w * 0.09)
  // Верх после обвала 1545 года: сплошная глыба кирпича, вершина смещена, рёбра рваные
  { const g = new T.CylinderGeometry(1, 1, 1, 44, 26), a = g.attributes.position, h = (u, v) => Math.sin(u * 3 + v * 4.1) * 0.5 + Math.sin(u * 7 - v * 9.3 + 1.7) * 0.28 + Math.sin(u * 13 + v * 17 + 0.6) * 0.16; for (let i = 0; i < a.count; i++) { const v = a.getY(i) + 0.5, t = Math.atan2(a.getZ(i), a.getX(i)), q = Math.hypot(a.getX(i), a.getZ(i)), n = h(t, v), step = Math.floor(v * 13) / 13, R = (10.4 * (1 - Math.pow(step, 1.35) * 0.66) + n * 1.25) * q; a.setXYZ(i, Math.cos(t) * R + v * v * 2.6, 45.6 + v * 14 + (v > 0.9 ? n * 1.3 - Math.cos(t - 0.6) * -0.9 : 0), Math.sin(t) * R - v * 1.1) } g.computeVertexNormals(); p.push({ geo: g, c: B2 }) }
  for (let i = 0; i < 90; i++) { const f = (r() * 4) | 0, u = r() * 2 - 1, y = 20 + r() * 26, w = y < 34 ? 16.5 : 16.5 - (y - 34) * 0.42, m = u * w * 0.72, e = [[w, m], [-w, m], [m, w], [m, -w]][f]; p.push(brick(e[0], y, e[1], 0.3 + r() * 0.5, 0.3 + r() * 0.8, 0.4 + r() * 1.1, [0x9b6a4c, 0x7e7f58, 0xd0a27c, 0x86664e][(r() * 4) | 0])) }
  for (let f = 0; f < 4; f++) {
    const c = Math.cos((f * pi) / 2), s = Math.sin((f * pi) / 2), R = (x, y, z) => [x * c - z * s, y, x * s + z * c], put = (q) => { const [x, , z] = R(q.x || 0, 0, q.z || 0); p.push({ ...q, x, z, ry: (q.ry || 0) - (f * pi) / 2 }) }
    // Лестница с широкими парапетами, внизу белые многоголовые наги
    const run = 15, steps = 34, top = 17.4, x0 = 22.6; for (let i = 0; i < steps; i++) { const y = top * (1 - i / steps); put(brick(x0 + ((i + 0.5) / steps) * run, y / 2, 0, run / steps + 0.02, y, 6.2, i % 2 ? 0x94725a : 0x856650)) }
    for (const z of [-3.7, 3.7]) { const q = new T.Shape([new T.Vector2(x0 - 0.6, 0), new T.Vector2(x0 + run + 1, 0), new T.Vector2(x0 + run + 1, 1.7), new T.Vector2(x0, top + 1.3), new T.Vector2(x0 - 0.6, top + 1.3)]); put({ geo: new T.ExtrudeGeometry(q, { depth: 1.3, bevelEnabled: false }).translate(0, 0, z - 0.65), c: 0xc9b9a4 })
      for (let i = -2; i <= 2; i++) { const b = R(x0 + run + 1.4, 0.4, z), m = R(x0 + run + 2.2, 3, z + i * 0.35), t = R(x0 + run + 1.9, 5.4 - Math.abs(i) * 0.55, z + i * 0.62), n = R(x0 + run + 2.9, 5.2 - Math.abs(i) * 0.55, z + i * 0.7); p.push(rod(b, m, 0.55, STUCCO, 7, 0.36), rod(m, t, 0.36, STUCCO, 7, 0.26), rod(t, n, 0.27, STUCCO, 6, 0.05), rod(t, R(x0 + run + 1.6, 6.9 - Math.abs(i) * 0.6, z + i * 0.72), 0.2, STUCCO, 5, 0.02)) } }
    // Портал: белая стрельчатая арка на пилястрах, внутри золотой Будда
    const arch = (w, h0, h1) => { const q = [[-w, 0], [-w, h0]]; for (let i = 1; i < 12; i++) { const t = i / 12; q.push([-w * Math.cos((t * pi) / 2) ** 0.8, h0 + (h1 - h0) * Math.sin((t * pi) / 2) ** 1.25]) } q.push([0, h1]); return [...q, ...q.slice(0, -1).reverse().map(([x, y]) => [-x, y])].map(([x, y]) => new T.Vector2(x, y)) }
    const wall = (w, h0, h1, d, x, y, col, hole) => { const q = new T.Shape(arch(w, h0, h1)); if (hole) q.holes.push(new T.Path(arch(...hole).map((v) => new T.Vector2(v.x, v.y + 0.02)))); put({ geo: new T.ExtrudeGeometry(q, { depth: d, bevelEnabled: false }).rotateY(pi / 2).translate(0, y, 0), x, c: col }) }
    wall(4.1, 8, 14.6, 2.2, 15.9, 18.6, B1, [2.7, 6.6, 10.6]); wall(3.9, 7.8, 13.6, 0.6, 18.1, 18.6, STUCCO, [2.6, 6.5, 10.4]); wall(3.1, 6.9, 11.4, 0.45, 18.6, 18.6, 0xf1ebdf, [2.5, 6.4, 10.2]); put(brick(16.5, 23.6, 0, 0.12, 10.4, 5.4, 0x2a1b14))
    for (const z of [-3.4, 3.4]) { put(brick(18.6, 21.9, z, 0.9, 6.6, 0.9, STUCCO)); put(brick(18.6, 25.4, z, 1.2, 0.5, 1.2, 0xf1ebdf)); put(brick(18.6, 18.9, z, 1.2, 0.7, 1.2, 0xf1ebdf)); put({ geo: new T.ConeGeometry(0.5, 2.2, 6), x: 18.6, y: 26.7, z, c: STUCCO }) } put({ geo: new T.ConeGeometry(0.4, 2, 6), x: 18.5, y: 33.1, z: 0, c: STUCCO })
    put(brick(17.3, 19.3, 0, 1.5, 1.4, 4, STUCCO)); for (const q of [{ geo: new T.SphereGeometry(1, 14, 10), y: 20.5, sx: 0.8, sy: 0.55, sz: 1.8 }, { geo: new T.CylinderGeometry(0.62, 0.9, 2, 12), y: 21.8 }, { geo: new T.SphereGeometry(0.52, 14, 12), y: 23.3 }, { geo: new T.ConeGeometry(0.22, 0.9, 8), y: 24.1 }]) put({ ...q, x: 17.4, c: glow(0xffc04a, 1.4) })
    // Слоны стоят рядом на одной стороне террасы, на остальных только обломки кронштейнов
    for (const z of [-20.5, -17, -13.5, -10, 10, 13.5, 17, 20.5]) { const g = f === 1 ? 0xb0a796 : 0; if (!g) { put(brick(23.7, 13.4, z, 1, 0.8, 1.5, 0x8a6a54)); continue } put({ geo: new T.SphereGeometry(1, 12, 9), x: 23.6, y: 12.9, z, sx: 1.7, sy: 1.6, sz: 1.2, c: g }); put({ geo: new T.SphereGeometry(1, 12, 9), x: 25, y: 13.6, z, sx: 0.95, sy: 1.1, sz: 0.85, c: g }); p.push(rod(R(25.7, 13.3, z), R(26, 10.6, z), 0.34, g, 7, 0.22)); for (const d of [-1, 1]) { put({ geo: new T.SphereGeometry(1, 8, 6), x: 24.7, y: 13.6, z: z + d * 0.95, sx: 0.22, sy: 0.9, sz: 0.6, c: g }); put(brick(24.6, 10.9, z + d * 0.6, 0.7, 2.4, 0.6, g)); p.push(rod(R(25.5, 13, z + d * 0.42), R(26.3, 12.8, z + d * 0.48), 0.09, WHITE, 5, 0.03)) } }
  }
  const g = merge(p); g.scale(k, k, k).rotateY(-am / 1000).translate(X, 0, Z); return g
}
// Стены: широкие зубцы со скошенным верхом на карнизе в три ряда, тёмные бойницы, как на фото Тха Пхэ.
// Кирпичные стены и бастионы по контурам с карты, зубцы сверху.
const FIRE = 0xc68562, FIRE2 = 0xb0704f, tooth = (w, h, d) => new T.ExtrudeGeometry(new T.Shape([[-w, 0], [w, 0], [w, h * 0.5], [w * 0.62, h * 0.82], [w * 0.3, h], [-w * 0.3, h], [-w * 0.62, h * 0.82], [-w, h * 0.5]].map((q) => new T.Vector2(...q))), { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2)
export function wallsGeo(list) {
  const p = [], shape = (r, y0, y1, c) => { const g = new T.ExtrudeGeometry(new T.Shape(r.map(([x, z]) => new T.Vector2(x, -z))), { depth: y1 - y0, bevelEnabled: false }).rotateX(-pi / 2); p.push({ geo: g, y: y0, c }) }
  for (const [name, d] of list) {
    const r = pairs(d), long = area(r), corner = r.length > 8, H = corner ? 4.4 : 5, rnd = dice(Math.round(long)); let sg = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; sg += a[0] * b[1] - b[0] * a[1] } const side = sg > 0 ? 1 : -1; shape(r, 0, H, FIRE)
    for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(0, Math.round(l / 2.05)), ry = Math.atan2(b[0] - a[0], b[1] - a[1]), nx = (side * (b[1] - a[1])) / l, nz = (-side * (b[0] - a[0])) / l, on = (t, out) => [a[0] + (b[0] - a[0]) * t + nx * out, a[1] + (b[1] - a[1]) * t + nz * out]; if (!n) continue
      const [mx, mz] = on(0.5, 0); p.push(brick(mx + nx * 0.06, 0.45, mz + nz * 0.06, 0.5, 0.9, l + 0.2, FIRE2, { ry })); for (const [y, o] of [[H - 0.5, 0.06], [H - 0.28, 0.14], [H - 0.06, 0.22]]) p.push(brick(mx + nx * (o - 0.25), y, mz + nz * (o - 0.25), 0.5, 0.2, l + 0.3, y > H - 0.2 ? FIRE : FIRE2, { ry }))
      for (let k = 0; k < n; k++) { if (corner && rnd() < 0.35) continue; const [x, z] = on((k + 0.5) / n, -0.3), w = (l / n) * 0.4; p.push({ geo: tooth(w, 1.35, 0.7), x, y: H, z, ry: ry + pi / 2, c: rnd() < 0.5 ? FIRE : 0xba7755 }); if (l > 20 && k % 3 === 1) { const [u, v] = on((k + 0.5) / n, 0.01); p.push(brick(u, 1.75, v, 0.06, 0.34, 0.28, 0x2a1712, { ry })) } } }
  }
  return p
}
// Ворота Тха Пхэ: два пилона со ступенчатым щипцом, деревянные столбы, распахнутые створки, лестницы с внутренней стороны
export function thaPhae(x, z, gap) {
  const p = [], W = 4.9, wood = 0x4d3a2c
  for (const s of [-1, 1]) {
    const c = z + s * (gap / 2 + 1.45), add = (y0, y1, w, d, col = FIRE, dz = 0) => p.push(brick(x, (y0 + y1) / 2, c + dz, w, y1 - y0, d, col))
    add(0, 0.9, W + 0.5, 3.3, FIRE2); add(0.9, 4.9, W, 2.9); for (let i = 0; i < 4; i++) add(4.9 + i * 0.2, 5.1 + i * 0.2, W + 0.15 + i * 0.16, 3 + i * 0.16, i % 2 ? FIRE : FIRE2); add(5.7, 6.5, W + 0.1, 3); for (let i = 0; i < 3; i++) add(6.5 + i * 0.16, 6.66 + i * 0.16, W + 0.2 + i * 0.12, 3.1 + i * 0.12, i % 2 ? FIRE : FIRE2)
    // Щипец: к проёму отвесно, наружу ступенями
    for (let i = 0; i < 11; i++) { const w = 3 - i * 0.19; add(6.98 + i * 0.18, 7.17 + i * 0.18, W - i * 0.12, w, i % 3 ? FIRE : FIRE2, (-s * (3 - w)) / 2 + s * 0.05 * i) }
    const e = z + s * (gap / 2 - 0.25); for (const dx of [-1.5, 1.6]) p.push({ geo: new T.CylinderGeometry(0.24, 0.28, 7, 12), x: x + dx, y: 3.5, z: e, c: wood }, { geo: new T.CylinderGeometry(0.27, 0.27, 0.12, 12), x: x + dx, y: 7.05, z: e, c: 0x2c2019 })
    for (let i = 0; i < 6; i++) p.push(brick(x - 1.2 + i * 0.47, 2.75, e - s * 0.06, 0.44, 5.3, 0.14, i % 2 ? 0x4a3527 : 0x58412f)); for (const y of [0.7, 2.7, 4.7]) p.push(brick(x, y, e - s * 0.16, 2.9, 0.26, 0.1, 0x35261b))
    // Флаг Таиланда: пять полос
    const fy = 9; p.push(rod([x, fy - 0.2, c], [x, fy + 2.6, c], 0.045, 0xe8e4da, 6)); let y = fy + 2.5; for (const [h, col] of [[1, 0xc8102e], [1, 0xf4f5f8], [2, 0x2d2a4a], [1, 0xf4f5f8], [1, 0xc8102e]]) { const q = h * 0.17; p.push(brick(x, y - q / 2, c + 0.8, 0.03, q, 1.55, col)); y -= q }
    for (let i = 0; i < 16; i++) p.push(brick(x - W / 2 - 0.45, (5 * (16 - i)) / 32, c + s * (1.9 + i * 0.42), 1.3, (5 * (16 - i)) / 16, 0.42, i % 2 ? FIRE : FIRE2))
  }
  return p
}
// Три короля: бронзовые фигуры в коронах, руки на поясе и у соседа, белый постамент
export function threeKings(x, z) {
  const p = [brick(0, 0.25, 0, 13, 0.5, 9.5, 0xb7ab9a), brick(0, 0.7, 0, 11, 0.4, 7.4, 0xa79b8a), brick(0, 1.9, 0, 7.4, 2, 3, 0xe9e4d8), brick(0, 2.95, 0, 7.8, 0.22, 3.4, 0xf2eee4), brick(0, 1.05, 0, 7.8, 0.3, 3.4, 0xf2eee4)], B = 0x5a4632, B2 = 0x6b5439, Y = 3.06, ball = (bx, y, bz, r, c, sy = 1, sz = 1) => p.push({ geo: new T.SphereGeometry(r, 12, 9), x: bx, y, z: bz, sy, sz, c }), pole = (q, w, r, c, r2 = r) => p.push(rod(q, w, r, c, 8, r2))
  for (const [i, dx, k] of [[0, -2, 1.03], [1, 0, 0.95], [2, 2, 1.03]]) {
    const c = i === 1 ? B2 : B, at = (u, y, v) => [dx + u * k, Y + y * k, v * k]
    for (const s of [-1, 1]) { pole(at(s * 0.24, 0.08, 0.05), at(s * 0.22, 1.05, 0.02), 0.13, c, 0.2); ball(...at(s * 0.26, 0.09, 0.18), 0.13, c, 0.7, 1.9) }
    p.push({ ...lathe([[0.44, 0.75], [0.5, 1.05], [0.46, 1.5], [0.36, 1.78]], 14, 0, 0, 0, c), x: dx, y: Y, z: 0, s: k }, { ...brick(dx, Y + 1.1 * k, 0.4 * k, 0.24 * k, 1.1 * k, 0.12, B2) }, { ...lathe([[0.38, 1.7], [0.42, 1.8], [0.38, 1.92]], 14, 0, 0, 0, 0x7a6040), x: dx, y: Y, z: 0, s: k }, { ...lathe([[0.34, 1.85], [0.46, 2.35], [0.52, 2.62], [0.3, 2.78], [0.13, 2.86], [0.12, 2.98]], 14, 0, 0, 0, c), x: dx, y: Y, z: 0, s: k, sz: 0.72 })
    ball(...at(0, 3.16, 0.02), 0.22 * k, c, 1.2); for (const s of [-1, 1]) ball(...at(s * 0.54, 2.6, 0), 0.17 * k, B2)
    p.push({ ...lathe([[0.25, 3.28], [0.27, 3.36], [0.2, 3.46], [0.21, 3.52], [0.14, 3.64], [0.14, 3.7], [0.06, 3.86], [0, 4.12]], 12, 0, 0, 0, B2), x: dx, y: Y, z: 0, s: k })
    // Крайние держат внешнюю руку на поясе, внутреннюю протягивают среднему; у среднего руки сложены перед собой
    for (const s of [-1, 1]) { const sh = at(s * 0.56, 2.56, 0), out = s === i - 1, el = i === 1 ? at(s * 0.62, 2.0, 0.12) : out ? at(s * 0.98, 2.05, -0.02) : at(s * 0.86, 2.08, 0.22), hand = i === 1 ? at(s * 0.12, 1.98, 0.52) : out ? at(s * 0.42, 1.76, 0.2) : at(s * 1.32, 2.12, 0.5); pole(sh, el, 0.13, c, 0.11); pole(el, hand, 0.11, c, 0.08); ball(...hand, 0.11, B2) }
    pole(at(i === 2 ? 0.5 : -0.5, 1.72, 0.1), at(i === 2 ? 0.72 : -0.72, 0.5, -0.35), 0.045, B2)
  }
  return p.map((q) => ({ ...q, x: (q.x || 0) + x, z: (q.z || 0) + z }))
}
export function temples(scene, city, chunks, tex) {
  const lost = dress(city); if (lost.length) console.log('облик без места на карте:', lost.join(', '))
  // Храм строится дважды: крупные части сразу, резьба и мелочь — когда подошли ближе, порциями между кадрами
  const cells = new Map(), idle = { vert: () => 0, tri() {}, extra() {} }, put = (x, z, make) => { const k = Math.floor(x / 2500) + ':' + Math.floor(z / 2500); (cells.get(k) || cells.set(k, []).get(k)).push(make) }, SMALL = 1.9, BIG = 5
  city.temples.forEach((t, i) => { if (t[2] < 45 || t[3] < 30) return; const roof = chunks.at(t[0] / 10, t[1] / 10).roof; let first = true; put(t[0], t[1], (p, coarse) => { viharn(p, first ? roof : idle, t, i, coarse); first = false }) })
  let luang = null
  city.chedis.forEach((c, i) => { if (/Chedi Luang/.test(c[5])) return (luang = c); put(c[0], c[1], (p) => chedi(p, c, i)) })
  put(371, -2135, (p) => p.push(...threeKings(37.1, -213.5)))
  const old = new T.Mesh(merge([...wallsGeo(city.walls), ...thaPhae(...GATE)]), painted('walls', { flood: 0.7, decay: 6, roughness: 0.95, bricks: tex.brick })); old.castShadow = old.receiveShadow = true; scene.add(freeze(old))
  const m = painted('temple', { flood: 0.85, decay: 9, roughness: 0.62, metalness: 0.12 }), run = (s) => { for (;;) { const q = s.next(); if (q.done) return q.value } }, near = []
  for (const list of cells.values()) {
    const big = [], mid = []; for (const make of list) { const p = []; make(p, true); for (const q of p) { const s = span(q); if (s > BIG) big.push(q); else if (s > SMALL) mid.push(q) } }
    const g = run(mergeSteps([...big, ...mid], true)); g.userData.core = big.reduce((s, q) => s + (q.geo.index || q.geo.attributes.position).count, 0); const s = new T.Mesh(g, m); s.name = 'templeFar'; s.castShadow = s.receiveShadow = true; s.matrixAutoUpdate = false; scene.add(thin(freeze(s), 700)); near.push({ list, c: g.boundingSphere.center, r: g.boundingSphere.radius, d: 0, mesh: null })
  }
  // Резьба одного квартала
  function* carve(o) { const l = []; for (const make of o.list) { const p = []; make(p); for (const q of p) if (span(q) <= SMALL) l.push(q); yield } const g = yield* mergeSteps(l, true), s = freeze(new T.Mesh(g, m)); s.name = 'temple'; s.receiveShadow = true; s.matrixAutoUpdate = false; return s }
  let job = null, busy = null
  // all — достроить всё нужное сразу (контрольные кадры); иначе не дольше 3 мс за кадр
  const update = (eye, all = false) => {
    for (const o of near) { o.d = eye.distanceTo(o.c) - o.r; if (o.mesh) { if (o.d > 650) { scene.remove(o.mesh); o.mesh.geometry.dispose(); o.mesh = null } else o.mesh.visible = o.d < 300 } }
    if (busy && busy.d > 650) job = busy = null
    const t0 = performance.now(); for (;;) {
      if (!job) { busy = null; for (const o of near) if (!o.mesh && o.d < 400 && (!busy || o.d < busy.d)) busy = o; if (!busy) return; job = carve(busy) }
      const q = job.next(); if (q.done) { busy.mesh = q.value; q.value.visible = busy.d < 300; scene.add(q.value); job = busy = null; if (!all) return } if (!all && performance.now() - t0 > 3) return
    }
  }
  if (luang) { const s = new T.Mesh(chediLuang(luang), painted('luang', { flood: 0.9, decay: 34, roughness: 0.95, bricks: tex.brick })); s.castShadow = s.receiveShadow = true; scene.add(freeze(s)) }
  return { luang, update, loaded: () => near.filter((o) => o.mesh).length }
}
