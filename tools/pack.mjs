// Собирает реальные данные в web/city.bin и web/ground.jpg.
// Метры от центра Старого города, в файле — дециметры целыми числами.
import fs from 'node:fs'
import zlib from 'node:zlib'
import proj4 from 'proj4'
import sharp from 'sharp'
import { L } from './layers.mjs'
const LON = 98.987, LAT = 18.7883, KX = 111320 * Math.cos((LAT * Math.PI) / 180), KZ = 110650
const X = (lon) => (lon - LON) * KX, Z = (lat) => -(lat - LAT) * KZ
const BOX = { x0: X(98.957), x1: X(99.003), z0: Z(18.812), z1: Z(18.772) }
const utm = '+proj=utm +zone=47 +datum=WGS84 +units=m'
const load = (n) => fs.existsSync(`data/${n}.json`) && fs.statSync(`data/${n}.json`).size ? JSON.parse(fs.readFileSync(`data/${n}.json`)) : (console.log('НЕТ', n), [])
const OSM = JSON.parse(fs.readFileSync('raw/osm_all.json')).elements
const stupa = (t) => /stupa|chedi/.test(`${t.man_made || ''} ${t['tower:type'] || ''} ${t.tower || ''}`) || /เจดีย์|Chedi/.test(t.historic ? t.name || '' : '') || (/tower/.test(t.man_made || '') && /พระธาตุ|phra that/i.test(`${t.name || ''} ${t['name:en'] || ''}`))
const dm = (v) => Math.round(v * 10)
function wkt(g) {
  const kind = g.slice(0, g.indexOf('(')).trim(), rings = [...g.matchAll(/\(([^()]+)\)/g)].map((m) => m[1].split(',').map((s) => { const [a, b] = s.trim().split(/\s+/).map(Number); return [X(a), Z(b)] }))
  if (kind.startsWith('MULTIPOLYGON')) { const polys = g.split(')),').map((s) => [...s.matchAll(/\(([^()]+)\)/g)].map((m) => m[1].split(',').map((q) => { const [a, b] = q.trim().split(/\s+/).map(Number); return [X(a), Z(b)] }))); return { kind, polys: polys.filter((p) => p[0]?.length > 3) } }
  return { kind, rings, polys: kind.startsWith('POLYGON') && rings[0]?.length > 3 ? [rings] : [] }
}
const area = (r) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2 }
const inside = (x, z, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c }
const centre = (r) => { let x = 0, z = 0; for (const p of r) (x += p[0]), (z += p[1]); return [x / r.length, z / r.length] }
const hash = (n) => { let t = (n + 0x6d2b79f5) >>> 0; t = Math.imul(t ^ (t >>> 15), 1 | t); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
// Убираем лишние точки: почти прямые углы и отрезки короче 25 см.
function clean(r, eps = 0.18) {
  let p = r.slice(); if (Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]) < 0.05) p.pop()
  for (let go = true; go && p.length > 3; ) { go = false; for (let i = 0; i < p.length && p.length > 3; i++) { const a = p.at(i - 1), b = p[i], c = p[(i + 1) % p.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1e-6, d = Math.abs((c[0] - a[0]) * (a[1] - b[1]) - (a[0] - b[0]) * (c[1] - a[1])) / l; if (d < eps || Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.25) { p.splice(i, 1); go = true; i-- } } }
  if (area(p) < 0) p.reverse()
  return p
}
// Минимальный прямоугольник вокруг контура: центр, полуразмеры, поворот длинной стороны.
function obb(r) {
  let best = null
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.5) continue; const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; let p0 = 1e9, p1 = -1e9, q0 = 1e9, q1 = -1e9; for (const p of r) { const s = p[0] * u[0] + p[1] * u[1], t = -p[0] * u[1] + p[1] * u[0]; p0 = Math.min(p0, s); p1 = Math.max(p1, s); q0 = Math.min(q0, t); q1 = Math.max(q1, t) } const A = (p1 - p0) * (q1 - q0); if (!best || A < best.A) best = { A, u, s: (p0 + p1) / 2, t: (q0 + q1) / 2, w: p1 - p0, d: q1 - q0 } }
  if (!best) return { x: r[0][0], z: r[0][1], w: 1, d: 1, a: 0, fill: 1 }
  let { u, s, t, w, d } = best, x = u[0] * s - u[1] * t, z = u[1] * s + u[0] * t, a = Math.atan2(u[1], u[0]); if (d > w) { [w, d] = [d, w]; a += Math.PI / 2 }
  return { x, z, w, d, a, fill: Math.abs(area(r)) / best.A }
}
// ── Растры ──
class Raster {
  constructor(names) { this.r = names.filter((n) => fs.existsSync(`data/${n}.bin`)).map((n) => { const b = fs.readFileSync(`data/${n}.bin`); return { ...JSON.parse(fs.readFileSync(`data/${n}.json`)), d: new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)) } }) }
  // Район мал: проекцию заменяет линейная формула по трём точкам (ошибка меньше метра).
  fit(r) { const f = (x, z) => { const [e, n] = proj4(r.crs, [x / KX + LON, LAT - z / KZ]); return [(e - r.x0) / r.dx, (n - r.y0) / r.dy] }, o = f(0, 0), u = f(2000, 0), v = f(0, 2000); return (r.m = [o[0], o[1], (u[0] - o[0]) / 2000, (u[1] - o[1]) / 2000, (v[0] - o[0]) / 2000, (v[1] - o[1]) / 2000]) }
  at(x, z) { for (const r of this.r) { const m = r.m || this.fit(r), i = Math.floor(m[0] + m[2] * x + m[4] * z), j = Math.floor(m[1] + m[3] * x + m[5] * z); if (i >= 0 && j >= 0 && i < r.width && j < r.height) return r.d[j * r.width + i] } return NaN }
}
const heights = new Raster(['height0_1', 'height1_1']), canopy = new Raster(['canopy_0']), sat = [0, 1, 2].map((b) => new Raster([`color_${b}`]))
console.log('растры: высоты', heights.r.length, 'кроны', canopy.r.length, 'цвет', sat[0].r.length)
const colorAt = (x, z) => sat.map((s) => s.at(x, z))
// ── Храмовые территории и памятники ──
const land = load('land_use'), grounds = [], shrines = []
for (const e of OSM.filter((e) => e.tags.amenity === 'place_of_worship' || (e.tags.building === 'temple' && !stupa(e.tags)))) {
  const t = e.tags || {}, name = t['name:en'] || t.name || ''
  const rings = e.type === 'way' ? [e.geometry] : e.type === 'relation' ? (e.members || []).filter((m) => m.role === 'outer' && m.geometry).map((m) => m.geometry) : []
  for (const g of rings) if (g?.length > 3) grounds.push({ r: g.map((p) => [X(p.lon), Z(p.lat)]), t, name, building: !!t.building })
  if (e.type === 'node') shrines.push({ x: X(e.lon), z: Z(e.lat), t, name })
}
for (const l of land) if (l.subtype === 'religious') for (const p of wkt(l.g).polys) grounds.push({ r: p[0], t: { religion: 'buddhist' }, name: l.nm || '', building: false })
// Мощёные площади: пешеходные зоны с карты
const plazas = OSM.filter((e) => e.geometry?.length > 3 && (e.tags.place === 'square' || (e.tags.highway === 'pedestrian' && e.tags.area === 'yes') || e.tags['area:highway'] === 'pedestrian')).map((e) => ({ r: e.geometry.map((p) => [X(p.lon), Z(p.lat)]) }))
const buddhist = (g) => !g.t.religion || g.t.religion === 'buddhist'
const yards = grounds.filter((g) => !g.building && buddhist(g) && Math.abs(area(g.r)) > 300)
const templeB = grounds.filter((g) => g.building && buddhist(g))
// Названия и статьи на трёх языках (tools/names.mjs)
const WN = JSON.parse(fs.readFileSync('raw/wikinames.json'))
const wats = JSON.parse(fs.readFileSync('raw/wikidata.json')).results.bindings.map((b) => { const m = b.c.value.match(/Point\(([\d.]+) ([\d.]+)\)/); const n = WN[b.i.value.split('/').pop()]; return { x: X(+m[1]), z: Z(+m[2]), en: b.iLabel.value, th: n?.l[1] || b.thLabel?.value, ru: n?.l[2] || '', w: n?.w, wiki: b.enw?.value } })
// Чеди: контур с карты, а где отмечена только точка — основание 6 м.
const stupas = OSM.filter((e) => stupa(e.tags) && !/ruins tower/.test(e.tags.kind || '')).map((e) => {
  const g = e.geometry && e.geometry.map((p) => [X(p.lon), Z(p.lat)]), t = e.tags, name = t['name:en'] || t.name || ''
  if (!g) return { x: X(e.lon), z: Z(e.lat), side: 6, a: 0, name, ruin: t.historic === 'ruins', r: null }
  const r = clean(g), o = obb(r); return { x: o.x, z: o.z, side: Math.sqrt(area(r)), a: o.a, name, ruin: t.historic === 'ruins', r }
})
// ── Дома ──
const src = load('building'), out = [], temples = [], chedis = [], grid = new Map()
const nearWat = (x, z, d) => wats.some((w) => /^wat /i.test(w.en) && Math.hypot(w.x - x, w.z - z) < d)
// Вихарны, которые карта знает только как «building=yes»; место сверено по фото с Wikimedia Commons
const KNOWN = [[-611, -9, 'Viharn Lai Kham'], [-541, -29, 'Viharn Luang'], [-581, -32, 'Ubosot, Wat Phra Singh']]
const loose = []
let measured = 0, tagged = 0, n = 0
for (const b of src) {
  for (const poly of wkt(b.g).polys) {
    if (!poly[0] || poly[0].length < 4) continue
    const r = clean(poly[0]), A = area(r), [cx, cz] = centre(r), seed = n++
    if (A < 9 || cx < BOX.x0 || cx > BOX.x1 || cz < BOX.z0 || cz > BOX.z1) continue
    if (Math.hypot(cx - 219.8, cz + 607.7) < 3) { mark(r, 1); continue } // чеди Ват Чианг Ман: здесь стоит готовый скан
    const o = obb(r), name = `${b.nm || ''} ${b.en || ''}`
    // Высота: метка карты, иначе спутник (75-й процентиль внутри контура), иначе скромная оценка.
    let h = 0, how = 0
    if (b.height > 2.5 && b.height < 120) (h = b.height), (how = 2)
    else if (b.fl) (h = b.fl * 3.3 + 0.6), (how = 2)
    const v = []; { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of r) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]) } const st = Math.max(1.5, Math.sqrt(A) / 9); for (let x = x0 + st / 2; x < x1; x += st) for (let z = z0 + st / 2; z < z1; z += st) if (inside(x, z, r)) { const q = heights.at(x, z); if (q > 0.5) v.push(q) } }
    v.sort((a, c) => a - c)
    if (!how && v.length) (h = v[Math.floor(v.length * 0.75)]), (how = 1)
    if (how === 1) measured++; if (how === 2) tagged++
    if (!how) h = A < 40 ? 3 : A < 300 ? 5.5 : 7
    h = Math.max(2.7, h)
    // Тип: храм / чеди / обычный дом
    const st = stupas.find((q) => Math.hypot(q.x - cx, q.z - cz) < Math.max(3, Math.sqrt(A) * 0.6) && A < 3600)
    if (st) { if (!st.r) { st.side = Math.sqrt(A); st.a = o.a; st.x = cx; st.z = cz } st.sat = h; st.r = r; mark(r, 1); continue }
    const inYard = yards.find((g) => inside(cx, cz, g.r)), tb = templeB.find((g) => inside(cx, cz, g.r) || Math.hypot(centre(g.r)[0] - cx, centre(g.r)[1] - cz) < 3)
    const tags = `${tb?.t.building || ''} ${tb?.name || ''} ${tb?.t.name || ''} ${name} ${b.class || ''}`
    const tagged2 = tb || b.class === 'temple' || /วิหาร|อุโบสถ|หอไตร|viharn|ubosot/i.test(name)
    const known = KNOWN.find((k) => Math.hypot(k[0] - cx, k[1] - cz) < 5)
    const holy = known || tagged2 || (inYard && A > 90 && A < 1500 && o.fill > 0.7 && o.w / o.d > 1.3 && o.w / o.d < 4)
    if (holy && A > 30 && !/คริสต|church|christ|มัสยิด|mosque|guan|กวน|adventist|hospital/i.test(tags)) (inYard ? (inYard.c ||= []) : (loose)).push({ o, h, A, name: known?.[2] || tb?.name || name.trim(), sure: !!(known || tagged2), i: out.length })
    const c = colorAt(cx, cz), rnd = hash(seed), fl = Math.max(1, Math.round(h / 3.3))
    const sub = b.class || b.subtype || ''
    let lay, gr, roof // roof: 0 тёмная черепица 1 глина 2 профлист 3 плоская бетонная
    if (/hospital|medical/.test(sub)) (lay = L.hotel), (gr = L.hotel)
    else if (/school|education|university|college|dormitory/.test(sub)) (lay = L.school), (gr = L.school)
    else if (/parking/.test(sub)) (lay = L.parking), (gr = L.parking)
    else if (/hotel/.test(sub) || /hotel|โรงแรม/i.test(name)) (lay = rnd < 0.5 ? L.hotel : L.condoAC), (gr = L.shopglass)
    else if (/maya|kad suan|กาดสวนแก้ว|central|one nimman|think park|shopping|plaza|เมญ่า/i.test(name) || (/retail|commercial|office/.test(sub) && A > 2500) || (!sub && A > 4500 && fl >= 4)) (lay = L.mall), (gr = L.shopglass)
    else if (/office/.test(sub)) (lay = L.curtain), (gr = L.shopglass)
    else if (fl >= 7) (lay = rnd < 0.55 ? L.condo : rnd < 0.85 ? L.condoAC : L.hotel), (gr = rnd < 0.5 ? L.shopglass : L.parking)
    else if (/industrial|warehouse|hangar|roof/.test(sub) || (A > 900 && h < 9)) (lay = L.plain), (gr = rnd < 0.5 ? L.shutter : L.small)
    else if (fl >= 4) (lay = [L.condoAC, L.balcony, L.hotel, L.louvre][(rnd * 4) | 0]), (gr = rnd < 0.6 ? L.shopglass : L.shutter)
    else null
    out.push({ r, h, c, seed, A, o, lay, gr, roof, fl, cx, cz, rnd, sub, how, rs: b.roof_shape })
    mark(r, 1)
  }
}
function key(x, z) { return Math.floor(x / 3) * 100003 + Math.floor(z / 3) }
function mark(r) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of r) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]) } for (let x = x0; x <= x1 + 3; x += 3) for (let z = z0; z <= z1 + 3; z += 3) { const gx = Math.floor(x / 3) * 3 + 1.5, gz = Math.floor(z / 3) * 3 + 1.5; if (inside(gx, gz, r)) grid.set(key(gx, gz), 1) } }
// ── Улицы ──
const W = { trunk: 15, primary: 13, secondary: 11, tertiary: 8, residential: 5.4, unclassified: 5.4, service: 3.8, pedestrian: 5, footway: 1.8, path: 1.6, steps: 2, track: 3, cycleway: 2, living_street: 5 }
const oneway = new Map(load('oneway').filter((o) => o.a).map((o) => { const back = JSON.parse(o.a).some((r) => r.access_type === 'denied' && r.when?.heading === 'backward' && !r.when.mode), fwd = JSON.parse(o.a).some((r) => r.access_type === 'denied' && r.when?.heading === 'forward' && !r.when.mode); return [o.id, back ? 1 : fwd ? -1 : 0] }))
// Названия улиц: [английское, тайское]. Чего нет на карте, остаётся пустым
const thai = (t) => /[\u0e00-\u0e7f]/.test(t), known = new Map(); for (const e of OSM) if (e.tags.highway && e.tags.name) { const t = e.tags, k = known.get(t.name) || known.set(t.name, ['', '']).get(t.name); k[0] ||= t['name:en'] || (thai(t.name) ? '' : t.name); k[1] ||= t['name:th'] || (thai(t.name) ? t.name : '') }
const street = (n) => { const k = known.get(n) || []; return [k[0] || (thai(n) ? '' : n), k[1] || (thai(n) ? n : '')] }
const roads = [], names = [], nameId = new Map()
for (const s of load('segment')) {
  if (s.subtype !== 'road') continue
  const w = W[s.class]; if (!w) continue
  const fl = s.flags ? JSON.stringify(s.flags) : '', bridge = /is_bridge/.test(fl), tunnel = /is_tunnel/.test(fl)
  if (tunnel) continue
  const pts = wkt(s.g).rings[0]; if (!pts || pts.length < 2) continue
  let id = -1; if (s.nm) { if (!nameId.has(s.nm)) nameId.set(s.nm, names.push(street(s.nm)) - 1); id = nameId.get(s.nm) }
  const one = oneway.get(s.id) || 0
  roads.push([Object.keys(W).indexOf(s.class), dm(s.subclass === 'driveway' ? 3 : w), bridge ? 1 : 0, id, pts.flatMap((p) => [dm(p[0]), dm(p[1])]), one])
}
// В храмовом дворе вихарны — не больше трёх самых крупных прямоугольных построек, остальное — обычные дома.
{ const drop = new Set(); for (const c of [...yards.map((y) => (y.c || []).sort((a, b) => b.sure - a.sure || b.A - a.A).filter((q, i) => q.sure || i < 3)), loose]) for (const q of c) { if (q.o.w < 4.5 || q.o.d < 3) continue; drop.add(q.i); temples.push([dm(q.o.x), dm(q.o.z), dm(q.o.w), dm(q.o.d), Math.round(q.o.a * 1000), dm(Math.min(q.h, 16)), q.name]) }
  for (let i = out.length - 1; i >= 0; i--) if (drop.has(i)) out.splice(i, 1)
  for (const q of stupas) chedis.push([dm(q.x), dm(q.z), dm(q.side), dm(q.sat || 0), Math.round(q.a * 1000), q.name, q.ruin ? 1 : 0]) }
