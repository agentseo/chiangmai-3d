// Экскурсии: порядок точек и путь между ними по улицам карты. web/city.bin → web/walks.json
// Путь ищем по дорогам OpenStreetMap: общая точка двух линий — перекрёсток, дворы и проезды обходим стороной
import fs from 'fs'
import zlib from 'zlib'
import { WALKS } from '../src/walks-list.js'
const c = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin'))), key = (x, z) => x + ',' + z
const pos = new Map(), adj = new Map(), link = (a, b, w) => { (adj.get(a) || adj.set(a, []).get(a)).push([b, w]) }
for (const [k, , , id, p] of c.roads) {
  // Безымянный проезд дороже: по нему идём, только если без него не дойти
  const cost = id < 0 ? 1.7 : k <= 2 ? 1.25 : 1
  for (let i = 0; i < p.length; i += 2) {
    const n = key(p[i], p[i + 1]); pos.set(n, [p[i] / 10, p[i + 1] / 10]); if (!i) continue
    const m = key(p[i - 2], p[i - 1]), d = Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]) / 10; if (d) { link(m, n, d * cost); link(n, m, d * cost) }
  }
}
// Берём только самую большую связную часть: из оторванного двора путь никуда не ведёт
const part = new Map(); let best = 0, size = 0
for (const n of adj.keys()) if (!part.has(n)) { const id = part.size + 1, q = [n]; let s = 0; part.set(n, id); while (q.length) { const a = q.pop(); s++; for (const [b] of adj.get(a)) if (!part.has(b)) { part.set(b, id); q.push(b) } } if (s > size) { size = s; best = id } }
const near = (x, z) => { let r = null, d0 = 1e9; for (const [n, id] of part) if (id === best) { const p = pos.get(n), d = Math.hypot(p[0] - x, p[1] - z); if (d < d0) { d0 = d; r = n } } return [r, d0] }
function path(a, b) {
  const D = new Map([[a, 0]]), from = new Map(), done = new Set(), heap = [[0, a]]
  const push = (v) => { let i = heap.push(v) - 1; while (i) { const j = (i - 1) >> 1; if (heap[j][0] <= heap[i][0]) break; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j } }
  const pop = () => { const r = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; for (let i = 0; ;) { let j = 2 * i + 1; if (j >= heap.length) break; if (heap[j + 1]?.[0] < heap[j][0]) j++; if (heap[i][0] <= heap[j][0]) break; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j } } return r }
  while (heap.length) { const [d, n] = pop(); if (done.has(n)) continue; done.add(n); if (n === b) break; for (const [m, w] of adj.get(n)) if (d + w < (D.get(m) ?? 1e9)) { D.set(m, d + w); from.set(m, n); push([d + w, m]) } }
  if (!done.has(b)) return null
  const r = []; for (let n = b; n; n = from.get(n)) r.push(pos.get(n)); return r.reverse()
}
const len = (l) => l.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0)
// Лишние точки прямого участка убираем: отклонение до 0,7 м не видно
const slim = (l) => { if (l.length < 3) return l; const [a, b] = [l[0], l.at(-1)], dx = b[0] - a[0], dz = b[1] - a[1], q = Math.hypot(dx, dz) || 1; let m = 0, at = 0; for (let i = 1; i < l.length - 1; i++) { const d = Math.hypot(dx, dz) < 0.1 ? Math.hypot(l[i][0] - a[0], l[i][1] - a[1]) : Math.abs((l[i][0] - a[0]) * dz - (l[i][1] - a[1]) * dx) / q; if (d > m) { m = d; at = i } } return m < 0.7 ? [a, b] : [...slim(l.slice(0, at + 1)), ...slim(l.slice(at)).slice(1)] }
const place = (n) => { const p = c.places.find((v) => v[0] === n) || c.signs.find((v) => v[0] === n) || c.sights.find((v) => v[1] === n); if (!p) throw Error('нет места ' + n); return p === c.signs.find((v) => v[0] === n) ? [p[1] / 10, p[2] / 10] : [p[2] / 10, p[3] / 10] }
const out = {}
for (const w of WALKS) {
  const at = w.stops.map((s) => (s.at ? s.at : place(s.place))), legs = []
  console.log(w.id)
  for (let i = 0; i < at.length; i++) {
    const [n, d] = near(...at[i]); if (d > 90) console.log('  ДАЛЕКО от улицы:', w.stops[i].place, d.toFixed(0))
    if (i) { const p = path(near(...at[i - 1])[0], n); if (!p) throw Error('нет пути ' + w.stops[i - 1].place + ' → ' + w.stops[i].place); const straight = Math.hypot(at[i][0] - at[i - 1][0], at[i][1] - at[i - 1][1]); console.log('  →', w.stops[i].place, len(p).toFixed(0) + ' м, по прямой', straight.toFixed(0)); legs.push(slim(p).flat().map((v) => Math.round(v * 10))) }
    else console.log('  ', w.stops[i].place)
  }
  const m = legs.reduce((s, l) => { const q = []; for (let i = 0; i < l.length; i += 2) q.push([l[i] / 10, l[i + 1] / 10]); return s + len(q) }, 0)
  console.log('  всего', (m / 1000).toFixed(1), 'км'); out[w.id] = { at: at.map((p) => p.map((v) => Math.round(v * 10) / 10)), door: at.map((p) => pos.get(near(...p)[0])), legs, m: Math.round(m) }
}
fs.writeFileSync('web/walks.json', JSON.stringify(out)); console.log('web/walks.json', (fs.statSync('web/walks.json').size / 1024).toFixed(0), 'КБ')
