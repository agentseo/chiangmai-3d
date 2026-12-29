// Баки на крышах не стоят внутри надстроек, своих и соседских. node tools/tanks.mjs
import fs from 'node:fs'
import zlib from 'node:zlib'
globalThis.location ??= { search: '' }
let got = null; globalThis.self = { postMessage: (m) => { got = m } }; await import('../src/worker-geo.js')
const { apart } = await import('../src/city.js'), { loadCityData } = await import('../src/fast-data.js')
globalThis.fetch = async () => new Response(fs.readFileSync('web/data.bin')); const r = (await loadCityData('x')), raw = r.raw || r
await self.onmessage({ data: { task: 'buildings', wid: 0, nWorkers: 1, nb: raw.nb, bHd: raw.bHd, bLays: raw.bLays, bRt: raw.bRt, bRc: raw.bRc, bWc: raw.bWc, bCoords: raw.bCoords, bOff: raw.bOff } })
if (!got?.payload) throw Error('дома не построились: ' + got?.error)
const t = Float32Array.from(got.payload.tankM), b = Float32Array.from(got.payload.boxM), nb = b.length / 16
// Точная проверка: круг радиусом 0,55 м против повёрнутого прямоугольника, каждый с каждым
const count = (n) => { let k = 0; for (let i = 0; i < n; i++) for (let j = 0; j < nb; j++) { const q = i * 16, o = j * 16, dx = t[q + 12] - b[o + 12], dz = t[q + 14] - b[o + 14]; if (Math.abs(dx) + Math.abs(dz) > 12) continue; const w = Math.hypot(b[o], b[o + 2]), d = Math.hypot(b[o + 8], b[o + 10]), u = Math.max(0, Math.abs(dx * b[o] + dz * b[o + 2]) / w - w / 2), v = Math.max(0, Math.abs(dx * b[o + 8] + dz * b[o + 10]) / d - d / 2); if (Math.hypot(u, v) < 0.55 && t[q + 13] < b[o + 13] + 2.6 && b[o + 13] < t[q + 13] + 2.45) k++ } return k }
const n0 = t.length / 16, was = count(n0), n = apart(t, n0, b, nb), now = count(n); if (now) process.exitCode = 1
console.log(now ? 'НЕТ' : 'ДА ', `баки не стоят в надстройках: было ${was}, стало ${now}; баков ${n} из ${n0}, надстроек ${nb}`)
