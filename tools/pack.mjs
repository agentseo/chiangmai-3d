// Собирает реальные данные в web/city.bin и web/ground.jpg.
// Метры от центра Старого города, в файле — дециметры целыми числами.
import fs from 'node:fs'
import { seen as onPhoto, FOUNTAINS } from './street.mjs'
import zlib from 'node:zlib'
import proj4 from 'proj4'
import sharp from 'sharp'
import { L } from './layers.mjs'
import { AREA } from './area.mjs'
import { network } from './roads.mjs'
import { bakeAll } from './bake.mjs'
import { clear } from './clear.mjs'
import { airport } from './air.mjs'
import { emptyLand } from './empty.mjs'
import { markSolids } from '../src/landmarks.js'
import { solids } from '../src/temples.js'
import { offRoad, reconcile, SHIFT } from './reconcile.mjs'
// Самая широкая точка улицы, дм
const wide = (w, ws) => (ws ? Math.max(w, ...ws) : w)
const LON = 98.987, LAT = 18.7883, KX = 111320 * Math.cos((LAT * Math.PI) / 180), KZ = 110650
const X = (lon) => (lon - LON) * KX, Z = (lat) => -(lat - LAT) * KZ
const BOX = { x0: X(AREA[0]), x1: X(AREA[2]), z0: Z(AREA[3]), z1: Z(AREA[1]) }
const utm = '+proj=utm +zone=47 +datum=WGS84 +units=m'
const load = (n) => fs.existsSync(`data/${n}.json`) && fs.statSync(`data/${n}.json`).size ? JSON.parse(fs.readFileSync(`data/${n}.json`)) : (console.log('НЕТ', n), [])
const OSM = JSON.parse(fs.readFileSync('raw/osm_all.json')).elements
const stupa = (t) => /stupa|chedi/.test(`${t.man_made || ''} ${t['tower:type'] || ''} ${t.tower || ''}`) || t['tower:type'] === 'pagoda' || /เจดีย์|Chedi/.test(t.historic ? t.name || '' : '') || (/tower/.test(t.man_made || '') && /พระธาตุ|phra that/i.test(`${t.name || ''} ${t['name:en'] || ''}`))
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
// Внутренний двор: контур двора вшиваем во внешний через нулевой разрез, и дом остаётся одним многоугольником
function withYards(p, holes) {
  for (const q of holes) {
    if (q.length < 4) continue; const h = clean(q); if (area(h) < 15) continue; h.reverse(); let best = null
    p.forEach((a, i) => h.forEach((b, j) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (!best || d < best.d) best = { d, i, j } }))
    p = [...p.slice(0, best.i + 1), ...h.slice(best.j), ...h.slice(0, best.j + 1), ...p.slice(best.i)]; courts++
  }
  return p
}
let courts = 0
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
  max(x, z) { let v = NaN; for (const r of this.r) { const m = r.m || this.fit(r), i = Math.floor(m[0] + m[2] * x + m[4] * z), j = Math.floor(m[1] + m[3] * x + m[5] * z); if (i >= 0 && j >= 0 && i < r.width && j < r.height) { const q = r.d[j * r.width + i]; if (q < 150 && !(v >= q)) v = q } } return v }
  at(x, z) { for (const r of this.r) { const m = r.m || this.fit(r), i = Math.floor(m[0] + m[2] * x + m[4] * z), j = Math.floor(m[1] + m[3] * x + m[5] * z); if (i >= 0 && j >= 0 && i < r.width && j < r.height) return r.d[j * r.width + i] } return NaN }
}
const heights = new Raster(['height0_1', 'height1_1', 'heighte0_1', 'heighte1_1', 'heightn1_1', 'heights0_1', 'heights1_1']), canopy = new Raster(['canopy_0', 'canopyN_0', 'canopyS_0']), sat = [0, 1, 2].map((b) => new Raster([`color_${b}`, `colore_${b}`, `colorn_${b}`, `colors_${b}`]))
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
  const r = clean(g), o = obb(r); return { x: o.x, z: o.z, side: Math.sqrt(area(r)), map: 1, a: o.a, name, ruin: t.historic === 'ruins', r }
})
// Чеди, которые на карте обозначены просто многоугольным домом или точкой. Последние шесть поставлены на глаз: у статьи есть фото чеди, а на карте его нет
for (const [x, z, side = 6] of [[-100, 1520], [558, 627], [425, 698], [481, 712], [1381, 725], [1223, -1502], [149, -125], [-648, 590], [-117, 594], [416, 71], [-809, -1325], [-518, -2212], [-127, -62], [-422, 677], [-25, -143, 5], [-729, -190, 10], [561, -895, 8]]) if (!stupas.some((q) => Math.hypot(q.x - x, q.z - z) < 8)) stupas.push({ x, z, side, a: 0, name: '', ruin: false, r: null })
// Дома, вместо которых стоят модели по фото (src/landmarks.js): вид и точка внутри контура
const MARKS = [['vladimir', 1082, 1637], ['folk', 148, -214], ['arts', -12, -213], ['ho', 1505, 173], ['ho', 1490, 192], ['post', 1584, -98], ['museum', -1130, -2566], ['museum', -1127, -2582], ['station', 3117, 510], ['station', 3117, 550], ['station', 3117, 493], ['taqwa', 2108, -413], ['cathedral', 1701, 1464], ['cathedral', 1713, 1440], ['cathedral', 1718, 1443], ['cathedral', 1721, 1438], ['church', 1935, 137], ['elephants', -95, -1350], ['elephants', -96, -1360], ['singh', -519, -2794], ['singh', -521, -2805], ['kad', -1230, -800], ['deaf', 206, 694]], marks = []
// Кварталы, собранные целиком по фото (src/landmarks.js): контуры с карты внутри них не берём
// blocks — корпуса: центр, поворот фасада, ширина, глубина, высота (как в landmarks.js); court — мощёный двор, cars — стоянка во дворе
const SITES = [{ name: 'seas', r: [[-2226, -850], [-2166, -858], [-2160, -801], [-2170, -789], [-2224, -798], [-2234, -808]], court: [[-2222, -852], [-2169, -858], [-2163, -800], [-2172, -791], [-2222, -800], [-2230, -809]], cars: [[-2202, -848], [-2197, -847], [-2202, -826], [-2207, -827.5]], drive: [[-2203, -858], [-2185.5, -857], [-2188.6, -814], [-2212, -818.5], [-2222, -823], [-2220, -830], [-2209, -826.5]],
  blocks: [[-2210.3, -841, -1.908, 26, 13, 12], [-2220, -815, -1.908, 21, 12.6, 12], [-2201.6, -807.8, -0.17, 17, 12, 12], [-2181.6, -803.6, -0.17, 20, 12.4, 12], [-2178.6, -823.4, -1.72, 19.6, 14, 12], [-2176.8, -843.4, Math.PI - 0.12, 15.4, 13.4, 12]] }]
