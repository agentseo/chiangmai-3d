// Модель движения в целом, без графики. node tools/traffic.mjs [twin|demand|queue|jam|skip|turn|weave|night|morning|evening|heat|sync] — без имени все; части независимы
import fs from 'node:fs'
import zlib from 'node:zlib'
import { build, remote, tick, crowdAt, RUSH } from '../src/traffic/engine.js'
const city = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin'))), only = process.argv[2], ok = (n, v) => { if (!v) process.exitCode = 1; console.log(v ? 'ДА ' : 'НЕТ', n) }
const run = (S, sec) => { for (let i = 0; i < sec * 10; i++) S.step() }, speed = (S) => { let n = 0, s = 0, still = 0; for (let i = 0; i < S.count; i++) if (S.edge[i] >= 0) { n++; s += S.v[i]; if (S.since[i] > 180) still++ } return { kmh: (s / n) * 3.6, still, n } }
const hours = (h, goal) => { const { S, net } = build(city, RUSH, Math.round(RUSH * crowdAt(h)), 60); run(S, 300); let m = 0, t = 0; for (let n = 0; n < 3000; n++) { S.step(); if (n % 10) continue; for (let i = 0; i < S.count; i++) { const e = S.edge[i]; if (e >= 0 && net.k[e] <= 3) (m += S.v[i]), t++ } } const v = (m / t) * 3.6; ok(`${h} ч, крупные улицы: ${v.toFixed(1)} км/ч, у TomTom ${goal} (допуск 15 %)`, Math.abs(v / goal - 1) < 0.15) }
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
  // Байки юркие, машины держат ряд: кто как часто перестраивается, ездят ли байки между рядами и не задевают ли там машин
  // Скорость на крупных улицах, как у TomTom: весь путь / всё время. Пять минут разгона, пять минут замера
  night() { hours(1, 37.5) }, morning() { hours(8, 24.3) }, evening() { hours(18, 20.2) },
  // Раскраска карты: у каждой улицы есть линия и цвет, вечером красного больше, чем ночью
  heat() { const red = [1, 18].map((h) => { const { S, H } = build(city, RUSH, Math.round(RUSH * crowdAt(h)), 60); for (let i = 0; i < 1800; i++) S.step(), H.note(); const l = H.lines(), v = H.levels(); ok(`${h} ч: линий ${l.length}, цветов столько же, точки настоящие`, l.length > 1000 && l.length === v.length && l.every((q) => q[2].length >= 4 && q[2].every(Number.isFinite))); return v.filter((q) => q === 2).length / v.length }); ok(`красных отрезков ночью ${(red[0] * 100).toFixed(1)} %, вечером ${(red[1] * 100).toFixed(1)} %`, red[1] > red[0] * 2) },
  // Обмен с потоком: час меняют в случайный миг и сразу открывают карту. Поток здесь ненастоящий, но правила те же: четыре снимка, ответ с задержкой
  sync() {
    let q = 5, now = 0, box = [], w = null; const rnd = () => ((q = (q * 1664525 + 1013904223) >>> 0), q / 4294967296), STRIDE = 6
    globalThis.Worker = class { constructor() { w = this; this.T = 60; this.pool = 4; this.want = 0; this.mine = box = [] } postMessage(d) { this.at = Math.max(this.at || 0, now + 0.001); this.mine.push([this.at, () => this.take(d)]) }
      take(d) { const say = (m) => this.mine.push([now + 0.001 + rnd() * 0.004, () => this.onmessage({ data: m })]); if (d.city) return say({ ready: true }); if (d.cars) this.pool++; if (d.streets) return say({ levels: [this.want], lines: d.streets > 1 ? [] : null }); if (d.t === undefined) return
        if (d.want !== undefined) { this.want = d.want; if (d.now) this.T = d.t } if (d.t - this.T > 5) this.T = d.t; do this.T += 0.1; while (this.T < d.t + 0.2 * (d.rate || 1)); if (!this.pool) return; this.pool--; const c = new Float32Array(STRIDE); c[0] = this.T; say({ t: this.T, cars: c }) } }
    const real = performance.now; performance.now = () => 1e4 + now * 1000
    let froze = 0, wrong = 0, back = 0; const city = { roads: [], signs: [], furn: {}, box: [] }
    for (let n = 0; n < 400; n++) {
      now = 0; const all = [{ x: 0 }], m = remote(city, all, 1, 60), pass = (s, f) => { for (const end = now + s; now < end; ) { now += 1 / 60; for (;;) { box.sort((a, b) => a[0] - b[0]); if (!box.length || box[0][0] > now) break; box.shift()[1]() } f() } }; let t = 60, x = 0; const eye = { x: 0, z: 0 }, scene = () => { t += 1 / 60; m.frame(1 / 60, t, eye) }
      pass(1 + rnd(), scene); const hour = 100 + n; m.crowd(hour, rnd() < 0.7); if (rnd() < 0.5) pass(rnd() * 0.05, scene); let seen = null; pass(0.3, () => (seen = m.streets())); if (w.want !== hour || seen?.levels[0] !== hour) wrong++
      pass(0.5, scene); x = all[0].x; pass(1, () => { scene(); if (all[0].x < x - 0.11) back++; x = all[0].x }); if (Math.abs(all[0].x - t) > 0.3) froze++
    }
    // Движение в четыре раза быстрее: на быстром потоке идёт почти вчетверо, на медленном просто медленнее, но без скачков
    const four = [0.004, 0.3].map((slow) => { now = 0; const all = [{ x: 0 }], m = remote(city, all, 1, 60); let t = 60, c = 60, x = 0, jump = 0; const eye = { x: 0, z: 0 }, plain = w.take; w.take = function (d) { const l = this.mine.length; plain.call(this, d); for (const q of this.mine.slice(l)) q[0] = now + slow }
      for (let i = 0; i < 1200; i++) { now += 1 / 60; for (;;) { box.sort((a, b) => a[0] - b[0]); if (!box.length || box[0][0] > now) break; box.shift()[1]() } t += 1 / 60; const was = c; c = i < 60 ? t : tick(c, c + 4 / 60, m.limit()); m.frame(1 / 60, c, eye, i < 60 ? 1 : 4); if (i > 70 && (c < was || all[0].x < x - 1e-3 || all[0].x > x + 0.85)) jump++; x = all[0].x } return [(c - 61) / 19, jump, Math.abs(x - c)] })
    ok(`движение ×4: быстрый поток ×${four[0][0].toFixed(1)}, медленный ×${four[1][0].toFixed(1)}, скачков ${four[0][1]} и ${four[1][1]}`, four[0][0] > 3.6 && four[1][0] > 0.5 && !four[0][1] && !four[1][1])
    delete globalThis.Worker; performance.now = real; ok(`новый час и сразу карта, 400 раз: замерло ${froze}, карта со старым часом ${wrong}, скачков назад ${back}`, !froze && !wrong && !back)
  },
  weave() {
    const { S, net } = build(city, 6000, 6000, 60, 180), q = () => ({ n: 0, back: 0, m: 0, t: 0, gap: 0 }), R = [q(), q()], last = new Map(), W = [0.75, 1.75, 1.85, 1.75, 1.3]; let side = 0, touch = 0, by = 0, rush = 0, top = 0
    for (let n = 0; n < 1800; n++) {
      const e0 = S.edge.slice(), r0 = S.row.slice(); S.step()
      for (let i = 0; i < S.count; i++) { const e = S.edge[i]; if (e < 0) continue; const o = R[S.kind[i] ? 1 : 0]; o.t += 0.1; o.m += S.v[i] * 0.1; if (S.row[i] >= net.L[e]) o.gap += 0.1; if (e === e0[i] && S.row[i] !== r0[i]) { o.n++; const p = last.get(i); if (p && n - p[0] < 100 && p[1] === S.row[i]) o.back++; last.set(i, [n, r0[i]]) } }
      if (n % 50 === 0) for (let i = 0; i < S.count; i++) { const e = S.edge[i], L = net.L[e]; if (e < 0 || S.row[i] < L) continue; side++; top = Math.max(top, S.v[i]); const fx = Math.sin(S.yaw[i]), fz = Math.cos(S.yaw[i]); let hit = false; for (let l = net.rowOff[e]; l < net.rowOff[e] + L; l++) for (let a = S.head[l]; a >= 0; a = S.behind[a]) { const dx = S.X[a] - S.X[i], dz = S.Z[a] - S.Z[i]; if (S.v[a] < 0.5 && Math.abs(S.s[a] - S.s[i]) < 2 && (L < 2 || Math.abs(S.row[i] - L + 0.5 - S.row[a]) < 1)) { by++; if (S.v[i] > 6.5) rush++ } if (Math.abs(dx * fx + dz * fz) < (S.size[a] + S.size[i]) / 2 - 0.2 && Math.abs(dx * fz - dz * fx) < (W[S.kind[a]] + W[0]) / 2 - 0.05) hit = true } if (hit) touch++ }
    }
    const [b, c] = R.map((o) => (o.n / o.m) * 1000), pc = (a, z) => ((100 * a) / z).toFixed(1)
    ok(`байки перестраиваются чаще машин: ${b.toFixed(1)} и ${c.toFixed(1)} раза на км`, b > c * 2 && c < 1.5); ok(`туда-обратно за 10 секунд: машины ${pc(R[1].back, R[1].n)} %, байки ${pc(R[0].back, R[0].n)} %`, R[1].back < R[1].n * 0.05 && R[0].back < R[0].n * 0.25)
    ok(`между рядами байки проводят ${pc(R[0].gap, R[0].t)} % времени, машины ${pc(R[1].gap, R[1].t)} %`, R[0].gap > R[0].t * 0.1 && !R[1].gap); ok(`байки едут быстрее машин: ${((R[0].m / R[0].t) * 3.6).toFixed(1)} и ${((R[1].m / R[1].t) * 3.6).toFixed(1)} км/ч`, R[0].m / R[0].t > R[1].m / R[1].t); ok(`в междурядье задевают машину: ${pc(touch, side)} % положений`, side > 1000 && touch < side * 0.04)
    ok(`в междурядье не быстрее ${(top * 3.6).toFixed(0)} км/ч, мимо стоящих быстрее 23 км/ч: ${rush} из ${by}`, by > 200 && top < 9.3 && rush < by * 0.02)
  },
  jam() { const { S } = build(city, 6000, 6000, 60); const l = []; for (let m = 0; m < 8; m++) { run(S, 900); const q = speed(S); l.push(q.kmh); console.log(`   ${(m + 1) * 15} мин: ${q.kmh.toFixed(1)} км/ч, дольше 3 мин стоят ${q.still}, поездок ${S.st.done}, убрано ${S.st.gone}`) } ok(`за 2 часа в час пик район не встаёт: ${l[0].toFixed(1)} → ${l.at(-1).toFixed(1)} км/ч`, l.at(-1) > l[0] * 0.8); ok(`убранных машин ${S.st.gone} на ${S.st.done} поездок (предел 0,5 %)`, S.st.gone <= S.st.done * 0.005) } }
for (const k in part) if (!only || only === k) part[k]()
