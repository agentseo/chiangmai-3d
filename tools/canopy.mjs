// Кроны деревьев (Meta/WRI, 1.2 м): файл хранится строками, поэтому качаем один непрерывный кусок.
// node tools/canopy.mjs — первая проба; node tools/canopy.mjs n — полоса севернее. Строка в файле длиннее района,
// поэтому восток берётся из тех же кусков без докачки.
import { fromUrl } from 'geotiff'; import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import zlib from 'node:zlib'; import net from 'node:net'
net.setDefaultAutoSelectFamilyAttemptTimeout(5000)
const url = 'https://dataforgood-fb-data.s3.amazonaws.com/forests/v1/alsgedi_global_v6_float/chm/132201300.tif'
for (const d of ['raw', 'data']) fs.mkdirSync(d, { recursive: true })
const part = { n: 'N', s: 'S' }[process.argv[2]] || '', [Y0, Y1] = { N: [48766, 49173], S: [53210, 55240], '': [49173, 53210] }[part], X0 = 48374, X1 = 55180
let info
if (fs.existsSync(`raw/canopy${part}.info.json`)) info = JSON.parse(fs.readFileSync(`raw/canopy${part}.info.json`))
else {
  const img = await (await fromUrl(url)).getImage(), fd = img.fileDirectory, get = async (k) => { const v = fd.getValue ? fd.loadValue ? await fd.loadValue(k) : fd.getValue(k) : fd[k]; return v }
  const off = await get('StripOffsets'), len = await get('StripByteCounts')
  info = { comp: await get('Compression'), pred: await get('Predictor'), bits: Array.from(await get('BitsPerSample')), y0: Y0, y1: Y1, x0: X0, x1: X1, off: Array.from(off.slice(Y0, Y1), Number), len: Array.from(len.slice(Y0, Y1), Number) }
  fs.writeFileSync(`raw/canopy${part}.info.json`, JSON.stringify(info))
}
info.x1 = X1
const a = Math.min(...info.off), b = Math.max(...info.off.map((o, i) => o + info.len[i]))
console.log('compression', info.comp, 'predictor', info.pred, 'bits', info.bits, 'MB', ((b - a) / 1e6).toFixed(1), 'strips sum', (info.len.reduce((x, y) => x + y) / 1e6).toFixed(1))
if (process.argv[2] === 'info') process.exit()
const parts = 6, size = Math.ceil((b - a) / parts), have = (i) => fs.existsSync(`raw/canopy${part}.${i}`) ? fs.statSync(`raw/canopy${part}.${i}`).size : 0
const { spawn } = await import('node:child_process')
await Promise.all([...Array(parts).keys()].map(async (i) => { const s = a + i * size, e = Math.min(b, s + size); for (let k = 0; k < 40 && have(i) < e - s; k++) await new Promise((r) => { const out = fs.createWriteStream(`raw/canopy${part}.${i}`, { flags: 'a' }), c = spawn('curl', ['-s', '-m', '240', '-r', `${s + have(i)}-${e - 1}`, url]); c.stdout.pipe(out); out.on('finish', r) }) }))
const buf = Buffer.concat([...Array(parts).keys()].map((i) => fs.readFileSync(`raw/canopy${part}.${i}`))), W = info.x1 - info.x0, H = info.y1 - info.y0, out = new Float32Array(W * H)
const lzw = (await import('geotiff')).getDecoder
let hi = 0
for (let y = 0; y < H; y++) {
  const s = buf.subarray(info.off[y] - a, info.off[y] - a + info.len[y])
  let row
  if (info.comp === 8 || info.comp === 32946) row = zlib.inflateSync(s)
  else if (info.comp === 1) row = s
  else { const D = await lzw({ Compression: info.comp, getValue: (k) => ({ Compression: info.comp, Predictor: 1 }[k]) }); row = new Uint8Array(await D.decodeBlock(s.buffer.slice(s.byteOffset, s.byteOffset + s.length))) }
  if (info.pred === 2) for (let x = 1; x < row.length; x++) row[x] = (row[x] + row[x - 1]) & 255
  for (let x = 0; x < W; x++) { const v = row[info.x0 + x]; out[y * W + x] = v; if (v > hi && v < 255) hi = v }
}
fs.writeFileSync(`data/canopy${part}_0.bin`, Buffer.from(out.buffer))
const R = 1.1943285669559032, tileX = -20037508.342789244 + 0, q = '132201300'; let tx = 0, ty = 0; for (const c of q) { tx = tx * 2 + (+c & 1); ty = ty * 2 + (+c >> 1) }
const span = 40075016.685578488 / 512
fs.writeFileSync(`data/canopy${part}_0.json`, JSON.stringify({ crs: 'EPSG:3857', width: W, height: H, x0: tileX + tx * span + info.x0 * R, y0: 20037508.342789244 - ty * span - info.y0 * R, dx: R, dy: -R, lo: 0, hi }))
console.log('canopy', W, H, 'max', hi)