for (const s of SITES) { plazas.push({ r: s.court }); for (const [x, z, a, w, d, h] of s.blocks) marks.push([s.name, dm(h), [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([i, j]) => [dm(x + ((i * w) / 2) * Math.cos(a) + ((j * d) / 2) * Math.sin(a)), dm(z - ((i * w) / 2) * Math.sin(a) + ((j * d) / 2) * Math.cos(a))])]) }
// ── Дома ──
const src0 = load('building'), out = [], temples = [], chedis = [], grid = new Map()
const nearWat = (x, z, d) => wats.some((w) => /^wat /i.test(w.en) && Math.hypot(w.x - x, w.z - z) < d)
// Вихарны, которые карта знает только как «building=yes»; место сверено по фото с Wikimedia Commons
const KNOWN = [[-611, -9, 'Viharn Lai Kham'], [-541, -29, 'Viharn Luang'], [-581, -32, 'Ubosot, Wat Phra Singh']]
const loose = []
// Торговые центры с собственной моделью в src/malls.js: берём контур и высоту
const malls = [], oneNimman = OSM.find((e) => e.id === 627946317)?.geometry.map((p) => [X(p.lon), Z(p.lat)]) || []
// Площадки с карты: [вид, контур, число]. 0 парковка машин, 1 парковка байков, 2 одно место, 3 спортплощадка (число — вид спорта), 4 навес, 5 навес заправки (число — высота дм)
const lots = [], xy = (g) => g.map((p) => [X(p.lon), Z(p.lat)]), flatDm = (r) => r.flatMap((p) => [dm(p[0]), dm(p[1])]), inBox = (r) => r.every(([x, z]) => x > BOX.x0 && x < BOX.x1 && z > BOX.z0 && z < BOX.z1), SPORT = ['tennis', 'basketball', 'volleyball', 'soccer', 'futsal', 'badminton']
// Контур отношения бывает разрезан на несколько линий: сшиваем их по общим концам
const stitch = (l) => { const same = (a, b) => a.lat === b.lat && a.lon === b.lon, done = [], left = l.map((g) => g.slice()); while (left.length) { let g = left.pop(); for (let i = 0; !same(g[0], g.at(-1)) && i < left.length; ) { const n = left[i], q = same(g.at(-1), n[0]) ? n : same(g.at(-1), n.at(-1)) ? n.slice().reverse() : null; if (q) { g = g.concat(q.slice(1)); left.splice(i, 1); i = 0 } else i++ } if (same(g[0], g.at(-1))) done.push(g) } return done }
for (const e of OSM) {
  const t = e.tags, gs = (e.type === 'relation' ? stitch((e.members || []).filter((m) => m.role === 'outer' && m.geometry).map((m) => m.geometry)) : [e.geometry]).filter((g) => g?.length > 3).map((g) => clean(xy(g), 0.1)).filter(inBox), put = (k, v = 0) => { for (const r of gs) if (Math.abs(area(r)) > (k === 2 ? 5 : 12)) lots.push([k, flatDm(r), v]) }
  const bikes = t.amenity === 'motorcycle_parking' || (t.amenity === 'parking' && t.motorcar === 'no' && /yes|customers|designated/.test(t.motorcycle || ''))
  if (t.covered === 'yes' && !t.building && (bikes || t.amenity === 'parking')) put(4, 28)
  if (bikes && e.type === 'node') { const x = X(e.lon), z = Z(e.lat), r = [[x - 4, z - 1.3], [x + 4, z - 1.3], [x + 4, z + 1.3], [x - 4, z + 1.3]]; if (inBox(r)) lots.push([1, flatDm(r), 0]) }
  else if (bikes) put(1)
  else if (t.amenity === 'parking' && !(t.building && t.building !== 'roof') && !/underground|multi|rooftop|sheds|lane/.test(t.parking || '')) put(0)
  else if (t.amenity === 'parking_space') put(2)
  else if (t.leisure === 'pitch') put(3, SPORT.findIndex((s) => (t.sport || '').includes(s)) + 1)
}
for (const s of SITES) { lots.push([0, flatDm(s.cars), 0]); if (s.drive) lots.push([9, flatDm(s.drive), 0]) }
const BRAND = [[/ptt|ปตท/i, 0x1c4fa0], [/bangchak|บางจาก/i, 0x2e9a4a], [/shell|เชลล์/i, 0xf2c21a], [/caltex|คาลเท็กซ์/i, 0x1f7f8c], [/esso|เอสโซ่/i, 0x1d3f94], [/\bpt\b|พีที/i, 0x2f8f3c], [/susco|ซัสโก้/i, 0xd8322a]]
const fuels = OSM.filter((e) => e.tags.amenity === 'fuel').map((e) => { const n = [e.tags.brand, e.tags['brand:en'], e.tags.name, e.tags['name:en'], e.tags.operator].join(' '); return [...(e.geometry ? centre(xy(e.geometry)) : [X(e.lon), Z(e.lat)]), BRAND.find(([q]) => q.test(n))?.[1] || 0] })
// Бассейны с карты. Безымянный контур, угаданный по спутнику поверх бассейна, — ошибка: дом в воде не стоит
const pools = load('water').filter((w) => w.class === 'swimming_pool').flatMap((w) => wkt(w.g).polys.map((p) => p[0])), inPool = (r, A) => pools.some((p) => { if (Math.hypot(p[0][0] - r[0][0], p[0][1] - r[0][1]) > 150) return false; let n = 0, k = 0; const xs = r.map((q) => q[0]), zs = r.map((q) => q[1]), s = Math.max(0.5, Math.sqrt(A) / 14); for (let x = Math.min(...xs) + s / 2; x < Math.max(...xs); x += s) for (let z = Math.min(...zs) + s / 2; z < Math.max(...zs); z += s) if (inside(x, z, r)) { n++; if (inside(x, z, p)) k++ } return k > n * 0.08 }); let drowned = 0
let measured = 0, tagged = 0, guessed = 0, n = 0
// ── Аэропорт ── перрон, полоса и рулёжки: стоящие там самолёты спутник видит как дома, а деревьев там нет
const air = airport(OSM, { X, Z, area, inside, clean }), pts = (l) => { const r = []; for (let i = 0; i < l.length; i += 2) r.push([l[i] / 10, l[i + 1] / 10]); return r }, bbox = (r, m = 0) => ({ r, x0: Math.min(...r.map((p) => p[0])) - m, x1: Math.max(...r.map((p) => p[0])) + m, z0: Math.min(...r.map((p) => p[1])) - m, z1: Math.max(...r.map((p) => p[1])) + m }), inB = (b, x, z) => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1
const airPads = air.aprons.map((l) => bbox(pts(l))), airWays = [...air.runway.map((q) => [q, 30]), ...air.taxi.map((q) => [q, 6])].map(([[w, l], m]) => ({ ...bbox(pts(l), w / 20 + m), w: w / 20 + m }))
const toSeg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) }
const airside = (x, z) => airPads.some((b) => inB(b, x, z) && inside(x, z, b.r)) || airWays.some((b) => inB(b, x, z) && b.r.some((p, i) => i && toSeg(x, z, b.r[i - 1], p) < b.w)); let parked = 0
// Сверка со спутником: недостающие дома добавить, снесённые убрать (tools/reconcile.mjs)
const high = (x, z) => heights.max(x + SHIFT[0], z + SHIFT[1])
const src = (() => {
  const rings = src0.map((b) => wkt(b.g).polys[0]?.[0] || []), ROAD = { motorway: 9, trunk: 9, primary: 8, secondary: 7, tertiary: 5, residential: 3, unclassified: 3, living_street: 3, service: 2, pedestrian: 2 }, road = new Set()
  for (const g of load('segment')) { if (g.subtype !== 'road') continue; const w = ROAD[g.class] || 1.5; const l = wkt(g.g).rings[0]; for (let i = 0; i + 1 < l.length; i++) { const L = Math.hypot(l[i + 1][0] - l[i][0], l[i + 1][1] - l[i][1]); for (let t = 0; t <= L; t++) { const x = l[i][0] + ((l[i + 1][0] - l[i][0]) * t) / (L || 1), z = l[i][1] + ((l[i + 1][1] - l[i][1]) * t) / (L || 1); for (let a = -w; a <= w; a += 1) for (let c = -w; c <= w; c += 1) if (a * a + c * c <= w * w) road.add(Math.floor(x + a) * 100003 + Math.floor(z + c)) } } }
  const boxed = (r) => ({ r, x0: Math.min(...r.map((p) => p[0])), x1: Math.max(...r.map((p) => p[0])), z0: Math.min(...r.map((p) => p[1])), z1: Math.max(...r.map((p) => p[1])) }), holy = [...yards, ...plazas].map((g) => boxed(g.r)), wat0 = load('water').flatMap((w) => wkt(w.g).polys.map((p) => boxed(p[0])))
  const closed = (x, z) => airside(x, z) || road.has(Math.floor(x) * 100003 + Math.floor(z)) || wat0.some((w) => x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1 && inside(x, z, w.r)) || SITES.some((s) => inside(x, z, s.r)) || holy.some((g) => x > g.x0 && x < g.x1 && z > g.z0 && z < g.z1 && inside(x, z, g.r)) || stupas.some((q) => Math.hypot(q.x - x, q.z - z) < q.side) || pools.some((p) => Math.hypot(p[0][0] - x, p[0][1] - z) < 60 && inside(x, z, p))
  // Дом, который нарисовал человек в OSM, не убираем: он мог появиться после снимка
  const drawn = new Set(OSM.filter((e) => e.tags.building && e.geometry?.length > 3).map((e) => { const [x, z] = centre(e.geometry.slice(0, -1).map((p) => [X(p.lon), Z(p.lat)])); return Math.round(x / 3) + ':' + Math.round(z / 3) })), byHand = (r) => { const [x, z] = centre(r.slice(0, -1)); for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) if (drawn.has(Math.round(x / 3) + a + ':' + (Math.round(z / 3) + c))) return true; return false }
  const s = reconcile({ box: BOX, rings, keep: (i) => { const b = src0[i]; return b.nm || b.en || b.height || b.fl || b.class || b.subtype || byHand(rings[i]) }, height: high, canopy: (x, z) => canopy.at(x, z), closed })
  const lon = (x) => x / KX + LON, lat = (z) => LAT - z / KZ
  console.log(`сверка со спутником: застройка ${s.built.toFixed(0)} га, без контура было ${s.bare.toFixed(0)} га; добавлено домов ${s.added.length} (${(s.added.reduce((q, a) => q + a.A, 0) / 1e4).toFixed(0)} га), убрано снесённых ${s.gone.size}`)
  return src0.filter((b, i) => { if (s.gone.has(i) || !rings[i].length) return false; const [x, z] = centre(rings[i].slice(0, -1)); if (airside(x, z) && !b.nm && !b.en && !b.class && !b.height && !b.fl && !byHand(rings[i])) { parked++; return false } return !SITES.some((q) => inside(x, z, q.r)) })
    .concat(s.added.map((a) => ({ g: `POLYGON ((${[...a.r, a.r[0]].map((p) => lon(p[0]).toFixed(7) + ' ' + lat(p[1]).toFixed(7)).join(', ')}))`, nm: null, en: null, height: null, fl: null, class: null, subtype: null, roof_shape: null })))
})()
const oneway = new Map(load('oneway').filter((o) => o.a).map((o) => { const back = JSON.parse(o.a).some((r) => r.access_type === 'denied' && r.when?.heading === 'backward' && !r.when.mode), fwd = JSON.parse(o.a).some((r) => r.access_type === 'denied' && r.when?.heading === 'forward' && !r.when.mode); return [o.id, back ? 1 : fwd ? -1 : 0] }))
// Названия улиц: [английское, тайское]. Чего нет на карте, остаётся пустым
const thai = (t) => /[\u0e00-\u0e7f]/.test(t), known = new Map(); for (const e of OSM) if (e.tags.highway && e.tags.name) { const t = e.tags, k = known.get(t.name) || known.set(t.name, ['', '']).get(t.name); k[0] ||= t['name:en'] || (thai(t.name) ? '' : t.name); k[1] ||= t['name:th'] || (thai(t.name) ? t.name : '') }
const street = (n) => { const k = known.get(n) || []; return [k[0] || (thai(n) ? '' : n), k[1] || (thai(n) ? n : '')] }
// Дома, которые заходят на проезжую часть, подрезаем по её краю (tools/clear.mjs)
const net = (solid) => network({ X, Z, BOX, segments: load('segment'), sources: load('roadsrc'), water: load('water'), OSM, oneway, street, solid }), roadKey = (r) => r[0] + ':' + r[4].join()
for (const b of src) b.polys = wkt(b.g).polys.filter((p) => p[0]?.length > 3)
const roads0 = net(() => false).roads, cleared = await clear(src.map((b) => ({ polys: b.polys, keep: b.polys.some((p) => MARKS.some((v) => inside(v[1], v[2], p[0]))) })), roads0)
for (const [i, m] of cleared.out) src[i].polys = src[i].polys.flatMap((p, j) => m.get(j) || [p])
console.log('дома на проезжей части:', cleared.stat)
// Корпуса одного жилого комплекса (подписанный участок на карте) похожи друг на друга: у них общий вид фасада и цвет
const estates = OSM.filter((e) => e.tags.landuse === 'residential' && e.tags.name && e.geometry?.length > 3).map((e) => { const r = xy(e.geometry); return { r, id: e.id % 1e6, A: Math.abs(area(r)), n: 0, name: e.tags.name } }).filter((e) => e.A < 60000).sort((a, b) => a.A - b.A)
const GREY = new Map(OSM.filter((e) => e.tags.building && /^gr[ea]y$/.test(e.tags['building:colour'] || '') && e.geometry?.length > 3).map((e) => { const [x, z] = centre(xy(e.geometry).slice(0, -1)); return [Math.round(x / 3) + ':' + Math.round(z / 3), 1] }))
for (const b of src) {
  for (const poly of b.polys) {
    if (!poly[0] || poly[0].length < 4) continue
    const r = withYards(clean(poly[0]), poly.slice(1)), A = area(r), [cx, cz] = centre(r), seed = n++
    if (A < 9 || cx < BOX.x0 || cx > BOX.x1 || cz < BOX.z0 || cz > BOX.z1) continue
    if (Math.hypot(cx - 219.8, cz + 607.7) < 3) { mark(r, 1); continue } // чеди Ват Чианг Ман: здесь стоит готовый скан
    { const q = MARKS.find((v) => inside(v[1], v[2], poly[0]) || Math.hypot(v[1] - cx, v[2] - cz) < 3); if (q) { marks.push([q[0], dm(Math.max(4, Math.min(27, b.height || (q[0] === 'kad' ? 27 : 7)))), r.flatMap((p) => [dm(p[0]), dm(p[1])])]); q[3] = 1; mark(r, 1); continue } }
    const o = obb(r), name = `${b.nm || ''} ${b.en || ''}`
    if (!b.nm && !b.en && !b.height && !b.fl && !b.class && inPool(r, A)) { drowned++; continue }
    // Высота: метка карты, иначе спутник (75-й процентиль внутри контура), иначе скромная оценка.
    let h = 0, how = 0
    if (b.height > 2.5 && b.height < 120) (h = b.height), (how = 2)
    else if (b.fl) (h = b.fl * 3.3 + 0.6), (how = 2)
    const v = []; { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of r) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]) } const st = Math.max(1.5, Math.sqrt(A) / 9); for (let x = x0 + st / 2; x < x1; x += st) for (let z = z0 + st / 2; z < z1; z += st) if (inside(x, z, r)) { const q = high(x, z); if (q > 0.5) v.push(q) } }
    v.sort((a, c) => a - c)
    if (!how && v.length) (h = v[Math.floor(v.length * 0.75)]), (how = 1)
    if (how === 1) measured++; if (how === 2) tagged++
    if (!how) guessed++
    if (!how) h = A < 40 ? 3 : A < 300 ? 5.5 : 7
    h = Math.max(2.7, h)
    // Навес: крыша на столбах, а не дом
    if (b.class === 'roof' && A < 4000 && !yards.some((g) => inside(cx, cz, g.r))) { const gas = fuels.find((f) => inside(f[0], f[1], r) || (A > 90 && Math.hypot(f[0] - cx, f[1] - cz) < 25)); lots.push([gas ? 5 : 4, flatDm(r), dm(gas ? 5.2 : Math.max(2.8, Math.min(6, h))), gas ? gas[2] : 0]); continue }
    if (A > 5000 && /เมญ่า|เซ็นทรัล เฟสติวัล/.test(name)) { malls.push([/เมญ่า/.test(name) ? 'maya' : 'central', dm(Math.min(34, v[Math.floor(v.length * 0.75)] || h)), r.flatMap((p) => [dm(p[0]), dm(p[1])])]); mark(r, 1); continue }
    // Тип: храм / чеди / обычный дом
    const st = stupas.find((q) => Math.hypot(q.x - cx, q.z - cz) < Math.max(3, Math.sqrt(A) * 0.6) && A < 3600)
    if (st) { if (!st.r || (!st.map && Math.sqrt(A) > st.side)) { st.side = Math.sqrt(A); st.a = o.a; st.x = cx; st.z = cz } st.sat = h; st.r = r; mark(r, 1); continue }
    const inYard = yards.find((g) => inside(cx, cz, g.r)), tb = templeB.find((g) => inside(cx, cz, g.r) || Math.hypot(centre(g.r)[0] - cx, centre(g.r)[1] - cz) < 3)
    const tags = `${tb?.t.building || ''} ${tb?.name || ''} ${tb?.t.name || ''} ${name} ${b.class || ''}`
    const tagged2 = tb || b.class === 'temple' || /วิหาร|อุโบสถ|หอไตร|viharn|ubosot/i.test(name)
    const known = KNOWN.find((k) => Math.hypot(k[0] - cx, k[1] - cz) < 5)
    const holy = known || tagged2 || (inYard && A > 90 && A < 1500 && o.fill > 0.7 && o.w / o.d > 1.3 && o.w / o.d < 4)
    if (holy && A > 30 && !/คริสต|church|christ|มัสยิด|mosque|guan|กวน|adventist|hospital/i.test(tags)) (inYard ? (inYard.c ||= []) : (loose)).push({ o, h, A, name: known?.[2] || tb?.name || name.trim(), sure: !!(known || tagged2), i: out.length })
    const c = colorAt(cx, cz), fl = Math.max(1, Math.round(h / 3.3)), home = fl >= 5 && estates.find((e) => inside(cx, cz, e.r)), rnd = hash(home ? home.id : seed); if (home) { home.n++; if (GREY.has(Math.round(centre(poly[0].slice(0, -1))[0] / 3) + ':' + Math.round(centre(poly[0].slice(0, -1))[1] / 3))) home.grey = 1 }
    const sub = b.class || b.subtype || ''
    let lay, gr, roof // roof: 0 тёмная черепица 1 глина 2 профлист 3 плоская бетонная
    if (oneNimman.length && inside(cx, cz, oneNimman) && A > 60) { out.push({ r, h: Math.max(h, A > 300 ? 11 : 4), c: [170, 96, 66], seed, A, o, lay: L.brick, gr: L.arch, roof: 1, fl, cx, cz, rnd, sub, how, rs: 'gabled', brick: 1 }); mark(r, 1); continue }
    if (air.term.some((t) => !t[0] && inside(cx, cz, pts(t[1])))) { const main = A > 15000; out.push({ r, h: main ? 9 : Math.max(5, h), c: [196, 190, 174], seed, A, o, lay: main ? L.plain : L.hotel, gr: main ? L.plain : L.shopglass, roof: 3, fl, cx, cz, rnd, sub, how, rs: 'flat', white: 1 }); mark(r, 1); continue }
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
    out.push({ r, h, c, seed, home, A, o, lay, gr, roof, fl, cx, cz, rnd, sub, how, rs: b.roof_shape })
    mark(r, 1)
  }
}
function key(x, z) { return Math.floor(x / 3) * 100003 + Math.floor(z / 3) }
function mark(r) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of r) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]) } for (let x = x0; x <= x1 + 3; x += 3) for (let z = z0; z <= z1 + 3; z += 3) { const gx = Math.floor(x / 3) * 3 + 1.5, gz = Math.floor(z / 3) * 3 + 1.5; if (inside(gx, gz, r)) grid.set(key(gx, gz), 1) } }
// ── Улицы ──
const solid = (() => { const g = new Map(); for (const b of out) { const xs = b.r.map((p) => p[0]), zs = b.r.map((p) => p[1]); for (let i = Math.floor(Math.min(...xs) / 40); i <= Math.floor(Math.max(...xs) / 40); i++) for (let j = Math.floor(Math.min(...zs) / 40); j <= Math.floor(Math.max(...zs) / 40); j++) { const k = i + ':' + j; (g.get(k) || g.set(k, []).get(k)).push(b) } } return (x, z, y) => (g.get(Math.floor(x / 40) + ':' + Math.floor(z / 40)) || []).some((b) => y < b.h && inside(x, z, b.r)) })()
const { roads: roads1, names, report } = net(solid); let roads = roads1.flatMap((r) => { const l = !r[7] && cleared.short.get(roadKey(r)); return l ? l.map((p) => { const q = r.slice(); q[4] = p.flatMap((v) => [dm(v[0]), dm(v[1])]); return q }) : [r] })
// В храмовом дворе вихарны — не больше трёх самых крупных прямоугольных построек, остальное — обычные дома.
{ const drop = new Set(); for (const c of [...yards.map((y) => (y.c || []).sort((a, b) => b.sure - a.sure || b.A - a.A).filter((q, i) => q.sure || i < 3)), loose]) for (const q of c) { if (q.o.w < 4.5 || q.o.d < 3) continue; drop.add(q.i); temples.push([dm(q.o.x), dm(q.o.z), dm(q.o.w), dm(q.o.d), Math.round(q.o.a * 1000), dm(Math.min(q.h, 16)), q.name]) }
  for (let i = out.length - 1; i >= 0; i--) if (drop.has(i)) out.splice(i, 1)
  for (const q of stupas) chedis.push([dm(q.x), dm(q.z), dm(q.side), dm(q.sat || 0), Math.round(q.a * 1000), q.name, q.ruin ? 1 : 0]) }
