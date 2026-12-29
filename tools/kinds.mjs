// Типы вывесок для карточек: web/city.bin → web/kinds.txt, один знак на вывеску в том же порядке
import fs from 'node:fs'
import zlib from 'node:zlib'
import { codeOf } from '../src/kinds.js'
const s = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin'))).signs.map((q) => codeOf(q[5])).join('')
fs.writeFileSync('web/kinds.txt', s); console.log(`вывесок ${s.length}, без типа ${s.split('0').length - 1}`)
