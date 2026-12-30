// Дома и дороги приходят из разных источников: ось улицы из OpenStreetMap, ширина — по числу полос, контур дома — со спутника.
// Промах контура на метр-два ставит стену на проезжую часть. Здесь контуры подрезаются по краю полотна (GEOS внутри DuckDB).
import { DuckDBInstance } from '@duckdb/node-api'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
// Запас от края полотна до стены: у больших улиц место под тротуар, у переулков — под обочину
const TURN = 3.1
const GAP = (k) => (k <= 3 ? 1.2 : k <= 5 ? 0.5 : 0.2)
const P = (l) => l.map((p) => p[0].toFixed(3) + ' ' + p[1].toFixed(3)).join(','), line = (d) => { const r = []; for (let i = 0; i < d.length; i += 2) r.push([d[i] / 10, d[i + 1] / 10]); return r }
const closed = (r) => (r[0][0] === r.at(-1)[0] && r[0][1] === r.at(-1)[1] ? r : [...r, r[0]])
const rings = (g) => { const o = [], polys = []; for (const m of g.matchAll(/(\(*)\(([^()]+)\)(\)*)/g)) { o.push(m[2].split(',').map((s) => s.trim().split(/\s+/).map(Number))); if (m[3]) polys.push(o.splice(0)) } if (o.length) polys.push(o); return polys }