// Контуры этих двух домов стоят на проезжей части: модели в src/ отодвинуты от неё, контуры — вместе с ними
for (const [n, x, z] of [['vladimir', -24, -15], ['deaf', 15, -3]]) for (const m of marks) if (m[0] === n) m[2] = m[2].map((v, i) => v + (i % 2 ? z : x))
// Ограждение ворот Тха Пхэ заходило на край проезжей части на 20 см: общая точка трёх улиц сдвинута на запад
for (const r of roads) for (let i = 0; i < r[4].length; i += 2) if (r[4][i] === 6485 && r[4][i + 1] === 580) r[4][i] = 6480
// Вихарн не стоит на улице: поджимаем его стены. Дорожка, которая на карте входит в храм или в модель, кончается у стены
{ const CS = 20, near = new Map(), put = (k, v) => (near.get(k) || near.set(k, []).get(k)).push(v); for (const [k, w0, kind, , p, , , y, ws] of roads) if (k <= 5 && kind !== 5 && !y) for (let i = 0; i + 3 < p.length; i += 2) { const q = [p[i] / 10, p[i + 1] / 10, p[i + 2] / 10, p[i + 3] / 10, wide(w0, ws) / 20 + 0.4]; for (let a = Math.floor((Math.min(q[0], q[2]) - 8) / CS); a <= Math.floor((Math.max(q[0], q[2]) + 8) / CS); a++) for (let b = Math.floor((Math.min(q[1], q[3]) - 8) / CS); b <= Math.floor((Math.max(q[1], q[3]) + 8) / CS); b++) put(a + ':' + b, q) }
  const lane = (x, z) => (near.get(Math.floor(x / CS) + ':' + Math.floor(z / CS)) || []).some(([ax, az, bx, bz, h]) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - ax - dx * t, z - az - dz * t) < h }), quad = ([x, z, w, d, a]) => { const c = Math.cos(a / 1000), s = Math.sin(a / 1000); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [(x + (i * w * c - j * d * s) / 2) / 10, (z + (i * w * s + j * d * c) / 2) / 10]) }; let moved = 0, ended = 0
  // Вместе со ступенями (2,7 м), цоколем (0,9 м) и крыльцом, которое у больших вихарнов выдаётся на восток на десятую часть длины (src/temples.js)
  for (const t of temples) { let a = t[4] / 1000; if (Math.cos(a) < 0) a += Math.PI; const c = Math.cos(a), s = Math.sin(a), L = t[2] / 10, D = t[3] / 10, big = L > 22, at = (x, z) => [t[0] / 10 + x * c - z * s, t[1] / 10 + x * s + z * c], b = -L / 2 - 0.9, st = D >= 7 ? 2.7 : 0, f = (big ? L * 0.6 : L / 2) + 0.9 + st, d = D / 2 + 0.9
    const r = [at(b, -d), at(f, -d), at(f, d), at(b, d)], q = offRoad(r, lane); if (!q || q === r) continue
    const w = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) - 1.8 - st, l = big ? w / 1.1 : w, h = Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]) - 1.8; if (l < 4.5 || h < 3) { console.log('храму тесно у дороги', at(0, 0).map(Math.round), l.toFixed(1), h.toFixed(1)); continue }
    moved++; const mx = (q[0][0] + q[3][0]) / 2 + c * (0.9 + l / 2), mz = (q[0][1] + q[3][1]) / 2 + s * (0.9 + l / 2); t[0] = dm(mx); t[1] = dm(mz); t[2] = Math.floor(l * 10); t[3] = Math.floor(h * 10) }
  // Чеди тоже не заходит на улицу: уменьшаем основание, центр остаётся на месте
  for (const c of chedis) { const s0 = c[2], hits = () => solids({ temples: [], chedis: [c], walls: [] }).slice(0, 1).some(([, r]) => r.some((p, i) => { const q = r[(i + 1) % r.length]; for (let t = 0; t < 1; t += 0.05) if (lane(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)) return true; return false })); while (c[2] > 30 && hits()) c[2] = Math.floor(c[2] * 0.95); if (c[2] !== s0) console.log('чеди поджат у дороги', c[0] / 10, c[1] / 10, s0 / 10, '->', c[2] / 10) }
  const solidR = [...temples.map(quad), ...marks.map((m) => { const r = []; for (let i = 0; i < m[2].length; i += 2) r.push([m[2][i] / 10, m[2][i + 1] / 10]); return r }), ...markSolids({ marks, malls }).filter((q) => q[2] < 2.5).map((q) => q[1]), ...solids({ temples, chedis, walls: [] }).map((q) => q[1])].map((r) => ({ r, a: Math.min(...r.map((p) => p[0])), b: Math.max(...r.map((p) => p[0])), c: Math.min(...r.map((p) => p[1])), d: Math.max(...r.map((p) => p[1])) }))
  roads = roads.flatMap((r) => { if ((r[0] !== 6 && r[0] !== 13) || r[7] || r[2]) return [r]; const p = []; for (let i = 0; i < r[4].length; i += 2) p.push([r[4][i] / 10, r[4][i + 1] / 10]); const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), l = solidR.filter((s) => s.b > Math.min(...xs) && s.a < Math.max(...xs) && s.d > Math.min(...zs) && s.c < Math.max(...zs)); if (!l.length) return [r]
    const runs = [[]]; let hit = false; p.forEach((q, i) => { const o = p[i - 1] || q, m = Math.max(1, Math.ceil(Math.hypot(q[0] - o[0], q[1] - o[1]) / 0.4)); for (let j = i ? 1 : m; j <= m; j++) { const v = [o[0] + ((q[0] - o[0]) * j) / m, o[1] + ((q[1] - o[1]) * j) / m]; if (l.some((s) => inside(v[0], v[1], s.r))) { hit = true; if (runs.at(-1).length) runs.push([]) } else { const c = runs.at(-1); if (j !== m && c.length && c.at(-1).mid) c.pop(); else if (c.length && c.at(-1).mid) c.pop(); if (j !== m) v.mid = true; c.push(v) } } }); if (!hit) return [r]; ended++
    return runs.filter((c) => c.length > 1 && Math.hypot(c[0][0] - c.at(-1)[0], c[0][1] - c.at(-1)[1]) > 1.5).map((c) => { const n = r.slice(); n[4] = c.flatMap((v) => [dm(v[0]), dm(v[1])]); return n }) })
  console.log('храмов отодвинуто от улиц', moved, 'дорожек обрезано у храмов и моделей', ended) }
