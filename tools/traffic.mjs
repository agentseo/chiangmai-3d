// Модель движения в целом, без графики. node tools/traffic.mjs [twin|demand|queue|jam|skip] — без имени все; части независимы
import fs from 'node:fs'
import zlib from 'node:zlib'
import { build } from '../src/traffic/engine.js'
const city = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin'))), only = process.argv[2], ok = (n, v) => { if (!v) process.exitCode = 1; console.log(v ? 'ДА ' : 'НЕТ', n) }
const run = (S, sec) => { for (let i = 0; i < sec * 10; i++) S.step() }, speed = (S) => { let n = 0, s = 0, still = 0; for (let i = 0; i < S.count; i++) if (S.edge[i] >= 0) { n++; s += S.v[i]; if (S.since[i] > 180) still++ } return { kmh: (s / n) * 3.6, still, n } }
const part = { twin() { const a = build(city, 3000, 3000, 60).S, b = build(city, 3000, 3000, 60).S; run(a, 60); run(b, 60); ok('два запуска с одним зерном совпадают', a.X.every((v, i) => v === b.X[i]) && a.Z.every((v, i) => v === b.Z[i])) },
  // Часы переставили на 5 минут: улицы не становятся «забитыми», маршруты прежние
  skip() { const { S, net, R } = build(city, 6000, 6000, 60), slow = () => { let n = 0; for (let e = 0; e < net.nE; e++) if (R.time[e] > 200) n++; return n }; run(S, 30); const a = slow(); S.skip(S.st.t + 300); run(S, 10); const b = slow(); ok(`часы переставлены на 5 минут: забитых улиц ${a} → ${b}`, b <= a + 20) },
  demand() { const r = [3000, 6000, 12000].map((n) => { const { S } = build(city, n, n, 60); run(S, 300); return speed(S).kmh }); ok(`машин вдвое больше — едут медленнее: ${r.map((v) => v.toFixed(1)).join(' → ')} км/ч`, r[0] > r[1] && r[1] > r[2]) },
  // Очередь: стоящие на подъезде к светофору в конце красного и в конце зелёного
  queue() {
    const { S, net } = build(city, 6000, 6000, 60, 180), sum = [0, 0], was = S.light.slice(), arms = [], wait = (e) => { let n = 0; for (let l = net.rowOff[e]; l < net.rowOff[e + 1]; l++) for (let a = S.head[l]; a >= 0; a = S.behind[a]) if (S.v[a] < 1) n++; return n }
    for (let e = 0; e < net.nE; e++) if (net.sig[e] >= 0 && net.live[e] && net.k[e] < 4) arms.push(e); let n = 0
    for (let i = 0; i < 3000; i++) { S.step(); for (const e of arms) { const p = net.sig[e]; if (was[p] !== S.light[p]) { if (S.light[p] === 2) (sum[0] += wait(e)), n++; else if (was[p] === 2) sum[1] += wait(e) } } was.set(S.light) }
    ok(`очередь за красный растёт, за зелёный уходит: стоят ${(sum[0] / n).toFixed(1)} → ${(sum[1] / n).toFixed(1)} на подъезд`, sum[0] > sum[1] * 1.7)
  },
  jam() { const { S } = build(city, 6000, 6000, 60); const l = []; for (let m = 0; m < 8; m++) { run(S, 900); const q = speed(S); l.push(q.kmh); console.log(`   ${(m + 1) * 15} мин: ${q.kmh.toFixed(1)} км/ч, дольше 3 мин стоят ${q.still}, поездок ${S.st.done}, убрано ${S.st.gone}`) } ok(`за 2 часа в час пик район не встаёт: ${l[0].toFixed(1)} → ${l.at(-1).toFixed(1)} км/ч`, l.at(-1) > l[0] * 0.8); ok(`убранных машин ${S.st.gone} на ${S.st.done} поездок (предел 0,5 %)`, S.st.gone <= S.st.done * 0.005) } }
for (const k in part) if (!only || only === k) part[k]()
