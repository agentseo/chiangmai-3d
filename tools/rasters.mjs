// Реальные высоты: дома (Google Open Buildings 2.5D), кроны деревьев (Meta/WRI), цвет (Sentinel-2).
// Читаем по HTTP только нужное окно больших GeoTIFF. Запуск: node tools/rasters.mjs heights|color [часть из area.mjs: e, n, s]
// (без части — первая проба целиком; восток и север докачаны отдельными полосами)
import { fromUrl } from 'geotiff'
import proj4 from 'proj4'
import fs from 'node:fs'
import net from 'node:net'
import { PARTS } from './area.mjs'
net.setDefaultAutoSelectFamilyAttemptTimeout(5000)
// Медленная сеть: не больше 5 соединений, каждый кусок целиком в память, при обрыве повтор.
const plainFetch = globalThis.fetch
let busy = 0, bytes = 0
const wait = []
globalThis.fetch = async (url, o = {}) => {
  while (busy >= 5) await new Promise((r) => wait.push(r))
  busy++
  try {
    for (let k = 0; ; k++) try {
      const r = await plainFetch(url, { ...o, signal: AbortSignal.timeout(90000) })
      if (r.status >= 500) throw new Error('http ' + r.status)
      const b = await r.arrayBuffer(); bytes += b.byteLength
      return new Response(b, { status: r.status, headers: r.headers })
    } catch (e) { if (k >= 12) throw e; await new Promise((s) => setTimeout(s, 700 * (k + 1))) }
  } finally { busy--; wait.shift()?.() }
}
setInterval(() => console.log('…', (bytes / 1e6).toFixed(1), 'MB'), 20000).unref()
const part = process.argv[3] || '', m = 0.0005, BOX = PARTS[part].map((v, i) => v + (i < 2 ? -m : m))
const G = 'https://storage.googleapis.com/open-buildings-temporal-data/v1/geotiffs/30da4_2023_06_30/', URLS = { heights: [G + 'tile_MTFlfMc8ZWo.tif', G + 'tile_pE1d0LR99wQ.tif'], color: ['https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/47/Q/MA/2026/12/S2A_47QMA_20261211_0_L2A/TCI.tif'] }
fs.mkdirSync('data', { recursive: true })
const job = process.argv[2], urls = URLS[job] || []
const utm = '+proj=utm +zone=47 +datum=WGS84 +units=m'
async function window_(url, crs, name, res, bands) {
  const t0 = Date.now(), tif = await fromUrl(url, { blockSize: 262144, cacheSize: 400, maxRanges: 1 })
  const img = await tif.getImage(), [ox, oy] = img.getOrigin(), [rx, ry] = img.getResolution()
  const cs = [[0, 1], [2, 1], [0, 3], [2, 3]].map(([a, b]) => crs === 'll' ? [BOX[a], BOX[b]] : proj4(crs, [BOX[a], BOX[b]]))
  const xs = cs.map((c) => c[0]), ys = cs.map((c) => c[1])
  const px = [(Math.min(...xs) - ox) / rx, (Math.max(...ys) - oy) / ry, (Math.max(...xs) - ox) / rx, (Math.min(...ys) - oy) / ry].map(Math.round)
  const W = img.getWidth(), H = img.getHeight(), w = [Math.max(0, px[0]), Math.max(0, px[1]), Math.min(W, px[2]), Math.min(H, px[3])]
  console.log(name, 'size', W, H, 'res', rx, ry, 'tile', img.getTileWidth(), img.getTileHeight(), 'bands', img.getSamplesPerPixel(), 'desc', JSON.stringify(img.fileDirectory.ImageDescription || '').slice(0, 200), 'win', w, 'overviews', await tif.getImageCount())
  if (w[2] <= w[0] || w[3] <= w[1]) return console.log(name, 'no overlap')
  const step = Math.max(1, Math.round(res / Math.abs(rx)))
  const width = Math.round((w[2] - w[0]) / step), height = Math.round((w[3] - w[1]) / step)
  for (const b of bands) {
    const out = `data/${name}_${b}`
    const [d] = await tif.readRasters({ window: w, width, height, samples: [b], resampleMethod: 'nearest' })
    let lo = Infinity, hi = -Infinity
    for (const v of d) { if (v < lo) lo = v; if (v > hi) hi = v }
    fs.writeFileSync(out + '.bin', Buffer.from(Float32Array.from(d).buffer))
    fs.writeFileSync(out + '.json', JSON.stringify({ crs, width, height, x0: ox + w[0] * rx, y0: oy + w[1] * ry, dx: ((w[2] - w[0]) * rx) / width, dy: ((w[3] - w[1]) * ry) / height, lo, hi }))
    console.log(out, width, height, 'range', lo, hi, ((Date.now() - t0) / 1e3).toFixed(0) + 's')
  }
}
if (job === 'heights') for (const [i, u] of urls.entries()) await window_(u, utm, 'height' + part + i, 2, [1])
if (job === 'color') await window_(urls[0], utm, 'color' + part, 10, [0, 1, 2])
