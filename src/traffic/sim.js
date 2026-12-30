// Модель движения: шаг 0,1 с для всех машин города. Только числовые массивы, без объектов на машину.
// Следование — Intelligent Driver Model, перестроение — упрощённый MOBIL, перекрёсток — бронь пути: занят пересекающийся — ждём.
// Ряды улицы: 0…L−1 обычные, L…2L−1 узкие, только для байков, между обычными: по ним просачиваются вперёд
import { SPEED } from './net.js'
import { YELLOW } from '../junctions.js'
export const DT = 0.1
export const KINDS = [['scooter', 1.9, 0.52], ['sedan', 4.4, 0.2], ['pickup', 5.2, 0.17], ['songthaew', 5, 0.06], ['tuktuk', 3.1, 0.02], ['van', 5.2, 0.03]] // длина и доля; доля байков — допущение
const LOOK = 60, INF = 1e6
export function sim(net, zs, R, count, rnd) {
  const { len, L, in: IN, out: OUT, halt, sig, inner, live, succOff, succ, from, turn, hitOff, hit, giveOff, give, rowOff, phases, k: cls } = net, N = count, F = (v = 0) => new Float32Array(N).fill(v), I = (v = 0) => new Int32Array(N).fill(v)
  const s = F(), v = F(), acc = F(), size = F(), eager = F(), want = I(), edge = I(-1), row = I(), conn = I(-1), hold = I(-1), past = I(-1), ahead = I(-1), behind = I(-1), zone = I(), kind = new Uint8Array(N), calm = F(), since = F(), wake = F(), shift = F(), born = F()
  const head = new Int32Array(rowOff[net.nE]).fill(-1), tail = new Int32Array(rowOff[net.nE]).fill(-1), busy = new Int16Array(net.nC), bound = new Float32Array(net.nE), light = new Uint8Array(phases.length), left = new Float32Array(phases.length)
  const st = { t: 0, done: 0, active: 0, stops: 0 }
  for (let i = 0; i < N; i++) { let q = rnd(), j = 0; while (j < KINDS.length - 1 && (q -= KINDS[j][2]) > 0) j++; kind[i] = j; size[i] = KINDS[j][1]; eager[i] = 0.85 + rnd() * 0.3; calm[i] = 3 + rnd() * 4; wake[i] = rnd() * 60 }
  const cum = []; zs.reduce((a, z, i) => (cum[i] = a + z.w), 0); const pickZone = () => { const q = rnd() * cum.at(-1); let a = 0, b = cum.length - 1; while (a < b) { const m = (a + b) >> 1; cum[m] < q ? (a = m + 1) : (b = m) } return a }
  // ── Очередь ряда: список от передней к задней ──
  const drop = (i) => { const l = rowOff[edge[i]] + row[i], a = ahead[i], b = behind[i]; a < 0 ? (head[l] = b) : (behind[a] = b); b < 0 ? (tail[l] = a) : (ahead[b] = a); ahead[i] = behind[i] = -1 }
  const put = (i, e, r) => { const l = rowOff[e] + r; let b = -1, a = tail[l]; while (a >= 0 && s[a] < s[i]) (b = a), (a = ahead[a]); edge[i] = e; row[i] = r; ahead[i] = a; behind[i] = b; a < 0 ? (head[l] = i) : (behind[a] = i); b < 0 ? (tail[l] = i) : (ahead[b] = i) }
  const route = (i) => { const e = edge[i], q = R.next[zone[i]][e]; conn[i] = q === 255 ? (succOff[e + 1] > succOff[e] ? succOff[e] : -1) : succOff[e] + q }
  // Ряд, в который попадёт машина на следующей улице
  const onto = (c, r) => { const e = succ[c], n = L[e], m = L[from[c]], fine = r >= m, q = fine ? r - m : r, o = turn[c] < 0 ? 0 : turn[c] > 0 ? n - 1 : Math.min(q, n - 1); return fine ? n + o : o }
  // hold — бронь перекрёстка впереди, past — того, из которого машина ещё не выехала целиком
  const free = (c, i) => { busy[c]--; const e = succ[c]; bound[e] = Math.max(0, bound[e] - size[i] - 2) }
  const release = (i) => { if (hold[i] >= 0) free(hold[i], i); hold[i] = -1 }, clear = (i) => { if (past[i] >= 0) free(past[i], i); past[i] = -1 }
  const spawn = (i) => {
    const z = zs[pickZone()], e = z.edges[(rnd() * z.edges.length) | 0], r = (rnd() * L[e]) | 0, at = 3 + rnd() * Math.max(0, len[e] - halt[e] - 8), l = rowOff[e] + r
    for (let a = tail[l]; a >= 0; a = ahead[a]) if (Math.abs(s[a] - at) < size[a] / 2 + size[i] / 2 + 6) return false
    let q = pickZone(); if (zs[q] === z) q = (q + 1) % zs.length; zone[i] = q; s[i] = at; v[i] = 0; want[i] = -1; since[i] = 0; shift[i] = 0; born[i] = st.t; put(i, e, r); route(i); st.active++; return true
  }
  const leave = (i, wait) => { release(i); clear(i); drop(i); edge[i] = -1; wake[i] = st.t + wait; st.active-- }
  // Расстояние до машины впереди, в том числе на следующих улицах; в lv — её скорость
  let lv = 0
  // Сколько успеет проехать до красного, даже если притормозит перед поворотом
  const reach = (u, q) => u * q - q * q
  // До какой точки ехать на красный, если светофор не на этой улице, а в конце одной из следующих коротких
  const redTo = (i) => {
    let d = len[edge[i]] - s[i], c = conn[i]; const z = R.next[zone[i]], u = v[i]
    for (let n = 0; n < 4 && d < 70 && c >= 0; n++) { const e = succ[c], g = sig[e]; d += len[e]; if (g >= 0) { const q = d - halt[e] - size[i] / 2; return light[g] === 2 || q < 0 || (light[g] === 1 && u * u > 5 * q && reach(u, left[g]) > q + 1) ? INF : q } const o = z[e]; c = o === 255 ? -1 : succOff[e] + o }
    return INF
  }
  const gapTo = (i) => {
    const a = ahead[i]; if (a >= 0) { lv = v[a]; return s[a] - s[i] - (size[a] + size[i]) / 2 } let d = len[edge[i]] - s[i], c = conn[i], r = row[i], z = R.next[zone[i]]
    for (let n = 0; n < 4 && d < LOOK && c >= 0; n++) { const e = succ[c]; r = onto(c, r); const q = tail[rowOff[e] + r]; if (q >= 0 && q !== i) { lv = v[q]; return d + s[q] - (size[q] + size[i]) / 2 } d += len[e]; const o = z[e]; c = o === 255 ? -1 : succOff[e] + o }
    lv = 0; return INF
  }
  // Есть ли место за всем перекрёстком: меряем от выезда до хвоста стоящей очереди или красного, хотя бы и через несколько коротких улиц.
  // lane — те, кто уже едет туда же. Очередь внутри самого перекрёстка — места нет
  const room = (i) => {
    let c = conn[i], r = row[i], out = false, d = 0, lane = 0; const need = size[i] + 2, z = R.next[zone[i]]
    for (let n = 0; n < 7 && c >= 0 && d < 45; n++) {
      const e = succ[c]; r = onto(c, r); lane += bound[e] / L[e]; if (!out && !inner[e]) (out = true), (d = -IN[e]); const q = tail[rowOff[e] + r]
      if (q >= 0 && v[q] < 3) return out && d + s[q] - size[q] / 2 - lane > need
      if (out && sig[e] >= 0 && !light[sig[e]]) return d + len[e] - halt[e] + 1 - lane > Math.min(need, (len[e] - halt[e]) * 0.7)
      if (out) d += len[e]; const o = z[e]; c = o === 255 ? -1 : succOff[e] + o
    }
    return true
  }
  // Пускает ли перекрёсток: свет, место за ним, занятые пути, кому уступить
  const allowed = (i, c, d) => {
    const e = edge[i], g = sig[e]
    if (g >= 0) { if (light[g] === 0) return false; if (light[g] === 1 && (v[i] * v[i] < 5 * d || reach(v[i], left[g]) < d + 1)) return false }
    if (!inner[e] && (g >= 0 || hitOff[c + 1] > hitOff[c]) && eager[i] < 1.14 && !room(i)) return false // около 3 % водителей выезжают и без места
    for (let q = hitOff[c]; q < hitOff[c + 1]; q++) if (busy[hit[q]] > 0) return false
    if (since[i] > calm[i]) return true // долго ждал при пустом перекрёстке — поехал: иначе четверо равных стояли бы вечно
    for (let q = giveOff[c]; q < giveOff[c + 1]; q++) { const o = give[q], f = from[o]; if (sig[f] >= 0 && !light[sig[f]]) continue; for (let l = rowOff[f]; l < rowOff[f] + L[f]; l++) { const a = head[l]; if (a >= 0 && conn[a] === o && v[a] > 0.5 && len[f] - halt[f] - s[a] < v[a] * 3.5) return false } }
    return true
  }
  const idm = (i, v0, gap, lead) => { const b = kind[i] === 0, a = b ? 2.4 : 1.6, u = v[i], q = Math.max(0, u * 1.1 + (u * (u - lead)) / (2 * Math.sqrt(a * 2.2))) + (b ? 1 : 1.8), r = u / v0; return gap < 0.3 ? -9 : a * (1 - r * r * r * r - (q / gap) * (q / gap)) }
  // ── Перестроение ──
  const fits = (i, r, safe) => { const e = edge[i], l = rowOff[e] + r; let b = -1, a = tail[l]; while (a >= 0 && s[a] < s[i]) (b = a), (a = ahead[a]); const ga = a < 0 ? INF : s[a] - s[i] - (size[a] + size[i]) / 2, gb = b < 0 ? INF : s[i] - s[b] - (size[b] + size[i]) / 2; if (ga < 1.5 || gb < 1.2) return -INF; if (b >= 0 && idm(b, 12, gb, v[i]) < -safe) return -INF; return idm(i, SPEED[cls[e]] * eager[i], a < 0 ? 200 : ga, a < 0 ? v[i] : v[a]) }
  const move = (i, r) => { const e = edge[i]; shift[i] += r - row[i]; drop(i); put(i, e, r) }
  const change = (i) => {
    const e = edge[i], n = L[e], r = row[i], c = conn[i], d = len[e] - s[i], bike = kind[i] === 0; if (hold[i] >= 0) return
    if (r >= n) { const a = ahead[i], back = r - n; if ((a >= 0 ? v[a] : v[i]) > 5 || d > 60) { let near = tail[rowOff[e] + back]; while (near >= 0 && s[near] < s[i]) near = ahead[near]; if ((near < 0 || v[near] > 4) && fits(i, back, 2) > -4) move(i, back) } return }
    // К своему повороту обязательно, остальное — если там заметно быстрее
    const goal = c < 0 || turn[c] === 0 || succOff[e + 1] - succOff[e] < 2 ? -1 : turn[c] < 0 ? 0 : n - 1
    if (goal >= 0 && r !== goal && d < 40 + 50 * Math.abs(goal - r)) { const q = r + Math.sign(goal - r); if (fits(i, q, 2 + 3 * Math.max(0, 1 - d / 60)) > -INF) move(i, q); return }
    if (bike) { const a = ahead[i]; if (a >= 0 && v[a] < 2.5 && s[a] - s[i] < 14 && fits(i, r + n, 3) > -2) { move(i, r + n); return } }
    if (n < 2 || (goal >= 0 && d < 150)) return; const now = acc[i]; let best = 0.4, to = -1; for (let q = r - 1; q <= r + 1; q += 2) if (q >= 0 && q < n) { const w = fits(i, q, 2) - now - (q > r ? 0.1 : 0); if (w > best) (best = w), (to = q) } if (to >= 0) move(i, to)
  }
  let turnNo = 0
  const step = (budget = 500) => {
    st.t += DT; turnNo++; const t = st.t
    for (let p = 0; p < phases.length; p++) { const f = phases[p], q = (((t + f.shift - f.at) % f.cycle) + f.cycle) % f.cycle; const w = q > f.cycle - 1e-6 ? 0 : q; light[p] = w < f.len ? 2 : w < f.len + YELLOW ? 1 : 0; left[p] = light[p] === 1 ? f.len + YELLOW - w : 0 }
    // 1. Кто как разгоняется — по положениям прошлого шага
    for (let i = 0; i < N; i++) {
      const e = edge[i]; if (e < 0) continue
      const top = SPEED[cls[e]] * eager[i], c = conn[i], d = len[e] - s[i]; let v0 = top, gap = gapTo(i), lead = lv
      if (row[i] >= L[e]) { v0 = Math.min(v0, 5.5) } // между рядами байк едет осторожно
      if (c >= 0) {
        if (turn[c]) { const w = Math.sqrt(16 + 2 * 1.8 * Math.max(0, d - OUT[e])); if (w < v0) v0 = w } else { const w = Math.sqrt(SPEED[cls[succ[c]]] ** 2 * 1.2 + 3 * d); if (w < v0) v0 = w }
        const g = sig[e], open = g < 0 && hitOff[c + 1] === hitOff[c]
        if (!open) {
          // nose — от бампера до линии; байки встают у самой линии, машины — на три метра раньше
          const nose = d - halt[e] - size[i] / 2, line = nose - (g >= 0 && kind[i] ? 3 : 0)
          // Свет сменился, а линию ещё не проехал: бронь снимаем. На жёлтый — если успевает встать или не успевает проехать
          if (hold[i] >= 0 && g >= 0 && nose > 0 && light[g] < 2 && (light[g] === 0 || v[i] * v[i] < 5 * nose || reach(v[i], left[g]) < nose)) release(i)
          // Застрял за чужим хвостом перед линией — перекрёсток не держит
          if (hold[i] >= 0 && nose > 0 && v[i] < 0.3 && ahead[i] >= 0 && hold[ahead[i]] < 0) release(i)
          if (hold[i] < 0) {
            const a = ahead[i], lined = a < 0 || (hold[a] >= 0 && v[a] > 1)
            if (lined && line < 6 + (v[i] * v[i]) / 3 && allowed(i, c, Math.max(0, nose))) { hold[i] = c; busy[c]++; bound[succ[c]] += size[i] + 2 }
            else { const w = Math.max(0.31, nose + (kind[i] ? (g >= 0 ? -1 : 1.3) : 0.4)); /* запас самой модели — 1 м у байка и 1,8 у машины */ if (w < gap) (gap = w), (lead = 0) }
          }
        }
      } else if (d < gap) (gap = d), (lead = 0)
      if (c >= 0 && d < 70) { const q = redTo(i); if (q < gap) (gap = Math.max(0.31, q)), (lead = 0) }
      // Очередь не едет — улица дорожает для всех, кто ещё выбирает путь, не дожидаясь выезда первой машины
      if (ahead[i] < 0 && turnNo % 50 === i % 50 && t - born[i] > R.time[e]) R.time[e] = Math.min(600, t - born[i])
      let a = idm(i, v0, gap, lead); acc[i] = a < -8 ? -8 : a
    }
    // 2. Перестроения: каждая машина думает раз в полсекунды
    for (let i = turnNo % 5; i < N; i += 5) if (edge[i] >= 0) change(i)
    // 3. Сдвигаем и переводим на следующие улицы
    for (let i = 0; i < N; i++) {
      if (edge[i] < 0) { if (t > wake[i] && !spawn(i)) wake[i] = t + 1 + rnd() * 3; continue }
      const u = v[i]; let w = u + acc[i] * DT; if (w < 0) w = 0; v[i] = w; s[i] += ((u + w) / 2) * DT; if (w < 0.3) since[i] += DT; else since[i] = 0; if (shift[i]) shift[i] = Math.abs(shift[i]) < 0.05 ? 0 : shift[i] * 0.93
      let e = edge[i]; if (past[i] >= 0 && (s[i] - size[i] / 2 > IN[e] * 0.7 || since[i] > 8)) clear(i) // улица короче машины: хвост остаётся в узле, через 8 с её объезжают, иначе два соседних узла запирают друг друга навсегда
      // Не дальше бампера передней: порядок в ряду не нарушается, даже если торможения не хватило
      { const a = ahead[i]; if (a >= 0) { const m = s[a] - (size[a] + size[i]) / 2 - 0.2; if (s[i] > m) { s[i] = Math.max(s[i] - ((u + w) / 2) * DT, m); if (v[i] > v[a]) v[i] = v[a] } } }
      while (s[i] >= len[e]) {
        const c = conn[i]; if (c < 0) { s[i] = len[e] - 0.01; v[i] = 0; break }
        // Два ряда сливаются в один: кто въехал вторым, ждёт на краю, а не встаёт в чужой кузов
        { const q = tail[rowOff[succ[c]] + onto(c, row[i])]; if (q >= 0 && q !== i && s[q] - (size[q] + size[i]) / 2 < s[i] - len[e]) { s[i] = len[e] - 0.01; v[i] = Math.min(v[i], v[q]); break } } R.time[e] += (Math.min(600, t - born[i]) - R.time[e]) * 0.08; born[i] = t
        const r = onto(c, row[i]), rest = s[i] - len[e]; drop(i); clear(i); if (hold[i] === c) (past[i] = c), (hold[i] = -1); else release(i); e = succ[c]; s[i] = rest; put(i, e, r); route(i)
        // Приехали: цель — одна из улиц зоны
        let end = false; const q = zs[zone[i]].ends; for (let j = 0; j < q.length; j++) if (q[j] === e) end = true; if (end) { st.done++; leave(i, 1 + rnd() * 5); break }
      }
    }
    R.work(budget)
  }
  // Место каждой машины для рисования: x, y, z, поворот. Нет в городе — y = −999
  const place = (o) => {
    const { ptOff, pts, hw, n, one } = net
    for (let i = 0; i < N; i++) {
      const e = edge[i], j = i * 4; if (e < 0) { o[j + 1] = -999; continue } let p = ptOff[e]; const z = ptOff[e + 1] - 2, x = s[i]; while (p < z && pts[p * 4 + 7] < x) p++
      const a = p * 4, k = (x - pts[a + 3]) / (pts[a + 7] - pts[a + 3] || 1), dx = pts[a + 4] - pts[a], dz = pts[a + 5] - pts[a + 1], l = Math.hypot(dx, dz) || 1, m = L[e], q = row[i] - shift[i], r = row[i] >= m ? row[i] - m + 0.5 : q, side = (m < 2 && n[e] < 2 && !one[e] ? 0.4 : 1 - (2 * r + 1) / n[e]) * hw[e] * 0.96
      o[j] = pts[a] + dx * k + (dz / l) * side; o[j + 1] = pts[a + 2] + (pts[a + 6] - pts[a + 2]) * k; o[j + 2] = pts[a + 1] + dz * k - (dx / l) * side; o[j + 3] = Math.atan2(dx, dz)
    }
  }
  return { step, place, st, light, s, v, edge, row, kind, size, since, hold, past, ahead, behind, head, tail, busy, bound, conn, count: N, live }
}
