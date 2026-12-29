// Данные экскурсий без браузера: node tools/walks-check.mjs
import fs from 'node:fs'
import zlib from 'node:zlib'
import { WALKS } from '../src/walks-list.js'
const J = (f) => JSON.parse(fs.readFileSync(f)), W = J('web/walks.json'), S = J('web/stories.json'), F = J('web/facts.json'), c = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin')))
let bad = 0; const ok = (l, n) => { console.log(l.length ? 'НЕТ' : 'ДА ', n, l.slice(0, 5).join('; ')); if (l.length) bad++ }
const stops = WALKS.flatMap((w) => w.stops.map((s, i) => ({ ...s, w: w.id, i }))), near = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(a[0] + dx * k - p[0], a[1] + dz * k - p[1]) }
ok(stops.filter((s) => !F[s.place]).map((s) => s.place), `у всех ${stops.length} точек есть проверенные факты`)
ok(stops.filter((s) => S[s.place]?.length !== 3 || S[s.place].some((t) => t.length < 90 || t.length > 900)).map((s) => s.place), 'у всех есть рассказ на трёх языках, 90–900 знаков')
ok(stops.filter((s) => !/[ก-๙]/.test(S[s.place][1]) || !/[а-я]/.test(S[s.place][2]) || /[а-яก-๙]/.test(S[s.place][0])).map((s) => s.place), 'языки не перепутаны')
// Числа рассказа должны быть в фактах того же места на том же языке: так видно выдуманную или испорченную цифру
const nums = (t) => (t.replace(/(\d)[ ,\u00a0](?=\d{3})/g, '$1').match(/\d+/g) || [])
ok(stops.flatMap((s) => S[s.place].flatMap((t, l) => { const have = new Set(nums(F[s.place].map((v) => v[l]).join(' '))); return nums(t).filter((n) => !have.has(n)).map((n) => `${s.place} ${['en', 'th', 'ru'][l]}: ${n}`) })), 'каждая цифра рассказа есть в фактах этого места')
ok(WALKS.filter((w) => W[w.id].legs.length !== w.stops.length - 1 || W[w.id].at.length !== w.stops.length || W[w.id].door.length !== w.stops.length).map((w) => w.id), 'walks.json собран по нынешнему списку')
ok(stops.filter((s) => !s.view).map((s) => s.place), 'у всех есть кадр')
ok(stops.filter((s) => { const a = W[s.w].at[s.i], d = W[s.w].door[s.i]; return Math.hypot(a[0] - d[0], a[1] - d[1]) > 90 }).map((s) => s.place), 'улица не дальше 90 м от места')
ok(WALKS.flatMap((w) => W[w.id].legs.flatMap((l, i) => { const a = W[w.id].door[i], b = W[w.id].door[i + 1], e = l.slice(-2); return Math.hypot(l[0] / 10 - a[0], l[1] / 10 - a[1]) > 0.2 || Math.hypot(e[0] / 10 - b[0], e[1] / 10 - b[1]) > 0.2 ? [`${w.id} ${i + 1}`] : [] })), 'участки начинаются и кончаются у точек')
{ const seg = new Map(), K = 100; for (const [, , , , p] of c.roads) for (let i = 2; i < p.length; i += 2) { const a = [p[i - 2] / 10, p[i - 1] / 10], b = [p[i] / 10, p[i + 1] / 10]; for (let x = Math.floor(Math.min(a[0], b[0]) / K); x <= Math.floor(Math.max(a[0], b[0]) / K); x++) for (let z = Math.floor(Math.min(a[1], b[1]) / K); z <= Math.floor(Math.max(a[1], b[1]) / K); z++) { const k = x + ':' + z; (seg.get(k) || seg.set(k, []).get(k)).push([a, b]) } }
  const off = []; for (const w of WALKS) W[w.id].legs.forEach((l, n) => { for (let i = 2; i < l.length; i += 2) { const a = [l[i - 2] / 10, l[i - 1] / 10], b = [l[i] / 10, l[i + 1] / 10], m = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (let j = 0; j <= m; j++) { const p = [a[0] + ((b[0] - a[0]) * j) / m, a[1] + ((b[1] - a[1]) * j) / m]; let d = 1e9; for (let x = -1; x < 2; x++) for (let z = -1; z < 2; z++) for (const [u, v] of seg.get(Math.floor(p[0] / K) + x + ':' + (Math.floor(p[1] / K) + z)) || []) d = Math.min(d, near(p, u, v)); if (d > 1) off.push(`${w.id} ${n + 1}: ${d.toFixed(1)} м`) } } }); ok(off, 'линия всюду лежит на улицах') }
process.exit(bad ? 1 : 0)
