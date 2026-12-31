// Прохожие вблизи: web/people.bin (сетки, кости, шаг) и web/tex/people.webp (одежда и лица). Сначала tools/people.py в Blender.
// Исходники Microsoft Rocketbox (MIT) лежат в raw/rocketbox. node tools/people.mjs
import fs from 'node:fs'
import sharp from 'sharp'
import { DataUtils } from 'three'
const DIR = 'raw/rocketbox/', NAMES = ['Female_Adult_03', 'Female_Adult_08', 'Female_Adult_12', 'Female_Adult_17', 'Male_Adult_01', 'Male_Adult_09', 'Male_Adult_11', 'Male_Adult_16']
const CELL = 512, SPOT = { body: [0, 0, 320, 512], head: [320, 0, 192, 288], opacity: [320, 288, 192, 224] }, PAD = 3
// Несжатый TGA, как в исходниках
const tga = (f) => { const b = fs.readFileSync(f), w = b.readUInt16LE(12), h = b.readUInt16LE(14), n = b[16] >> 3, top = b[17] & 32, o = Buffer.alloc(w * h * 4); if (b[2] !== 2) throw Error(f + ': тип ' + b[2]); let p = 18 + b[0]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++, p += n) { const q = ((top ? y : h - 1 - y) * w + x) * 4; o[q] = b[p + 2]; o[q + 1] = b[p + 1]; o[q + 2] = b[p]; o[q + 3] = n > 3 ? b[p + 3] : 255 } return { o, w, h } }
// Под прозрачными пикселями волос — их средний цвет, иначе по краям тёмная кайма
const fill = ({ o, w, h }) => { const s = [0, 0, 0]; let n = 0; for (let i = 0; i < o.length; i += 4) if (o[i + 3] > 200) { n++; for (let k = 0; k < 3; k++) s[k] += o[i + k] } for (let i = 0; i < o.length; i += 4) { const a = Math.min(1, o[i + 3] / 128); for (let k = 0; k < 3; k++) o[i + k] = o[i + k] * a + (s[k] / (n || 1)) * (1 - a) } return { o, w, h } }
const tiles = [], models = [], bufs = []; let at = 0; const put = (a) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), r = [at, a.length]; bufs.push(b); at += b.length; const pad = (4 - (at % 4)) % 4; bufs.push(Buffer.alloc(pad)); at += pad; return r }
for (const [m, name] of NAMES.entries()) {
  const J = JSON.parse(fs.readFileSync(DIR + name + '.json')), V = [], I = [], cx = (m % 4) * CELL, cy = Math.floor(m / 4) * CELL
  for (const p of J.parts) {
    const [x, y, w, h] = SPOT[p.kind], t = fill(tga(DIR + p.tex + '_color.tga')), W = w - 2 * PAD, H = h - 2 * PAD, off = V.length
    tiles.push({ input: await sharp(await sharp(t.o, { raw: { width: t.w, height: t.h, channels: 4 } }).resize(W, H, { fit: 'fill' }).png().toBuffer()).extend({ top: PAD, bottom: PAD, left: PAD, right: PAD, extendWith: 'copy' }).png().toBuffer(), left: cx + x, top: cy + y })
    for (const v of p.v) V.push([...v.slice(0, 6), (cx + x + PAD + v[6] * W) / (4 * CELL), (cy + y + PAD + (1 - v[7]) * H) / (2 * CELL), v[8], v[9], v[10]]); for (const i of p.i) I.push(off + i)
  }
  // Подошва на земле: самая низкая точка за весь шаг
  let low = 9, high = -9; for (const F of J.frames) for (const v of V) { let y = 0; for (const [b, w] of [[v[8], v[10]], [v[9], 1 - v[10]]]) { const M = F[b]; y += w * (M[4] * v[0] + M[5] * v[1] + M[6] * v[2] + M[7]) } low = Math.min(low, y); high = Math.max(high, y) }
  const pos = new Int16Array(V.length * 3), nor = new Int8Array(V.length * 3), uv = new Uint16Array(V.length * 2), bone = new Uint8Array(V.length * 2), wt = new Uint8Array(V.length), pose = new Uint16Array(J.frames.length * J.frames[0].length * 12)
  V.forEach((v, i) => { for (let k = 0; k < 3; k++) (pos[i * 3 + k] = Math.round(v[k] * 1e4)), (nor[i * 3 + k] = Math.round(v[3 + k] * 127)); uv[i * 2] = Math.round(v[6] * 65535); uv[i * 2 + 1] = Math.round(v[7] * 65535); bone[i * 2] = v[8]; bone[i * 2 + 1] = v[9]; wt[i] = Math.round(v[10] * 255) })
  let q = 0; for (const F of J.frames) for (const M of F) M.forEach((v, k) => { pose[q++] = DataUtils.toHalfFloat(k === 7 ? v - low : v) })
  models.push({ name, tall: +(high - low).toFixed(3), stride: +J.stride.toFixed(4), verts: V.length, tris: I.length / 3, pos: put(pos), nor: put(nor), uv: put(uv), bone: put(bone), wt: put(wt), index: put(Uint16Array.from(I)), pose: put(pose) })
  console.log(name, 'рост', (high - low).toFixed(2), 'треугольников', I.length / 3, 'вершин', V.length)
}
const head = JSON.stringify({ frames: 24, bones: 25, /* 22 кости и ещё раз левая рука, которая держит зонт */ models }), h = Buffer.from(head + ' '.repeat((4 - (Buffer.byteLength(head) % 4)) % 4)), n = Buffer.alloc(4); n.writeUInt32LE(h.length)
fs.writeFileSync('web/people.bin', Buffer.concat([n, h, ...bufs])); await sharp({ create: { width: 4 * CELL, height: 2 * CELL, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(tiles).webp({ quality: 82, alphaQuality: 80, exact: true, effort: 6 }).toFile('web/tex/people.webp')
for (const f of ['web/people.bin', 'web/tex/people.webp']) console.log(f, (fs.statSync(f).size / 1024).toFixed(0), 'КБ')