// houses: [{ polys: [[внешний, ...дворы], …], keep }], roads: как в city.roads. Возвращает новые polys для задетых домов
export async function clear(houses, roads) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cm3d-clear-')), H = path.join(dir, 'h.json'), R = path.join(dir, 'r.json')
  try {
    fs.writeFileSync(H, JSON.stringify(houses.flatMap((h, i) => (h.keep ? [] : h.polys.map((p, j) => ({ i, j, g: `POLYGON(${p.map((r) => `(${P(closed(r))})`).join(',')})` }))))))
    // Тоннель под домом дому не мешает; пешеходные дорожки могут идти и под навесом
    fs.writeFileSync(R, JSON.stringify(roads.filter((r) => (r[0] <= 6 || r[0] === 13) && r[2] !== 5 && r[4].length > 3).flatMap((r, i) => { const row = (l, w) => ({ i, k: r[0], d: w + GAP(r[0]), w, g: `LINESTRING(${P(l)})` }), l = line(r[4]), o = [row(l, r[8] ? Math.min(r[1], ...r[8]) / 20 : r[1] / 20)]; if (r[8]) for (let j = 1; j < l.length; j++) { const w = Math.max(r[8][j], r[8][j - 1]) / 20; if (Math.hypot(l[j][0] - l[j - 1][0], l[j][1] - l[j - 1][1]) > 0.3) o.push(row([l[j - 1], l[j]], w)) } return o })))
    const db = await (await DuckDBInstance.create()).connect(); await db.run('load spatial; set threads=4')
    await db.run(`create table h as select i, j, ST_MakeValid(ST_GeomFromText(g)) g from read_json('${H}', maximum_object_size=100000000); create table r as select i, k, d, w, ST_GeomFromText(g) g from read_json('${R}', maximum_object_size=100000000)`)
    // Въезд, который на карте уходит внутрь дома, — это въезд в гараж: дом цел, дорожка кончается у стены
    // На перекрёстке и на изломе улицы машина срезает угол: отступаем там чуть дальше
    const node = new Map(); for (const r of roads) if (r[0] <= 5 && r[2] !== 5) { const p = line(r[4]), d = r[1] / 20 + GAP(r[0]); p.forEach((q, i) => { const k = r[4][i * 2] + ',' + r[4][i * 2 + 1], o = node.get(k) || node.set(k, { q, d: 0, n: 0 }).get(k), a = p[i - 1], b = p[i + 1], c = a && b ? ((q[0] - a[0]) * (b[0] - q[0]) + (q[1] - a[1]) * (b[1] - q[1])) / (Math.hypot(q[0] - a[0], q[1] - a[1]) * Math.hypot(b[0] - q[0], b[1] - q[1]) || 1) : 0
      // Плавный изгиб (от 7°) тоже изгиб: длинная машина заносит корму, но меньше, чем на углу
      o.d = Math.max(o.d, d + (c < 0.97 ? 1.4 : 0.7)); o.n += a && b ? (c < 0.992 ? 2 : 0) : 1 }) }
    // Тупик: машина разворачивается за 3,1 м до конца (TURN в src/life.js), вокруг этой точки должен пройти корпус пикапа
    const ends0 = []; for (const r of roads) if (r[0] <= 5 && r[2] !== 5) { const p = line(r[4]); for (const l of [p, [...p].reverse()]) if (node.get(Math.round(l[0][0] * 10) + ',' + Math.round(l[0][1] * 10))?.n === 1) { let s = TURN, i = 1; while (i < l.length - 1 && Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]) < s) { s -= Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); i++ } const L = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]) || 1, k = Math.min(1, s / L); ends0.push({ x: l[i - 1][0] + (l[i][0] - l[i - 1][0]) * k, z: l[i - 1][1] + (l[i][1] - l[i - 1][1]) * k, d: 3 + r[1] / 50 }) } }
    fs.writeFileSync(R + 'k', JSON.stringify([...[...node.values()].filter((o) => o.n > 1).map((o) => ({ x: o.q[0], z: o.q[1], d: o.d })), ...ends0]))
    await db.run(`create table knot as select ST_Buffer(ST_Point(x, z), d, 4) b from read_json('${R}k', format='array')`)
    await db.run(`create table inn as select r.i, ST_Union_Agg(h.g) g from r join h on ST_Intersects(r.g, h.g) where r.k in (6, 13) group by r.i`)
    await db.run(`create table cutr as select r.i, r.k, r.d, r.w, ST_Difference(r.g, inn.g) g from r join inn using (i) where ST_Length(ST_Intersection(r.g, inn.g)) > 1`)
    await db.run(`create table band as select ST_Buffer(g, d, 3, 'CAP_FLAT', 'JOIN_MITRE', 2.0) b from r where i not in (select i from cutr) and ST_Length(g) > 0.3 union all select ST_Buffer(g, d, 3, 'CAP_FLAT', 'JOIN_MITRE', 2.0) from cutr where not ST_IsEmpty(g) union all select b from knot`)
    const all = async (q) => (await (await db.runAndReadAll(q)).getRowObjectsJson())
    const hit = await all(`select h.i::int i, h.j::int j, ST_Area(any_value(h.g))::double a, ST_AsText(ST_SimplifyPreserveTopology(ST_Difference(any_value(h.g), ST_Union_Agg(band.b)), 0.12)) t from h join band on ST_Intersects(h.g, band.b) group by h.i, h.j`)
    const ends = await all(`select i::int i, ST_AsText(g) t from cutr`)
    const out = new Map(), stat = { задето: hit.length, срезано_м2: 0, убрано: 0 }, A = (r) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return Math.abs(s / 2) }
    for (const q of hit) {
      // Обрезки уже трёх метров домом не считаем
      const left = rings(q.t).filter((p) => { const a = A(p[0]), l = p[0].reduce((s, v, i) => s + (i ? Math.hypot(v[0] - p[0][i - 1][0], v[1] - p[0][i - 1][1]) : 0), 0); return a > Math.min(14, q.a * 0.7) && (4 * a) / l > 2.6 })
      stat.срезано_м2 += q.a - left.reduce((s, p) => s + A(p[0]) - p.slice(1).reduce((n, h) => n + A(h), 0), 0); if (!left.length) stat.убрано++
      ;(out.get(q.i) || out.set(q.i, new Map()).get(q.i)).set(q.j, left)
    }
    stat.срезано_м2 = Math.round(stat.срезано_м2)
    const src = roads.filter((r) => (r[0] <= 6 || r[0] === 13) && r[2] !== 5 && r[4].length > 3), short = new Map(); for (const e of ends) short.set(src[e.i][0] + ':' + src[e.i][4].join(), [...e.t.matchAll(/\(([^()]+)\)/g)].map((m) => m[1].split(',').map((s) => s.trim().split(/\s+/).map(Number))).filter((l) => l.length > 1 && l.reduce((s, v, i) => s + (i ? Math.hypot(v[0] - l[i - 1][0], v[1] - l[i - 1][1]) : 0), 0) > 1.5))
    stat['въездов обрезано у стены'] = short.size
    return { out, short, stat }
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
}
