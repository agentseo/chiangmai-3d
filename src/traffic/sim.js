// Модель движения: шаг 0,1 с для всех машин города. Только числовые массивы, без объектов на машину.
// Следование — Intelligent Driver Model, перестроение — упрощённый MOBIL, перекрёсток — бронь пути: занят пересекающийся — ждём.
// Ряды улицы: 0…L−1 обычные, с L — проезды для байков между рядами или у обочины (net.js, gaps): по ним просачиваются вперёд
import { SPEED, across as side, between, rowTo, pointer, knee } from './net.js'
import { lightOf, leftOf, YELLOW } from '../junctions.js'
export const DT = 0.1, STRIDE = 6 // чисел на машину в снимке
// Какая машина на месте i: доли соблюдаются на любом отрезке мест, и сцена знает ответ, не дожидаясь потока
export const kindOf = (i) => { let q = (i * 0.6180339887498949 + 0.5) % 1, j = 0; while (j < KINDS.length - 1 && (q -= KINDS[j][2]) > 0) j++; return j }
const NEAR = 450 // ближе к зрителю машины не появляются и не исчезают
export const KINDS = [['scooter', 1.9, 0.5], ['sedan', 4.3, 0.2], ['pickup', 5.3, 0.16], ['songthaew', 5.2, 0.1], ['tuktuk', 3, 0.04]] // длина как у моделей в life.js и доля; доли — допущение
const LOOK = 60, INF = 1e6
export function sim(net, zs, R, count, rnd) {
  const { len, L, tail: END, wide, ptOff, pts, n: lanes, one, in: IN, out: OUT, halt, sig, inner, live, succOff, succ, from, turn, soft, clear: gone, enter, feedOff, feed, hitOff, hit, giveOff, give, rowOff, phases, k: cls, W, gaps } = net, N = count, F = (v = 0) => new Float32Array(N).fill(v), I = (v = 0) => new Int32Array(N).fill(v)
  const s = F(), v = F(), acc = F(), size = F(), eager = F(), want = I(), edge = I(-1), row = I(), conn = I(-1), hold = I(-1), past = I(-1), ahead = I(-1), behind = I(-1), zone = I(), kind = new Uint8Array(N), calm = F(), since = F(), wake = F(), shift = F(), born = F(), came = I(-1), side0 = F(), wob = F(), X = F(), Y = F(-999), Z = F(), yaw = F(), tilt = F(), spin = new Uint8Array(N), fresh = new Uint8Array(N)
  const head = new Int32Array(rowOff[net.nE]).fill(-1), tail = new Int32Array(rowOff[net.nE]).fill(-1), busy = new Int16Array(net.nC), bound = new Float32Array(rowOff[net.nE]), slot = I(), slot0 = I(), beg = new Float32Array(net.nC).fill(-9), light = new Uint8Array(phases.length), left = new Float32Array(phases.length), dawn = new Float32Array(net.nC).fill(-9), rear = new Int16Array(net.nC), stuck = new Float32Array(net.nC).fill(-9), crawl = F(), stay = F(), pace = F()
  const gate = new Uint32Array(net.nE), st = { rule: null, t: 0, done: 0, active: 0, gone: 0, want: count, eye: null, jump: true }
  for (let i = 0; i < N; i++) { const j = kindOf(i); kind[i] = j; size[i] = KINDS[j][1]; eager[i] = 0.85 + rnd() * 0.3; calm[i] = 3 + rnd() * 4; wob[i] = j ? 0 : (rnd() - 0.5) * 0.6 } // wob — свой след байка в ряду, метры
  const cum = []; zs.reduce((a, z, i) => (cum[i] = a + z.w), 0); const pickZone = () => { const q = rnd() * cum.at(-1); let a = 0, b = cum.length - 1; while (a < b) { const m = (a + b) >> 1; cum[m] < q ? (a = m + 1) : (b = m) } return a }
  // ── Очередь ряда: список от передней к задней ──
  const drop = (i) => { const l = rowOff[edge[i]] + row[i], a = ahead[i], b = behind[i]; a < 0 ? (head[l] = b) : (behind[a] = b); b < 0 ? (tail[l] = a) : (ahead[b] = a); ahead[i] = behind[i] = -1 }
  const put = (i, e, r) => { const l = rowOff[e] + r; let b = -1, a = tail[l]; while (a >= 0 && s[a] < s[i]) (b = a), (a = ahead[a]); edge[i] = e; row[i] = r; ahead[i] = a; behind[i] = b; a < 0 ? (head[l] = i) : (behind[a] = i); b < 0 ? (tail[l] = i) : (ahead[b] = i) }
  const route = (i) => { const e = edge[i], q = R.next[zone[i]][e]; conn[i] = q === 255 ? (succOff[e + 1] > succOff[e] ? succOff[e] : -1) : succOff[e] + q }
  // Ряд, в который попадёт машина на следующей улице
  const onto = (c, r) => rowTo(L[from[c]], L[succ[c]], gaps[succ[c]], turn[c], r)
  // hold — бронь перекрёстка впереди, past — того, из которого машина ещё не выехала целиком
  // Место за перекрёстком бронируем в том ряду, куда едем: slot — ряд брони hold, slot0 — ряд past
  const take = (i, c) => { hold[i] = c; busy[c]++; slot[i] = rowOff[succ[c]] + onto(c, row[i]); bound[slot[i]] += size[i] + 2 }, free = (c, i, l) => { busy[c]--; bound[l] = Math.max(0, bound[l] - size[i] - 2) }
  const release = (i) => { if (hold[i] >= 0) free(hold[i], i, slot[i]); hold[i] = -1 }, clear = (i) => { if (past[i] >= 0) free(past[i], i, slot0[i]), rear[past[i]]--; past[i] = -1 }
  // Место машины поперёк улицы: номер ряда (дробный при перестроении и между рядами) → доля полуширины влево от оси
  const lat = (e, r) => (r >= L[e] ? between(L[e], lanes[e], one[e], W[e], r - L[e]) : r), sway = (i, e, r) => (wob[i] * (r >= L[e] ? 0.15 : 1)) / W[e], across = (e, q) => side(lanes[e], one[e], q)
  const far = (e, at) => { if (!st.eye) return true; const p = ptOff[e] * 4; return Math.hypot(pts[p] - st.eye[0], pts[p + 1] - st.eye[1]) > NEAR + at }
  const trip = (i) => { let q = pickZone(); if (q === zone[i]) q = (q + 1) % zs.length; zone[i] = q; route(i) }
  const spawn = (i) => {
    const z = zs[pickZone()], e = z.edges[(rnd() * z.edges.length) | 0], r = (rnd() * L[e]) | 0, at = 3 + rnd() * Math.max(0, len[e] - halt[e] - 8), l = rowOff[e] + r; if (at > len[e] - END[e] || (!st.jump && !far(e, at))) return false
    for (let a = tail[l]; a >= 0; a = ahead[a]) if (Math.abs(s[a] - at) < size[a] / 2 + size[i] / 2 + 6) return false
    s[i] = at; v[i] = st.jump ? Math.min(SPEED[cls[e]] * 0.5, Math.sqrt(3 * Math.max(0, len[e] - halt[e] - at - size[i]))) : 0; came[i] = -1; spin[i] = 0; fresh[i] = 1; zone[i] = -1; want[i] = -1; since[i] = 0; shift[i] = 0; stay[i] = 0; pace[i] = 6; acc[i] = 0; born[i] = st.t; put(i, e, r); trip(i); st.active++; return true
  }
  const leave = (i, wait) => { release(i); clear(i); drop(i); edge[i] = -1; Y[i] = -999; wake[i] = st.t + wait; st.active-- }
  // Расстояние до машины впереди, в том числе на следующих улицах; в lv — её скорость
  let lv = 0
  // Сколько успеет проехать до красного, даже если притормозит перед поворотом
  const reach = (u, q) => u * q - q * q
  // До какой точки ехать на красный, если светофор не на этой улице, а в конце одной из следующих коротких
  const redTo = (i) => {
    let d = len[edge[i]] - s[i], c = conn[i]; const z = R.next[zone[i]], u = v[i]
    for (let n = 0; n < 4 && d < 70 && c >= 0; n++) { const e = succ[c], g = sig[e]; d += len[e]; if (g >= 0) { const q = d - halt[e] - size[i] / 2; if (q >= 0 && light[g] < 2 && !(light[g] === 1 && u * u > 5 * q && reach(u, left[g]) > q + 1)) return q } const o = z[e]; c = o === 255 ? -1 : succOff[e] + o }
    return INF
  }
  const land = (c) => { if (c < 0) return 0; const e = from[c]; return END[e] > 0 ? Math.min(END[e], len[succ[c]] / 2) : 0 } // после разворота в тупике улица начинается не с нуля
  const gapTo = (i) => {
    const a = ahead[i]; if (a >= 0) { lv = v[a]; return s[a] - s[i] - (size[a] + size[i]) / 2 } let d = len[edge[i]] - END[edge[i]] - s[i], c = conn[i], r = row[i]; const z = R.next[zone[i]]
    for (let n = 0; n < 4 && d < LOOK && c >= 0; n++) { const e = succ[c]; r = onto(c, r); const q = tail[rowOff[e] + r]; if (q >= 0 && q !== i) { lv = v[q]; return d + s[q] - land(c) - (size[q] + size[i]) / 2 } d += len[e] - END[e] - land(c); const o = z[e]; c = o === 255 ? -1 : succOff[e] + o }
    lv = 0; return INF
  }
  // Есть ли место за всем перекрёстком: меряем от выезда до хвоста стоящей очереди или красного, хотя бы и через несколько коротких улиц.
  // lane — те, кто уже едет туда же. Очередь внутри самого перекрёстка — места нет
  const room = (i) => {
    let c = conn[i], r = row[i], out = false, d = 0, lane = 0; const need = size[i] + 2, z = R.next[zone[i]]
    for (let n = 0; n < 7 && c >= 0 && d < 45; n++) {
      const e = succ[c]; r = onto(c, r); lane += bound[rowOff[e] + r]; if (!n && hold[i] >= 0 && slot[i] === rowOff[e] + r) lane -= need /* своё место уже записано */; if (!out && !inner[e]) (out = true), (d = -IN[e]); const q = tail[rowOff[e] + r]
      if (q >= 0 && (v[q] < 3 || (v[q] < 6 && acc[q] < -0.6))) return out && d + s[q] + (acc[q] < -0.6 ? (v[q] * v[q]) / 3 : 0) - size[q] / 2 - lane > need // тормозит — считаем, где встанет
      // Впереди вот-вот красный: считаем, поместятся ли все, если остановятся
      if (out && sig[e] >= 0 && q >= 0 && len[e] < 90 && (light[sig[e]] < 2 || left[sig[e]] < 8)) { let sum = 0; for (let a = q; a >= 0; a = ahead[a]) sum += size[a] + 2; if (d + len[e] - halt[e] + 1 - lane - sum < need) return false }
      if (out && sig[e] >= 0 && !light[sig[e]]) return d + len[e] - halt[e] + 1 - lane > Math.min(need, (len[e] - halt[e]) * 0.7)
      if (out) d += len[e]; const o = z[e]; c = o === 255 ? -1 : succOff[e] + o
    }
    return true
  }
  // ── Правый поворот навстречу зелёному ── хватит ли просвета, чтобы увести хвост с пути встречных
  const TOP = 1.15, chain = new Int32Array(4)
  // Едет ли машина, стоящая на улице chain[n], по всей цепочке до встречного пути chain[0]
  const comes = (a, n) => { if (conn[a] !== chain[n]) return false; const z = R.next[zone[a]]; while (n--) { const e = from[chain[n]]; if (z[e] === 255 || succOff[e] + z[e] !== chain[n]) return false } return true }
  // base — метров от начала улицы chain[n] до места пересечения, T — сколько секунд нужно, live — считать только тех, кто на ходу
  // Светофор мигает, и поворачивающий ждёт почти минуту: все, кто успевает встать перед линией, его пропустят (beg), их не считаем. plea — метров от места пересечения назад до линии; −1 — не просит
  let plea = -1
  const met = (n, base, T, live) => {
    const f = from[chain[n]], g = sig[f], bar = len[f] - halt[f], vm = SPEED[cls[f]] * TOP
    for (let l = rowOff[f]; l < rowOff[f + 1]; l++) for (let a = head[l]; a >= 0; a = behind[a]) {
      const D = base - s[a] - size[a] / 2; if (D > vm * T) break; if ((live && v[a] < 4) || !comes(a, n)) continue; if (plea >= 0 && hold[a] < 0 && v[a] * v[a] < 5 * (D - plea)) continue
      const u = v[a], w = Math.max(u, SPEED[cls[f]] * eager[a]), q = kind[a] ? 1.6 : 2.4, da = (w * w - u * u) / (2 * q); const t = D <= 0 ? 0 : D < da ? (Math.sqrt(u * u + 2 * q * D) - u) / q : (w - u) / q + (D - da) / w
      if (g >= 0 && s[a] + size[a] / 2 < bar && (!light[g] || (light[g] < 2 && u < 4))) continue // перед красным и так тормозит, а включат зелёный — подождёт (dawn)
      if (t < T) return true
    }
    if (n < 3 && !(g >= 0 && !light[g]) && base < 17 * TOP * T) for (let q = feedOff[f]; q < feedOff[f + 1]; q++) { const c = feed[q]; chain[n + 1] = c; if (met(n + 1, base + len[from[c]], T, live)) return true }
    return false
  }
  const meets = (i, q) => {
    const o = hit[q], u = v[i], a = kind[i] ? 1.6 : 2.4, D = len[edge[i]] + gone[q] - s[i] + size[i] / 2, da = Math.max(0, 16 - u * u) / (2 * a)
    const T = (u >= 4 ? D / 4 : D < da ? (Math.sqrt(u * u + 2 * a * D) - u) / a : (4 - u) / a + (D - da) / 4) * 1.05 + (soft[q] === 3 ? 3.5 : 1) // на повороте не быстрее 4 м/с; у обычной брони (3) встречный должен успеть увидеть, что путь свободен
    plea = since[i] > 45 && light[sig[edge[i]]] === 3 ? enter[q] + halt[from[o]] : -1; chain[0] = o; if (met(0, len[from[o]] + enter[q], T, soft[q] === 3)) return true
    if (!light[sig[from[o]]] || plea >= 0) dawn[conn[i]] = st.t + T; return false
  }
  const tardy = (i, d) => { const e = edge[i]; return (ahead[i] >= 0 && v[ahead[i]] < 4 ? 5 : 3) + Math.sqrt((2 * (d + halt[e] - OUT[e] + 2)) / 1.2) > left[sig[e]] + YELLOW }
  // Пускает ли перекрёсток: свет, место за ним, занятые пути, кому уступить
  const allowed = (i, c, d) => {
    const e = edge[i], g = sig[e]
    if (g >= 0) { if (light[g] === 0) return false; if (light[g] === 1 && (v[i] * v[i] < 5 * d || reach(v[i], left[g]) < d + 1)) return false }
    // Трогаться под конец зелёного незачем: до красного не освободить переход
    if (g >= 0 && light[g] === 2 && v[i] < 4 && tardy(i, d)) return false
    if (!inner[e] && (g >= 0 || hitOff[c + 1] > hitOff[c]) && !room(i)) return false
    // Кто-то ждёт просвета почти минуту — едущие по главной его впускают, если успевают спокойно затормозить
    const asks = since[i] > 45; if ((g < 0 || light[g] === 3) && !asks && v[i] * v[i] < 5 * d) for (let q = hitOff[c]; q < hitOff[c + 1]; q++) if (beg[hit[q]] > st.t) return false
    if (asks) beg[c] = st.t + 0.6
    // Встречные вместе: правый поворот ищет просвет, прямой на ходу едет — его время уже учли. Ждёт, только если поворачивающий застрял, начал до нашего зелёного или сам ещё стоит
    for (let q = hitOff[c]; q < hitOff[c + 1]; q++) { const o = hit[q], w = soft[q]; if (!w || w === 3 ? busy[o] > 0 : w === 1 ? stuck[o] > st.t - 0.3 || ((v[i] < 4 || dawn[o] > st.t) && busy[o] > 0) : rear[o] > 0) return false }
    // Полосы сходятся: в один ряд заезжаем по одному. Пока сосед ещё трогается, ждём за линией
    { const to = onto(c, row[i]), m = L[e]; for (let r = 0; r < m + gaps[e]; r++) if (r !== row[i] && onto(c, r) === to) for (let a = head[rowOff[e] + r], n = 0; a >= 0 && n < 3; a = behind[a], n++) { if (hold[a] === c && v[a] < 4) return false; if (!n && conn[a] === c && hold[a] < 0 && v[a] < 0.3 && since[a] > since[i] + 8 && room(a)) return false /* кто ждёт дольше и может ехать, тот первый */ } }
    for (let q = hitOff[c]; q < hitOff[c + 1]; q++) if (soft[q] > 1 && meets(i, q)) return false
    if (since[i] > calm[i]) return true // долго ждал при пустом перекрёстке — поехал: иначе четверо равных стояли бы вечно
    for (let q = giveOff[c]; q < giveOff[c + 1]; q++) { const o = give[q], f = from[o]; if (sig[f] >= 0 && !light[sig[f]]) continue; for (let l = rowOff[f]; l < rowOff[f] + L[f] + gaps[f]; l++) { const a = head[l]; if (a >= 0 && conn[a] === o && v[a] > 0.5 && len[f] - halt[f] - s[a] < v[a] * 3.5) return false } }
    return true
  }
  const idm = (i, v0, gap, lead) => { const b = kind[i] === 0, a = b ? 2.4 : 1.6, u = v[i], q = Math.max(0, u * 1.1 + (u * (u - lead)) / (2 * Math.sqrt(a * 2.2))) + (b ? 1 : 1.8), r = u / v0; return gap < 0.3 ? -9 : a * (1 - r * r * r * r - (q / gap) * (q / gap)) }
  // ── Перестроение ──
  const fits = (i, r, safe) => { const e = edge[i], l = rowOff[e] + r; if (bound[l] > 0.5 && s[i] < 45) return -INF; /* место в начале ряда уже за теми, кто едет через перекрёсток */ let b = -1, a = tail[l]; while (a >= 0 && s[a] < s[i]) (b = a), (a = ahead[a]); const ga = a < 0 ? INF : s[a] - s[i] - (size[a] + size[i]) / 2, gb = b < 0 ? INF : s[i] - s[b] - (size[b] + size[i]) / 2; if (ga < 1.5 || gb < 1.2) return -INF; if (b >= 0 && idm(b, 12, gb, v[i]) < -safe) return -INF; return idm(i, SPEED[cls[e]] * eager[i], a < 0 ? 200 : ga, a < 0 ? v[i] : v[a]) }
  const move = (i, r) => { const e = edge[i]; shift[i] += lat(e, r) - lat(e, row[i]); drop(i); put(i, e, r) }
  // Нет ли байка в проезде f рядом с машиной, которая его пересекает
  const alone = (i, e, f) => { for (let a = tail[rowOff[e] + L[e] + f]; a >= 0; a = ahead[a]) { const d = s[a] - s[i]; if (d > size[i] / 2 + 2) break; if (d > -size[i] / 2 - 2 - Math.max(0, v[a] - v[i]) * 1.5) return false } return true }
  // Ближайший впереди в ряду, до far метров; −1 — никого
  const next = (i, l, far) => { let a = tail[l]; while (a >= 0 && s[a] < s[i] - 2) a = ahead[a]; return a >= 0 && s[a] - s[i] < far ? a : -1 }
  // Байк в проезде между рядами: держится чуть быстрее соседей и возвращается, когда в ряду свободно
  const beside = (i, l, a, b) => { let slow = INF; for (let q = a; q <= b; q++) { const o = next(i, l + q, 14); if (o >= 0 && v[o] < slow) slow = v[o] } return Math.max(4.5, Math.min(9, slow + 4)) }
  const thread = (i, e, n, f, goal, d) => {
    const l = rowOff[e], hi = n > 1 ? f + 1 : 0; pace[i] = beside(i, l, f, hi)
    // Перед своим поворотом выбирается к нужному краю
    const aim = goal >= 0 && (goal < f || goal > hi) ? (goal < f ? f : hi) : -1; if (aim >= 0 && d < 60 + 50 * n) { if (fits(i, aim, 3) > -INF) move(i, aim); return }
    if (stay[i] > st.t) return; for (let q = f; q <= hi; q++) { const a = next(i, l + q, 20 + v[i] * 2); if ((a < 0 || v[a] > 9) && fits(i, q, 2) > -1) { move(i, q); stay[i] = st.t + 2; return } }
  }
  const change = (i) => {
    const e = edge[i], n = L[e], r = row[i], c = conn[i], d = len[e] - s[i], bike = kind[i] === 0, l = rowOff[e]; if (hold[i] >= 0) return
    const goal = c < 0 || turn[c] === 0 || succOff[e + 1] - succOff[e] < 2 ? -1 : turn[c] < 0 ? 0 : n - 1, kerb = n < 2 && c >= 0 && turn[c] > 0 && d < 60 // от обочины направо через свой же ряд не поворачивают
    if (r >= n) { if (kerb) { if (fits(i, 0, 3) > -INF) move(i, 0); else pace[i] = beside(i, l, 0, 0); return } thread(i, e, n, r - n, goal, d); return }
    // К своему повороту обязательно, остальное — если там заметно быстрее
    if (goal >= 0 && r !== goal && d < 40 + 50 * Math.abs(goal - r)) { const q = r + Math.sign(goal - r); if ((bike || !gaps[e] || alone(i, e, Math.min(q, r))) && fits(i, q, 2 + 3 * Math.max(0, 1 - d / 60)) > -INF) move(i, q); return }
    // Обгоняют того, кто сам едет медленнее. Красный свет и поворот впереди одинаковы для всех рядов, поэтому свой ряд меряем той же меркой, что соседний
    const a = ahead[i], top = SPEED[cls[e]] * eager[i]; if (a < 0 || stay[i] > st.t || v[a] > top - (bike ? 1 : 2)) return; const gap = s[a] - s[i] - (size[a] + size[i]) / 2; if (gap > 8 + v[i] * (bike ? 1.5 : 2.5)) return
    if (bike && gaps[e] && !kerb && v[a] < 7 && v[i] < 9) for (let f = Math.min(r, gaps[e] - 1); f >= Math.max(0, r - 1); f--) if (fits(i, n + f, 3) > -2) { pace[i] = Math.max(4.5, Math.min(9, v[a] + 4)); move(i, n + f); stay[i] = st.t + 2; return }
    if (n < 2 || (goal >= 0 && d < 150)) return; const now = idm(i, top, gap, v[a]); let best = bike ? 0.2 : 0.6, to = -1
    for (let q = r - 1; q <= r + 1; q += 2) if (q >= 0 && q < n && (bike || !gaps[e] || alone(i, e, Math.min(q, r)))) { const w = fits(i, q, bike ? 3 : 1.5) - now - (q > r ? 0.1 : 0); if (w > best) (best = w), (to = q) }
    if (to >= 0) { move(i, to); stay[i] = st.t + (bike ? 3 : 8 + eager[i] * 6) }
  }
  let turnNo = 0
  const step = (DT = 0.1, at = st.t + DT, budget = 500) => {
    st.t = at; turnNo++; const t = st.t, think = Math.max(1, Math.round(0.5 / DT)), slow = think * 10, ease = Math.exp(-0.73 * DT), dart = Math.exp(-1.4 * DT)
    for (let p = 0; p < phases.length; p++) { light[p] = lightOf(phases[p], t); left[p] = light[p] ? leftOf(phases[p], t) : 0 } st.rule?.(DT, t)
    // 1. Кто как разгоняется — по положениям прошлого шага
    for (let i = 0; i < N; i++) {
      const e = edge[i]; if (e < 0) continue
      const top = SPEED[cls[e]] * eager[i], c = conn[i], d = len[e] - s[i]; let v0 = top, gap = gapTo(i), lead = lv, mild = -9
      if (END[e] > 0) v0 = Math.min(v0, Math.sqrt(6 + 3 * Math.max(0, d - END[e]))); if (spin[i]) v0 = Math.min(v0, 2.5)
      if (c >= 0) {
        if (turn[c]) { const w = Math.sqrt(16 + 2 * 1.8 * Math.max(0, d - OUT[e])); if (w < v0) v0 = w } else { const w = Math.sqrt(SPEED[cls[succ[c]]] ** 2 * 1.2 + 3 * d); if (w < v0) v0 = w }
        const g = sig[e], open = g < 0 && hitOff[c + 1] === hitOff[c]
        if (!open) {
          // nose — от бампера до линии; байки встают у самой линии, машины — на три метра раньше
          const nose = d - halt[e] - size[i] / 2, line = nose - (g >= 0 && kind[i] ? 3 : 0)
          // Свет сменился, а линию ещё не проехал: бронь снимаем. На жёлтый — если успевает встать или не успевает проехать
          if (hold[i] >= 0 && g >= 0 && light[g] === 0 && nose > -0.8 && v[i] < 1) release(i) // едва высунулся и стоит: на красный не трогается
          if (hold[i] >= 0 && g >= 0 && nose > 0 && light[g] < 2 && (light[g] === 0 || v[i] * v[i] < 5 * nose || reach(v[i], left[g]) < nose)) release(i)
          // Пока подъезжал, место за перекрёстком заняли: успевает встать у линии — ждёт там, а не посреди перекрёстка
          if (hold[i] >= 0 && g >= 0 && nose > 0 && ahead[i] < 0 && v[i] * v[i] < 5 * nose && !room(i)) release(i)
          // Ползёт к линии под конец зелёного: на жёлтый бы выехал и встал посередине
          if (hold[i] >= 0 && g >= 0 && nose > 0 && light[g] === 2 && v[i] < 1.5 && tardy(i, nose)) release(i)
          // Застрял за чужим хвостом перед линией — перекрёсток не держит
          if (hold[i] >= 0 && nose > 0 && v[i] < 0.3 && ahead[i] >= 0 && hold[ahead[i]] < 0) release(i)
          if (hold[i] < 0) {
            // Полторы минуты впереди нет места — едет другой дорогой: иначе два встречных поворота ждут друг друга по кругу
            if (since[i] > 90 && nose < 8 && ahead[i] < 0 && turnNo % slow === i % slow && !room(i)) { conn[i] = succOff[e] + ((rnd() * (succOff[e + 1] - succOff[e])) | 0); continue }
            const a = ahead[i], lined = a < 0 || (hold[a] >= 0 && v[a] > 1)
            if (lined && line < 6 + (v[i] * v[i]) / 3 && allowed(i, c, Math.max(0, nose))) take(i, c)
            else { const w = Math.max(0.31, nose + (kind[i] ? (g >= 0 ? -1 : 1.3) : 0.4)); /* запас самой модели — 1 м у байка и 1,8 у машины */ if (w < gap) (gap = w), (lead = 0), (mild = -Math.max(2.5, (0.75 * v[i] * v[i]) / Math.max(0.5, w - 2))) /* линия видна впервые с короткой улицы: тормозит с запасом, но не рывком */ }
          }
        }
      } else if (d < gap) (gap = d), (lead = 0)
      if (c >= 0 && d < 70) { const q = redTo(i); if (q < gap) (gap = Math.max(0.31, q)), (lead = 0), (mild = -9) }
      // Очередь не едет — улица дорожает для всех, кто ещё выбирает путь, не дожидаясь выезда первой машины
      if (ahead[i] < 0 && turnNo % slow === i % slow && t - born[i] > R.time[e]) R.time[e] = Math.min(600, t - born[i])
      let a = Math.max(mild, idm(i, v0, gap, lead))
      if (row[i] >= L[e]) a = Math.min(a, Math.max(-2, (pace[i] - v[i]) * 1.5)) // между рядами байк едет чуть быстрее соседей; к стоящей очереди сбавляет плавно
      // Ряды впереди сходятся в один: за тем, кто выйдет туда раньше, пристраиваемся заранее и плавно, а не сразу за перекрёстком
      if (c >= 0 && ahead[i] < 0 && d < 45 && L[e] + gaps[e] > 1) { const to = onto(c, row[i]), loose = sig[e] < 0 && hitOff[c + 1] === hitOff[c]; for (let r = 0; r < L[e] + gaps[e]; r++) if (r !== row[i] && onto(c, r) === to) { let o = -1; for (let q = head[rowOff[e] + r]; q >= 0 && s[q] > s[i]; q = behind[q]) if (hold[q] === c || (loose && conn[q] === c)) o = q; if (o >= 0) { const w = Math.max(-2.5, idm(i, v0, Math.max(0.5, s[o] - s[i] - (size[o] + size[i]) / 2), v[o])); if (w < a) a = w } } }
      acc[i] = a < -8 ? -8 : a
    }
    // 2. Перестроения: каждая машина думает раз в полсекунды
    for (let i = turnNo % think; i < N; i += think) if (edge[i] >= 0) change(i)
    // 3. Сдвигаем и переводим на следующие улицы
    for (let i = 0; i < N; i++) {
      if (edge[i] < 0) { if (st.active < st.want && (st.jump || t > wake[i]) && !spawn(i)) wake[i] = t + 1 + rnd() * 3; continue }
      // Стоит больше пяти минут: убираем и считаем. На глазах не убираем, а даём другую цель
      if (since[i] > 300) { st.gone++; since[i] = 0; if (far(edge[i], s[i])) { leave(i, 5); continue } if (hold[i] < 0) trip(i) }
      const u = v[i]; let w = u + acc[i] * DT; if (w < 0) w = 0; v[i] = w; s[i] += ((u + w) / 2) * DT; if (w < 0.3) since[i] += DT; else since[i] = 0; if (shift[i]) shift[i] = Math.abs(shift[i]) < 0.05 ? 0 : shift[i] * (kind[i] ? ease : dart)
      let e = edge[i]; if (past[i] >= 0 && (s[i] - size[i] / 2 > IN[e] * 0.7 || since[i] > 8)) clear(i) // улица короче машины: хвост остаётся в узле, через 8 с её объезжают, иначе два соседних узла запирают друг друга навсегда
      // Не дальше бампера передней: порядок в ряду не нарушается, даже если торможения не хватило
      { const a = ahead[i]; if (a >= 0) { const m = s[a] - (size[a] + size[i]) / 2 - 0.2; if (s[i] > m) { s[i] = Math.max(s[i] - ((u + w) / 2) * DT, m); if (v[i] > v[a]) v[i] = v[a] } } }
      while (s[i] >= len[e] - END[e]) {
        const c = conn[i]; const L1 = len[e] - END[e], on = land(c); if (c < 0) { s[i] = L1 - 0.01; v[i] = 0; break }
        // Два ряда сливаются в один: кто въехал вторым, ждёт на краю, а не встаёт в чужой кузов
        { const q = tail[rowOff[succ[c]] + onto(c, row[i])]; if (q >= 0 && q !== i && s[q] - (size[q] + size[i]) / 2 < s[i] - L1 + on) { s[i] = L1 - 0.01; v[i] = Math.min(v[i], v[q]); break } } R.time[e] += (Math.min(600, t - born[i]) - R.time[e]) * 0.08; born[i] = t
        const r = onto(c, row[i]), rest = s[i] - L1 + on; side0[i] = across(e, lat(e, row[i]) - shift[i]) + sway(i, e, row[i]); shift[i] = 0; if (END[e] > 0) (spin[i] = 1), (came[i] = -1); else came[i] = c; drop(i); clear(i); gate[e]++; if (hold[i] === c) (past[i] = c), rear[c]++, (slot0[i] = slot[i]), (hold[i] = -1); else release(i); e = succ[c]; s[i] = rest; put(i, e, r); route(i)
        // Приехали: цель — одна из улиц зоны
        let end = false; const q = zs[zone[i]].ends; for (let j = 0; j < q.length; j++) if (q[j] === e) end = true; if (end) { st.done++; if (st.active > st.want && far(e, rest)) { leave(i, 1 + rnd() * 5); break } trip(i) }
      }
    }
    // Застрял за линией или хвостом в узле: встречные это видят
    for (let i = 0; i < N; i++) { const e = edge[i]; if (e < 0 || v[i] >= 1) { crawl[i] = 0; continue } crawl[i] += DT; if (crawl[i] <= 1) continue; if (past[i] >= 0) stuck[past[i]] = t; if (hold[i] >= 0 && len[e] - s[i] - halt[e] - size[i] / 2 <= 0) stuck[hold[i]] = t }
    st.jump = false; for (let i = 0; i < N; i++) if (edge[i] >= 0) pose(i, DT)
    R.work(budget)
  }
  // ── Место кузова ──
  const A = new Float64Array(6), B = new Float64Array(6), M = new Float64Array(2), point = pointer(ptOff, pts, wide)
  const pose = (i, DT) => {
    const e = edge[i], c = conn[i], out = c >= 0 && !END[e] && s[i] > len[e] - OUT[e]; if (came[i] >= 0 && s[i] >= IN[e]) came[i] = -1
    const mine = across(e, lat(e, row[i]) - shift[i]) + sway(i, e, row[i]); point(e, s[i], spin[i] ? 0 : mine, B); let x = B[0], z = B[1], w = Math.atan2(B[2], B[3]), quick = 7; const y = B[4], up = B[5], along = w
    // Внутри перекрёстка едем по дуге, касаясь обеих улиц, а не по ломаной осей
    if (out || came[i] >= 0) {
      const q = out ? c : came[i], f = from[q], g = succ[q], span = OUT[f] + IN[g]
      if (span > 1) {
        point(f, len[f] - OUT[f], out ? mine : side0[i], A); point(g, IN[g], out ? across(g, lat(g, onto(q, row[i]))) + sway(i, g, onto(q, row[i])) : mine, B)
        knee(A, B, M); const cx = M[0], cz = M[1]
        const k = Math.max(0, Math.min(1, (out ? s[i] - (len[f] - OUT[f]) : OUT[f] + s[i]) / span)), h = 1 - k, tx = h * (cx - A[0]) + k * (B[0] - cx), tz = h * (cz - A[1]) + k * (B[1] - cz)
        x = h * h * A[0] + 2 * h * k * cx + k * k * B[0]; z = h * h * A[1] + 2 * h * k * cz + k * k * B[1]; if (Math.hypot(tx, tz) > 0.01) w = Math.atan2(tx, tz); quick = 14
      }
    }
    const ex = x - X[i], ez = z - Z[i], snap = fresh[i] || ex * ex + ez * ez > 196, k = snap ? 1 : Math.min(1, DT * quick); fresh[i] = 0
    X[i] += ex * k; Z[i] += ez * k; Y[i] = y; tilt[i] += (Math.atan(up) - tilt[i]) * (snap ? 1 : Math.min(1, DT * 4)); let d = w - yaw[i]; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; yaw[i] += d * (snap ? 1 : Math.min(1, DT * 5)); if (yaw[i] > Math.PI) yaw[i] -= 2 * Math.PI; else if (yaw[i] < -Math.PI) yaw[i] += 2 * Math.PI
    // Разворот в тупике: держимся оси, пока кузов не выровнялся, иначе нос заметает угол дома
    if (spin[i] && Math.cos(yaw[i] - along) > 0.993) spin[i] = 0
  }
  // Для рисования: x, y, z, поворот, наклон, вид дороги (мост, тоннель…). Нет в городе — y = −999
  const place = (o) => { for (let i = 0, j = 0; i < N; i++, j += STRIDE) { o[j] = X[i]; o[j + 1] = edge[i] < 0 ? -999 : Y[i]; o[j + 2] = Z[i]; o[j + 3] = yaw[i]; o[j + 4] = tilt[i]; o[j + 5] = edge[i] < 0 ? 0 : net.kind[edge[i]] } }
  // Сколько машин нужно в городе. now — сразу, на глазах: сменился час
  const crowd = (n, now) => { st.want = Math.min(N, n); if (!now) return; st.jump = true; for (let i = N - 1; i >= 0 && st.active > st.want; i--) if (edge[i] >= 0) leave(i, 0) }
  // Переставить часы, не проживая этого времени: никто не «ехал» эти минуты, иначе вся сеть разом сочла бы свои улицы забитыми
  const skip = (to) => { const d = to - st.t; st.t = to; for (let i = 0; i < N; i++) { born[i] += d; wake[i] += d; stay[i] += d } for (let c = 0; c < beg.length; c++) { beg[c] += d; stuck[c] += d; dawn[c] += d } }
  return { gate, left, zone, lasts: (p, t) => leftOf(phases[p], t), step, place, crowd, skip, born, X, Y, Z, yaw, tilt, st, light, s, v, edge, row, kind, size, since, hold, past, ahead, behind, head, tail, busy, bound, conn, count: N, live }
}
