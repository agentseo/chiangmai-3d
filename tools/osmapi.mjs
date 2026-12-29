// Полная карта OpenStreetMap района маленькими плитками: raw/osm/*.json -> raw/osm_all.json (элементы с геометрией).
import fs from 'node:fs'; import { PARTS } from './area.mjs'
fs.mkdirSync('raw/osm', { recursive: true })
const jobs = [], GRID = { '': [5, 5], e: [3, 5], n: [5, 1], s: [7, 3] }
const wait = (ms) => new Promise((q) => setTimeout(q, ms))
async function get(b, f, deep = 0) {
  if (fs.existsSync(f)) return
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch('https://api.openstreetmap.org/api/0.6/map.json?bbox=' + b.map((v) => v.toFixed(5)).join(','), { headers: { 'user-agent': 'city-research/1.0' }, signal: AbortSignal.timeout(50000) })
      if (r.status === 400 && deep < 3) { const mx = (b[0] + b[2]) / 2, mz = (b[1] + b[3]) / 2; let i = 0; for (const q of [[b[0], b[1], mx, mz], [mx, b[1], b[2], mz], [b[0], mz, mx, b[3]], [mx, mz, b[2], b[3]]]) await get(q, f.replace('.json', `_${i++}.json`), deep + 1); return }
      if (!r.ok) throw Error(r.status)
      const t = await r.text(); JSON.parse(t); fs.writeFileSync(f, t); return
    } catch (e) { console.log(f, e.message); await wait(3000 * (k + 1)) }
  }
}
for (const [k, [x0, z0, x1, z1]] of Object.entries(PARTS)) for (let [NX, NY] = GRID[k], i = 0; i < NX; i++) for (let j = 0; j < NY; j++) jobs.push([[x0 + ((x1 - x0) * i) / NX, z0 + ((z1 - z0) * j) / NY, x0 + ((x1 - x0) * (i + 1)) / NX, z0 + ((z1 - z0) * (j + 1)) / NY], `raw/osm/${k}${i}_${j}.json`])
await Promise.all([0, 1].map(async () => { while (jobs.length) await get(...jobs.shift()) }))
const N = new Map(), W = new Map(), R = new Map()
for (const f of fs.readdirSync('raw/osm')) for (const e of JSON.parse(fs.readFileSync('raw/osm/' + f)).elements) (e.type === 'node' ? N : e.type === 'way' ? W : R).set(e.id, e)
const geo = (w) => w?.nodes.map((n) => N.get(n)).filter(Boolean).map((n) => ({ lat: n.lat, lon: n.lon })), out = []
for (const n of N.values()) if (n.tags) out.push({ type: 'node', id: n.id, lat: n.lat, lon: n.lon, tags: n.tags })
for (const w of W.values()) if (w.tags) out.push({ type: 'way', id: w.id, tags: w.tags, geometry: geo(w) })
for (const r of R.values()) if (r.tags && /multipolygon|site|building/.test(r.tags.type || '')) out.push({ type: 'relation', id: r.id, tags: r.tags, members: r.members.filter((m) => m.type === 'way' && W.has(m.ref)).map((m) => ({ role: m.role, geometry: geo(W.get(m.ref)) })) })
fs.writeFileSync('raw/osm_all.json', JSON.stringify({ elements: out }))
console.log('точек', N.size, 'линий', W.size, 'с метками', out.length)
