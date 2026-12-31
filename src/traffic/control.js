// Управление одним светофором: ступени, жёлтый, пауза, режимы. Без графики и без модели, работает в Node и в потоке. Правила — docs/signal-control.md
import { lightOf, leftOf, YELLOW } from '../junctions.js'
export const LEAST = 7, MOST = 90, REST = 60, OPEN = 1e4, FLASH = 3
const EPS = 1e-4
// Программа по ступеням: какие фазы горят вместе, с какой секунды цикла и сколько. solo: 1 — одиночная первая сторона встречной пары, 2 — вторая
export function stagesOf(phases) {
  const { cycle } = phases[0], cut = [...new Set(phases.flatMap((p) => [p.at, p.at + p.len]))].sort((a, b) => a - b), l = []
  for (let i = 0; i + 1 < cut.length; i++) {
    const at = cut[i], end = cut[i + 1], m = (at + end) / 2, on = phases.flatMap((p, k) => (m > p.at && m < p.at + p.len ? [k] : [])); if (on.length) l.push({ on, at, len: end - at, solo: 0 })
  }
  const inside = (a, b) => a.on.length < b.on.length && a.on.every((k) => b.on.includes(k)), touch = (a, b) => Math.abs(a.at + a.len - b.at) < EPS
  l.forEach((s, k) => { if (l[k + 1] && touch(s, l[k + 1]) && inside(s, l[k + 1])) s.solo = 1; else if (k && touch(l[k - 1], s) && inside(s, l[k - 1])) s.solo = 2 })
  // Пауза между концом жёлтого и следующим зелёным — одна на перекрёсток
  const last = l.at(-1); return { stages: l, pause: Math.max(0, cycle - last.at - last.len - YELLOW), cycle }
}
export const clampSec = (v, d) => (Number.isFinite(v) ? Math.max(LEAST, Math.min(MOST, Math.round(v))) : d)
// phases — фазы перекрёстка по порядку, now — часы движения. need[i] — сколько машин у линии фазы i, right[i] — из них направо
export function control(phases, now) {
  const { stages: S, pause, cycle } = stagesOf(phases), n = phases.length, N = S.length, on = new Uint8Array(n), age = new Float64Array(n), yel = new Float64Array(n), red = new Float64Array(n), joined = new Uint8Array(n), light = new Uint8Array(n), left = new Float64Array(n)
  // state: run — идёт ступень cur, gap — жёлтый и пауза, flash — мигающий, sync — фазы по одной возвращаются к часам
  let state = 'run', cur = 0, nxt = 0, held = 0, gap = 0, mode = 'manual', hold = -1, sec = S.map((s) => s.len), done = false
  const has = (k, i) => S[k].on.includes(i), greens = () => { const l = []; for (let i = 0; i < n; i++) if (on[i]) l.push(i); return l }
  const upcoming = (t) => { const q = (((t + phases[0].shift) % cycle) + cycle) % cycle, k = S.findIndex((s) => s.at > q - EPS); return k < 0 ? 0 : k }
  // Подхватить то, что горит сейчас
  const grab = (t) => { const g = greens(), k = g.length ? S.findIndex((s) => s.on.length === g.length && g.every((i) => s.on.includes(i))) : -1; if (k >= 0) { state = 'run'; cur = k; held = Math.min(...g.map((i) => age[i])) } else { state = 'gap'; nxt = upcoming(t); cur = (nxt + N - 1) % N } return k }
  for (let i = 0; i < n; i++) { const g = lightOf(phases[i], now), l = leftOf(phases[i], now); if (g === 2) (on[i] = 1), (age[i] = phases[i].len - l); else if (g === 1) yel[i] = l; else red[i] = (((now + phases[i].shift - phases[i].at - phases[i].len - YELLOW) % cycle) + cycle) % cycle }
  { const q = (((now + phases[0].shift) % cycle) + cycle) % cycle, k = grab(now); if (k >= 0) held = q - S[k].at; else gap = (S[nxt].at - q + cycle) % cycle || EPS }
  const old = (l) => l.every((i) => age[i] >= LEAST - EPS), dim = (i, x = 0) => { on[i] = 0; age[i] = 0; yel[i] = YELLOW - x }
  // Все гаснут через жёлтый и паузу: на мигающий, к часам
  const shut = () => { for (const i of greens()) dim(i); state = 'gap'; gap = YELLOW + pause }
  // x — на сколько шаг проскочил нужный миг: без поправки программа отставала бы от часов
  const enter = (k, x = 0) => { cur = k; held = x; state = 'run'; for (const i of S[k].on) if (!on[i]) (on[i] = 1), (age[i] = x) }
  const goes = (a, b) => S[a].on.some((i) => !has(b, i)), comes = (a, b) => S[b].on.some((i) => !has(a, i))
  // Сменить ступень; рано — ничего не делает
  const change = (k, x = 0) => { if (k === cur) return; const out = greens().filter((i) => !has(k, i)); if (!old(out)) return
    // Фаза только что погасла: жёлтый и красный она отстоит целиком, даже если её просят обратно
    if (S[k].on.some((i) => !on[i] && (yel[i] > 0 || red[i] < pause - EPS)) && !(out.length && comes(cur, k))) return; for (const i of out) dim(i, x); if (out.length && comes(cur, k)) (state = 'gap'), (gap = YELLOW + pause - x), (nxt = k); else enter(k, x) }
  const wants = (k, need, right) => (S[k].solo ? right[S[k].on[0]] > 0 : S[k].on.some((i) => need[i] > 0))
  const actuated = (need, right) => {
    const s = S[cur]; if (!old(s.on)) return; const wait = need.some((v, i) => v > 0 && !on[i]), busy = wants(cur, need, right); if (busy && held < (s.solo ? s.len : wait ? s.len * 1.5 : REST) - EPS) return
    if (!wait && !s.solo) return // никто не ждёт — горит дальше
    for (let q = 1; q < N; q++) { const k = (cur + q) % N; if (S[k].solo === 2 && !(q === 1 && S[cur].on.length > 1)) continue; if (wants(k, need, right)) return change(k) }
  }
  const clock = (t) => {
    let all = true
    for (let i = 0; i < n; i++) {
      const g = lightOf(phases[i], t), l = leftOf(phases[i], t); if (!joined[i] && (g === 0 || (g === 2 && l >= LEAST))) joined[i] = 1
      if (!joined[i]) { all = false; continue } if (g === 2 && !on[i]) (on[i] = 1), (age[i] = 0); else if (g !== 2 && on[i]) (on[i] = 0), (age[i] = 0); yel[i] = g === 1 ? l : 0
    }
    if (all) done = true
  }
  // Сколько до смены света фазы, если всё пойдёт по заданным секундам
  const forecast = (i, t) => {
    if (yel[i] > 0) return yel[i]; if (state === 'sync') return joined[i] ? leftOf(phases[i], t) : cycle - ((((t + phases[i].shift - phases[i].at) % cycle) + cycle) % cycle)
    if (mode !== 'manual' || hold >= 0 || state === 'flash') return OPEN; const was = !!on[i]; let k = cur, T
    if (state === 'gap') { T = gap; k = nxt; if (has(k, i)) return T; T += sec[k] } else T = Math.max(0, sec[k] - held)
    for (let q = 0; q <= N; q++) { const m = (k + 1) % N; if (was && !has(m, i)) return T; if (goes(k, m) && comes(k, m)) T += YELLOW + pause; if (!was && has(m, i)) return T; T += sec[m]; k = m }
    return OPEN
  }
  const tell = (t) => { for (let i = 0; i < n; i++) { light[i] = state === 'flash' ? FLASH : on[i] ? 2 : yel[i] > 0 ? 1 : 0; left[i] = forecast(i, t) } }
  const me = {
    stages: S, light, left, pause, cycle, get done() { return done }, get mode() { return mode }, get hold() { return hold }, get sec() { return sec.slice() }, get stage() { return state === 'run' ? cur : -1 }, get state() { return state },
    set(q, t) {
      done = false; if (q.sec) sec = S.map((s, k) => clampSec(q.sec[k], sec[k])); hold = Number.isInteger(q.hold) && q.hold >= 0 && q.hold < N ? q.hold : -1
      if (['manual', 'queue', 'flash', 'clock'].includes(q.mode)) mode = q.mode; if (mode !== 'manual') hold = -1
      if (state === 'sync' && mode !== 'clock' && grab(t) < 0) gap = Math.max(0, ...yel) + pause + EPS; tell(t)
    },
    step(dt, t, need = [], right = []) {
      for (let i = 0; i < n; i++) { if (on[i]) age[i] += dt; if (yel[i] > 0 && (yel[i] -= dt) < EPS) yel[i] = 0; red[i] = on[i] || yel[i] > 0 || state === 'flash' ? 0 : red[i] + dt }
      if (state === 'gap') {
        if ((gap -= dt) < EPS) { const x = Math.max(0, -gap); gap = 0; if (mode === 'clock') (state = 'sync'), joined.fill(0); else if (mode === 'flash') state = 'flash'; else enter(hold >= 0 ? hold : nxt, x) }
      } else if (state === 'run') held += dt
      if (state === 'flash' && mode !== 'flash') { yel.fill(YELLOW); state = 'gap'; gap = YELLOW + pause; nxt = 0 }
      if (state === 'run') { if (mode === 'clock' || mode === 'flash') { if (old(greens())) shut() } else if (mode === 'queue') actuated(need, right); else if (hold >= 0) change(hold); else if (held > sec[cur] - EPS) change((cur + 1) % N, held - sec[cur] < dt ? Math.max(0, held - sec[cur]) : 0) }
      if (state === 'sync') clock(t); tell(t)
    }
  }
  tell(now); return me
}