// Кто фасадом к улице — магазинчик с жильём сверху; кто в глубине — дом под скатной крышей.
const rcell = new Map()
for (const [k, w0, , , p, , , , W] of roads) { if (k > 6) continue; for (let i = 0; i + 3 < p.length; i += 2) { const w = W ? Math.max(W[i / 2], W[i / 2 + 1]) : w0, ax = p[i] / 10, az = p[i + 1] / 10, bx = p[i + 2] / 10, bz = p[i + 3] / 10, l = Math.hypot(bx - ax, bz - az), m = Math.ceil(l / 12); for (let j = 0; j <= m; j++) { const x = ax + ((bx - ax) * j) / m, z = az + ((bz - az) * j) / m, q = Math.floor(x / 30) + ':' + Math.floor(z / 30); (rcell.get(q) || rcell.set(q, []).get(q)).push([ax, az, bx, bz, w / 20, k]) } } }
const seg = (x, z, [ax, az, bx, bz]) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return [Math.hypot(x - ax - dx * t, z - az - dz * t), ax + dx * t, az + dz * t] }
const nearRoad = (x, z) => { let best = [99]; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const s of rcell.get(Math.floor(x / 30) + i + ':' + (Math.floor(z / 30) + j)) || []) { const q = seg(x, z, s); if (q[0] - s[4] < best[0]) best = [q[0] - s[4], q[1], q[2], s[5]] } return best }
const palette = [[236, 228, 208], [224, 214, 196], [240, 236, 226], [214, 196, 160], [206, 180, 150], [198, 208, 200], [232, 214, 178], [204, 160, 128], [190, 200, 206], [238, 222, 196], [216, 206, 200], [176, 188, 170]]
const stat = {}
console.log('комплексов с несколькими корпусами:', estates.filter((e) => e.n > 1).map((e) => `${e.name} ${e.n}`).join(', '))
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
  const tone = b.home ? b.home.id : b.seed
  let wc = (b.home?.grey ? [196, 198, 198] : palette[(hash(tone + 11) * palette.length) | 0]).map((v) => Math.round(v * (0.9 + 0.12 * hash(tone + 12))))
  // Жёлтый многоэтажный дом рядом с 1517 — по фото ns.com/dashboard/4seas
  if (Math.hypot(b.cx + 2157, b.cz + 830) < 5) wc = [240, 203, 112]
  if (b.white) wc = [228, 218, 190]
  stat[roof] = (stat[roof] || 0) + 1; b.mat = roof; b.pitched = pitched
  return [dm(b.h), b.lay + 32 * b.gr, roof + (pitched ? 4 : 0), (rc[0] << 16) | (rc[1] << 8) | rc[2], (wc[0] << 16) | (wc[1] << 8) | wc[2], b.r.flatMap((p) => [dm(p[0]), dm(p[1])])]
})
// ── Вода ──
const water = []
for (const w of load('water')) { const g = wkt(w.g); for (const p of g.polys) { const r = clean(p[0], 0.1); if (Math.abs(area(r)) > 15) water.push([w.class === 'swimming_pool' ? 1 : w.class === 'moat' ? 2 : w.class === 'river' ? 3 : 0, r.flatMap((q) => [dm(q[0]), dm(q[1])]), ...p.slice(1).map((h) => clean(h, 0.1).flatMap((q) => [dm(q[0]), dm(q[1])]))]) } }
const waterRings = water.filter((w) => w[0] !== 1).map((w) => { const r = []; for (let i = 0; i < w[1].length; i += 2) r.push([w[1][i] / 10, w[1][i + 1] / 10]); const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]); return { r, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) } })
const wet = (x, z) => waterRings.some((w) => x > w.x0 && x < w.x1 && z > w.z0 && z < w.z1 && inside(x, z, w.r))
// ── Зелень ──
const greens = []
for (const l of land) if (['park', 'garden', 'grass', 'pitch', 'golf_course', 'green', 'recreation_ground', 'village_green', 'playground', 'farmland', 'orchard', 'cemetery', 'stadium', 'track'].includes(l.class)) for (const p of wkt(l.g).polys) greens.push([['pitch', 'stadium', 'track'].includes(l.class) ? 1 : 0, clean(p[0], 0.3).flatMap((q) => [dm(q[0]), dm(q[1])])])
// Деревья: вершины крон на спутниковой карте высот — настоящее место, рост и ширина.
const trees = [], free = (x, z) => !(airside(x, z) || SITES.some((q) => inside(x, z, q.r)) || grid.has(key(x, z)) || solid(x, z, -1) || wet(x, z) || nearRoad(x, z)[0] < -0.6)
for (const r of canopy.r) {
  const { width: w, height: h, d } = r, kLat = Math.cos((LAT * Math.PI) / 180), taken = new Uint8Array(w * h)
  const m = canopy.fit(r), D = m[2] * m[5] - m[4] * m[3], inv = (i, j) => { const p = i + 0.5 - m[0], q = j + 0.5 - m[1]; return [(p * m[5] - q * m[4]) / D, (q * m[2] - p * m[3]) / D] }
  const order = []; for (let j = 3; j < h - 3; j++) for (let i = 3; i < w - 3; i++) { const v = d[j * w + i]; if (v >= 3 && v < 60) { let top = true; for (let a = -2; a <= 2 && top; a++) for (let b = -2; b <= 2; b++) if (d[(j + a) * w + i + b] > v || (d[(j + a) * w + i + b] === v && (a < 0 || (!a && b < 0)))) { top = false; break } if (top) order.push(j * w + i) } }
  order.sort((a, b) => d[b] - d[a])
  for (const o of order) {
    if (taken[o]) continue
    const i = o % w, j = (o / w) | 0, v = d[o], R = Math.max(1.6, v * 0.3), q = Math.ceil(R / (1.194 * kLat)), [x, z] = inv(i, j)
    if (x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1) continue
    for (let a = -q; a <= q; a++) for (let b = -q; b <= q; b++) if (a * a + b * b <= q * q && i + b >= 0 && i + b < w && j + a >= 0 && j + a < h) taken[(j + a) * w + i + b] = 1
    if (!free(x, z) || !free(dm(x) / 10, dm(z) / 10)) continue
    // Низкое дерево рисуется кустом: крона у самой земли, над дорогой ей не нависнуть
    if (dm(v) < 34 && nearRoad(x, z)[0] < 1.5) continue
    trees.push(dm(x), dm(z), dm(v))
  }
}
const osmTrees = []; for (const l of load('land')) if (l.class === 'tree') { const m = l.g.match(/POINT \(([\d.]+) ([\d.]+)/); if (m) osmTrees.push(dm(X(+m[1])), dm(Z(+m[2]))) } else if (l.class === 'tree_row') { const p = wkt(l.g).rings[0]; for (let i = 0; i + 1 < p.length; i++) { const L2 = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); for (let s = 0; s < L2; s += 8) osmTrees.push(dm(p[i][0] + ((p[i + 1][0] - p[i][0]) * s) / L2), dm(p[i][1] + ((p[i + 1][1] - p[i][1]) * s) / L2)) } }
{ const c = new Set(); for (let i = 0; i < trees.length; i += 3) c.add(Math.round(trees[i] / 60) + ':' + Math.round(trees[i + 1] / 60)); for (let i = 0; i < osmTrees.length; i += 2) if (!c.has(Math.round(osmTrees[i] / 60) + ':' + Math.round(osmTrees[i + 1] / 60)) && free(osmTrees[i] / 10, osmTrees[i + 1] / 10)) trees.push(osmTrees[i], osmTrees[i + 1], 60 + (hash(i) * 50) | 0) }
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
const furn = { traffic_signals: [], street_lamp: [], stops: [], fountains: [] }
for (const e of OSM) if (e.lat) { const x = X(e.lon), z = Z(e.lat); if (x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1) continue; if (e.tags.highway === 'bus_stop') furn.stops.push(dm(x), dm(z), e.tags.shelter === 'yes' ? 1 : 0); if (e.tags.amenity === 'fountain') furn.fountains.push(dm(x), dm(z), 20) }
for (const e of OSM) if (e.tags.amenity === 'fountain' && e.geometry) { const r = xy(e.geometry), [x, z] = centre(r); if (inBox(r)) furn.fountains.push(dm(x), dm(z), dm(Math.max(1, Math.min(8, Math.sqrt(Math.abs(area(r)) / Math.PI))))) }
for (const f of load('infrastructure')) if (furn[f.class]) { const m = f.g.match(/POINT \(([\d.]+) ([\d.]+)/); const c = m ? [X(+m[1]), Z(+m[2])] : wkt(f.g).polys[0] ? centre(wkt(f.g).polys[0][0]) : null; if (c && (f.class !== 'traffic_signals' || (c[0] >= BOX.x0 && c[0] <= BOX.x1 && c[1] >= BOX.z0 && c[1] <= BOX.z1))) furn[f.class].push(dm(c[0]), dm(c[1])) }
{ const seen = new Set(), l = []; for (const e of OSM) if (e.tags.highway === 'street_lamp' && e.lat) furn.street_lamp.push(dm(X(e.lon)), dm(Z(e.lat))); for (let i = 0; i < furn.street_lamp.length; i += 2) { const [x, z] = furn.street_lamp.slice(i, i + 2), k = Math.round(x / 12) + ':' + Math.round(z / 12); if (!seen.has(k)) (seen.add(k), l.push(x, z)) } furn.street_lamp = l }
furn.sprays = FOUNTAINS.flatMap(([x, z, k]) => [dm(x), dm(z), k]) // фонтаны во рву с уличных снимков
// ── Вывески: настоящее заведение -> ближайшая стена, которая смотрит на улицу ──
const bcell = new Map(); out.forEach((b, i) => { const q = Math.floor(b.cx / 25) + ':' + Math.floor(b.cz / 25); (bcell.get(q) || bcell.set(q, []).get(q)).push(i) })
const signs = [], SEVEN = /^(7[\s/-]*(eleven|11)|เซเว่น)/i, isSeven = (p) => SEVEN.test(p.nm || ''), spot = (p) => { const m = p.g.match(/POINT \(([\d.]+) ([\d.]+)/); return m && [X(+m[1]), Z(+m[2])] }
// Ближайшая стена, которая смотрит на улицу
const wall = (x, z) => {
  let best = null
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const k of bcell.get(Math.floor(x / 25) + i + ':' + (Math.floor(z / 25) + j)) || []) { const r = out[k].r; for (let e = 0; e < r.length; e++) { const a = r[e], b = r[(e + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 2.6) continue; const [d] = seg(x, z, [...a, ...b]); if (d > 14) continue; const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, nr = nearRoad(mx, mz); const nx = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; const facing = nr[1] !== undefined ? (nr[1] - mx) * nx + (nr[2] - mz) * nz : -1; if (facing <= 0) continue; const score = d + nr[0] * 0.8; if (!best || score < best.s) best = { s: score, a, b, l, nx, nz, k } } }
  return best && best.s <= 26 ? best : null
}
// 7-Eleven: в Overture не все, недостающие берём из OSM. Две записи об одном магазине (ближе 25 м) — одна вывеска; место, где вывеску повесить некуда, соседей не вытесняет
const stores = load('place'), own7 = [], twin = new Set(); for (const p of stores.filter((p) => isSeven(p) && p.confidence >= 0.6 && p.nm.length <= 34).sort((a, b) => (b.cat === 'convenience_store') - (a.cat === 'convenience_store'))) { const q = spot(p); if (!q || !wall(...q)) continue; own7.some((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < 25) ? twin.add(p) : own7.push(q) }
const more7 = OSM.filter((e) => e.tags.shop === 'convenience' && [e.tags.name, e.tags['name:en'], e.tags.brand].some((n) => SEVEN.test(n || ''))).map((e) => (e.geometry ? [e.geometry.reduce((s, q) => s + q.lon, 0) / e.geometry.length, e.geometry.reduce((s, q) => s + q.lat, 0) / e.geometry.length] : [e.lon, e.lat])).filter(([lon, lat]) => { const x = X(lon), z = Z(lat); if (x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1 || own7.some((o) => Math.hypot(o[0] - x, o[1] - z) < 40) || !wall(x, z)) return false; own7.push([x, z]); return true })
for (const p of [...stores.filter((p) => !twin.has(p)), ...more7.map(([lon, lat]) => ({ nm: '7-Eleven', cat: 'convenience_store', confidence: 1, g: `POINT (${lon} ${lat})` }))]) {
  if (!p.nm || p.confidence < 0.6 || p.nm.length > 34) continue
  const m = p.g.match(/POINT \(([\d.]+) ([\d.]+)/); if (!m) continue
  const x = X(+m[1]), z = Z(+m[2]), best = wall(x, z)
  // Дом Deaf Shop собран по фото вместе с вывеской: доску не вешаем, в поиске место остаётся
  if (p.nm === 'Deaf Shop') { signs.push([p.nm, dm(202), dm(694.7), -134, 60, p.cat || '']); continue }
  // 4Seas тоже собран по фото: место в поиске — у зелёной маркизы над входом
  if (p.nm === '4seas Nimman') { signs.push([p.nm, dm(-2187), dm(-822.2), -172, 60, p.cat || '']); continue }
  if (!best) continue
  const t = Math.max(1.6 / best.l, Math.min(1 - 1.6 / best.l, ((x - best.a[0]) * (best.b[0] - best.a[0]) + (z - best.a[1]) * (best.b[1] - best.a[1])) / best.l ** 2))
  // Вместе с шириной храним высоту свеса крыши: вывеска не должна протыкать скат
  const own = out[best.k], tilt = own.mat === 2 ? 0.32 : 0.66, eave = Math.min(100, own.pitched ? Math.max(2.5, own.h - own.o.d * 0.5 * tilt * 0.6) - 0.3 * tilt : own.h)
  signs.push([p.nm, dm(best.a[0] + (best.b[0] - best.a[0]) * t), dm(best.a[1] + (best.b[1] - best.a[1]) * t), Math.round(Math.atan2(best.nx, best.nz) * 100), Math.min(60, dm(best.l * 0.8)) + (dm(eave) << 6), p.cat || ''])
}
// ── Высокие вывески у дороги (src/totems.js) ── [вид, x, z, направление, есть ли на снимке, свес крыши у 7-Eleven]
furn.totems = signs.filter((s) => SEVEN.test(s[0])).map((s) => [0, s[1] / 10, s[2] / 10, s[3] / 100, (s[4] >> 6) / 10])
{ const done = []; for (const [x, z, c] of [...fuels].sort((a, b) => !!b[2] - !!a[2])) { if (x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1 || done.some((q) => Math.hypot(q[0] - x, q[1] - z) < 40)) continue; done.push([x, z]); furn.totems.push([c ? BRAND.findIndex((b) => b[1] === c) + 2 : 1, +x.toFixed(1), +z.toFixed(1), 0]) } }
for (const e of OSM) if (e.tags.advertising === 'billboard') { if (e.lat) { furn.totems.push([21, +X(e.lon).toFixed(1), +Z(e.lat).toFixed(1), 0]); continue } const [a, b] = [xy(e.geometry)[0], xy(e.geometry).at(-1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.floor(l / 12.3)), yaw = Math.atan2(b[1] - a[1], a[0] - b[0]); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; furn.totems.push([20, +(a[0] + (b[0] - a[0]) * t).toFixed(1), +(a[1] + (b[1] - a[1]) * t).toFixed(1), +yaw.toFixed(3)]) } }
furn.totems = furn.totems.map(([k, x, z, yaw, eave]) => [k, x, z, yaw, onPhoto(x, z), ...(eave ? [eave] : [])]); // 1 — высокая вывеска есть на уличном снимке, −1 — её там нет
console.log('7-Eleven: вывесок', furn.totems.filter((t) => !t[0]).length, 'из', own7.length, 'мест; заправок', furn.totems.filter((t) => t[0] && t[0] < 20).length)
// ── Поиск ──
const seen = new Set(), places = []
// В Викиданных точка Первой церкви стоит на реке; дом на карте — на восточном берегу
for (const w of wats) if (w.en === 'First Church of Chiang Mai') { w.x = 1938; w.z = 136 }
// Точка аэропорта в Викиданных — посреди полосы; карточку ставим у терминала
for (const w of wats) if (w.en === 'Chiang Mai International Airport') { w.x = -1990; w.z = 2110 }
for (const w of wats) { if (seen.has(w.en) || /^Q\d+$/.test(w.en)) continue; seen.add(w.en); places.push([w.en, w.th && w.th !== w.en ? w.th : '', dm(w.x), dm(w.z), w.wiki ? 2 : /^wat /i.test(w.en) ? 1 : 0, w.w?.some(Boolean) ? w.w : 0, w.ru]) }
// ── Земля: снимок Sentinel-2, 10 м, плавно растянутый ──
if (sat[0].r.length) {
  const V = 1536, G = Math.round((V * (BOX.z1 - BOX.z0)) / (BOX.x1 - BOX.x0)), buf = Buffer.alloc(G * V * 3)
  // Доля застройки вокруг: точка снимка — 10 м, во дворах она смешивает крыши с кронами и выходит зеленоватой. Газона там нет — бетон и утоптанная земля
  const px = (BOX.x1 - BOX.x0) / V, pz = (BOX.z1 - BOX.z0) / G, sum = new Float64Array((V + 1) * (G + 1)), Q = 5; for (let j = 0; j < G; j++) for (let i = 0, s = 0; i < V; i++) { s += grid.has(key(BOX.x0 + (i + 0.5) * px, BOX.z0 + (j + 0.5) * pz)) ? 1 : 0; sum[(j + 1) * (V + 1) + i + 1] = sum[j * (V + 1) + i + 1] + s }
  const dense = (i, j) => { const a = Math.max(0, i - Q), b = Math.min(V, i + Q + 1), c = Math.max(0, j - Q), d = Math.min(G, j + Q + 1); return (sum[d * (V + 1) + b] - sum[c * (V + 1) + b] - sum[d * (V + 1) + a] + sum[c * (V + 1) + a]) / ((b - a) * (d - c)) }
  for (let j = 0; j < G; j++) for (let i = 0; i < V; i++) { let c = colorAt(BOX.x0 + (i + 0.5) * px, BOX.z0 + (j + 0.5) * pz); { const m = (c[0] + c[1] + c[2]) / 3, lush = (c[1] - (c[0] + c[2]) / 2) / (m || 1), t = Math.max(0, Math.min(1, (dense(i, j) - 0.12) / 0.16)) * (1 - Math.max(0, Math.min(1, (lush - 0.2) / 0.15))); c = c.map((v, k) => v * (1 - t) + m * [1.09, 0.985, 0.9][k] * t) } for (let k = 0; k < 3; k++) buf[(j * V + i) * 3 + k] = Math.max(0, Math.min(255, c[k] || 0)) }
  await sharp(buf, { raw: { width: V, height: G, channels: 3 } }).blur(1.6).jpeg({ quality: 94, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile('web/ground.jpg')
}
// ── Рельеф: Дойсутхеп и хребет на горизонте ──
const dem = []
{
  const z = 12, N = 2 ** z, tiles = new Map(); for (const f of fs.readdirSync('raw/dem')) { const [, x, y] = f.match(/\d+_(\d+)_(\d+)/); try { tiles.set(x + ':' + y, await sharp('raw/dem/' + f).removeAlpha().raw().toBuffer()) } catch { console.log('битый тайл', f) } }
  const el = (lon, lat) => { const fx = ((lon + 180) / 360) * N, fy = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * N, t = tiles.get(Math.floor(fx) + ':' + Math.floor(fy)); if (!t) return null; const i = (Math.floor((fy % 1) * 256) * 256 + Math.floor((fx % 1) * 256)) * 3; return t[i] * 256 + t[i + 1] + t[i + 2] / 256 - 32768 }
  const nx = 150, nz = 150, a = [98.79, 18.7], b = [99.05, 18.905], g = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const e = el(a[0] + ((b[0] - a[0]) * i) / nx, b[1] + ((a[1] - b[1]) * j) / nz); g.push(e === null ? 0 : Math.round(e - 312)) }
  dem.push(nx, nz, Math.round(X(a[0])), Math.round(Z(b[1])), Math.round(X(b[0])), Math.round(Z(a[1])), g)
}
// Деревья не растут в бассейне, на корте и сквозь навес
const bare = [...pools, ...lots.filter((l) => l[0] >= 3).map((l) => { const r = []; for (let i = 0; i < l[1].length; i += 2) r.push([l[1][i] / 10, l[1][i + 1] / 10]); return r })].map((r) => ({ r, x0: Math.min(...r.map((p) => p[0])), x1: Math.max(...r.map((p) => p[0])), z0: Math.min(...r.map((p) => p[1])), z1: Math.max(...r.map((p) => p[1])) })); let felled = 0
{ let n = 0; for (let i = 0; i < trees.length; i += 3) { const x = trees[i] / 10, z = trees[i + 1] / 10; if (bare.some((b) => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && inside(x, z, b.r))) { felled++; continue } trees[n++] = trees[i]; trees[n++] = trees[i + 1]; trees[n++] = trees[i + 2] } trees.length = n }
// ── Пустыри ── (tools/empty.mjs): земля, про которую карта молчит
{ const big = new Map(); for (const b of out) if (b.A > 700 || (b.fl >= 4 && b.A > 250)) for (const [x, z] of b.r.concat([[b.cx, b.cz]])) { const k = Math.floor(x / 45) + ':' + Math.floor(z / 45); (big.get(k) || big.set(k, []).get(k)).push([x, z]) }
  const nearBig = (x, z) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const p of big.get(Math.floor(x / 45) + i + ':' + (Math.floor(z / 45) + j)) || []) if (Math.hypot(p[0] - x, p[1] - z) < 45) return true; return false }
  const wild = land.filter((l) => ['golf_course', 'pitch', 'stadium', 'track', 'farmland', 'orchard', 'cemetery', 'playground'].includes(l.class)).flatMap((l) => wkt(l.g).polys.map((p) => bbox(p[0]))), dir = (x, z) => { const q = nearRoad(x, z); return q[0] < 35 && q[1] !== undefined ? { a: Math.atan2(q[2] - z, q[1] - x) + Math.PI / 2 } : null }, quadR = ([x, z, w, d, a]) => { const c = Math.cos(a / 1000), s = Math.sin(a / 1000); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [(x + (i * w * c - j * d * s) / 2) / 10, (z + (i * w * s + j * d * c) / 2) / 10]) }
  const busy = [...pools, ...lots.map((l) => pts(l[1]))].map((r) => bbox(r)), inB2 = (x, z) => busy.some((b) => inB(b, x, z) && inside(x, z, b.r))
  const E = emptyLand({ BOX, hash, inside, trees, colorAt,
    clear: (x, z) => free(x, z) && nearRoad(x, z)[0] > 0.3 && !pools.some((p) => Math.hypot(p[0][0] - x, p[0][1] - z) < 60 && inside(x, z, p)),
    room: (x, z, h) => { const r = 0.4 + h * 0.3; for (const [u, v] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) if (!free(x + u, z + v)) return false; return nearRoad(x, z)[0] > 0.4 + h * 0.5 && !inB2(x, z) },
    big: (x, z) => (nearBig(x, z) ? dir(x, z) : null),
    solids: [...out.map((b) => [b.r, 2]), ...temples.map((t) => [quadR(t), 4]), ...chedis.map((c) => [quadR([c[0], c[1], c[2], c[2], c[4]]), 3]), ...water.map((w) => [pts(w[1]), 1]), ...lots.map((l) => [pts(l[1]), 1]), ...[...marks, ...malls].map((m) => [pts(m[2]), 3]), ...[...yards, ...plazas].map((y) => [y.r, 0])],
    lines: [...roads.map((r) => [pts(r[4]), wide(r[1], r[8]) / 20 + 1.5]), ...walls.map((w) => [pts(w[1]), 4]), ...fences.map((f) => [pts(f[1]), 0.8])],
    skip: (x, z) => air.on(x, z) || airside(x, z) || SITES.some((s) => inside(x, z, s.r)) || wild.some((b) => inB(b, x, z) && inside(x, z, b.r)) })
  for (const r of E.lots) lots.push([0, flatDm(r), 1])
  for (let i = 0; i < E.bushes.length; i += 3) trees.push(dm(E.bushes[i]), dm(E.bushes[i + 1]), dm(E.bushes[i + 2]))
  const head = Buffer.alloc(16); [E.W, E.H, Math.round(BOX.x0 * 10), Math.round(BOX.z0 * 10)].forEach((v, i) => head.writeInt32LE(v, i * 4)); fs.writeFileSync('web/land.bin', zlib.gzipSync(Buffer.concat([head, Buffer.from(E.grid)]), { level: 9 }))
  console.log('пустыри: занято, трава, земля, твёрдое, га', E.ha.join(' '), '| стоянок', E.lots.length, '| кустов', E.bushes.length / 3, '| самолётов принято за дома', parked, '| land.bin КБ', Math.round(fs.statSync('web/land.bin').size / 1024)) }
for (const q of MARKS) if (!q[3]) console.log('нет дома для модели', q[0], q[1], q[2])
// Забор аэродрома: звенья по 3 м, где они не ложатся на дорогу, тропу, дом или воду
air.fence = []; { const S = 20, g = new Map(); for (const [, w0, kind, , p, , , , ws] of roads) if (kind === 0 || kind === 1) for (let i = 0; i + 3 < p.length; i += 2) { const s = [[p[i] / 10, p[i + 1] / 10], [p[i + 2] / 10, p[i + 3] / 10], wide(w0, ws) / 20 + 0.5]; for (let a = Math.floor((Math.min(s[0][0], s[1][0]) - 8) / S); a <= Math.floor((Math.max(s[0][0], s[1][0]) + 8) / S); a++) for (let b = Math.floor((Math.min(s[0][1], s[1][1]) - 8) / S); b <= Math.floor((Math.max(s[0][1], s[1][1]) + 8) / S); b++) { const k = a + ':' + b; (g.get(k) || g.set(k, []).get(k)).push(s) } }
  const bad = (x, z) => x < BOX.x0 || x > BOX.x1 || z < BOX.z0 || z > BOX.z1 || solid(x, z, 0) || wet(x, z) || (g.get(Math.floor(x / S) + ':' + Math.floor(z / S)) || []).some((s) => toSeg(x, z, s[0], s[1]) < s[2]), ring = pts(air.ring); let left = 0, skipped = 0
  for (let i = 1; i < ring.length; i++) { const [p, q] = [ring[i - 1], ring[i]], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; let s = left; for (; s < l; s += 3) { const x = p[0] + u[0] * s, z = p[1] + u[1] * s; let ok = true; for (let t = 0; t <= 3 && ok; t += 0.25) ok = !bad(x + u[0] * t, z + u[1] * t); ok ? air.fence.push(dm(x), dm(z), Math.round(Math.atan2(u[0], u[1]) * 1000)) : skipped++ } left = s - l }
  console.log('забор аэродрома: звеньев', air.fence.length / 3, 'пропущено у дорог и домов', skipped) }
const { on: _on, ...airOut } = air, city = { air: airOut, lots, malls, marks, box: [BOX.x0, BOX.z0, BOX.x1, BOX.z1].map(Math.round), buildings, temples, chedis, roads, names, water, greens, trees, walls, fences, sights, furn, signs, places, dem, yards: [...yards, ...plazas].map((y) => clean(y.r, 0.3).flatMap((q) => [dm(q[0]), dm(q[1])])) }
const z = zlib.gzipSync(JSON.stringify(city), { level: 9 }); fs.writeFileSync('web/city.bin', z)
console.log('bake:', await bakeAll(city))
console.log(report)
console.log({ площадки: lots.reduce((s, l) => ((s[l[0]] = (s[l[0]] || 0) + 1), s), {}), остановки: furn.stops.length / 3, 'убрано домов из бассейнов': drowned, 'убрано деревьев с кортов и из бассейнов': felled, домов: buildings.length, 'высота со спутника': measured, 'высота с карты': tagged, 'высота на глаз': guessed, 'фонарей с карты': furn.street_lamp.length / 2, крыши: stat, храмов: temples.length, чеди: chedis.length, территорий: yards.length, улиц: roads.length, воды: water.length, 'в одну сторону': roads.filter((r) => r[5]).length, деревьев: trees.length / 3, вывесок: signs.length, стен: walls.length, мест: places.length, MB: (z.length / 1e6).toFixed(2) })
