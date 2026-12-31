// Модель движения в целом, без графики. node tools/traffic.mjs [twin|demand|queue|jam|skip|turn] — без имени все; части независимы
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
  // Встречные вместе: правый поворот уступает, едет в просвет и в своё время, никого не бьёт и не ждёт вечно
  turn() {
    const { S, net } = build(city, 6000, 6000, 60, 120), T = 10 * 60 * 10, two = new Set(), mate = new Map(), at = (e) => `${net.pts[(net.ptOff[e + 1] - 1) * 4].toFixed(0)},${net.pts[(net.ptOff[e + 1] - 1) * 4 + 1].toFixed(0)}`
    net.edges.forEach((e, i) => { if (e.mate) { two.add(i); mate.set(e.arm, i) } }); const other = new Map([...two].map((e) => [e, mate.get(net.edges[e].mate)])), W = [0.75, 1.75, 1.85, 1.75, 1.3]
    // Кузов: прямоугольник; накладываются, если ни одна сторона их не разделяет
    const box = (i) => { const c = Math.cos(S.yaw[i]), q = Math.sin(S.yaw[i]), l = S.size[i] / 2, w = W[S.kind[i]] / 2; return [[l, w], [l, -w], [-l, -w], [-l, w]].map(([a, b]) => [S.X[i] + q * a + c * b, S.Z[i] + c * a - q * b]) }
    const apart = (A, B) => { for (const r of [A, B]) for (let k = 0; k < 2; k++) { const n = [r[k + 1][1] - r[k][1], r[k][0] - r[k + 1][0]], p = (s) => s.map((v) => v[0] * n[0] + v[1] * n[1]), a = p(A), b = p(B); if (Math.max(...a) <= Math.min(...b) || Math.max(...b) <= Math.min(...a)) return true } return false }
    const hard = [], hitBy = new Set(), jam = new Set(), wait = new Map(), long = new Map(), rights = new Map(); let pairs = 0, pass = 0; const sides = [[0, 0], [0, 0]], first = (e) => { const p = net.phases[net.sig[e]], q = net.phases[net.sig[other.get(e)]]; return p.at < q.at ? 0 : 1 }
    for (let n = 0; n < T; n++) {
      const v0 = S.v.slice(), e0 = S.edge.slice(), c0 = S.conn.slice(); S.step(); const inside = new Map()
      for (let i = 0; i < S.count; i++) {
        const e = S.edge[i]; if (e < 0) continue
        if (e !== e0[i] && e0[i] >= 0 && two.has(e0[i])) { pass++; if (net.bend[c0[i]] > 0) rights.set(e0[i], (rights.get(e0[i]) || 0) + 1) }
        // Внутри: от стоп-линии до выхода хвоста
        const c = S.past[i] >= 0 ? S.past[i] : two.has(e) && S.hold[i] >= 0 && net.len[e] - S.s[i] - net.halt[e] - S.size[i] / 2 < 0 ? S.hold[i] : -1, f = c < 0 ? -1 : net.from[c]
        if (f >= 0 && two.has(f)) (inside.get(f) || inside.set(f, []).get(f)).push([i, c])
        if (two.has(e) && S.v[i] < 0.3 && S.ahead[i] < 0 && S.conn[i] >= 0 && net.bend[S.conn[i]] > 0) { const w = (wait.get(i) || 0) + 0.1; wait.set(i, w); if (w > 3 * net.phases[net.sig[e]].cycle) long.set(at(e), w.toFixed(0) + ' с') } else if (wait.has(i)) wait.delete(i)
      }
      for (const [f, l] of inside) { const o = inside.get(other.get(f)); if (!o || f > other.get(f)) continue
        for (const [i, c] of l) for (const [j, d] of o) { pairs++; if (!apart(box(i), box(j))) hitBy.add(`${at(f)} ${net.bend[c]}/${net.bend[d]}`) } }
      // Встречный прямой резко тормозит, пока внутри чужой правый поворот, а не из-за своей передней машины
      for (const e of two) { const o = other.get(e); if (!(inside.get(o) || []).some(([, c]) => net.bend[c] > 0)) continue; for (let l = net.rowOff[e]; l < net.rowOff[e + 1]; l++) { const i = S.head[l]; if (i >= 0 && e0[i] === e && net.bend[S.conn[i]] < 1 && S.hold[i] < 0 && S.light[net.sig[e]] === 2 && net.len[e] - S.s[i] < 60 && (S.v[i] - v0[i]) / 0.1 < -4.05) hard.push(`${at(e)} ${((S.v[i] - v0[i]) / 0.1).toFixed(1)}`) } }
      for (const e of two) for (const [i, c] of inside.get(e) || []) if (net.bend[c] > 0 && S.edge[i] !== e0[i] && e0[i] === e) sides[first(e)][S.light[net.sig[other.get(e)]] ? 0 : 1]++
      for (const e of two) { const g = S.light[net.sig[e]]; if (!g && !S.light[net.sig[other.get(e)]]) for (const [i] of inside.get(e) || []) { const ph = net.phases[net.sig[e]], b = net.phases[net.sig[other.get(e)]], since = Math.min(...[ph, b].map((p) => (((S.st.t + p.shift - p.at) % p.cycle) + p.cycle) % p.cycle - p.len - 3)); if (since > 8 && S.v[i] < 0.3 && S.since[i] > 3 && S.edge[i] === e) jam.add(`${at(e)} ${since.toFixed(0)} с`) } }
    }
    const nets = [...two].filter((e) => net.live[e] && [...Array(net.succOff[e + 1] - net.succOff[e])].some((_, k) => net.bend[net.succOff[e] + k] > 0)), say = (l) => [...l].slice(0, 5).join(' | ')
    ok(`встречному не приходится резко тормозить: ${hard.length} ${say(hard)}`, !hard.length); ok(`кузова встречных внутри не накладываются (${pairs} пар): ${hitBy.size} ${say(hitBy)}`, !hitBy.size && pairs > 100)
    ok(`направо едут и в просвет, и в своё время: первая сторона ${sides[0].join(' и ')}, вторая ${sides[1].join(' и ')}`, sides.flat().every((v) => v > 50)); ok(`никто не ждёт поворота дольше трёх циклов: ${long.size} ${say([...long].map((v) => v.join(' ')))}`, !long.size); ok(`после красного внутри никто не застрял: ${jam.size} ${say(jam)}`, !jam.size)
    const dry = nets.filter((e) => !rights.get(e)); console.log(`   подъездов ${two.size}, с правым поворотом ${nets.length}, проехало ${pass}, без единого поворота ${dry.length}: ${dry.slice(0, 6).map(at).join(' | ')}`)
  },
  jam() { const { S } = build(city, 6000, 6000, 60); const l = []; for (let m = 0; m < 8; m++) { run(S, 900); const q = speed(S); l.push(q.kmh); console.log(`   ${(m + 1) * 15} мин: ${q.kmh.toFixed(1)} км/ч, дольше 3 мин стоят ${q.still}, поездок ${S.st.done}, убрано ${S.st.gone}`) } ok(`за 2 часа в час пик район не встаёт: ${l[0].toFixed(1)} → ${l.at(-1).toFixed(1)} км/ч`, l.at(-1) > l[0] * 0.8); ok(`убранных машин ${S.st.gone} на ${S.st.done} поездок (предел 0,5 %)`, S.st.gone <= S.st.done * 0.005) } }
for (const k in part) if (!only || only === k) part[k]()
