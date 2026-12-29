// Мосты, эстакады, переходы и подземные развязки. Место, длина и число полос — с карты, облик главных мостов — по фото.
import * as T from 'three'
import { Buf, merge, span, freeze, thin, brick, lathe, glow, painted, pi } from './util.js'
import { pairs, big } from './city.js'
import { KIND } from './level.js'
const CONC = 0xb9b4aa, WHITE = 0xeeeae0, STEEL = 0x23272a, WALL = 0xa8a49a
export function bridges(scene, city) {
  let buf = null; const bufs = new Map(), cell = (x, z) => Math.floor(x / 2200) + ':' + Math.floor(z / 2200), parts = [], col = new T.Color(), va = new T.Vector3(), vb = new T.Vector3(), vn = new T.Vector3()
  const quad = (a, b, c, d, n, k) => { vn.crossVectors(va.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]), vb.set(d[0] - a[0], d[1] - a[1], d[2] - a[2])); if (vn.lengthSq() < 1e-9) vn.crossVectors(va.set(c[0] - b[0], c[1] - b[1], c[2] - b[2]), vb.set(d[0] - b[0], d[1] - b[1], d[2] - b[2])); if (vn.lengthSq() < 1e-9) return; vn.normalize(); if (vn.x * n[0] + vn.y * n[1] + vn.z * n[2] < 0) { [b, d] = [d, b]; vn.negate() } const v = [a, b, c, d].map((position) => buf.vert({ position, normal: [vn.x, vn.y, vn.z], color: k })); buf.tri(v[0], v[1], v[2]); buf.tri(v[0], v[2], v[3]) }
  // Нормали вдоль ломаной с учётом поворотов
  const side = (p) => p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], u = (s, e) => { const l = Math.hypot(e[0] - s[0], e[1] - s[1]) || 1; return [(e[1] - s[1]) / l, -(e[0] - s[0]) / l] }, n1 = i ? u(a, q) : u(q, b), n2 = i < p.length - 1 ? u(q, b) : n1, k = 1 / Math.max(0.5, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [(n1[0] + n2[0]) * k, (n1[1] + n2[1]) * k] })
  // Брус вдоль улицы: от o0 до o1 поперёк, верх и низ считаем от полотна (или низ — от земли)
  const slab = (p, y, o0, o1, top, bot, c, { abs = false, caps = true } = {}) => { const n = side(p), k = col.set(c).toArray(), T0 = typeof top === 'function' ? top : () => top, B0 = typeof bot === 'function' ? bot : () => bot, at = (i, o, h) => [p[i][0] + n[i][0] * o, h, p[i][1] + n[i][1] * o]
    for (let i = 1; i < p.length; i++) { const j = i - 1, t0 = y[j] + T0(j), t1 = y[i] + T0(i), b0 = abs ? B0(j) : y[j] + B0(j), b1 = abs ? B0(i) : y[i] + B0(i), m = [(n[i][0] + n[j][0]) / 2, 0, (n[i][1] + n[j][1]) / 2], d = [p[i][0] - p[j][0], 0, p[i][1] - p[j][1]]
      quad(at(j, o0, t0), at(i, o0, t1), at(i, o1, t1), at(j, o1, t0), [0, 1, 0], k); quad(at(j, o0, b0), at(i, o0, b1), at(i, o1, b1), at(j, o1, b0), [0, -1, 0], k); quad(at(j, o1, b0), at(i, o1, b1), at(i, o1, t1), at(j, o1, t0), m, k); quad(at(j, o0, b0), at(i, o0, b1), at(i, o0, t1), at(j, o0, t0), m.map((v) => -v), k)
      if (caps && i === 1) quad(at(j, o0, b0), at(j, o1, b0), at(j, o1, t0), at(j, o0, t0), d.map((v) => -v), k); if (caps && i === p.length - 1) quad(at(i, o0, b1), at(i, o1, b1), at(i, o1, t1), at(i, o0, t1), d, k) } }
  const along = (p, y, gap, start, f) => { let left = start, s = 0; const n = side(p); for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); while (left <= s + l + 1e-6 && l > 1e-3) { const t = (left - s) / l; f(p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t, y[i - 1] + (y[i] - y[i - 1]) * t, [n[i - 1][0] + (n[i][0] - n[i - 1][0]) * t, n[i - 1][1] + (n[i][1] - n[i - 1][1]) * t], left); left += gap } s += l } return s }
  const length = (p) => p.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0), yaw = (n) => Math.atan2(-n[1], n[0])
  // Опоры не ставим на проезжую часть под мостом
  const ground = city.roads.filter((r) => !r[2] && !r[7] && r[0] <= 6).map((r) => ({ p: pairs(r[4]), w: r[1] / 20 })), onStreet = (x, z) => ground.some(({ p, w }) => p.some((b, i) => { if (!i) return false; const a = p[i - 1]; if (Math.min(a[0], b[0]) > x + 12 || Math.max(a[0], b[0]) < x - 12 || Math.min(a[1], b[1]) > z + 12 || Math.max(a[1], b[1]) < z - 12) return false; const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) < w + 0.9 }))
  const rails = (p, y, w, c, h = 1.05) => { for (const s of [-1, 1]) { const f = (a, b) => (s > 0 ? [a, b] : [-b, -a]); slab(p, y, ...f(w - 0.05, w + 0.13), h, h - 0.13, c); slab(p, y, ...f(w, w + 0.08), h * 0.55, h * 0.55 - 0.08, c); slab(p, y, ...f(w - 0.1, w + 0.18), 0.22, -0.2, c); along(p, y, 2, 0, (x, z, q, n) => parts.push(brick(x + n[0] * (w + 0.04) * s, q + h / 2, z + n[1] * (w + 0.04) * s, 0.16, h, 0.16, c, { ry: yaw(n) }))) } }
  let count = 0
  for (const [k, wd, kind, id, pd, , , yd] of city.roads) {
    if (!kind && !yd) continue
    const p = pairs(pd), hw = wd / 20, y = yd ? yd.map((v) => v / 10) : p.map(() => 0), L = length(p), at0 = cell(...p[0]), name = city.names[id]?.[1] || '', car = k <= 6 || k === 13; if (L < 0.5) continue; count++; buf = bufs.get(at0) || bufs.set(at0, new Buf({ position: 3, normal: 3, color: 3 })).get(at0)
    if (kind === KIND.low) { const w = hw + (big(k) ? 2.4 : 0.3); slab(p, y, -w, w, 0.01, -0.86, CONC); for (const s of [-1, 1]) { slab(p, y, w * s - 0.11, w * s + 0.11, 1, 0, 0xe9e2d4); slab(p, y, w * s - 0.17, w * s + 0.17, 1.1, 0.98, 0xf4efe4) } continue }
    if (kind === KIND.river) {
      const w = hw + (car ? 1.7 : 0.3), iron = car && /ลอยเคราะห์/.test(name), nawarat = /นวรัฐ/.test(name), spans = Math.max(2, Math.round(L / (iron ? 18.4 : 25))), dist = [0]; for (let i = 1; i < p.length; i++) dist.push(dist[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]))
      const haunch = (i) => { const t = (dist[i] / L) * spans, f = Math.abs((t % 1) - 0.5) * 2; return iron ? -0.7 : -0.75 - 1.05 * f ** 3 }
      slab(p, y, -w, w, 0.01, -0.45, iron ? 0x3a3d3f : WHITE); slab(p, y, -w + 0.9, w - 0.9, -0.4, haunch, iron ? STEEL : 0xd9cf9f)
      if (car && !iron) for (const s of [-1, 1]) slab(p, y, Math.min(s * hw, s * w), Math.max(s * hw, s * w), 0.2, 0, 0xb5aea2)
      for (let i = 1; i < spans; i++) along(p, y, 1e9, (L * i) / spans, (x, z, q, n) => parts.push(brick(x, q - 2.9, z, w * 1.7, 3.6, 1.5, 0xa39c8c, { ry: yaw(n) }), brick(x, q - 4.6, z, w * 1.9, 1.4, 2.6, 0x8d8779, { ry: yaw(n) })))
      if (iron) truss(p, y, w, L, spans); else rails(p, y, w, WHITE)
      if (nawarat) for (const [i, j] of [[0, 1], [p.length - 1, p.length - 2]]) { const n = side(p)[i], d = [p[i][0] - p[j][0], p[i][1] - p[j][1]], l = Math.hypot(...d); for (const s of [-1, 1]) tower(p[i][0] + n[0] * (w + 1.9) * s - (d[0] / l) * 2, p[i][1] + n[1] * (w + 1.9) * s - (d[1] / l) * 2, yaw(n)) }
      continue
    }
    if (kind === KIND.foot) {
      const w = hw + 0.35; slab(p, y, -w, w, 0.02, -0.42, 0xc9c4b8); rails(p, y, w - 0.1, 0x6d8a86, 1.1)
      const n = Math.max(1, Math.round(L / 16)); for (let i = 0; i <= n; i++) along(p, y, 1e9, Math.min(L - 0.4, Math.max(0.4, (L * i) / n)), (x, z, q, m) => { if (!onStreet(x, z)) parts.push(brick(x, q / 2 - 0.2, z, 0.5, q, 0.5, CONC, { ry: yaw(m) }), brick(x, q - 0.55, z, w * 1.9, 0.3, 0.6, CONC, { ry: yaw(m) })) }); continue
    }
    if (!car) { // лестница к переходу
      const w = hw + 0.25; slab(p, y, -w, w, 0.02, -0.35, 0xc9c4b8); for (const s of [-1, 1]) { slab(p, y, s * w - 0.04, s * w + 0.04, 1.05, 0.97, 0x6d8a86); along(p, y, 1.4, 0, (x, z, q, m) => parts.push(brick(x + m[0] * w * s, q + 0.5, z + m[1] * w * s, 0.06, 1, 0.06, 0x6d8a86, { ry: yaw(m) }))) }
      along(p, y, 0.34, 0.17, (x, z, q, m) => { if (q > 0.1) parts.push(brick(x, q - 0.02, z, w * 1.9, 0.12, 0.05, 0x8f8a7e, { ry: yaw(m) })) }); continue
    }
    if (kind === KIND.tunnel) {
      const w = hw + 0.3; for (const s of [-1, 1]) slab(p, y, Math.min(s * w, s * (w + 0.4)), Math.max(s * w, s * (w + 0.4)), -y[0] - 0.05, -0.6, WALL); slab(p, y, -w - 0.4, w + 0.4, -y[0] - 0.06, -y[0] - 0.8, 0x8f8b82)
      along(p, y, 7, 3, (x, z, q, n) => { for (const s of [-1, 1]) parts.push(brick(x + n[0] * w * 0.6 * s, -0.86, z + n[1] * w * 0.6 * s, 0.3, 0.08, 2.2, glow(0xffdca0, 3.2), { ry: yaw(n) })) })
      for (const i of [0, p.length - 1]) { const n = side(p)[i]; parts.push(brick(p[i][0], 0.06, p[i][1], w * 2 + 1.4, 1.75, 0.5, WHITE, { ry: yaw(n) }), brick(p[i][0], -0.62, p[i][1], w * 2, 0.35, 0.56, 0xd8a820, { ry: yaw(n) })) } continue
    }
    if (kind === KIND.high) {
      const w = hw + 0.45; slab(p, y, -w, w, 0.01, -0.5, CONC); slab(p, y, -w * 0.62, w * 0.62, -0.45, -1.5, 0xa9a59b); for (const s of [-1, 1]) slab(p, y, s * w - 0.14, s * w + 0.14, 0.9, -0.55, 0xd2cdc2)
      along(p, y, 24, 12, (x, z, q, n) => { if (!onStreet(x, z)) parts.push({ geo: new T.CylinderGeometry(0.85, 0.85, q + 3.4, 12), x, y: (q - 1.4 - 4.8) / 2, z, c: CONC }, brick(x, q - 1.75, z, w * 1.5, 0.7, 1.4, CONC, { ry: yaw(n) })) }); continue
    }
    // Съезды: вверх — насыпь с бортами, вниз — выемка с подпорными стенками
    const w = hw + 0.4, run = (test, f) => { let a = []; for (let i = 0; i <= p.length; i++) { const on = i < p.length && (test(y[i]) || (i && test(y[i - 1])) || (i < p.length - 1 && test(y[i + 1]))); if (on) a.push(i); else { if (a.length > 1) f(a.map((q) => p[q]), a.map((q) => y[q])); a = [] } } }
    run((v) => v > 0.2, (P, Y) => { slab(P, Y, -w, w, 0.01, -0.4, CONC, { abs: true }); for (const s of [-1, 1]) slab(P, Y, s * w - 0.14, s * w + 0.14, 0.9, -0.5, 0xd2cdc2) })
    run((v) => v < -0.2, (P, Y) => { for (const s of [-1, 1]) { const f = (a, b) => (s > 0 ? [a, b] : [-b, -a]); slab(P, Y.map(() => 0), ...f(w, w + 0.95), 0.12, (i) => Y[i] - 0.5, WALL); slab(P, Y.map(() => 0), ...f(w + 0.05, w + 0.32), 0.95, 0.1, 0xd2cdc2) } })
  }
  // Железный мост: тёмные фермы, три высоких пролёта в середине и два низких по краям
  function truss(p, y, w, L, spans) {
    const a = p[0], b = p.at(-1), l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [d[1], -d[0]], at = (s) => { const t = (s / L) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(t)); return y[i] + (y[i + 1] - y[i]) * (t - i) }, bar = (s0, h0, s1, h1, o, t = 0.2) => { const x0 = s0 * (l / L), x1 = s1 * (l / L), len = Math.hypot(x1 - x0, h1 - h0), m = (x0 + x1) / 2; parts.push(brick(a[0] + d[0] * m + n[0] * o, (h0 + h1) / 2, a[1] + d[1] * m + n[1] * o, t, t, len, STEEL, { ry: Math.atan2(d[0], d[1]), rx: -Math.atan2(h1 - h0, x1 - x0) })) }
    for (let i = 0; i < spans; i++) { const tall = i && i < spans - 1, H = tall ? 4.9 : 1.5, s0 = (L * i) / spans + 0.3, s1 = (L * (i + 1)) / spans - 0.3, N = 6, h = (j) => (tall ? 1 + (H - 1) * Math.min(1, Math.sin((j / N) * pi) * 1.35) : H)
      for (const o of [-w - 0.1, w + 0.1]) for (let j = 0; j <= N; j++) { const s = s0 + ((s1 - s0) * j) / N, q = at(s) + 0.1; bar(s, q, s + 0.01, q + h(j), o, 0.18); if (j < N) { const e = s0 + ((s1 - s0) * (j + 1)) / N, r = at(e) + 0.1; bar(s, q, e, r, o, 0.26); bar(s, q + h(j), e, r + h(j + 1), o, 0.3); j < N / 2 ? bar(s, q + h(j), e, r, o, 0.13) : bar(s, q, e, r + h(j + 1), o, 0.13) } }
      if (tall) for (const j of [2, 3, 4]) { const s = (s0 + ((s1 - s0) * j) / N) * (l / L); parts.push(brick(a[0] + d[0] * s, at(s) + h(j), a[1] + d[1] * s, w * 2 + 0.3, 0.2, 0.2, STEEL, { ry: Math.atan2(-n[1], n[0]) })) } }
  }
  // Башенки по углам моста Наварат
  function tower(x, z, ry) {
    const c = Math.cos(ry), s = Math.sin(ry), at = (i, j) => [x + i * c + j * s, z - i * s + j * c]
    parts.push(brick(x, -2.1, z, 2.6, 4.4, 2.6, 0xd8d3c6, { ry }), brick(x, 0.35, z, 2.4, 0.9, 2.4, WHITE, { ry })); for (const i of [-0.85, 0.85]) for (const j of [-0.85, 0.85]) { const [X, Z] = at(i, j); parts.push(brick(X, 2.1, Z, 0.42, 2.8, 0.42, WHITE, { ry })) }
    parts.push(brick(x, 3.65, z, 2.5, 0.4, 2.5, WHITE, { ry }), brick(x, 3.95, z, 2.9, 0.22, 2.9, WHITE, { ry }), lathe([[1.95, 4.06], [1.35, 4.5], [0.95, 5.2], [0.82, 5.5]], 4, x, 0, z, WHITE, { ry: ry + pi / 4 }), brick(x, 6.35, z, 1.05, 1.8, 1.05, WHITE, { ry }), brick(x, 7.3, z, 1.3, 0.2, 1.3, WHITE, { ry }), lathe([[0.75, 7.4], [0.35, 7.8], [0.05, 8]], 8, x, 0, z, WHITE), { geo: new T.SphereGeometry(0.2, 8, 6), x, y: 8.5, z, c: glow(0xfff0c8, 2.6) }, brick(x, 8.1, z, 0.06, 1, 0.06, 0x333333)); for (const j of [-0.54, 0.54]) { const [X, Z] = at(0, j); parts.push(brick(X, 6.4, Z, 0.55, 0.7, 0.03, 0x6d2a22, { ry })) }
  }
  const mat = painted('bridge', { flood: 0.12, decay: 30, roughness: 0.92 }), add = (g, name) => { if (!g) return; const m = new T.Mesh(g, mat); m.name = name; m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(thin(freeze(m), 700)) }
  for (const b of bufs.values()) add(b.geometry(), 'bridge')
  // Стойки перил и ступени издалека не видны: они в конце списка
  const near = new Map(); for (const q of parts) { const k = cell(q.x || 0, q.z || 0); (near.get(k) || near.set(k, []).get(k)).push([span(q), q]) }
  for (const l of near.values()) { l.sort((a, b) => b[0] - a[0]); const g = merge(l.map((q) => q[1])); g.userData.core = l.filter((q) => q[0] > 1.8).reduce((s, [, q]) => s + (q.geo.index || q.geo.attributes.position).count, 0); add(g, 'bridge') } return count
}
