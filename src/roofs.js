// Перенесено из прежнего проекта автора (roofs.js): вальмовая крыша для любого контура.
// Hipped roofs for arbitrary footprints with courtyards. The wavefront moves inward from every wall
// at the same speed; the traces of its corners are the hips, valleys and ridges.
// Returns { faces: [{ edge: [a, b], poly: [[x, z, t]...] }], tops: [[[x, z]...]...], ridge: [[x, z, t]...] }
// or null when the footprint is too degenerate (checked by comparing areas).
const area2 = (r) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0)
function hipRoof(rings, cap) {
  const edges = [],
    live = new Set(),
    nodes = [],
    arcs = []
  let k = 0
  const node = (x, z, t) => nodes.push([x, z, t]) - 1
  const speed = (v) => {
    const { n: a } = v.eL,
      { n: b } = v.eR,
      det = a[0] * b[1] - a[1] * b[0],
      dot = a[0] * b[0] + a[1] * b[1]
    v.flat = false
    if (Math.abs(det) < 1e-4) {
      if (dot < 0) v.flat = true
      v.v = dot > 0 ? [a[0], a[1]] : [0, 0]
    } else v.v = [(b[1] - a[1]) / det, (a[0] - b[0]) / det]
    v.reflex = det < -1e-4
    return v
  }
  for (const [ri, raw] of rings.entries()) {
    // Tiny deterministic jitter: rectangles would otherwise collapse at exactly the same moment.
    let ring = raw.map(([x, z]) => [x + 2e-3 * Math.sin(++k * 7.13), z + 2e-3 * Math.cos(k * 3.77)])
    const flip = area2(ring) > 0 !== (ri === 0)
    if (flip) ring.reverse()
    const own = ring.map((a, i) => {
      const b = ring[(i + 1) % ring.length],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6,
        d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l],
        n = [-d[1], d[0]]
      const e = { a, b, d, n, c: n[0] * a[0] + n[1] * a[1], arcs: [] }
      edges.push(e)
      return e
    })
    const vs = ring.map((p, i) => speed({ p, t: 0, node: node(p[0], p[1], 0), eL: own.at(i - 1), eR: own[i] }))
    vs.forEach((v, i) => {
      v.prev = vs.at(i - 1)
      v.next = vs[(i + 1) % vs.length]
      v.eR.na = v.node
      v.eL.nb = v.node
      live.add(v)
    })
  }
  const at = (v, t) => [v.p[0] + (t - v.t) * v.v[0], v.p[1] + (t - v.t) * v.v[1]]
  const finish = (v, n) => {
    if (v.node !== n) {
      const arc = [v.node, n]
      arcs.push(arc)
      v.eL.arcs.push(arc)
      v.eR.arcs.push(arc)
    }
    live.delete(v)
  }
  const born = (n, eL, eR, prev, next) => {
    const [x, z, t] = nodes[n]
    const v = speed({ p: [x, z], t, node: n, eL, eR, prev, next })
    prev.next = v
    next.prev = v
    live.add(v)
    return v
  }
  const settle = (v) => {
    // A two-cornered loop is a ridge; opposite walls that met form a ridge up to the nearer neighbour.
    for (let guard = 0; guard < 200 && live.has(v); guard++) {
      if (v.next === v) return void live.delete(v)
      if (v.next === v.prev) {
        const o = v.next
        if (v.node !== o.node) finish(v, o.node)
        live.delete(v)
        live.delete(o)
        return
      }
      if (!v.flat) return
      const t = v.t,
        a = at(v.prev, t),
        b = at(v.next, t)
      const da = Math.hypot(a[0] - v.p[0], a[1] - v.p[1]),
        db = Math.hypot(b[0] - v.p[0], b[1] - v.p[1])
      const o = da < db ? v.prev : v.next,
        n = node(...(da < db ? a : b), t)
      finish(v, n)
      finish(o, n)
      v = da < db ? born(n, o.eL, v.eR, o.prev, v.next) : born(n, v.eL, o.eR, v.prev, o.next)
    }
  }
  let now = 0
  for (let step = 0; live.size; step++) {
    if (step > 40 + 4 * edges.length) return null
    let best = cap,
      event = null
    for (const v of live) {
      const o = v.next,
        d = v.eR.d,
        a = at(v, now),
        b = at(o, now)
      const len = (b[0] - a[0]) * d[0] + (b[1] - a[1]) * d[1],
        rate = (v.v[0] - o.v[0]) * d[0] + (v.v[1] - o.v[1]) * d[1]
      const t = len < 1e-7 ? now : rate > 1e-9 ? now + len / rate : Infinity
      if (t < best) {
        best = t
        event = { v, o }
      }
      if (!v.reflex) continue
      for (const w of live) {
        const e = w.eR
        if (w === v || w.next === v || e === v.eL || e === v.eR) continue
        const nv = e.n[0] * v.v[0] + e.n[1] * v.v[1] - 1
        if (nv > -1e-9) continue
        const gap = e.n[0] * a[0] + e.n[1] * a[1] - e.c - now
        if (gap < -1e-5) continue
        const s = now - gap / nv
        if (s >= best || s < now - 1e-7) continue
        const p = at(v, s),
          f = at(w, s),
          g = at(w.next, s)
        const u = (q) => q[0] * e.d[0] + q[1] * e.d[1]
        if (u(p) < u(f) - 1e-6 || u(p) > u(g) + 1e-6) continue
        best = s
        event = { v, w }
      }
    }
    if (!event) break
    now = Math.max(now, best)
    const p = at(event.v, now),
      n = node(p[0], p[1], now)
    if (event.o) {
      const { v, o } = event
      if (v.prev === o && v.next === o) {
        finish(v, n)
        finish(o, n)
        continue
      }
      finish(v, n)
      finish(o, n)
      settle(born(n, v.eL, o.eR, v.prev, o.next))
    } else {
      const { v, w } = event,
        e = w.eR,
        end = w.next,
        { prev, next } = v
      finish(v, n)
      const one = born(n, v.eL, e, prev, end),
        two = born(n, e, v.eR, w, next)
      settle(one)
      if (live.has(two)) settle(two)
    }
  }
  // Whatever is still moving when the slope reaches its full height becomes a flat top.
  const tops = []
  while (live.size) {
    const loop = [],
      first = live.values().next().value
    let v = first
    do {
      const p = at(v, cap)
      v.top = node(p[0], p[1], cap)
      loop.push(v)
      v = v.next
    } while (v !== first && loop.length < 2000)
    for (const o of loop) o.eR.arcs.push([o.top, o.next.top])
    tops.push(loop.map((o) => nodes[o.top]))
    for (const o of loop) finish(o, o.top)
  }
  let sum = 0
  const faces = []
  for (const e of edges) {
    // Walk the arcs from the end of the wall back to its start.
    const next = new Map()
    for (const [a, b] of e.arcs) {
      if (!next.has(a)) next.set(a, [])
      if (!next.has(b)) next.set(b, [])
      next.get(a).push(b)
      next.get(b).push(a)
    }
    const path = [e.na, e.nb]
    let from = e.na,
      cur = e.nb
    for (let i = 0; cur !== e.na; i++) {
      const list = next.get(cur)
      if (!list || i > e.arcs.length + 2) return null
      const j = list.findIndex((o) => o !== from || list.length === 1)
      const to = list[Math.max(0, j)]
      from = cur
      cur = to
      if (cur !== e.na) path.push(cur)
    }
    const poly = path.map((i) => nodes[i])
    if (poly.length < 3) continue
    sum += area2(poly)
    faces.push({ a: e.a, b: e.b, n: e.n, d: e.d, poly })
  }
  sum += tops.reduce((s, r) => s + area2(r), 0)
  const want = rings.reduce((s, r, i) => s + (i ? -1 : 1) * Math.abs(area2(r)), 0)
  if (!(Math.abs(sum - want) < 0.02 * want + 0.2)) return null
  if (nodes.some((p) => !p.every(Number.isFinite))) return null
  return { faces, tops, nodes }
}
export { hipRoof }
