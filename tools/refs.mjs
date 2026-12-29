// Открытые фото с Wikimedia Commons для сверки облика (в проект не попадают): node tools/refs.mjs имя "Категория" [сколько] [с какого]
// или отдельные файлы: node tools/refs.mjs имя "File:A.jpg|File:B.jpg"
import fs from 'node:fs'
import net from 'node:net'
import sharp from 'sharp'
net.setDefaultAutoSelectFamilyAttemptTimeout(6000)
const [name, q, n = 6, from = 0] = process.argv.slice(2), ua = { headers: { 'user-agent': 'city-research/1.0' } }
const j = await (await fetch('https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', ...(q.startsWith('File:') ? { titles: q } : { generator: 'categorymembers', gcmtitle: 'Category:' + q, gcmtype: 'file', gcmlimit: 50 }), prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: 960 }), ua)).json()
if (j.error) throw Error(j.error.info)
const all = Object.values(j.query?.pages || {}).filter((p) => p.imageinfo && /\.jpe?g$/i.test(p.title)), l = all.slice(+from, +from + +n), tiles = []; console.log(q, 'всего фото:', all.length); if (!l.length) process.exit(1)
const got = await Promise.all(l.filter((p) => p.imageinfo).map(async (p) => { const i = p.imageinfo[0], r = await fetch(i.thumburl, ua).catch(() => null); if (!r?.ok) return console.log('нет', r?.status, p.title); return [await sharp(Buffer.from(await r.arrayBuffer())).resize(640, 440, { fit: 'contain', background: '#222' }).toBuffer(), p.title + ' | ' + i.extmetadata.LicenseShortName?.value, { file: p.title, page: i.descriptionurl, author: (i.extmetadata.Artist?.value || '').replace(/<[^>]*>/g, '').trim(), license: i.extmetadata.LicenseShortName?.value }] }))
fs.writeFileSync(`raw/refs/${name}.json`, JSON.stringify(got.filter(Boolean).map((g) => g[2]), null, 1))
for (const g of got) if (g) { tiles.push(g[0]); console.log(tiles.length, g[1]) }
await sharp({ create: { width: 1920, height: 440 * Math.ceil(tiles.length / 3), channels: 3, background: '#222' } }).composite(tiles.map((input, k) => ({ input, left: (k % 3) * 640, top: Math.floor(k / 3) * 440 }))).jpeg({ quality: 82 }).toFile(`raw/refs/${name}.jpg`)
