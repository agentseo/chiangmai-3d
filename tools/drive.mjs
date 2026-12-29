// Поток машин по готовым данным, без браузера: углы кузова не заходят в дома, храмы и модели. node tools/drive.mjs [кадров/с] [секунд] [машин] [часть/всего]
import fs from 'node:fs'
import zlib from 'node:zlib'
import * as T from 'three'
globalThis.location ??= { search: '' }
const { traffic } = await import('../src/life.js')
const { markSolids } = await import('../src/landmarks.js')
const { solids } = await import('../src/temples.js')
const { buildHitGrid } = await import('../src/fast-data.js')
const fps = +process.argv[2] || 30, sec = +process.argv[3] || 4
const city = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin'))), B = city.buildings, nb = B.length, bOff = new Uint32Array(nb + 1); B.forEach((b, i) => { bOff[i + 1] = bOff[i] + b[5].length })
const pairs = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i] / 10, a[i + 1] / 10]); return r }
const { hit } = buildHitGrid({ nb, bCoords: Int32Array.from(B.flatMap((b) => b[5])), bOff, bHd: Uint16Array.from(B.map((b) => b[0])) }, [...solids(city), ...markSolids(city), ...city.malls.map((m) => [m[1] / 10, pairs(m[2])])])
const arms = new Map(); for (const r of city.roads) if (r[0] <= 6) for (let i = 0, n = r[4].length / 2; i < n; i++) { const k = r[4][i * 2] + ',' + r[4][i * 2 + 1]; arms.set(k, (arms.get(k) || 0) + (i && i < n - 1 ? 2 : 1)) }
const cars = traffic(new T.Scene(), city, { arms }, +process.argv[4] || 16000), bad = new Map(); let n = 0, t = 0
// Машины едут плавно только вблизи камеры (440 м), поэтому обходим весь город сеткой
const spots = [], [X0, Z0, X1, Z1] = city.box; for (let x = X0 + 300; x < X1; x += 600) for (let z = Z0 + 300; z < Z1; z += 600) spots.push([x, z])
const part = (process.argv[5] || '0/1').split('/').map(Number); spots.splice(0, spots.length, ...spots.filter((_, i) => i % part[1] === part[0]))
for (const [x, z] of spots) for (let f = 0; f < fps * sec; f++) {
  cars.update(1 / fps, (t += 1 / fps), { x, y: 40, z }); if (f % 3) continue
  for (const c of cars.cars) {
    if (Math.hypot(c.x - x, c.z - z) > 430 || Math.abs(c.y) > 1) continue; n++
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw), L = c.len / 2 - 0.1, W = c.k === 'scooter' ? 0.25 : c.k === 'tuktuk' ? 0.6 : 0.85
    for (const [a, b] of [[L, W], [L, -W], [-L, W], [-L, -W], [0, W], [0, -W], [L, 0], [-L, 0]]) if (hit(c.x + s * a + k * b, c.z + k * a - s * b, 1, 1)) { const q = `${c.k} вид ${c.E.k} ${Math.round(c.x)},${Math.round(c.z)} s=${c.s.toFixed(1)}/${c.E.len.toFixed(1)}`, id = cars.cars.indexOf(c); if (!bad.has(id)) bad.set(id, q); break }
  }
}
console.log(bad.size ? 'НЕТ' : 'ДА ', `машины не задевают стен: ${bad.size} машин, проверено ${n} положений при ${fps} кадрах/с` + [...bad.values()].slice(0, 30).map((q) => '\n   ' + q).join('')); if (bad.size) process.exitCode = 1
