// Светофоры в модели: какие перекрёстки ведёт control.js, сколько машин на подъездах и что изменилось после вмешательства
import { control, stagesOf } from './control.js'
const FAR = 150, NEAR = 50, SOON = 15 // раньше 15 с числа «сейчас» — это жёлтый и пауза, а не режим
export function signals(net, S, R) {
  const { nE, len, halt, sig, from, succ, succOff, feedOff, feed, bend, phases, k, rowOff, L, gaps } = net, G = []; phases.forEach((p, id) => { if (p.group >= 0) (G[p.group] ||= { ids: [] }).ids[p.i] = id })
  // Подъезд — улица назад от линии до предыдущего светофора: отрезок, сколько от его конца до линии и какими поворотами сюда попадают
  const segs = phases.map(() => []); for (let e = 0; e < nE; e++) if (sig[e] >= 0 && phases[sig[e]].group >= 0) {
    const out = segs[sig[e]], seen = new Set([e]); out.push([e, -halt[e], []]); const q = [[e, len[e] - halt[e], []]]
    while (q.length) { const [a, d, via] = q.shift(); if (d >= FAR || via.length > 5) continue; for (let j = feedOff[a]; j < feedOff[a + 1]; j++) { const c = feed[j], f = from[c]; if (sig[f] >= 0 || seen.has(f) || net.pay[c]) continue; seen.add(f); const v = [c, ...via]; out.push([f, d, v]); q.push([f, d + len[f], v]) } }
  }
  const comes = (i, via) => { if (!via.length) return true; if (S.conn[i] !== via[0]) return false; const z = R.next[S.zone[i]]; for (let q = 1; q < via.length; q++) { const e = from[via[q]]; if (z[e] === 255 || succOff[e] + z[e] !== via[q]) return false } return true }
  // Куда машина повернёт на самом перекрёстке
  const last = (i, e, via) => { if (!via.length) return S.conn[i]; const z = R.next[S.zone[i]]; return z[e] === 255 ? -1 : succOff[e] + z[e] }
  const scan = (id) => {
    let queue = 0, near = 0, right = 0
    for (const [e, base, via] of segs[id]) { const own = via.length ? succ[via.at(-1)] : e
      for (let l = rowOff[e]; l < rowOff[e] + L[e] + gaps[e]; l++) for (let i = S.tail[l]; i >= 0; i = S.ahead[i]) { const d = base + len[e] - S.s[i] - S.size[i] / 2; if (d > FAR) continue; if (d < -0.5) break; if (!comes(i, via)) continue; if (S.v[i] < 1) queue++; if (d < NEAR) { near++; const c = last(i, own, via); if (c >= 0 && bend[c] > 0) right++ } } }
    return [queue, near, right]
  }
  const run = new Map(), LEN = 700; let watched = -1, sec = 0
  for (const g of G) { g.P = g.ids.map((id) => phases[id]); g.gates = []; for (let e = 0; e < nE; e++) if (g.ids.includes(sig[e])) g.gates.push(e); g.q = new Float32Array(LEN); g.c = new Float64Array(LEN); g.n = 0; g.mark = -1; g.before = null; g.single = null }
  const passed = (g) => g.gates.reduce((s, e) => s + S.gate[e], 0)
  // Средняя очередь; простой на машину — и проехавших, и тех, кто ещё стоит; машин в минуту. Окно [a, b) секунд
  const sum = (g, a, b) => { let q = 0; for (let i = a; i < b; i++) q += g.q[i % LEN]; const c0 = a > 0 ? a - 1 : 0, went = g.c[(b - 1) % LEN] - g.c[c0 % LEN], all = went + g.q[(b - 1) % LEN]; return { queue: q / (b - a), wait: all ? q / all : null, flow: (went * 60) / Math.max(1, b - 1 - c0), sec: b - a } }
  const window = (g) => { const c = Math.ceil(g.P[0].cycle); return g.n > 2 * c ? 2 * c : g.n > c ? c : 0 }
  const reset = (g) => { g.n = 0; g.mark = -1; g.before = null; g.lost = null }
  const me = {
    groups: G, scan, segs, run,
    // Час сменили: сравнивать с прежним потоком нечестно
    clear() { sec = 0; for (const [i, g] of G.entries()) { const was = !!g.before || g.mark >= 0; reset(g); if (run.has(i)) (g.mark = 0), (g.lost = 'hour'); else if (was) g.lost = 'hour' } },
    set(i, q) {
      const g = G[i]; if (!g || (q.mode === 'flash' && !me.single(i))) return false; let c = run.get(i); if (!c) { if (q.mode === 'clock') return true; c = control(g.P, S.st.t); run.set(i, c); if (g.mark < 0) { const w = window(g); g.before = w ? sum(g, g.n - w, g.n) : null; g.lost = g.before ? null : q.link ? 'link' : 'soon'; g.mark = g.n } } const was = [c.mode, c.hold, ...c.sec].join(); c.set(q, S.st.t)
      if ([c.mode, c.hold, ...c.sec].join() !== was) g.mark = g.n; return true
    },
    // Из одного узла: только там можно без светофора
    single(i) { const g = G[i]; return (g.single ??= new Set(g.gates.map((e) => net.b[e])).size === 1) },
    watch(i) { watched = i },
    // Каждый шаг, сразу после света по часам
    step(dt, t) {
      for (const [i, c] of run) { const g = G[i]; let need, right; if (c.mode === 'queue') { need = []; right = []; for (const id of g.ids) { const v = scan(id); need.push(v[1]); right.push(v[2]) } } c.step(dt, t, need, right); if (c.done) { run.delete(i); reset(g); continue } g.ids.forEach((id, j) => { S.light[id] = c.light[j]; S.left[id] = c.light[j] === 3 ? 1e4 : c.light[j] ? c.left[j] : 0 }) }
      if ((sec += dt) >= 1 - 1e-6) { sec = Math.max(0, sec - 1); for (const g of G) { let q = 0; for (const id of g.ids) q += scan(id)[0]; g.q[g.n % LEN] = q; g.c[g.n % LEN] = passed(g); g.n++ } }
    },
    // Для ламп: номер, свет, секунды
    lamps: () => [...run].map(([i, c]) => [i, Array.from(c.light), Array.from(c.left)]),
    report() {
      const g = G[watched]; if (!g) return null; const c = run.get(watched), plan = c || stagesOf(g.P), t = S.st.t, w = g.before?.sec || 2 * Math.ceil(g.P[0].cycle), have = g.mark < 0 ? 0 : Math.min(w, g.n - g.mark)
      return { g: watched, mode: c ? c.mode : 'clock', back: c?.mode === 'clock', hold: c ? c.hold : -1, stage: c ? c.stage : -1, sec: c ? c.sec : plan.stages.map((s) => s.len), stages: plan.stages.map((s) => s.on), single: me.single(watched), queue: g.ids.map((id) => scan(id)[0]), light: g.ids.map((id) => S.light[id]), left: c ? Array.from(c.left) : g.ids.map((id) => S.lasts(id, t)), before: g.before || (c || window(g) === 0 ? null : sum(g, g.n - window(g), g.n)), after: have >= SOON ? sum(g, g.n - have, g.n) : null, ready: have >= w, share: have / w, lost: g.lost || null }
    }
  }
  return me
}
