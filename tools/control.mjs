// Управление светофором: ступени и режимы на всех перекрёстках. node tools/control.mjs [clock|random|rin|queue|flash] — без имени все; части независимы
import fs from 'node:fs'
import zlib from 'node:zlib'
globalThis.location ??= { search: '' }
const { junctions, plain, lightOf, leftOf, YELLOW } = await import('../src/junctions.js'), { control, stagesOf } = await import('../src/traffic/control.js')
const city = JSON.parse(zlib.gunzipSync(fs.readFileSync('web/city.bin'))), ok = (n, v) => { if (!v) process.exitCode = 1; console.log(v ? 'ДА ' : 'НЕТ', n) }
const G = junctions(plain(city.roads), city.furn.traffic_signals).groups.map((g) => { const m = new Map(); for (const a of g.arms) m.set(a.phase.i, a.phase); return [...m].sort((a, b) => a[0] - b[0]).map((q) => q[1]) })
const { build, RUSH } = await import('../src/traffic/engine.js'), rush = (warm) => { const r = build(city, RUSH, RUSH, 60); r.go = (sec, f) => { for (let i = 0; i < sec * 10; i++) { r.S.step(); f?.() } }; r.go(warm); return r }, X = junctions(plain(city.roads), city.furn.traffic_signals).groups, RIN = X.reduce((b, g, i) => (Math.hypot(g.x + 2010, g.z + 1440) < Math.hypot(X[b].x + 2010, X[b].z + 1440) ? i : b), 0)
const dice = (q) => () => ((q = (q * 1664525 + 1013904223) >>> 0), q / 4294967296), DT = 0.1
const part = {
  clock() {
    let bad = 0, far = 0, n = 0; G.forEach((P, g) => { let t = 60 + g * 7.3; const c = control(P, t); for (const end = t + 3 * P[0].cycle; t < end; ) { t += DT; c.step(DT, t); P.forEach((p, i) => { n++; const near = [t - 0.15, t, t + 0.15].map((v) => lightOf(p, v)); if (!near.includes(c.light[i])) bad++; else if (c.light[i] === lightOf(p, t) && near.every((v) => v === near[0]) && Math.abs(c.left[i] - leftOf(p, t)) > 0.25) far++ }) } })
    ok(`программа через управление совпадает с часами на ${G.length} перекрёстках: свет не тот ${bad}, секунды не те ${far} из ${n}`, !bad && !far && n > 1e5)
  },
  random() {
    const why = {}, say = (k, g) => { (why[k] ||= new Set()).add(g) }; let slow = 0, greens = 0, back = 0; const print = []
    for (const run of [0, 1]) { let sum = 0
      G.forEach((P, g) => {
        const rnd = dice(91 + g), n = P.length, { stages, pause } = stagesOf(P), pals = P.map((_, i) => P.map((_, j) => stages.some((s) => s.on.includes(i) && s.on.includes(j)))); let t = 60 + rnd() * 300; const c = control(P, t), was = Uint8Array.from(P, (p) => lightOf(p, t)), since = P.map((p) => (lightOf(p, t) === 2 ? p.len - leftOf(p, t) : lightOf(p, t) === 1 ? YELLOW - leftOf(p, t) : 0)), dark = P.map(() => 99); let next = t + rnd() * 20, need = P.map(() => 0), right = P.map(() => 0)
        const look = () => { for (let i = 0; i < n; i++) { const a = was[i], b = c.light[i]
          if (a === b) { since[i] += DT; if (!b) dark[i] += DT } else { if (a === 0 && b === 1) say('с красного в жёлтый', g); if (a === 2 && b !== 1) say('с зелёного мимо жёлтого', g); if (a === 2 && since[i] < 6.85) say('зелёный короче 7 с', g); if (a === 1 && Math.abs(since[i] - 3) > 0.15) say('жёлтый не 3 с', g); if (a === 1 && b) say('жёлтый не в красный', g); if (a === 3 && b !== 1) say('мигающий мимо жёлтого', g); if (b === 0) dark[i] = 0; if (b === 2) greens++; since[i] = 0 }
          if (b === 2 && a !== 2 && dark[i] + DT < pause - 0.15) say('снова зелёный раньше паузы', g)
          if (b === 2 && a !== 2) for (let j = 0; j < n; j++) if (j !== i && !pals[i][j] && c.light[j] !== 2 && (c.light[j] || dark[j] + DT < pause - 0.15)) say('зелёный раньше паузы', g + (process.env.DBG ? `:${i}/${j} свет ${c.light[j]} темно ${dark[j].toFixed(2)} пауза ${pause.toFixed(2)} ${c.mode}` : ''))
          if (b === 3 && c.light.some((v) => v !== 3)) say('мигает не везде', g); for (let j = 0; j < i; j++) if (!pals[i][j] && [1, 2].includes(b) && c.light[j] === 2) say('горят две чужие', g); sum = (sum * 31 + b + 1) % 1e9 } was.set(c.light) }
        for (let k = 0; k < 6000; k++) { t += DT; if (t > next) { next = t + (rnd() < 0.5 ? 0.1 + rnd() * 2 : rnd() ** 2 * 60); c.set({ mode: ['manual', 'queue', 'flash', 'clock'][(rnd() * 4) | 0], sec: rnd() < 0.5 ? stages.map(() => rnd() * 100 - 5) : undefined, hold: rnd() < 0.3 ? (rnd() * stages.length) | 0 : -1 }, t); need = P.map(() => (rnd() < 0.5 ? (rnd() * 9) | 0 : 0)); right = need.map((v) => (rnd() * (v + 1)) | 0) } c.step(DT, t, need, right); look() }
        c.set({ mode: 'clock' }, t); const t0 = t; while (!c.done && t - t0 < 9e3) (t += DT), c.step(DT, t), look(); const d = (t - t0 - 90) / P[0].cycle; if (d > 2) slow++; for (let k = 0; k < 1500; k++) { t += DT; c.step(DT, t); if (P.some((p, i) => c.light[i] !== lightOf(p, t))) back++ }
      }); print.push(sum) }
    for (const k of ['с красного в жёлтый', 'с зелёного мимо жёлтого', 'зелёный короче 7 с', 'жёлтый не 3 с', 'жёлтый не в красный', 'мигающий мимо жёлтого', 'мигает не везде', 'зелёный раньше паузы', 'снова зелёный раньше паузы', 'горят две чужие']) ok(`${k}: ${why[k]?.size || 0} перекрёстков ${[...(why[k] || [])].slice(0, 5)}`, !why[k])
    ok(`зелёный включался ${greens} раз; возврат дольше двух циклов ${slow}; после возврата не по часам ${back}`, greens > 2000 && !slow && !back); ok('то же зерно — тот же результат', print[0] === print[1])
  },
  rin() {
    const r = rush(360), C = r.C, g = C.groups[RIN], out = (a, b) => { let q = 0; for (let i = a; i < b; i++) q += g.q[i % 700]; return q / (b - a) }; C.watch(RIN); const was = C.report(); let other = [0, 0]; const rest = () => g.ids.slice(1).reduce((s, id) => s + C.scan(id)[0], 0); const mean = (sec) => { let s = 0, n = 0; r.go(sec, () => { if (++n % 10 === 0) s += rest() }); return s / (n / 10) }
    other[0] = mean(141); C.set(RIN, { mode: 'manual', hold: 0 }); r.go(60); other[1] = mean(120); r.go(120); const now = C.report(); ok(`Рин Кхам, держим одну сторону: очередь остальных ${other.map((v) => v.toFixed(0)).join(' → ')}, ожидание ${now.before.wait.toFixed(0)} → ${now.after.wait.toFixed(0)} с, перекрёсток виден (${was.stages.length} ступеней)`, other[1] > other[0] * 1.5 && now.ready && now.after.wait > now.before.wait)
    C.set(RIN, { mode: 'clock' }, 0); r.go(600); const end = mean(141); ok(`через 10 минут после возврата очередь ${end.toFixed(0)}, управления нет`, end < other[0] * 1.25 && !C.run.has(RIN))
  },
  queue() {
    const L = [0, 1].map((on) => { const r = rush(300), C = r.C; const q = X.map((_, i) => [C.groups[i].ids.reduce((s, id) => s + C.scan(id)[0], 0), i]); r.top = q; return [r, C, on] }), top = L[0][0].top.sort((a, b) => b[0] - a[0]).slice(0, 10).map((v) => v[1])
    const w = L.map(([r, C, on]) => { if (on) for (const i of top) C.set(i, { mode: 'queue' }); let q = 0, n = 0; const p0 = top.reduce((s, i) => s + C.groups[i].gates.reduce((a, e) => a + r.S.gate[e], 0), 0); r.go(900, () => { if (++n % 10 === 0) for (const i of top) for (const id of C.groups[i].ids) q += C.scan(id)[0] }); const went = top.reduce((s, i) => s + C.groups[i].gates.reduce((a, e) => a + r.S.gate[e], 0), 0) - p0; return [q / went, went] })
    ok(`по очереди машин, десять загруженных: простой на машину ${w[0][0].toFixed(1)} → ${w[1][0].toFixed(1)} с, проехало ${w[0][1]} → ${w[1][1]}`, w[1][0] <= w[0][0] * 1.05)
  },
  flash() {
    const r = rush(300), r0 = rush(300), C = r.C, one = X.map((_, i) => i).filter((i) => C.single(i)).sort((a, b) => X[b].mates.size - X[a].mates.size || C.groups[b].ids.reduce((s, id) => s + C.scan(id)[0], 0) - C.groups[a].ids.reduce((s, id) => s + C.scan(id)[0], 0)).slice(0, 5); const lost = [0, 0], ends = one.flatMap((i) => C.groups[i].ids.flatMap((id) => C.segs[id].map((v) => v[0]))), count = (q, k) => { const S = q.S; for (const e of ends) for (let l = q.net.rowOff[e]; l < q.net.rowOff[e + 1]; l++) for (let a = S.tail[l]; a >= 0; a = S.ahead[a]) if (S.since[a] > 299.9) lost[k]++ }; for (const i of one) C.set(i, { mode: 'flash' }); ok('на большом перекрёстке мигающий не включается', !C.set(RIN, { mode: 'flash' }) && !C.run.has(RIN)); const gates = new Set(one.flatMap((i) => C.groups[i].gates)); let worst = 0, n = 0; const S = r.S, inside = new Map()
    r.go(600, () => { count(r, 0); if (++n % 10) return; for (let i = 0; i < S.count; i++) { const e = S.edge[i], q = e >= 0 && ((S.past[i] >= 0 && gates.has(r.net.from[S.past[i]])) || (gates.has(e) && S.hold[i] >= 0 && r.net.len[e] - S.s[i] - r.net.halt[e] - S.size[i] / 2 < 0)); if (q && S.v[i] < 0.3) { const w = (inside.get(i) || 0) + 1; inside.set(i, w); if (w > worst) worst = w } else inside.delete(i) } }); r0.go(600, () => count(r0, 1)); const lit = one.map((i) => C.run.get(i).light[0])
    ok(`мигающий на ${one}: внутри стоят не дольше ${worst} с, свет ${lit}`, worst < 60 && lit.every((v) => v === 3)); ok(`убрано по застою на их подъездах ${lost[0]}, со светофором ${lost[1]}`, lost[0] <= lost[1])
  }
}
for (const k of process.argv[2] ? [process.argv[2]] : Object.keys(part)) await part[k]()