// Кто фасадом к улице — магазинчик с жильём сверху; кто в глубине — дом под скатной крышей.
const rcell = new Map()
for (const [k, w, , , p] of roads) { if (k > 6) continue; for (let i = 0; i + 3 < p.length; i += 2) { const ax = p[i] / 10, az = p[i + 1] / 10, bx = p[i + 2] / 10, bz = p[i + 3] / 10, l = Math.hypot(bx - ax, bz - az), m = Math.ceil(l / 12); for (let j = 0; j <= m; j++) { const x = ax + ((bx - ax) * j) / m, z = az + ((bz - az) * j) / m, q = Math.floor(x / 30) + ':' + Math.floor(z / 30); (rcell.get(q) || rcell.set(q, []).get(q)).push([ax, az, bx, bz, w / 20, k]) } } }
const seg = (x, z, [ax, az, bx, bz]) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return [Math.hypot(x - ax - dx * t, z - az - dz * t), ax + dx * t, az + dz * t] }
const nearRoad = (x, z) => { let best = [99]; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const s of rcell.get(Math.floor(x / 30) + i + ':' + (Math.floor(z / 30) + j)) || []) { const q = seg(x, z, s); if (q[0] - s[4] < best[0]) best = [q[0] - s[4], q[1], q[2], s[5]] } return best }
const palette = [[236, 228, 208], [224, 214, 196], [240, 236, 226], [214, 196, 160], [206, 180, 150], [198, 208, 200], [232, 214, 178], [204, 160, 128], [190, 200, 206], [238, 222, 196], [216, 206, 200], [176, 188, 170]]
const stat = {}
const buildings = out.map((b) => {
  let d = 99, big = 9; for (let i = 0; i < b.r.length; i++) { const p = b.r[i], q = b.r[(i + 1) % b.r.length], t = nearRoad((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); if (t[0] < d) (d = t[0]), (big = t[3]) }
  const front = d < 7 && big <= 3, small = b.A < 420 && b.h < 10.5
  if (b.lay === undefined) {
    if (front && b.fl >= 2) (b.lay = b.rnd < 0.5 ? L.balcony : b.rnd < 0.82 ? L.louvre : L.hotel), (b.gr = [L.shopglass, L.shutter, L.open, L.shopglass, L.open][(hash(b.seed + 7) * 5) | 0])
    else if (front) (b.lay = L.plain), (b.gr = b.rnd < 0.6 ? L.open : L.shopglass)
    else if (small && b.rnd < 0.14) (b.lay = L.teak), (b.gr = b.rnd < 0.07 ? L.teak : L.houseDoor)
    else if (small) (b.lay = b.rnd < 0.75 ? L.house : L.small), (b.gr = b.rnd < 0.6 ? L.houseDoor : L.house)
    else (b.lay = b.rnd < 0.5 ? L.louvre : L.hotel), (b.gr = b.rnd < 0.4 ? L.shopglass : L.houseDoor)
  }
  // Цвет крыши со спутника решает и материал: рыжая — черепица, голубая и светлая — профлист или бетон.
  const [R, G, B] = b.c.map((v) => (v > 0 ? v : 110)), warm = R - B, blue = B - R, lum = (R + G + B) / 3
  let pitched = b.rs === 'gabled' || (b.rs !== 'flat' && b.fl <= 3 && b.A < 700 && (!front || b.rnd < 0.45) && hash(b.seed + 3) < (warm > 18 ? 0.95 : 0.78))
  let roof = pitched ? (warm > 30 ? 1 : blue > 2 ? 2 : lum < 82 ? 0 : hash(b.seed + 5) < 0.42 ? 1 : hash(b.seed + 6) < 0.5 ? 2 : 0) : b.A > 900 && b.h < 10 ? 2 : 3
  if (!pitched && roof === 2 && b.o.fill > 0.75) pitched = true
  const k = [0.95, 1.15, 1.25, 1.3][roof], base = [[118, 92, 78], [178, 92, 60], [150, 158, 164], [176, 172, 164]][roof], j = 0.82 + 0.36 * hash(b.seed + 9)
  const rc = [R, G, B].map((v, i) => Math.max(20, Math.min(245, Math.round((v * k * 0.42 + base[i] * 0.58) * j))))
  const wc = palette[(hash(b.seed + 11) * palette.length) | 0].map((v) => Math.round(v * (0.9 + 0.12 * hash(b.seed + 12))))
  stat[roof] = (stat[roof] || 0) + 1
  return [dm(b.h), b.lay + 32 * b.gr, roof + (pitched ? 4 : 0), (rc[0] << 16) | (rc[1] << 8) | rc[2], (wc[0] << 16) | (wc[1] << 8) | wc[2], b.r.flatMap((p) => [dm(p[0]), dm(p[1])])]
})
// ── Вода ──
const water = []
for (const w of load('water')) { const g = wkt(w.g); for (const p of g.polys) { const r = clean(p[0], 0.1); if (Math.abs(area(r)) > 15) water.push([w.class === 'swimming_pool' ? 1 : w.class === 'moat' ? 2 : 0, r.flatMap((q) => [dm(q[0]), dm(q[1])]), ...p.slice(1).map((h) => clean(h, 0.1).flatMap((q) => [dm(q[0]), dm(q[1])]))]) } }
const waterRings = water.filter((w) => w[0] !== 1).map((w) => { const r = []; for (let i = 0; i < w[1].length; i += 2) r.push([w[1][i] / 10, w[1][i + 1] / 10]); const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]); return { r, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) } })
const wet = (x, z) => waterRings.some((w) => x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1 && inside(x, z, w.r))
// ── Зелень ──
const greens = []
for (const l of land) if (['park', 'garden', 'grass', 'pitch', 'golf_course', 'green', 'recreation_ground', 'village_green', 'playground', 'farmland', 'orchard', 'cemetery', 'stadium', 'track'].includes(l.class)) for (const p of wkt(l.g).polys) greens.push([['pitch', 'stadium', 'track'].includes(l.class) ? 1 : 0, clean(p[0], 0.3).flatMap((q) => [dm(q[0]), dm(q[1])])])
// Деревья: вершины крон на спутниковой карте высот — настоящее место, рост и ширина.
const trees = []
if (canopy.r.length) {
  const r = canopy.r[0], { width: w, height: h, d } = r, kLat = Math.cos((LAT * Math.PI) / 180), taken = new Uint8Array(w * h)
  const m = canopy.fit(r), D = m[2] * m[5] - m[4] * m[3], inv = (i, j) => { const p = i + 0.5 - m[0], q = j + 0.5 - m[1]; return [(p * m[5] - q * m[4]) / D, (q * m[2] - p * m[3]) / D] }
  const order = []; for (let j = 3; j < h - 3; j++) for (let i = 3; i < w - 3; i++) { const v = d[j * w + i]; if (v >= 4 && v < 60) { let top = true; for (let a = -2; a <= 2 && top; a++) for (let b = -2; b <= 2; b++) if (d[(j + a) * w + i + b] > v || (d[(j + a) * w + i + b] === v && (a < 0 || (!a && b < 0)))) { top = false; break } if (top) order.push(j * w + i) } }
  order.sort((a, b) => d[b] - d[a])
  for (const o of order) {
    if (taken[o]) continue
    const i = o % w, j = (o / w) | 0, v = d[o], R = Math.max(1.6, v * 0.3), q = Math.ceil(R / (1.194 * kLat)), [x, z] = inv(i, j)
    if (x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1) continue
    for (let a = -q; a <= q; a++) for (let b = -q; b <= q; b++) if (a * a + b * b <= q * q && i + b >= 0 && i + b < w && j + a >= 0 && j + a < h) taken[(j + a) * w + i + b] = 1
    if (grid.has(key(x, z)) || wet(x, z) || nearRoad(x, z)[0] < -0.6) continue
    trees.push(dm(x), dm(z), dm(v))
  }
}
const osmTrees = []; for (const l of load('land')) if (l.class === 'tree') { const m = l.g.match(/POINT \(([\d.]+) ([\d.]+)/); if (m) osmTrees.push(dm(X(+m[1])), dm(Z(+m[2]))) } else if (l.class === 'tree_row') { const p = wkt(l.g).rings[0]; for (let i = 0; i + 1 < p.length; i++) { const L2 = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); for (let s = 0; s < L2; s += 8) osmTrees.push(dm(p[i][0] + ((p[i + 1][0] - p[i][0]) * s) / L2), dm(p[i][1] + ((p[i + 1][1] - p[i][1]) * s) / L2)) } }
{ const c = new Set(); for (let i = 0; i < trees.length; i += 3) c.add(Math.round(trees[i] / 60) + ':' + Math.round(trees[i + 1] / 60)); for (let i = 0; i < osmTrees.length; i += 2) if (!c.has(Math.round(osmTrees[i] / 60) + ':' + Math.round(osmTrees[i + 1] / 60))) trees.push(osmTrees[i], osmTrees[i + 1], 60 + (hash(i) * 50) | 0) }
// ── Стены и ворота Старого города ──
const walls = [], sights = []
for (const e of OSM) {
  const t = e.tags, g = e.geometry, name = t['name:en'] || t.name || ''
  if (g && (t.barrier === 'city_wall' || t.historic === 'citywalls')) { const p = clean(g.map((q) => [X(q.lon), Z(q.lat)]), 0.1); walls.push([name, p.flatMap((q) => [dm(q[0]), dm(q[1])])]); continue }
  if (!(t.historic || /attraction|artwork|viewpoint|museum/.test(t.tourism || '')) || !name) continue
  const c = g ? centre(g.map((q) => [X(q.lon), Z(q.lat)])) : e.lat ? [X(e.lon), Z(e.lat)] : null; if (c) sights.push([t.historic || t.tourism, name, dm(c[0]), dm(c[1])])
}
// Ограды храмов и дворов с карты
const fences = OSM.filter((e) => e.geometry && /^(wall|fence|hedge)$/.test(e.tags.barrier || '')).map((e) => [e.tags.barrier === 'hedge' ? 1 : e.tags.barrier === 'fence' ? 2 : 0, e.geometry.flatMap((q) => [dm(X(q.lon)), dm(Z(q.lat))])])
// ── Уличная мебель ──
const furn = { traffic_signals: [], street_lamp: [] }
for (const f of load('infrastructure')) if (furn[f.class]) { const m = f.g.match(/POINT \(([\d.]+) ([\d.]+)/); const c = m ? [X(+m[1]), Z(+m[2])] : wkt(f.g).polys[0] ? centre(wkt(f.g).polys[0][0]) : null; if (c) furn[f.class].push(dm(c[0]), dm(c[1])) }
{ const seen = new Set(), l = []; for (const e of OSM) if (e.tags.highway === 'street_lamp' && e.lat) furn.street_lamp.push(dm(X(e.lon)), dm(Z(e.lat))); for (let i = 0; i < furn.street_lamp.length; i += 2) { const [x, z] = furn.street_lamp.slice(i, i + 2), k = Math.round(x / 12) + ':' + Math.round(z / 12); if (!seen.has(k)) (seen.add(k), l.push(x, z)) } furn.street_lamp = l }
// ── Вывески: настоящее заведение -> ближайшая стена, которая смотрит на улицу ──
const bcell = new Map(); out.forEach((b, i) => { const q = Math.floor(b.cx / 25) + ':' + Math.floor(b.cz / 25); (bcell.get(q) || bcell.set(q, []).get(q)).push(i) })
const signs = []
for (const p of load('place')) {
  if (!p.nm || p.confidence < 0.6 || p.nm.length > 34) continue
  const m = p.g.match(/POINT \(([\d.]+) ([\d.]+)/); if (!m) continue
  const x = X(+m[1]), z = Z(+m[2]); let best = null
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const k of bcell.get(Math.floor(x / 25) + i + ':' + (Math.floor(z / 25) + j)) || []) { const r = out[k].r; for (let e = 0; e < r.length; e++) { const a = r[e], b = r[(e + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 2.6) continue; const [d] = seg(x, z, [...a, ...b]); if (d > 14) continue; const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, nr = nearRoad(mx, mz); const nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; const facing = nr[1] !== undefined ? (nr[1] - mx) * nx + (nr[2] - mz) * nz : -1; if (facing <= 0) continue; const score = d + nr[0] * 0.8; if (!best || score < best.s) best = { s: score, a, b, l, nx, nz } } }
  if (!best || best.s > 26) continue
  const t = Math.max(1.6 / best.l, Math.min(1 - 1.6 / best.l, ((x - best.a[0]) * (best.b[0] - best.a[0]) + (z - best.a[1]) * (best.b[1] - best.a[1])) / best.l ** 2))
  signs.push([p.nm, dm(best.a[0] + (best.b[0] - best.a[0]) * t), dm(best.a[1] + (best.b[1] - best.a[1]) * t), Math.round(Math.atan2(best.nx, best.nz) * 100), Math.min(60, dm(best.l * 0.8)), p.cat || ''])
}
// ── Поиск ──
const seen = new Set(), places = []
for (const w of wats) { if (seen.has(w.en) || /^Q\d+$/.test(w.en)) continue; seen.add(w.en); places.push([w.en, w.th && w.th !== w.en ? w.th : '', dm(w.x), dm(w.z), w.wiki ? 2 : /^wat /i.test(w.en) ? 1 : 0, w.w?.some(Boolean) ? w.w : 0, w.ru]) }
// ── Земля: снимок Sentinel-2, 10 м, плавно растянутый ──
if (sat[0].r.length) {
  const G = 1024, buf = Buffer.alloc(G * G * 3); for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) { const c = colorAt(BOX.x0 + ((i + 0.5) / G) * (BOX.x1 - BOX.x0), BOX.z0 + ((j + 0.5) / G) * (BOX.z1 - BOX.z0)); for (let k = 0; k < 3; k++) buf[(j * G + i) * 3 + k] = Math.max(0, Math.min(255, c[k] || 0)) }
  await sharp(buf, { raw: { width: G, height: G, channels: 3 } }).blur(1.6).jpeg({ quality: 88 }).toFile('web/ground.jpg')
}
// ── Рельеф: Дойсутхеп и хребет на горизонте ──
const dem = []
{
  const z = 12, N = 2 ** z, tiles = new Map(); for (const f of fs.readdirSync('raw/dem')) { const [, x, y] = f.match(/\d+_(\d+)_(\d+)/); try { tiles.set(x + ':' + y, await sharp('raw/dem/' + f).removeAlpha().raw().toBuffer()) } catch { console.log('битый тайл', f) } }
  const el = (lon, lat) => { const fx = ((lon + 180) / 360) * N, fy = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N, t = tiles.get(Math.floor(fx) + ':' + Math.floor(fy)); if (!t) return null; const i = (Math.floor((fy % 1) * 256) * 256 + Math.floor((fx % 1) * 256)) * 3; return t[i] * 256 + t[i + 1] + t[i + 2] / 256 - 32768 }
  const nx = 150, nz = 150, a = [98.79, 18.7], b = [99.05, 18.905], g = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const e = el(a[0] + ((b[0] - a[0]) * i) / nx, b[1] + ((a[1] - b[1]) * j) / nz); g.push(e === null ? 0 : Math.round(e - 312)) }
  dem.push(nx, nz, Math.round(X(a[0])), Math.round(Z(b[1])), Math.round(X(b[0])), Math.round(Z(a[1])), g)
}
const city = { box: [BOX.x0, BOX.z0, BOX.x1, BOX.z1].map(Math.round), buildings, temples, chedis, roads, names, water, greens, trees, walls, fences, sights, furn, signs, places, dem, yards: [...yards, ...plazas].map((y) => clean(y.r, 0.3).flatMap((q) => [dm(q[0]), dm(q[1])])) }
const z = zlib.gzipSync(JSON.stringify(city), { level: 9 }); fs.writeFileSync('web/city.bin', z)
console.log({ домов: buildings.length, 'высота со спутника': measured, 'высота с карты': tagged, крыши: stat, храмов: temples.length, чеди: chedis.length, территорий: yards.length, улиц: roads.length, воды: water.length, 'в одну сторону': roads.filter((r) => r[5]).length, деревьев: trees.length / 3, вывесок: signs.length, стен: walls.length, мест: places.length, MB: (z.length / 1e6).toFixed(2) })
