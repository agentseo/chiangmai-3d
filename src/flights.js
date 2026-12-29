// Рейсы: садятся с юга, рулят к вокзалу, стоят, выталкиваются хвостом вперёд и взлетают на север. Только движение, без графики: проверяет tools/flights.mjs.
// Приборная посадка (ILS) в Чиангмае есть только на полосу 36, то есть с юга (AIP Thailand, VTCC AD 2.19). Взлёт в ту же сторону — допущение: ветра здесь нет.
// Сколько рейсов в час. Итог дня настоящий: 29.12.2026 по табло 114 вылетов и 115 прилётов. Настоящие и два отрезка: вылеты 06:25–08:25 и прилёты 17:00–18:15; остальные часы разложены на глаз.
// Больше 13 прилётов и 12 вылетов в час аэропорт не принимает, с 02:00 до 06:00 летают только экстренные (CAAT, зима 2026/27)
export const DEP = [0, 0, 0, 0, 0, 0, 4, 3, 8, 8, 8, 8, 7, 7, 7, 7, 7, 7, 8, 8, 7, 6, 3, 1], ARR = [0, 0, 0, 0, 0, 0, 1, 6, 7, 8, 8, 7, 7, 7, 7, 7, 8, 10, 9, 8, 6, 5, 3, 1]
// Час на часах стоит, пока его не передвинут, поэтому рейсы идут втрое чаще настоящего
export const PACE = 3, GAP = 185
const hyp = Math.hypot, GLIDE = 0.0524, TOUCH = 380, FAR = 6500, VREF = 70
const track = (pts) => {
  const p = [pts[0]]; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], l = hyp(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 2)); if (l > 0.01) for (let k = 1; k <= n; k++) p.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]) }
  let q = p; for (let pass = 0; pass < 3; pass++) q = q.map((_, i) => { const k = Math.min(i, q.length - 1 - i, 7); let x = 0, z = 0; for (let j = i - k; j <= i + k; j++) (x += q[j][0]), (z += q[j][1]); return [x / (2 * k + 1), z / (2 * k + 1)] })
  const l = [0]; for (let i = 1; i < q.length; i++) l.push(l[i - 1] + hyp(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]))
  const yaw = q.map((_, i) => { const a = q[Math.max(0, i - 2)], b = q[Math.min(q.length - 1, i + 2)]; return Math.atan2(b[0] - a[0], b[1] - a[1]) }), turn = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)))
  const v = yaw.map((y, i) => (Math.max(turn(y, yaw[Math.max(0, i - 7)]), turn(y, yaw[Math.min(q.length - 1, i + 7)])) > 0.16 ? 5.5 : 12)); return { p: q, l, yaw, v, len: l.at(-1) }
}
const along = (t, d) => { let a = 0, b = t.l.length - 1; if (d >= t.len) return b; while (b - a > 1) { const m = (a + b) >> 1; t.l[m] <= d ? (a = m) : (b = m) } return a }
const place = (o, t, d, back) => { const i = along(t, Math.max(0, d)), j = Math.min(i + 1, t.l.length - 1), k = j > i ? Math.min(1, (d - t.l[i]) / (t.l[j] - t.l[i] || 1)) : 0, da = Math.atan2(Math.sin(t.yaw[j] - t.yaw[i]), Math.cos(t.yaw[j] - t.yaw[i])); o.x = t.p[i][0] + (t.p[j][0] - t.p[i][0]) * k; o.z = t.p[i][1] + (t.p[j][1] - t.p[i][1]) * k; o.yaw = t.yaw[i] + da * k + (back ? Math.PI : 0) }
export function flights({ south, north, taxi, stands }) {
  const L = hyp(north[0] - south[0], north[1] - south[1]), u = [(north[0] - south[0]) / L, (north[1] - south[1]) / L], on = (s) => [south[0] + u[0] * s, south[1] + u[1] * s], S = (p) => (p[0] - south[0]) * u[0] + (p[1] - south[1]) * u[1], off = (p) => Math.abs((p[0] - south[0]) * u[1] - (p[1] - south[1]) * u[0]), head = Math.atan2(u[0], u[1])
  // ── Дороги рулёжек ── у стоянки прибавляем точку, где её ось пересекает рулёжку перрона
  const key = (p) => Math.round(p[0] * 10) + ',' + Math.round(p[1] * 10), lines = taxi.map((l) => l.slice()), nodes = new Map(), link = (a, b) => { const k = key(a); (nodes.get(k) || nodes.set(k, { p: a, to: [] }).get(k)).to.push(key(b)) }
  for (const q of stands) { const d = [-Math.sin(q.yaw), -Math.cos(q.yaw)]; let best = 1e9, at = null; for (const l of lines) for (let i = 1; i < l.length; i++) { const [a, b] = [l[i - 1], l[i]], ex = b[0] - a[0], ez = b[1] - a[1], D = d[0] * ez - d[1] * ex; if (Math.abs(D) < 1e-6) continue; const t = ((a[0] - q.x) * ez - (a[1] - q.z) * ex) / D, k = ((a[0] - q.x) * d[1] - (a[1] - q.z) * d[0]) / D; if (t > 20 && t < best && k >= 0 && k <= 1) (best = t), (at = [l, i]) } if (!at) continue; q.lane = [q.x + d[0] * best, q.z + d[1] * best]; at[0].splice(at[1], 0, q.lane) }
  for (const l of lines) for (let i = 1; i < l.length; i++) (link(l[i - 1], l[i]), link(l[i], l[i - 1]))
  const bend = (a, b, c) => Math.abs(Math.atan2((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])))
  // Кратчайший путь без крутых поворотов: самолёт не разворачивается на месте
  const route = (from, a, b) => { const A = key(a), B = key(b), best = new Map(), open = [{ d: 0, k: A, prev: from, up: null }]; while (open.length) { let m = 0; for (let i = 1; i < open.length; i++) if (open[i].d < open[m].d) m = i; const o = open.splice(m, 1)[0], n = nodes.get(o.k); if (o.k === B) { const r = []; for (let q = o; q; q = q.up) r.unshift(nodes.get(q.k).p); return r } const tag = o.k + '<' + (o.prev ? key(o.prev) : ''); if (best.has(tag)) continue; best.set(tag, 1); for (const k of n.to) { const p = nodes.get(k).p, t = o.prev ? bend(o.prev, n.p, p) : 0; if (t < 1.75 && !(off(p) < 40 && k !== B)) open.push({ d: o.d + hyp(p[0] - n.p[0], p[1] - n.p[1]) + 60 * t * t, k, prev: n.p, up: o }) } } return null }
  const gates = [...nodes.values()].map((n) => n.p).filter((p) => off(p) < 4 && S(p) > -5 && S(p) < L + 5).sort((p, q) => S(p) - S(q)), exits = gates.filter((p) => S(p) > 1800), entry = gates[0]
  for (const q of stands) {
    if (!q.lane) continue; let way = null; for (const e of exits) { const r = route(on(S(e) - 60), e, q.lane); if (r) { way = [e, r]; break } } const out = route(null, q.lane, entry); if (!way || !out) continue
    const a = out[0], b = out[1], l = hyp(b[0] - a[0], b[1] - a[1]), back = [a[0] - ((b[0] - a[0]) / l) * 55, a[1] - ((b[1] - a[1]) / l) * 55]
    q.leave = S(way[0]) - 60; q.in = track([on(q.leave), ...way[1], [q.x, q.z]]); q.push = track([[q.x, q.z], a, back]); q.out = track([back, ...out, on(S(entry) + 110)]); q.start = S(entry) + 110; q.stop = q.out.l[q.out.p.findIndex((p, i) => off(p) < 80 && q.out.l[i] > q.out.len * 0.6)]; q.ready = true
  }
  const bays = stands.filter((q) => q.ready), list = []; let hour = 17, next = 0, id = 0, seed = 7, clock = 0, last = null; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, rate = () => (DEP[Math.floor(hour) % 24] + ARR[Math.floor(hour) % 24]) / 2, gap = () => (rate() ? Math.max(GAP, (3600 / rate() / PACE) * (0.88 + rnd() * 0.24)) : 1e9)
  const taxiing = (o) => o.mode === 'turn', landing = (o) => (o.mode === 'in' ? (TOUCH - o.s) / VREF : 1e9)
  // Полоса свободна для взлёта: никто не садится ближе 76 секунд, никто по ней не катится
  const clear = (me) => list.every((o) => o === me || (landing(o) > 76 && o.mode !== 'roll' && !(o.mode === 'go' && o.y < 60) && !(o.mode === 'turn' && off([o.x, o.z]) < 60)))
  const follow = (o, t, dt, stop, cap, back) => {
    const i = along(t, o.d); let want = Math.min(cap, t.v[i]); for (let j = i; j < t.l.length && t.l[j] < o.d + 60; j++) want = Math.min(want, Math.sqrt(t.v[j] ** 2 + 1.4 * (t.l[j] - o.d))); want = Math.min(want, Math.sqrt(Math.max(0, 1.2 * (stop - o.d))) + 0.15)
    // Впереди на пути чужой самолёт — ждём. Кто уже выталкивается, тот никого не ждёт: перед началом он убедился, что рядом пусто
    if (!back) for (const q of list) { if (q === o || q.y > 1 || (q.mode !== 'turn' && q.mode !== 'roll')) continue; for (let e = 24; e <= 96; e += 12) { const p = t.p[along(t, Math.min(t.len, o.d + e))]; if (hyp(p[0] - q.x, p[1] - q.z) < 44 && hyp(o.x - q.x, o.z - q.z) > 1) { want = 0; break } } }
    o.v += Math.max(-1.6 * dt, Math.min(0.9 * dt, want - o.v)); if (o.v < 0) o.v = 0; o.d = Math.min(stop, o.d + o.v * dt); place(o, t, o.d, back)
  }
  const air = (o) => { const p = on(o.s); o.x = p[0]; o.z = p[1]; o.yaw = head }
  const one = (o, dt) => {
    const q = o.bay; o.t += dt
    if (o.mode === 'in') { o.s += o.v * dt; const h = (TOUCH - o.s) * GLIDE; o.y = h > 8 ? h : Math.max(0, 8 * Math.exp((h - 8) / 6) - 0.55); o.tilt = o.y < 14 ? 0.035 + 0.045 * (1 - o.y / 14) : 0.035; o.power = o.y < 6 ? 0.16 : 0.36; air(o); if (o.y <= 0) { o.mode = 'roll'; o.t = 0; o.bump = clock } }
    else if (o.mode === 'roll') { o.tilt = Math.max(0, o.tilt - dt * 0.03); const left = q.leave - o.s, need = (o.v * o.v - 100) / 2 / Math.max(1, left); o.v = Math.max(10, o.v - dt * (o.v > 32 ? Math.max(2.3, need) : o.v > 20 && left > 400 ? 0.5 : Math.max(0, need))); o.s += o.v * dt; o.power = o.t > 2 && o.v > 34 ? 0.78 : 0.14; air(o); if (o.s >= q.leave) { o.mode = 'turn'; o.leg = 'in'; o.d = o.s - q.leave } }
    else if (o.mode === 'turn' && o.leg === 'in') { follow(o, q.in, dt, q.in.len, 12); o.tilt = 0; o.power = 0.15; if (q.in.len - o.d < 0.05) { o.mode = 'hold'; o.v = 0; o.t = 0; o.x = q.x; o.z = q.z; o.yaw = q.yaw } }
    else if (o.mode === 'hold') { o.power = o.t < 8 ? 0.12 : 0.045; if (o.t > 50 && list.every((p) => p === o || p.mode !== 'turn' || hyp(p.x - q.lane[0], p.z - q.lane[1]) > 210)) { o.mode = 'turn'; o.leg = 'push'; o.d = 0; o.v = 0 } }
    else if (o.leg === 'push') { follow(o, q.push, dt, q.push.len, 2.4, true); o.power = 0.09; if (q.push.len - o.d < 0.05) { o.leg = 'start'; o.t = 0; o.v = 0 } }
    else if (o.leg === 'start') { o.power = 0.09 + Math.min(0.06, o.t * 0.006); if (o.t > 10) { o.leg = 'out'; o.d = 0 } }
    else if (o.mode === 'turn') { if (!o.go && o.d > q.stop - 40 && clear(o)) o.go = true; follow(o, q.out, dt, o.go ? 1e9 : q.stop, o.go ? 9 : 12); o.power = 0.16; if (o.d >= q.out.len - 0.5) { o.mode = 'go'; o.s = q.start; o.t = 0 } }
    else if (o.mode === 'go') { o.power = Math.min(1, 0.25 + o.t * 0.2) * (o.y > 450 ? 0.85 : 1); o.v = Math.min(o.y > 0 ? 95 : 90, o.v + dt * 2.3 * Math.min(1, 0.3 + o.t * 0.2)); o.s += o.v * dt; if (o.v > 73) o.tilt = Math.min(0.2, o.tilt + dt * 0.045); if (o.tilt > 0.12) o.y += o.v * Math.sin(o.tilt - 0.06) * dt; air(o); if (o.s > L + 9000) o.mode = 'away' }
  }
  const step = (dt) => {
    clock += dt; next -= dt; if (next <= 0) { const busy = new Set(list.map((o) => o.mode === 'go' || o.leg === 'out' ? null : o.bay)), free = bays.filter((b) => !busy.has(b)); if (!rate()) next = 5; else if (free.length && !list.some((o) => landing(o) < 1e9 && landing(o) > 0)) { const bay = free[(rnd() * free.length) | 0]; list.push({ id: id++, kind: !bay.bridge && rnd() < 0.45 ? 'prop' : 'jet', paint: (rnd() * 1000) | 0, bay, mode: 'in', leg: '', s: TOUCH - FAR, v: VREF, y: 340, x: 0, z: 0, yaw: head, tilt: 0.035, power: 0.36, t: 0, d: 0 }); air(list.at(-1)); next = gap() } }
    for (const o of list) one(o, dt); if (!last || last.mode === 'away') last = list.find((o) => o.mode === 'in') || last; for (let i = list.length; i--; ) if (list[i].mode === 'away') list.splice(i, 1)
  }
  return { list, bays, step, get clock() { return clock }, setHour(h) { if (Math.floor(h) === Math.floor(hour)) return; hour = h; next = rate() ? Math.min(Math.max(next, 0), 30) : 5 }, state: () => (last ? { mode: last.mode, s: last.s, v: last.v, y: last.y } : { mode: 'away', s: 0, v: 0, y: 0 }) }
}
