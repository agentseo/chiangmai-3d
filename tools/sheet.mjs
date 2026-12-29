// Сводный лист кадров: node tools/sheet.mjs a,b,c,d
import sharp from 'sharp'
const n = process.argv[2].split(','), c = n.length > 1 ? 2 : 1, w = 960, h = 540
const im = await Promise.all(n.map((x) => sharp(`shots/${x}.jpg`).resize(w, h).toBuffer()))
await sharp({ create: { width: w * c, height: h * Math.ceil(n.length / c), channels: 3, background: '#000' } }).composite(im.map((input, i) => ({ input, left: (i % c) * w, top: Math.floor(i / c) * h }))).jpeg({ quality: 88 }).toFile('shots/sheet.jpg')
