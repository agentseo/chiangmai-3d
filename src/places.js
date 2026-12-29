// Площадки с карты: парковки байков и машин, спортплощадки, навесы, заправки, остановки, фонтаны. Где они — знает OpenStreetMap; сколько там стоит машин сейчас, не знает никто, поэтому часть мест пустая.
import * as T from 'three'
import { Buf, quad, patch, area, inside, merge, brick, lathe, lod, mat4, dice, painted, freeze } from './util.js'
import { pairs } from './city.js'
import { stock } from './life.js'
// Самый большой прямоугольник внутри контура: стороны параллельны одной из его кромок. Поле на карте часто косое, и описанный прямоугольник вылезает за траву
function within(r, ratio = 2) {
  const dirs = []; let best = null; for (let i = 0; i < r.length; i++) { const [a, b] = [r[i], r[(i + 1) % r.length]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 4) dirs.push([l, [(b[0] - a[0]) / l, (b[1] - a[1]) / l]]) } dirs.sort((a, b) => b[0] - a[0])
  for (const [, u] of dirs.slice(0, 5)) {
    const st = r.map((p) => [p[0] * u[0] + p[1] * u[1], p[1] * u[0] - p[0] * u[1]]), s0 = Math.min(...st.map((p) => p[0])), t0 = Math.min(...st.map((p) => p[1])), N = 36, ds = (Math.max(...st.map((p) => p[0])) - s0) / N, dt = (Math.max(...st.map((p) => p[1])) - t0) / N, ok = (i, j) => inside(s0 + (i + 0.5) * ds, t0 + (j + 0.5) * dt, st), h = Array(N).fill(0)
    for (let j = 0; j < N; j++) { for (let i = 0; i < N; i++) h[i] = ok(i, j) ? h[i] + 1 : 0; for (let i = 0; i < N; i++) { let m = 1e9; for (let e = i; e < N && h[e]; e++) { m = Math.min(m, h[e]); let A = (e - i + 1) * ds, B = m * dt; const A1 = Math.min(A, B * ratio), B1 = Math.min(B, A * ratio); if (!best || A1 * B1 > best.S) { const s = s0 + ((i + e + 1) / 2) * ds, t = t0 + (j + 1 - m / 2) * dt; best = { S: A1 * B1, c: [s * u[0] - t * u[1], s * u[1] + t * u[0]], u, L: A1 / 2 - ds, W: B1 / 2 - dt } } } } }
  }
  return best && best.W > best.L ? { ...best, L: best.W, W: best.L, u: [-best.u[1], best.u[0]] } : best
}
// Площадки внутри контура: середина, направление, половины длины и ширины
export function courts(r, v) {
  const [cl, cw] = v === 1 ? [23.77, 10.97] : v === 2 ? [28, 15] : v === 3 ? [18, 9] : v === 6 ? [13.4, 6.1] : [0, 0], f = frame(r), out = [], one = () => { const q = within(r); return q && q.L > 2 && q.W > 1.2 ? [q] : [] }
  if (v === 4 || v === 5 || Math.abs(area(r)) < cl * cw * 0.55) return one()
  // Контур часто обнимает несколько кортов сразу: делим по настоящему размеру площадки
  const fit = (L, W) => [Math.max(1, Math.round(L / (cl * 1.5))), Math.max(1, Math.round(W / (cw * 1.55)))], a = fit(f.L * 2, f.W * 2), b = fit(f.W * 2, f.L * 2), wide = f.W * 2 > cl && b[0] * b[1] > a[0] * a[1], [n, m] = wide ? [b[1], b[0]] : a, stepS = (f.L * 2) / n, stepT = (f.W * 2) / m, hl = Math.min(cl / 2, (wide ? stepT : stepS) * 0.47), hw = Math.min(cw / 2, (wide ? stepS : stepT) * 0.47), u = wide ? [-f.u[1], f.u[0]] : f.u
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const c = f.at((i + 0.5) * stepS - f.L, (j + 0.5) * stepT - f.W); for (const k of [1, 0.92, 0.84, 0.76]) if ([[1, 1], [1, -1], [-1, -1], [-1, 1]].every(([p, q]) => inside(c[0] + u[0] * hl * k * p - u[1] * hw * k * q, c[1] + u[1] * hl * k * p + u[0] * hw * k * q, r))) { out.push({ c, u, L: hl * k, W: hw * k }); break } }
  return out.length ? out : one()
}
export const LOT = { cars: 0, bikes: 1, slot: 2, pitch: 3, roof: 4, fuel: 5 }
// Прямоугольник вдоль самой длинной стороны: центр, ось, половины длины и ширины
function frame(r) {
  let best = 0, u = [1, 0]; r.forEach((a, i) => { const b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > best) (best = l), (u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]) })
  const size = (u) => { const s = r.map((p) => p[0] * u[0] + p[1] * u[1]), t = r.map((p) => p[1] * u[0] - p[0] * u[1]); return [Math.min(...s), Math.max(...s), Math.min(...t), Math.max(...t)] }
  let q = size(u); if (q[1] - q[0] < q[3] - q[2]) { u = [-u[1], u[0]]; q = size(u) }
  const at = (s, t) => { const a = (q[0] + q[1]) / 2 + s, b = (q[2] + q[3]) / 2 + t; return [a * u[0] - b * u[1], a * u[1] + b * u[0]] }
  return { u, L: (q[1] - q[0]) / 2, W: (q[3] - q[2]) / 2, at }
}
const RGB = (h) => { const c = new T.Color(h); return [c.r, c.g, c.b] }
const TARMAC = RGB(0x3c3c40), WHITE = RGB(0xd9d9d2), SLAB = RGB(0xb9b2a6)
export function places(scene, city, blocked, street, tex) {
  const cells = (size) => { const m = new Map(); return { m, at: ([x, z]) => { const k = Math.floor(x / size) + ':' + Math.floor(z / size); return m.get(k) || m.set(k, new Buf({ position: 3, normal: 3, color: 3, uv: 2 })).get(k) } } }
  const hard = cells(2800), slab = hard, turf = cells(2800), lines = cells(900), roofs = cells(2800), rnd = dice(77), bikes = [], cars = { sedan: [], pickup: [] }, posts = [], pumps = [], stops = [], shelters = [], nets = [], high = [], hoops = [], goals = [], jets = [], sprays = []
  const flat = (buf, r, y, c, up = 1) => {
    const id = r.map(([x, z]) => buf.vert({ position: [x, y, z], normal: [0, up, 0], color: c, uv: [x / 5, z / 5] }))
    if (r.length === 4) {
      const s = area(r) > 0
      if (up > 0 === s) { buf.tri(id[0], id[2], id[1]); buf.tri(id[0], id[3], id[2]) }
      else { buf.tri(id[0], id[1], id[2]); buf.tri(id[0], id[2], id[3]) }
      return
    }
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(r.map((p) => new T.Vector2(...p)), [])) up > 0 === area([r[i], r[j], r[k]]) > 0 ? buf.tri(id[i], id[k], id[j]) : buf.tri(id[i], id[j], id[k])
  }
  const line = (a, b, w = 0.1, c = WHITE) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) return; const n = [((b[1] - a[1]) / l) * w * 0.5, (-(b[0] - a[0]) / l) * w * 0.5], buf = lines.at(a), v = [[a, 1], [b, 1], [b, -1], [a, -1]].map(([p, s]) => buf.vert({ position: [p[0] + n[0] * s, 0.035, p[1] + n[1] * s], normal: [0, 1, 0], color: c, uv: [0, 0] })); buf.tri(v[0], v[2], v[1]); buf.tri(v[0], v[3], v[2]) }
  const lots = city.lots.map(([k, p, v, w]) => { const r = pairs(p), xs = r.map((q) => q[0]), zs = r.map((q) => q[1]); return { k, r, v, w, a: Math.min(...xs), b: Math.max(...xs), c: Math.min(...zs), d: Math.max(...zs) } }), over = (o, q) => o.a < q.b && o.b > q.a && o.c < q.d && o.d > q.c
  // Стволы: машина не встаёт на дерево
  const trunk = new Set(); for (let i = 0; i < city.trees.length; i += 3) trunk.add(Math.round(city.trees[i] / 15) + ':' + Math.round(city.trees[i + 1] / 15))
  const free = (x, z) => !blocked(x, z) && !street(x, z, 0.3), founts = []; for (let i = 0; i < city.furn.fountains.length; i += 3) founts.push(city.furn.fountains.slice(i, i + 3).map((v) => v / 10)); const tree = (x, z) => trunk.has(Math.round(x / 1.5) + ':' + Math.round(z / 1.5)) || founts.some((f) => Math.hypot(f[0] - x, f[1] - z) < f[2] + 3)
  const PAINTS = [0xc3242a, 0x1d1f24, 0xe8e6e0, 0x2d62a8, 0x3a3d42, 0x1d1f24, 0x2f8f8a], turn = (d) => Math.atan2(d[0], d[1])
  const car = (x, z, d) => { if (Math.hypot(x + 1000, z + 800) < 140 && rnd() < 0.96) return; /* Кад Суан Кэу закрыт: стоянка почти пустая */ if ([[0.9, 2.3], [-0.9, 2.3], [0.9, -2.3], [-0.9, -2.3], [0.9, 0], [-0.9, 0]].some(([i, j]) => blocked(x + i * d[1] + j * d[0], z - i * d[0] + j * d[1]))) return; const k = rnd() < 0.55 ? 'sedan' : 'pickup', s = stock[k].c; if (rnd() < 0.5) d = [-d[0], -d[1]]; cars[k].push([mat4(x, 0.03, z, turn(d)), s[(rnd() * s.length) | 0]]) }
  // Ряды мест поперёк длинной стороны. deep — длина места, step — ширина, aisle — проезд между парами рядов
  const rows = (o, deep, step, aisle, put) => {
    const f = frame(o.r), W = f.W * 2, list = []; for (let t = 0; t + deep <= W + 0.3; ) { list.push(t); if (t + deep + aisle + deep <= W + 0.3) { list.push(t + deep + aisle); t += deep * 2 + aisle } else break }
    const n = Math.floor((f.L * 2 - 0.3) / step), s0 = -(n * step) / 2, d = [-f.u[1], f.u[0]]
    for (const t of list) for (let i = 0; i < n; i++) { const a = s0 + i * step, y = t - f.W, box = [f.at(a, y), f.at(a + step, y), f.at(a + step, y + deep), f.at(a, y + deep)], m = f.at(a + step / 2, y + deep / 2); if (box.every((p) => inside(m[0] + (p[0] - m[0]) * 0.86, m[1] + (p[1] - m[1]) * 0.86, o.r) && free(...p)) && free(...m)) put(m, d, box) }
  }
  const spaces = lots.filter((o) => o.k === LOT.slot)
  const slot = (m, d, box) => { line(box[0], box[3]); line(box[1], box[2]); if (rnd() < 0.55 && !tree(...m)) car(m[0], m[1], d) }
  for (const o of lots) {
    const f = frame(o.r), S = Math.abs(area(o.r))
    if (o.k === LOT.bikes) { flat(hard.at(o.r[0]), o.r, 0.02, TARMAC); rows(o, 1.95, 0.78, 1.7, ([x, z], d) => { if (rnd() < 0.86 && !tree(x, z)) bikes.push([mat4(x + (rnd() - 0.5) * 0.1, 0.02, z + (rnd() - 0.5) * 0.1, turn(d) + (rnd() - 0.5) * 0.12), PAINTS[(rnd() * PAINTS.length) | 0]]) }) }
    if (o.k === LOT.cars) { flat(hard.at(o.r[0]), o.r, 0.015, TARMAC); const own = lots.filter((q) => (q.k === LOT.slot || q.k === LOT.bikes) && over(o, q)); rows(o, 5, 2.5, 6, (m, d, box) => { if (!own.some((q) => [m, ...box].some((p) => p[0] > q.a - 1 && p[0] < q.b + 1 && p[1] > q.c - 1 && p[1] < q.d + 1))) slot(m, d, box) }) }
    if (o.k === 9) flat(hard.at(o.r[0]), o.r, 0.011, TARMAC) // проезд и двор без разметки
    if (o.k === LOT.slot) { flat(hard.at(o.r[0]), o.r, 0.02, TARMAC); if (f.L < 3.6) { o.r.forEach((p, i) => line(p, o.r[(i + 1) % o.r.length])); const m = f.at(0, 0); if (S > 9 && free(...m) && rnd() < 0.55 && !tree(...m)) car(...m, f.u) } else if (f.W >= 2.1) rows(o, Math.min(5, f.W * 2), 2.5, 6, slot); else { const n = Math.max(1, Math.round((f.L * 2) / 5.6)), h = (f.L * 2) / n; for (let i = 0; i < n; i++) { const c = f.at((i + 0.5) * h - f.L, 0), a = f.at(i * h - f.L, -f.W), b = f.at(i * h - f.L, f.W); line(a, b); if (free(...c) && rnd() < 0.55 && !tree(...c)) car(...c, f.u) } } }
    if (o.k === LOT.pitch) {
      const [tennis, basket, volley, soccer, futsal, badm] = [1, 2, 3, 4, 5, 6].map((i) => o.v === i), grass = soccer || !o.v; flat((grass ? turf : slab).at(o.r[0]), o.r, 0.02, RGB(tennis ? 0x3f7d5a : basket ? 0xa8583c : volley ? 0xd8c090 : futsal ? 0x3a74a0 : badm ? 0x3c8062 : 0xa9c47c)); if (!o.v) continue
      // Контур на карте часто обнимает несколько кортов сразу: делим по настоящему размеру площадки
      const court = (at, L, W, u) => {
        const P = (s, t) => at(s, t), rect = (a, b, c, d) => { const q = [P(a, c), P(b, c), P(b, d), P(a, d)]; q.forEach((p, i) => line(p, q[(i + 1) % 4])) }, ring = (s, t, R) => { let p = P(s + R, t); for (let i = 1; i <= 20; i++) { const a = (i / 20) * Math.PI * 2, q = P(s + Math.cos(a) * R, t + Math.sin(a) * R); line(p, q); p = q } }
        rect(-L, L, -W, W); line(P(0, -W), P(0, W))
        if (tennis || badm) { line(P(-L, W * 0.75), P(L, W * 0.75)); line(P(-L, -W * 0.75), P(L, -W * 0.75)); line(P(-L * 0.54, 0), P(L * 0.54, 0)); line(P(-L * 0.54, -W * 0.75), P(-L * 0.54, W * 0.75)); line(P(L * 0.54, -W * 0.75), P(L * 0.54, W * 0.75)) }
        if (tennis || badm || volley) (tennis ? nets : high).push([mat4(...P(0, 0).toSpliced(1, 0, 0), turn([-u[1], u[0]]), 1, tennis ? 1 : badm ? 1.55 : 2.4, W * 2 + 0.8)])
        if (basket || soccer || futsal) ring(0, 0, Math.min(W * 0.35, basket ? 1.8 : 9))
        if (basket) for (const s of [-1, 1]) { rect(s * (L - 5.8), s * L, -2.45, 2.45); hoops.push([mat4(...P(s * (L - 0.3), 0).toSpliced(1, 0, 0), turn([-u[0] * s, -u[1] * s]))]) }
        if (soccer || futsal) for (const s of [-1, 1]) { const k = Math.min(1, L / 50); rect(s * (L - 16 * k), s * L, -20 * k, 20 * k); const g = Math.max(3, Math.min(7.3, W * 0.22)); goals.push([mat4(...P(s * L, 0).toSpliced(1, 0, 0), turn([-u[0] * s, -u[1] * s]), g, g > 5 ? 2.44 : 2, 1)]) }
      }
      for (const q of courts(o.r, o.v)) court((s, t) => [q.c[0] + q.u[0] * s - q.u[1] * t, q.c[1] + q.u[1] * s + q.u[0] * t], q.L, q.W, q.u)
    }
    if (o.k === LOT.roof || o.k === LOT.fuel) {
      const gas = o.k === LOT.fuel, y = o.v / 10, h = gas ? 0.75 : 0.16, top = RGB(gas ? 0xe6e6e2 : [0x8fa3ad, 0x9a9f9c, 0x7f9a8c, 0xa87f6c][(rnd() * 4) | 0]), rim = gas ? RGB(o.w || 0xd8d8d4) : top, buf = roofs.at(o.r[0]), s = area(o.r) > 0 ? 1 : -1
      flat(buf, o.r, y + h, top); flat(buf, o.r, y, gas ? RGB(0xf0f0ec) : SLAB, -1); o.r.forEach((a, i) => { const b = o.r[(i + 1) % o.r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [((b[1] - a[1]) / l) * s, 0, (-(b[0] - a[0]) / l) * s], v = [[a, y], [b, y], [b, y + h], [a, y + h]].map(([p, q]) => buf.vert({ position: [p[0], q, p[1]], normal: n, color: rim, uv: [0, 0] })); quad(buf, v, [[a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + h, b[1]]], n) })
      const post = (x, z, w) => { if (inside(x, z, o.r) && free(x, z)) posts.push([mat4(x, 0, z, turn(f.u), w, y, w)]) }
      if (gas) { flat(slab.at(o.r[0]), o.r, 0.022, SLAB); const n = Math.max(1, Math.round((f.L * 2) / 8)), T2 = f.W > 6 ? [-f.W * 0.45, f.W * 0.45] : [0]; for (let i = 0; i < n; i++) for (const t of T2) { const s = ((i + 0.5) / n) * f.L * 2 - f.L, p = f.at(s, t); post(...p, 0.4); for (const e of [-1.5, 1.5]) { const q = f.at(s + e, t); if (inside(...q, o.r) && free(...q)) pumps.push([mat4(q[0], 0, q[1], turn(f.u)), o.w || 0xd8d8d4]) } } }
      else { const n = Math.max(1, Math.round((f.L * 2) / 6)), m = Math.max(1, Math.round((f.W * 2) / 9)); for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) post(...f.at((i / n - 0.5) * (f.L * 2 - 0.5), (j / m - 0.5) * (f.W * 2 - 0.5)), 0.14) }
    }
  }
  // Остановка на карте — точка у дороги: ставим столбик на тротуар, лицом к улице
  const F = city.furn; for (let i = 0; i < F.stops.length; i += 3) {
    const x = F.stops[i] / 10, z = F.stops[i + 1] / 10; let at = null; for (let d = 0; d < 14 && !at; d += 0.5) for (let a = 0; a < 16; a++) { const p = [x + Math.cos(a * 0.3927) * d, z + Math.sin(a * 0.3927) * d]; if (!street(...p, 0.9) && !blocked(...p)) { at = p; break } if (!d) break }
    if (!at) continue; let to = null; for (let d = 1; d < 9 && !to; d += 0.5) for (let a = 0; a < 16; a++) if (street(at[0] + Math.cos(a * 0.3927) * d, at[1] + Math.sin(a * 0.3927) * d)) { to = [Math.cos(a * 0.3927), Math.sin(a * 0.3927)]; break } to ||= [1, 0]
    stops.push([mat4(at[0], 0, at[1], turn(to))]); const s = [at[0] - to[0] * 1.3 + to[1] * 2.4, at[1] - to[1] * 1.3 - to[0] * 2.4]; if (F.stops[i + 2] && [-1.7, 0, 1.7].every((k) => { const q = [s[0] + to[1] * k, s[1] - to[0] * k]; return !blocked(...q) && !street(...q, 1) })) shelters.push([mat4(s[0], 0, s[1], turn(to))])
  }
  // Фонтан во рву, реке или пруду — струи прямо из воды, на суше — чаша
  const wet = city.water.filter((w) => w[0] !== 1).map((w) => [w[0], pairs(w[1])]); for (const [x, z, R] of founts) { const w = wet.find(([, r]) => inside(x, z, r)); if (w) sprays.push([mat4(x, w[0] === 3 ? -3.2 : -1.25, z)]); else if (free(x, z)) jets.push([mat4(x, 0, z, 0, R / 2, Math.min(2, R / 2), R / 2)]) }
  const damp = (m) => patch(m, 'places', { fragment: { roughnessmap_fragment: '#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.4,wet);diffuseColor.rgb*=1.-.4*wet;' } }), ground = (map, k) => damp(new T.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -k, polygonOffsetUnits: -k })), add = (l, m, o, far, shadow) => { for (const b of l.m.values()) { const g = b.geometry(); if (!g) continue; const s = new T.Mesh(g, m); s.name = 'places'; s.receiveShadow = true; s.castShadow = !!shadow; s.renderOrder = o; s.matrixAutoUpdate = false; scene.add(freeze(s)); if (far) fine.push([s, g.boundingSphere, far]) } }, fine = []
  add(hard, ground(tex.concrete, 0.5), -8.6); add(turf, ground(tex.grass, 0.5), -8.6); add(lines, ground(null, 1.5), -8.5, 260); add(roofs, damp(new T.MeshStandardMaterial({ map: tex.metal, vertexColors: true, roughness: 0.7, side: T.DoubleSide })), 0, 0, true)
  const cm = painted('car', { paint: true, flood: 0.06, roughness: 0.38, metalness: 0.25 }), plain = painted('place', { paint: true, roughness: 0.8 }), sh = { shadow: 1 }, steel = 0x8e9498
  lod(scene, 'lotbike', cm, bikes, [[30, stock.bike.near()], [170, stock.bike.far()]], sh); for (const k in cars) lod(scene, 'lot' + k, cm, cars[k], [[45, stock[k].near()], [150, stock[k].far()], [450, merge([brick(0, 0.72, 0, 1.7, 1, 4.4, 0xffffff)])]], sh)
  lod(scene, 'post', plain, posts, [[260, merge([brick(0, 0.5, 0, 1, 1, 1, 0xb4b8ba)])]], sh)
  lod(scene, 'pump', plain, pumps, [[260, merge([brick(0, 0.1, 0, 1.1, 0.2, 1.7, 0xb9b4aa), brick(0, 1.05, 0, 0.55, 1.7, 0.95, 0xffffff), brick(0, 1.35, 0, 0.58, 0.42, 0.7, 0x14181e), brick(0, 0.8, 0.52, 0.2, 0.5, 0.1, 0x22252a)])]], sh)
  lod(scene, 'net', plain, nets, [[260, merge([brick(0, 0.52, 0, 0.03, 0.84, 1, 0x2c3130), brick(0, 0.97, 0, 0.05, 0.07, 1, 0xf0f0ec), brick(0, 0.5, 0.5, 0.09, 1, 0.012, steel), brick(0, 0.5, -0.5, 0.09, 1, 0.012, steel)])]])
  lod(scene, 'net2', plain, high, [[260, merge([brick(0, 0.76, 0, 0.03, 0.42, 1, 0x4a504e), brick(0, 0.98, 0, 0.05, 0.03, 1, 0xf0f0ec), brick(0, 0.5, 0.5, 0.09, 1, 0.012, steel), brick(0, 0.5, -0.5, 0.09, 1, 0.012, steel)])]])
  lod(scene, 'hoop', plain, hoops, [[320, merge([brick(0, 1.6, -0.6, 0.16, 3.2, 0.16, steel), brick(0, 3.15, -0.1, 0.12, 0.12, 1.1, steel), brick(0, 3.4, 0.5, 1.8, 1.05, 0.05, 0xf4f4f0), brick(0, 3.3, 0.53, 0.6, 0.45, 0.03, 0xc23a2c), { geo: new T.TorusGeometry(0.23, 0.02, 5, 14).rotateX(Math.PI / 2), y: 3.05, z: 0.78, c: 0xd8602c }])]], sh)
  lod(scene, 'goal', plain, goals, [[500, merge([brick(-0.5, 0.5, 0, 0.018, 1, 0.12, 0xf4f4f0), brick(0.5, 0.5, 0, 0.018, 1, 0.12, 0xf4f4f0), brick(0, 1, 0, 1.018, 0.05, 0.12, 0xf4f4f0), brick(0, 0.02, -1, 1, 0.03, 0.06, 0xd0d0cc), brick(-0.5, 0.5, -0.5, 0.01, 0.03, 1.42, 0xd0d0cc, { rx: -Math.PI / 4 }), brick(0.5, 0.5, -0.5, 0.01, 0.03, 1.42, 0xd0d0cc, { rx: -Math.PI / 4 })])]])
  lod(scene, 'stop', plain, stops, [[320, merge([brick(0, 1.3, 0, 0.07, 2.6, 0.07, steel), brick(0, 2.45, 0.04, 0.55, 0.7, 0.04, 0x1f5fa8), brick(0, 2.5, 0.07, 0.34, 0.26, 0.02, 0xf4f4f0), brick(-0.1, 2.33, 0.07, 0.08, 0.08, 0.02, 0xf4f4f0), brick(0.1, 2.33, 0.07, 0.08, 0.08, 0.02, 0xf4f4f0)])]], sh)
  lod(scene, 'shelter', plain, shelters, [[500, merge([brick(0, 2.5, 0.1, 3.8, 0.1, 1.7, 0x4d6f8c), brick(0, 1.35, -0.6, 3.4, 1.5, 0.05, 0x9fb3bb), brick(0, 0.45, -0.25, 2.8, 0.08, 0.42, 0x9a7a55), ...[-1.7, 1.7].flatMap((x) => [brick(x, 1.25, -0.6, 0.08, 2.5, 0.08, steel), brick(x, 1.25, 0.7, 0.08, 2.5, 0.08, steel)]), brick(-1, 0.22, -0.25, 0.08, 0.44, 0.36, steel), brick(1, 0.22, -0.25, 0.08, 0.44, 0.36, steel)])]], sh)
  lod(scene, 'jet', plain, jets, [[500, merge([lathe([[1.9, 0], [2, 0.5], [1.75, 0.5], [1.7, 0.36], [0, 0.36]], 24, 0, 0, 0, 0xcfc8ba), { geo: new T.CylinderGeometry(1.7, 1.7, 0.03, 24), y: 0.4, c: 0x3f8f98 }, lathe([[0.2, 0.36], [0.14, 1.1], [0.75, 1.3], [0.7, 1.36], [0, 1.3]], 16, 0, 0, 0, 0xcfc8ba)])]], sh)
  lod(scene, 'spray', new T.MeshStandardMaterial({ color: 0xeef6f8, transparent: true, opacity: 0.34, roughness: 0.4, side: T.DoubleSide, depthWrite: false }), sprays, [[700, merge([lathe([[0.1, 0], [0.16, 1.6], [0.3, 2.9], [0.55, 3.3], [0.95, 2.9], [1.35, 1.6], [1.6, 0]], 18), ...[0, 1, 2, 3, 4, 5].map((i) => ({ geo: new T.CylinderGeometry(0.03, 0.07, 2.2, 6), x: Math.cos(i * 1.047) * 1.1, z: Math.sin(i * 1.047) * 1.1, y: 1.05, c: 0xffffff }))])]])
  return { update(eye) { for (const [m, b, far] of fine) m.visible = b.center.distanceTo(eye) - b.radius < far }, stops: stops.map(([m]) => [m.elements[12], m.elements[14]]), count: { 'байков на парковках': bikes.length, 'машин на парковках': cars.sedan.length + cars.pickup.length, 'столбов навесов': posts.length, 'остановок': stops.length, 'павильонов': shelters.length, 'кортов с сеткой': nets.length + high.length, 'фонтанов': jets.length + sprays.length }, bikes: bikes.map(([m]) => [m.elements[12], m.elements[14]]), cars: [...cars.sedan, ...cars.pickup].map(([m]) => [m.elements[12], m.elements[14], Math.atan2(m.elements[8], m.elements[10])]) }
}
