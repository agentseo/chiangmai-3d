// Улицы, мосты, развязки. Overture отмечает мост или тоннель долей длины улицы (between), поэтому улицу режем на куски.
// Число полос — из OpenStreetMap, высоты съездов — расчёт: их в открытых данных нет.
export const W = { trunk: 15, primary: 13, secondary: 11, tertiary: 8, residential: 5.4, unclassified: 5.4, service: 3.8, pedestrian: 5, footway: 1.8, path: 1.6, steps: 2, track: 3, cycleway: 2, living_street: 5 }
const LANE = [3.5, 3.3, 3.2, 3.1, 2.7, 2.7], CLASS = Object.keys(W)
// Вид куска: земля, низкий мост надо рвом или каналом, мост через Пинг, эстакада, пешеходный переход, тоннель под перекрёстком
export const KIND = { ground: 0, low: 1, river: 2, high: 3, foot: 4, tunnel: 5 }
const UP = 6.2, FOOT = 5.6, DOWN = -5.6, RAMP = 125, STAIR = 11, CAMBER = 1.3, BANK = 1.5
const dm = (v) => Math.round(v * 10), key = (p) => dm(p[0]) + ',' + dm(p[1]), hyp = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const lens = (p) => { const l = [0]; for (let i = 1; i < p.length; i++) l.push(l[i - 1] + hyp(p[i], p[i - 1])); return l }
const cut = (p, l, a, b) => {
  const at = (s) => { let i = 1; while (i < p.length - 1 && l[i] < s) i++; const t = (s - l[i - 1]) / (l[i] - l[i - 1] || 1); return p[i].map((v, k) => p[i - 1][k] + (v - p[i - 1][k]) * t) }, r = [a <= 0.01 ? p[0] : at(a)]
  for (let i = 1; i < p.length - 1; i++) if (l[i] > a + 0.05 && l[i] < b - 0.05) r.push(p[i]); r.push(b >= l.at(-1) - 0.01 ? p.at(-1) : at(b)); return r
}
const cross = (a, b, c, d) => { const D = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]); if (Math.abs(D) < 1e-9) return false; const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / D, u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / D; return t > 0.002 && t < 0.998 && u > 0.002 && u < 0.998 }
const bounds = (p) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, z] of p) { a = Math.min(a, x); b = Math.min(b, z); c = Math.max(c, x); d = Math.max(d, z) } return [a, b, c, d] }
const apart = (p, q) => p[0] > q[2] || q[0] > p[2] || p[1] > q[3] || q[1] > p[3]
const meets = (A, B) => { if (apart(A.b, B.b)) return false; for (let i = 1; i < A.p.length; i++) for (let j = 1; j < B.p.length; j++) if (cross(A.p[i - 1], A.p[i], B.p[j - 1], B.p[j])) return true; return false }
const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t) }
const dense = (p, y, step) => { const P = [p[0]], Y = [y[0]]; for (let i = 1; i < p.length; i++) { const n = Math.max(1, Math.ceil(hyp(p[i], p[i - 1]) / step)); for (let j = 1; j <= n; j++) { P.push(j === n ? p[i] : p[i].map((v, k) => p[i - 1][k] + ((v - p[i - 1][k]) * j) / n)); Y.push(y[i - 1] + ((y[i] - y[i - 1]) * j) / n) } } return [P, Y] }
import { flare } from './flare.mjs'
export function network({ X, Z, BOX, segments, sources, water, OSM, oneway, street, solid }) {
  const line = (g) => [...g.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [X(+m[1]), Z(+m[2])]), names = [], nameId = new Map(), pieces = []
  const tags = new Map(), way = new Map(); for (const e of OSM) if (e.type === 'way' && e.tags.highway) tags.set(e.id, e.tags), way.set(e.id, e)
  const src = new Map(sources.map((s) => [s.id, JSON.parse(s.s).filter((q) => !q.property && /^w\d/.test(q.record_id)).map((q) => ({ id: parseInt(q.record_id.slice(1)), t: tags.get(parseInt(q.record_id.slice(1))) || {}, a: q.between?.[0] ?? 0, b: q.between?.[1] ?? 1 }))]))
  // Сколько полос едет по ходу улицы, если стороны неравны. Направление линии в Overture и в OpenStreetMap иногда разное
  const ahead = (q, n, one, p) => {
    const f = parseInt(q?.t['lanes:forward']), b = parseInt(q?.t['lanes:backward']), g = way.get(q?.id)?.geometry; if (one || !(f || b) || !g?.length) return 0
    const k = f || n - b; if (k < 1 || k >= n || k * 2 === n) return 0
    const A = [X(g[0].lon), Z(g[0].lat)], B = [X(g.at(-1).lon), Z(g.at(-1).lat)], a = p[0], e = p.at(-1); return (B[0] - A[0]) * (e[0] - a[0]) + (B[1] - A[1]) * (e[1] - a[1]) >= 0 ? k : n - k
  }
  let jets = 0
  // ── 1. Режем на куски с одинаковыми свойствами ──
  for (const s of segments) {
    const k = CLASS.indexOf(s.class); if (s.subtype !== 'road' || k < 0) continue
    if ((src.get(s.id) || []).some((q) => q.t.aeroway === 'jet_bridge')) { jets++; continue } // телетрап строит src/airport.js, второй мостик поверх него не нужен
    const p = line(s.g); if (p.length < 2) continue; const l = lens(p), L = l.at(-1), one = oneway.get(s.id) || 0
    const fl = ((typeof s.flags === 'string' ? JSON.parse(s.flags) : s.flags) || []).map((f) => ({ f: /is_bridge/.test(f.values) ? 'B' : /is_tunnel/.test(f.values) ? 'T' : '', a: f.between?.[0] ?? 0, b: f.between?.[1] ?? 1 })).filter((f) => f.f), sr = src.get(s.id) || []
    const cuts = [...new Set([0, 1, ...fl.flatMap((f) => [f.a, f.b]), ...(k <= 5 ? sr.flatMap((f) => [f.a, f.b]) : [])])].sort((a, b) => a - b).filter((v, i, a) => !i || (v - a[i - 1]) * L > 0.3 || v === 1), runs = []
    if (cuts.length > 1 && (1 - cuts.at(-2)) * L <= 0.3 && cuts.length > 2) cuts.splice(-2, 1)
    for (let i = 1; i < cuts.length; i++) {
      const m = (cuts[i] + cuts[i - 1]) / 2, f = fl.find((q) => m >= q.a && m <= q.b)?.f || '', o = sr.find((q) => m >= q.a && m <= q.b), t = o?.t || {}
      let n = parseInt(t.lanes) || (one ? [3, 2, 2, 1, 1, 1][k] : [4, 4, 4, 2, 2, 2][k]) || 1; n = Math.min(n, 8); const w0 = parseFloat(t.width)
      const w = w0 >= 2 && w0 <= 40 ? w0 : k > 5 ? (s.subclass === 'driveway' ? 3 : W[s.class]) : Math.max(k <= 3 ? 4 : 3.8, n * LANE[k] + (k <= 3 ? 0.8 : 0)), q = runs.at(-1), nf = ahead(o, n, one, p)
      if (q && q.f === f && q.w === w && q.n === n && q.nf === nf) q.to = cuts[i]; else runs.push({ f, w, n, nf, from: cuts[i - 1], to: cuts[i] })
    }
    let id = -1; if (s.nm) { if (!nameId.has(s.nm)) nameId.set(s.nm, names.push(street(s.nm)) - 1); id = nameId.get(s.nm) }
    for (const r of runs) { const q = cut(p, l, r.from * L, r.to * L); pieces.push({ k, w: r.w, n: r.n, nf: r.nf, f: r.f, id, one, p: q, b: bounds(q), len: (r.to - r.from) * L, sub: s.subclass, kind: 0, drive: k <= 6 || k === 13 }) }
  }
  console.log('телетрапов среди пешеходных путей:', jets)
  // ── 2. Что это за мост или тоннель ──
  const drive = pieces.filter((q) => q.drive), flat = drive.filter((q) => !q.f), wet = water.filter((w) => /POLYGON/.test(w.g) && w.class !== 'swimming_pool').map((w) => { const p = line(w.g); return { p, b: bounds(p), c: w.class } }), over = (q) => wet.find((w) => meets(q, w))?.c
  const gone = new Set(), decks = []
  for (const q of drive) {
    if (!q.f) continue; const over_ = flat.some((r) => r.k <= 5 && meets(q, r))
    if (q.f === 'T') { if (q.k <= 3 && over_) q.kind = KIND.tunnel; else if (q.len > 30) gone.add(q) }
    else { const c = over(q); q.kind = over_ || (q.len > 200 && !c) ? KIND.high : c === 'river' && q.len > 60 ? KIND.river : KIND.low; if (q.kind !== KIND.low) decks.push(q) }
  }
  // Эстакада на карте разрезана на куски: кусок, под которым нет улицы, но который продолжает высокий мост, — та же эстакада
  for (let go = true; go; ) { go = false; const top = new Set(decks.filter((q) => q.kind === KIND.high).flatMap((q) => [key(q.p[0]), key(q.p.at(-1))])); for (const q of drive) if (q.f && q.f !== 'T' && q.kind === KIND.low && (top.has(key(q.p[0])) || top.has(key(q.p.at(-1))))) (q.kind = KIND.high), decks.push(q), (go = true) }
  const feet = pieces.filter((q) => !q.drive && q.f === 'B' && q.sub !== 'crosswalk'), ends = (q) => [key(q.p[0]), key(q.p.at(-1))]
  for (const q of pieces) if (!q.drive && q.f === 'T' && q.len > 30) gone.add(q)
  for (const q of feet) { const m = q.p[q.p.length >> 1], c = over(q); q.kind = flat.some((r) => meets(q, r)) ? KIND.foot : c === 'river' ? KIND.river : KIND.low
    // Тротуар на проезжем мосту отдельным мостом не рисуем: он уже есть у моста
    const mid = [(q.p[0][0] + q.p.at(-1)[0]) / 2, (q.p[0][1] + q.p.at(-1)[1]) / 2]; if (q.kind === KIND.river && decks.some((d) => { const e = [(d.p[0][0] + d.p.at(-1)[0]) / 2, (d.p[0][1] + d.p.at(-1)[1]) / 2]; return hyp(mid, e) < d.w / 2 + 9 && Math.abs(d.len - q.len) < 40 })) gone.add(q); void m }
  for (let go = true; go; ) { go = false; for (const q of feet) if (q.kind === KIND.low && !over(q) && feet.some((r) => r.kind === KIND.foot && ends(r).some((e) => ends(q).includes(e)))) (q.kind = KIND.foot), (go = true) }
  // ── 3. Высоты: на мосту и в тоннеле постоянные, на съездах плавно сходят к земле по самой улице ──
  const list = pieces.filter((q) => !gone.has(q)), street0 = new Set(list.filter((q) => q.drive && !q.kind).flatMap((q) => q.p.map(key))), ramp = (set, from, H, D0, short) => {
    const g = new Map(), dist = new Map(), add = (a, b, l) => (g.get(a) || g.set(a, []).get(a)).push([b, l]); for (const q of set) for (let i = 1; i < q.p.length; i++) { const a = key(q.p[i - 1]), b = key(q.p[i]), l = hyp(q.p[i], q.p[i - 1]); add(a, b, l); add(b, a, l) }
    // d — доля длины съезда: 0 у моста, 1 на земле. Лестница, которая обрывается раньше, сходит к земле у своего конца
    const run = (open, seen, far) => { while (open.length) { open.sort((a, b) => b[0] - a[0]); const [d, a, D] = open.pop(); if (d > seen.get(a)[0] || d > far) continue; for (const [b, l] of g.get(a) || []) if (d + l / D < (seen.get(b)?.[0] ?? 1e9)) (seen.set(b, [d + l / D, D]), open.push([d + l / D, b, D])) } }, tops = new Set(from.flatMap(ends)), open = []
    for (const e of tops) { if (!g.has(e)) continue; let D = D0; if (short) { const m = new Map([[e, [0, 1]]]); run([[0, e, 1]], m, D0); for (const [k, [d]] of m) if (d >= 2.5 && d < D && (g.get(k).length === 1 || street0.has(k)) && !tops.has(k)) D = d } dist.set(e, [0, D]); open.push([0, e, D]) }
    run(open, dist, 1)
    for (const q of set) {
      const t = q.p.map((p) => dist.get(key(p)) || [1e9, D0]), d = t.map((v) => v[0]); if (!d.some((v) => v < 1)) continue
      const P = [q.p[0]], Y = [q.y ? q.y[0] : 0], E = [d[0]], y0 = q.y || q.p.map(() => 0)
      for (let i = 1; i < q.p.length; i++) { const l = hyp(q.p[i], q.p[i - 1]), A = t[i - 1][1], B = t[i][1], n = Math.max(1, Math.ceil(l / (Math.min(A, B) / 14))); for (let j = 1; j <= n; j++) { const s = (l * j) / n; P.push(j === n ? q.p[i] : q.p[i].map((v, c) => q.p[i - 1][c] + ((v - q.p[i - 1][c]) * j) / n)); Y.push(y0[i - 1] + ((y0[i] - y0[i - 1]) * j) / n); E.push(Math.min(d[i - 1] + s / A, d[i] + (l - s) / B)) } }
      q.p = P; q.y = Y.map((v, i) => v + H * smooth(1 - E[i])); q.ramp = true
    }
  }
  const of = (k, d) => list.filter((q) => q.kind === k && q.drive === d), ground = list.filter((q) => q.drive && !q.kind), paths = list.filter((q) => !q.drive && !q.kind)
  // На карте лестница перехода часто доведена до оси дороги. Ставим её вдоль тротуара, от конца моста в ту же сторону
  const lane = list.filter((q) => q.drive && !q.kind && q.k <= 5), nearest = (p) => { let best = [1e9]; for (const q of lane) { if (p[0] < q.b[0] - 30 || p[0] > q.b[2] + 30 || p[1] < q.b[1] - 30 || p[1] > q.b[3] + 30) continue; for (let i = 1; i < q.p.length; i++) { const a = q.p[i - 1], b = q.p[i], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L / L)), d = Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t) - q.w / 2; if (d < best[0]) best = [d, dx / L, dz / L, a[0] + dx * t, a[1] + dz * t, q.w / 2] } } return best }
  let turned = 0; const decksF = of(KIND.foot, false), seat = new Map()
  // Две лестницы одной ломаной, мост примыкает к середине: режем в точке моста
  { const heads = new Set(decksF.flatMap(ends)); for (const q of paths.slice()) { const i = q.p.findIndex((p, j) => j && j < q.p.length - 1 && heads.has(key(p))); if (i < 0) continue; const n = { ...q, p: q.p.slice(i) }; q.p = q.p.slice(0, i + 1); for (const o of [q, n]) o.b = bounds(o.p); list.push(n); paths.push(n) } }
  // Конец моста над проезжей частью сдвигаем наружу, на тротуар
  for (const q of decksF) for (const i of [0, q.p.length - 1]) { const e = q.p[i], k0 = key(e); if (decksF.some((r) => r !== q && ends(r).includes(k0))) continue; const [d, , , cx, cz, hw] = nearest(e); if (d < 1.6 && hyp(e, [cx, cz]) > 0.5) { const s = (hw + 1.6) / hyp(e, [cx, cz]), n = [cx + (e[0] - cx) * s, cz + (e[1] - cz) * s]; q.p[i] = n; seat.set(k0, n); q.b = bounds(q.p) } }
  for (const q of paths) for (const i of [0, q.p.length - 1]) { const n = seat.get(key(q.p[i])); if (n) (q.p[i] = n), (q.b = bounds(q.p)) }
  // Лестница не стоит на проезжей части и не входит в дом: если по карте выходит так, ищем рядом свободное место — сначала вдоль улицы, потом в любую сторону
  const service = list.filter((q) => q.drive && !q.kind && q.k === 6), onLane = (p, m, set) => set.some((q) => p[0] > q.b[0] - 12 && p[0] < q.b[2] + 12 && p[1] > q.b[1] - 12 && p[1] < q.b[3] + 12 && q.p.some((b, i) => { if (!i) return false; const a = q.p[i - 1], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t) < q.w / 2 + m }))
  const clear = (P, len, w, sets) => { let run = 0; for (let i = 1; i < P.length && run < len; i++) { const l = hyp(P[i], P[i - 1]); if (l < 1e-6) continue; run += l; if (run < 0.8) continue; const n = [(P[i][1] - P[i - 1][1]) / l, (P[i - 1][0] - P[i][0]) / l]; for (const e of [-w, 0, w]) { const p = [P[i][0] + n[0] * e, P[i][1] + n[1] * e]; if (solid(p[0], p[1], FOOT * (1 - run / len)) || sets.some((t) => onLane(p, 0.1, t))) return false } } return true }
  const headsF = new Set(decksF.flatMap(ends)), used = new Map(); let stuck = 0; for (const q of paths.slice()) {
    const a = headsF.has(key(q.p[0])), b = headsF.has(key(q.p.at(-1))); if (a === b) continue; const p = a ? q.p : q.p.slice().reverse(), l = lens(p), [P] = dense(p, l, 0.5), h = p[0], w = q.w / 2 + 0.3, taken = used.get(key(h)) || used.set(key(h), []).get(key(h)), len0 = Math.min(STAIR, l.at(-1)), at = P[Math.min(P.length - 1, Math.round(len0 / 0.5))], v = [at[0] - h[0], at[1] - h[1]], L = Math.hypot(...v) || 1
    if (clear(P, len0, w, [lane])) { taken.push([v[0] / L, v[1] / L]); continue }
    const [, dx, dz] = nearest(h), s = v[0] * dx + v[1] * dz < 0 ? -1 : 1, dirs = [[dx * s, dz * s], [-dx * s, -dz * s]]; for (let i = 0; i < 24; i++) { const A = Math.atan2(dz * s, dx * s) + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 0.2618; dirs.push([Math.cos(A), Math.sin(A)]) }
    let best = null; for (const [sets, W, lens_] of [[[lane, service], w, [STAIR, 9, 7.5]], [[lane], w, [STAIR, 9, 7.5]], [[lane], 0.5, [STAIR, 9, 7.5, 6]]]) for (const len of lens_) for (const d of dirs) { if (best || taken.some((t) => t[0] * d[0] + t[1] * d[1] > 0.6)) continue; const [D] = dense([h, [h[0] + d[0] * (len + 0.6), h[1] + d[1] * (len + 0.6)]], [0, 0], 0.5); if (clear(D, len + 0.6, W, sets)) best = [d, len] }
    // Дальний кусок длинной дорожки остаётся на земле сам по себе; короткая лестница заменяется целиком
    if (l.at(-1) > 40) { const k = l.findIndex((x) => x > STAIR), t = (STAIR - l[k - 1]) / (l[k] - l[k - 1]), n = { ...q, p: [p[k - 1].map((x, c) => x + (p[k][c] - x) * t), ...p.slice(k)] }; n.b = bounds(n.p); list.push(n); paths.push(n) }
    if (!best) { stuck++; console.log('лестнице нет места', h.map(Math.round), 'до дороги', nearest(h)[0].toFixed(1), 'дом у площадки', solid(h[0], h[1], 0), 'занято', taken.length); if (!taken.length) { q.p = [h, [h[0] + dx * s * STAIR, h[1] + dz * s * STAIR]] } else { list.splice(list.indexOf(q), 1); paths.splice(paths.indexOf(q), 1); continue } } else { taken.push(best[0]); q.p = [h, [h[0] + best[0][0] * best[1], h[1] + best[0][1] * best[1]]]; turned++ }
    q.b = bounds(q.p); q.len = hyp(...q.p)
  }
  // Мост через реку, который кончается прямо на перекрёстке: перекрёсток стоит на невысокой насыпи, а поднимается сам мост. Иначе весь перекрёсток с соседними улицами висел бы на высоте эстакады
  const high = of(KIND.high, true), arms0 = new Map(), climb = new Map(); for (const q of ground) if (q.k <= 5) q.p.forEach((p, i) => arms0.set(key(p), (arms0.get(key(p)) || 0) + (i && i < q.p.length - 1 ? 2 : 1)))
  { const near = new Set(high.filter((q) => over(q) === 'river')); for (let go = true; go; ) { go = false; for (const q of high) if (!near.has(q) && [...near].some((r) => ends(r).some((e) => ends(q).includes(e)))) (near.add(q), (go = true)) }
    const open = [...near].flatMap(ends).filter((e) => arms0.get(e) >= 2).map((e) => [0, e]); for (const [, e] of open) climb.set(e, 0)
    while (open.length) { const [d, e] = open.shift(); for (const q of near) { const [a, b] = ends(q), o = a === e ? b : b === e ? a : null; if (o && d + q.len < (climb.get(o) ?? 1e9)) (climb.set(o, d + q.len), open.push([d + q.len, o])) } } }
  const low = new Set([...climb].filter(([, d]) => !d).map(([e]) => e)), tips = (l, f) => l.flatMap((q) => [q.p[0], q.p.at(-1)]).filter((p) => f(low.has(key(p)))).map((p) => ({ p: [p, p] })); if (low.size) console.log('мостов через реку, которые кончаются на перекрёстке:', [...low].join(' | '))
  const lift = (q) => { const [a, b] = ends(q).map((e) => climb.get(e) ?? 1e9); if (Math.min(a, b) > 90) return q.p.map(() => UP); const [P] = dense(q.p, q.p.map(() => 0), 8), l = lens(P), L = l.at(-1); q.p = P; return l.map((s) => Math.min(UP, BANK + 0.085 * Math.min(a + s, b + L - s))) }
  ramp(ground, tips(high, (v) => v), BANK, 40); ramp(ground, tips(high, (v) => !v), UP, RAMP); ramp(ground, of(KIND.tunnel, true), DOWN, RAMP); ramp(paths, of(KIND.foot, false), FOOT, STAIR, true)
  // Перила нужны только на самой лестнице: ровный хвост тропы отрезаем, а если он лежит на проезжей части — выбрасываем
  for (const q of paths.slice()) { if (!q.ramp) continue; const parts = []; let cur = null; for (let i = 1; i < q.p.length; i++) { const up = q.y[i] > 0.04 || q.y[i - 1] > 0.04; if (!cur || cur.up !== up) parts.push((cur = { up, p: [q.p[i - 1]], y: [q.y[i - 1]] })); cur.p.push(q.p[i]); cur.y.push(q.y[i]) } if (parts.length < 2) continue
    list.splice(list.indexOf(q), 1); for (const r of parts) { if (!r.up && q.k === 10 && r.p.some((p) => onLane(p, 0, lane))) continue; list.push({ ...q, p: r.p, y: r.up ? r.y : undefined, ramp: r.up, b: bounds(r.p), len: lens(r.p).at(-1) }) } }
  for (const q of list) if (q.kind === KIND.high) q.y = lift(q); else if (q.kind === KIND.foot) q.y = q.p.map(() => FOOT); else if (q.kind === KIND.tunnel) q.y = q.p.map(() => DOWN)
  else if (q.kind === KIND.river) { const [P] = dense(q.p, q.p.map(() => 0), 8), l = lens(P); q.p = P; q.y = l.map((s) => { const t = s / l.at(-1); return CAMBER * smooth(Math.min(t, 1 - t) * 3.2) }) }
  // ── 4. Обрезаем по краю района ──
  const E = 20, ok = ([x, z]) => x > BOX.x0 - E && x < BOX.x1 + E && z > BOX.z0 - E && z < BOX.z1 + E, roads = [], put = (q, P, Y) => { if (P.length > 1) roads.push([q.k, dm(q.w), q.kind, q.id, P.flatMap((p) => [dm(p[0]), dm(p[1])]), q.one, q.n, Y.some((v) => Math.abs(v) > 0.04) ? Y.map(dm) : 0, 0, q.nf || 0]) }
  // Тропа без отметки моста по руслу реки — ошибка карты: кусок над водой убираем
  const river = wet.filter((w) => w.c === 'river'), afloat = ([x, z]) => river.some(({ p, b }) => { if (x < b[0] || x > b[2] || z < b[1] || z > b[3]) return false; let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < ((p[j][0] - p[i][0]) * (z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c })
  for (const q of list) if (!q.drive && !q.kind && !q.ramp && river.some((w) => !apart(q.b, w.b))) { const [P] = dense(q.p, q.p.map(() => 0), 3), runs = [[]]; for (const p of P) afloat(p) ? runs.at(-1).length && runs.push([]) : runs.at(-1).push(p); if (runs.flat().length < P.length) { q.dry = runs.filter((r) => r.length > 1) } }
  for (const q of list) { const y = q.y || q.p.map(() => 0); if (q.dry) { for (const r of q.dry) if (r.every(ok)) put(q, r, r.map(() => 0)); continue } if (q.p.every(ok)) { put(q, q.p, y); continue } if (!q.p.some(ok) && q.len < 60) continue; const [P, Y] = dense(q.p, y, 12); let a = [], b = []; P.forEach((p, i) => { if (ok(p)) (a.push(p), b.push(Y[i])); else (put(q, a, b), (a = []), (b = [])) }); put(q, a, b) }
  // Перекрёсток посреди съезда — подозрительное место, его надо посмотреть глазами
  const arms = new Map(); for (const [k, , , , p, , , y] of roads) if (k <= 6 && y) for (let i = 0; i < p.length; i += 2) if (Math.abs(y[i / 2]) > 8) { const q = p[i] + ',' + p[i + 1], a = arms.get(q) || arms.set(q, { n: 0, y: y[i / 2] }).get(q); a.n += i && i < p.length - 2 ? 2 : 1 }
  const wide = flare(roads); roads.splice(0, roads.length, ...wide.roads)
  const n = {}; for (const r of roads) for (const c in KIND) if (KIND[c] === r[2]) n[c] = (n[c] || 0) + 1
  return { roads, names, report: { виды: n, ...wide.report, 'лестниц переставлено': turned, 'лестницам не нашлось места': stuck, съездов: list.filter((q) => q.ramp).length, 'пропущено подземных и лишних': gone.size, 'с числом полос из OSM': [...src.values()].flat().filter((q) => q.t.lanes).length, 'развилки на съездах': [...arms].filter(([, a]) => a.n > 2).map(([q, a]) => q.split(',').map((v) => Math.round(v / 10)) + ' y=' + a.y / 10) } }
}
