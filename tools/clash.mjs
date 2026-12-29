// У улиц проверяется вся ширина полотна, у подъездов и парковочных дорожек — ось.
// Что стоит на проезжей части: дома, храмы, торговые центры и модели, собранные вручную. node tools/clash.mjs
import fs from 'node:fs'
import zlib from 'node:zlib'
import { markSolids } from '../src/landmarks.js'
import { solids } from '../src/temples.js'
const c = JSON.parse(zlib.gunzipSync(fs.readFileSync(process.argv[2] || 'web/city.bin')))
const ins = (x, z, p) => { let s = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < ((p[j][0] - p[i][0]) * (z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) s = !s; return s }
const P = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i] / 10, a[i + 1] / 10]); return r }
const box = ([x, z, w, d, a]) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x / 10 + (i * w * Math.cos(a / 1000) - j * d * Math.sin(a / 1000)) / 20, z / 10 + (i * w * Math.sin(a / 1000) + j * d * Math.cos(a / 1000)) / 20])
const all = [...c.buildings.map((b, i) => ['дом ' + i, P(b[5])]), ...c.temples.map((t) => ['храм ' + (t[6] || ''), box(t)]), ...c.marks.map((m) => ['модель ' + m[0], P(m[2])]), ...c.malls.map((m) => ['центр ' + m[0], P(m[2])]), ...c.chedis.map((q) => ['чеди ' + q[5], [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [q[0] / 10 + (Math.cos(i * 0.785) * q[2]) / 20, q[1] / 10 + (Math.sin(i * 0.785) * q[2]) / 20])]),
  // Контур на карте и сама модель не совпадают: смотрим и стены моделей, ниже которых машина не проходит
  ...markSolids(c).filter((q) => q[2] < 2.5).map((q, i) => ['стена модели ' + i, q[1]]), ...solids({ ...c, walls: [] }).map((q, i) => ['стена храма ' + i, q[1]])]
const C = 40, g = new Map(); for (const o of all) { const xs = o[1].map((p) => p[0]), zs = o[1].map((p) => p[1]); for (let i = Math.floor(Math.min(...xs) / C); i <= Math.floor(Math.max(...xs) / C); i++) for (let j = Math.floor(Math.min(...zs) / C); j <= Math.floor(Math.max(...zs) / C); j++) { const k = i + ':' + j; (g.get(k) || g.set(k, []).get(k)).push(o) } }
const bad = new Map(); let n = 0
for (const [k, w, kind, , a] of c.roads) { if (k > 6 || kind === 5 || kind === 3) continue; const p = P(a), h = Math.max(0, w / 20 - 0.3), E = k > 5 ? [0] : [-h, -h / 2, 0, h / 2, h]; for (let i = 1; i < p.length; i++) { const [ax, az] = p[i - 1], dx = p[i][0] - ax, dz = p[i][1] - az, L = Math.hypot(dx, dz) || 1; for (let s = 0.5; s < L; s++) for (const e of E) { const x = ax + (dx * s - dz * e) / L, z = az + (dz * s + dx * e) / L; n++; for (const o of g.get(Math.floor(x / C) + ':' + Math.floor(z / C)) || []) if (ins(x, z, o[1])) { const q = bad.get(o[0] + (o[0].startsWith('храм') ? o[1][0].map(Math.round) : '')) || bad.set(o[0] + (o[0].startsWith('храм') ? o[1][0].map(Math.round) : ''), { n: 0, k, at: [Math.round(x), Math.round(z)] }).get(o[0] + (o[0].startsWith('храм') ? o[1][0].map(Math.round) : '')); q.n++; q.k = Math.min(q.k, k) } } } }
for (const [o, q] of bad) if (q.k > 5 && q.n < 2) bad.delete(o) // конец подъезда у самой стены
console.log(bad.size ? 'НЕТ' : 'ДА ', `на проезжей части ничего не стоит (точек ${n})` + [...bad].sort((a, b) => b[1].n - a[1].n).slice(0, 40).map(([o, q]) => `\n   ${o}: ${q.n} точек, дорога вида ${q.k}, ${q.at}`).join('')); if (bad.size) process.exitCode = 1
