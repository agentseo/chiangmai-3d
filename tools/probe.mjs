// Пробник скорости модели движения (этап 2В): node tools/probe.mjs [машин] [минут разгона] [шагов замера]
import fs from 'node:fs'
import zlib from 'node:zlib'
import { buildNet } from '../src/traffic/net.js'
import { zones, routes } from '../src/traffic/routes.js'
import { sim, DT } from '../src/traffic/sim.js'
const N = +process.argv[2] || 12000, MIN = +process.argv[3] || 5, STEPS = +process.argv[4] || 1000, ok = (n, v) => { if (!v) process.exitCode = 1; console.log(v ? 'ДА ' : 'НЕТ', n) }
let q = 77; const rnd = () => ((q = (q * 1664525 + 1013904223) >>> 0), q / 4294967296), ms = (f) => { const t = performance.now(), r = f(); return [r, performance.now() - t] }
const city = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin'))), [net, a] = ms(() => buildNet(city))
// Вес места: длина улицы и вывески рядом
const shops = new Map(); for (const s of city.signs) { const k = Math.round(s[1] / 1000) + ':' + Math.round(s[2] / 1000); shops.set(k, (shops.get(k) || 0) + 1) }
const [zs, b] = ms(() => zones(net, (e, x, z) => net.len[e] / 60 + (shops.get(Math.round(x / 100) + ':' + Math.round(z / 100)) || 0) * 0.3, rnd)), R = routes(net, zs), [, c] = ms(() => R.all())
console.log(`сеть: узлов ${net.nN}, рёбер ${net.nE} (рабочих ${net.live.reduce((s, v) => s + v, 0)}), путей через узлы ${net.nC}, фаз ${net.phases.length}; ${a.toFixed(0)} мс. Зон ${zs.length} ${b.toFixed(0)} мс, все деревья ${c.toFixed(0)} мс`)
let bad = 0; R.next.forEach((t, z) => { for (let e = 0; e < net.nE; e++) if (net.live[e] && t[e] === 255 && !zs[z].ends.includes(e)) bad++ })
const S = sim(net, zs, R, N, rnd), look = (n) => { let act = 0, sum = 0, still = 0, line = 0, stuck = 0, over = 0; for (let i = 0; i < N; i++) if (S.edge[i] >= 0) { act++; sum += S.v[i]; if (S.v[i] < 0.5) still++; if (S.since[i] > 180) stuck++; const a = S.ahead[i]; if (a >= 0 && S.s[a] - S.s[i] < (S.size[a] + S.size[i]) / 2 - 0.3) over++; if (S.v[i] < 0.5 && net.sig[S.edge[i]] >= 0) line++ } console.log(`   ${n}: в городе ${act}, средняя скорость ${((sum / act) * 3.6).toFixed(1)} км/ч, стоят ${still} (у светофоров ${line}), дольше 3 мин ${stuck}, внахлёст ${over}, доехали ${S.st.done}`); return { act, speed: (sum / act) * 3.6, line, stuck, over } }
// Правила движения на каждом шаге разгона: линию на красный не пересекают, порядок в ряду цел, брони сходятся
const was = new Float32Array(N), on = new Int32Array(N).fill(-1), reds = [], nose = (i) => net.len[S.edge[i]] - net.halt[S.edge[i]] - S.s[i] - S.size[i] / 2
let order = 0; const watch = () => { for (let i = 0; i < N; i++) { const e = S.edge[i], o = on[i]; if (o >= 0 && was[i] > 0 && net.sig[o] >= 0 && S.light[net.sig[o]] === 0 && e >= 0 && (e !== o || nose(i) <= 0)) reds.push([i, o, S.v[i], net.len[o], S.st.t]); on[i] = e; if (e >= 0) { was[i] = nose(i); const a = S.ahead[i]; if (a >= 0 && S.s[a] < S.s[i]) order++ } } }
for (let m = 1; m <= MIN; m++) { for (let i = 0; i < 60 / DT; i++) { S.step(); watch() } look(m + ' мин') }
{ const b = new Int32Array(net.nC); for (let i = 0; i < N; i++) for (const c of [S.hold[i], S.past[i]]) if (c >= 0) b[c]++; ok('брони перекрёстков сходятся с машинами', b.every((v, c) => v === S.busy[c])) }
ok(`на красный линию не пересекают: ${reds.length}`, !reds.length); if (reds.length) console.log('  ', reds.slice(0, 6).map(([i, e, v, l, t]) => `улица ${e} длиной ${l.toFixed(0)}, ${v.toFixed(1)} м/с, ${t.toFixed(0)} с`).join('; ')); ok(`порядок в ряду не нарушается: ${order}`, !order)
const T = []; for (let i = 0; i < STEPS; i++) { const t = performance.now(); S.step(); T.push(performance.now() - t) } const end = look('замер'); T.sort((x, y) => x - y); const avg = T.reduce((s, v) => s + v, 0) / STEPS, p95 = T[(STEPS * 0.95) | 0]
const out = new Float32Array(N * 6), [, pl] = ms(() => { for (let i = 0; i < 100; i++) S.place(out) }); console.log(`   положения для рисования ${(pl / 100).toFixed(2)} мс, деревьев обновлено ${R.trees - zs.length}`)
ok('с любой рабочей улицы есть путь в любую зону', !bad); ok(`машины действительно в городе: ${end.act} из ${N}`, end.act > N * 0.9); ok(`есть очереди у светофоров: ${end.line}`, end.line > N * 0.02); ok(`никто не едет сквозь другого в своём ряду: ${end.over}`, end.over < N * 0.002)
ok(`шаг в среднем ${avg.toFixed(2)} мс (предел 8)`, avg <= 8); ok(`в 95 % случаев до ${p95.toFixed(2)} мс (предел 18)`, p95 <= 18)
if (process.env.WHY) { // чего ждут первые в очереди из стоящих дольше трёх минут
  const why = {}, spots = []; for (let i = 0; i < N; i++) { if (S.edge[i] < 0 || S.since[i] < 180 || S.ahead[i] >= 0) continue; const e = S.edge[i], c = S.conn[i]; let w; const d = net.len[e] - net.halt[e] - S.s[i]
    if (S.hold[i] >= 0) w = 'въехал и стоит'; else if (c < 0) w = 'нет пути'; else if (net.hitOff[c + 1] === net.hitOff[c] && net.sig[e] < 0) w = 'впереди занято'; else { let b = 0; for (let q = net.hitOff[c]; q < net.hitOff[c + 1]; q++) b += S.busy[net.hit[q]]; w = d > 8 ? 'далеко от линии' : b ? 'путь занят' : net.sig[e] >= 0 ? 'светофор или нет места' : 'нет места' }
    if (net.inner[e]) w += ', внутри перекрёстка'; why[w] = (why[w] || 0) + 1; if (spots.length < 8) spots.push(`${w}: улица ${e} класс ${net.k[e]} длина ${net.len[e].toFixed(0)} рядов ${net.L[e]} ряд ${S.row[i]} s ${S.s[i].toFixed(1)} halt ${net.halt[e].toFixed(1)} поворот ${net.turn[c]}`) } console.log(why); console.log(spots.join('\n')) }
