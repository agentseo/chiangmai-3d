// Поток модели движения. Начало: { url, count, warm }. Дальше шлёт положения (x, y, z, поворот на машину) двумя сменными массивами
import { buildNet } from './net.js'
import { zones, routes } from './routes.js'
import { sim, DT } from './sim.js'
let S = null, free = [], owed = 0, last = 0, speed = 1, spent = 0, steps = 0
const tick = () => {
  const now = performance.now(); owed = Math.min(owed + ((now - last) / 1000) * speed, DT * 12); last = now
  let moved = false; const a = performance.now(); while (owed >= DT) { S.step(); steps++; owed -= DT; moved = true }
  if (moved) spent += performance.now() - a
  // Стоим на паузе — слать нечего
  if (moved && free.length) { const o = free.pop(), a = performance.now(); S.place(o); spent += performance.now() - a; postMessage({ at: S.st.t, ms: steps ? spent / steps : 0, steps, cars: o }, [o.buffer]) }
}
onmessage = async ({ data }) => {
  if (data.cars) return void free.push(data.cars); if (data.speed !== undefined) return void (speed = data.speed)
  const city = await new Response((await fetch(data.url)).body.pipeThrough(new DecompressionStream('gzip'))).json(), net = buildNet(city)
  let q = 77; const rnd = () => ((q = (q * 1664525 + 1013904223) >>> 0), q / 4294967296), shops = new Map(), key = (x, z) => Math.round(x / 100) + ':' + Math.round(z / 100); for (const s of city.signs) { const k = key(s[1] / 10, s[2] / 10); shops.set(k, (shops.get(k) || 0) + 1) }
  const zs = zones(net, (e, x, z) => net.len[e] / 60 + (shops.get(key(x, z)) || 0) * 0.3, rnd), R = routes(net, zs); R.all(); S = sim(net, zs, R, data.count, rnd)
  for (let i = 0; i < (data.warm || 0) / DT; i++) S.step(); free = [new Float32Array(data.count * 4), new Float32Array(data.count * 4)]; last = performance.now(); postMessage({ ready: true }); setInterval(tick, 25)
}
