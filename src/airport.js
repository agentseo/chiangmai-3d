// Аэропорт: полоса, рулёжки и перрон — с карты (tools/air.mjs), разметка — по общим правилам для полос такой длины.
// Самолёты условные: без знаков авиакомпаний, сколько их стоит сейчас, не знает никто.
import * as T from 'three'
import { merge, brick, lathe, glow, painted, patch, lod, mat4, dice, freeze, area, NOISE, pi, tau, U, live, sphereInFrustum } from './util.js'
import { pairs } from './city.js'
import { sign } from './landmarks.js'
import { flights } from './flights.js'
const RUNWAY = 0x4a4b4e, TAXI = 0x57585a, APRON = 0xaaa08a, WHITE = 0xe6e6e0, YELLOW = 0xe0b020, BODY = 0xeff0ee, GREY = 0xb9bec4, DARK = 0x1a2028, GLASS = 0x22303c
// ── Плоскости: рисуются строго по порядку и глубину не пишут, поэтому не мигают друг с другом ──
class Flat {
  constructor() { this.p = []; this.c = []; this.i = [] }
  poly(r, col) { const n = this.p.length / 3, c = new T.Color(col), up = r.map((q) => new T.Vector2(q[0], q[1])); for (const q of r) { this.p.push(q[0], 0, q[1]); this.c.push(c.r, c.g, c.b) } for (const [a, b, d] of T.ShapeUtils.triangulateShape(up, [])) area([r[a], r[b], r[d]]) > 0 ? this.i.push(n + a, n + d, n + b) : this.i.push(n + a, n + b, n + d) }
  line(p, w, col, caps = false) { for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.02) continue; const n = [((b[1] - a[1]) / l) * w * 0.5, (-(b[0] - a[0]) / l) * w * 0.5]; this.poly([[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]], col) } for (const q of caps ? p : p.slice(1, -1)) this.poly(Array.from({ length: w > 2 ? 20 : 6 }, (_, i, N = w > 2 ? 20 : 6) => [q[0] + (Math.cos((i / N) * tau) * w) / 2, q[1] + (Math.sin((i / N) * tau) * w) / 2]), col) }
  mesh(scene, mat, y, order) { const g = new T.BufferGeometry(), n = this.p.length / 3; g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(Array.from({ length: n * 3 }, (_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(this.i); const m = new T.Mesh(g, mat); m.position.y = y; m.receiveShadow = true; m.renderOrder = order; m.name = 'air'; scene.add(freeze(m)); return m }
}
const ground = (key, extra) => patch(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6 }), 'air' + key, { vert: 'varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vW=(modelMatrix*vec4(transformed,1.)).xyz;' }, frag: 'varying vec3 vW;\n' + NOISE, fragment: { color_fragment: '#include <color_fragment>\n{vec2 p=vW.xz;float far=smoothstep(60.,420.,distance(cameraPosition,vW));diffuseColor.rgb*=.86+.2*ns(p*.06)+.1*ns(p*.9)*(1.-far);' + extra + '}', roughnessmap_fragment: '#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.35,wet);diffuseColor.rgb*=1.-.38*wet;' } })
// ── Самолёты: нос вдоль +z, колёса на земле ──
const tri = (pts, c) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pts.flat(), 3)); g.computeVertexNormals(); return { geo: g, c } }
// Плоскость с толщиной по четырём углам: передняя и задняя кромка у корня и на конце
const wing = (r0, r1, t1, t0, h, c) => { const up = (p) => [p[0], p[1] + h, p[2]], q = [r0, r1, t1, t0], o = []; const f = (a, b, d) => o.push(a, b, d); f(up(q[0]), up(q[1]), up(q[2])); f(up(q[0]), up(q[2]), up(q[3])); f(q[0], q[2], q[1]); f(q[0], q[3], q[2]); for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; f(a, b, up(b)); f(a, up(b), up(a)) } return tri(o, c) }
const tube = (pts, y, z, c, n = 18) => { const l = lathe(pts, n, 0, 0, 0, c); l.geo.rotateX(pi / 2); return { ...l, y, z } }
function jet(near) {
  const R = 1.98, Y = 3.55, o = [], s = near ? 20 : 8, both = (f) => { f(1); f(-1) }
  o.push(tube([[0.02, 18.8], [0.62, 18.3], [1.2, 17.3], [1.66, 15.9], [R, 13.6], [R, -8], [1.75, -11.5], [1.15, -15.4], [0.42, -18.4], [0.05, -18.8]], Y, 0, BODY, s))
  both((k) => { o.push(wing([k * 1.5, Y - 1.15, 4.6], [k * 1.5, Y - 1.15, -2.9], [k * 17.4, Y + 0.55, -5.6], [k * 17.4, Y + 0.55, -4], 0.32, GREY)); o.push(wing([k * 0.4, Y + 0.75, -14], [k * 0.4, Y + 0.75, -17.4], [k * 6.2, Y + 1.2, -18.7], [k * 6.2, Y + 1.2, -17.3], 0.2, GREY)); o.push({ ...tube([[0.7, -1.9], [1.05, -0.6], [1.12, 1.2], [0.98, 2]], Y - 1.75, 3.7, 0xd8dce0, near ? 16 : 7), x: k * 5.75 }); o.push(brick(k * 5.75, Y - 0.85, 2.6, 0.25, 0.8, 2.6, GREY)); o.push(brick(k * 17.45, Y + 1.35, -5, 0.12, 1.7, 1.2, 0xffffff)) })
  // Киль — сплюснутая плоскость, поставленная на ребро
  { const f = [[0, Y + 1.5, -12.2], [0, Y + 1.2, -17.6], [0, Y + 8.1, -19.4], [0, Y + 8.1, -17.4]], v = []; for (const e of [0.16, -0.16]) { const q = f.map((p) => [e, p[1], p[2]]); v.push(q[0], q[1], q[2], q[0], q[2], q[3]) } o.push(tri(v, 0xffffff)) }
  o.push(brick(0, Y + 0.95, 16.35, 1.9, 0.55, 0.9, DARK))
  if (near) both((k) => { for (let i = 0; i < 34; i++) if (i !== 15) o.push(brick(k * (R - 0.015), Y + 0.55, 12.4 - i * 0.68, 0.06, 0.36, 0.24, DARK)); for (const z of [13.6, -11]) o.push(brick(k * (R - 0.05), Y + 0.1, z, 0.12, 1.8, 0.82, 0xd5d8da)); o.push({ geo: new T.CylinderGeometry(0.55, 0.55, 0.7, 12).rotateZ(pi / 2), x: k * 3.4, y: 0.56, z: -1.6, c: DARK }); o.push(brick(k * 3.4, 1.7, -1.6, 0.22, 1.9, 0.22, GREY)); o.push({ ...tube([[0.02, 0], [0.92, 0.02]], Y - 1.75, 5.55, 0x23262a, 14), x: k * 5.75 }) })
  o.push(brick(0, 0.45, 13.2, 0.5, 0.86, 0.8, DARK), brick(0, 1.3, 13.2, 0.18, 1.4, 0.18, GREY), brick(0, 0.5, -1.6, 7.2, 0.9, 0.9, DARK, { sx: near ? 0.01 : 7.2 }))
  return merge(o)
}
function prop(near) {
  const R = 1.4, Y = 2.7, o = [], both = (f) => { f(1); f(-1) }
  o.push(tube([[0.02, 13.4], [0.7, 12.7], [1.15, 11.4], [R, 9.6], [R, -6], [0.8, -11], [0.15, -13.6]], Y, 0, BODY, near ? 16 : 7), brick(0, Y + 1.55, 0.6, 2.2, 0.5, 4.4, BODY), brick(0, Y + 0.7, 11.6, 1.3, 0.45, 0.7, DARK))
  both((k) => { o.push(wing([k * 0.5, Y + 1.7, 2], [k * 0.5, Y + 1.7, -0.6], [k * 13.4, Y + 1.8, 0], [k * 13.4, Y + 1.8, 1.3], 0.24, GREY)); o.push({ ...tube([[0.3, -3], [0.62, -1], [0.62, 1.8], [0.25, 2.7]], Y + 1.35, 1.4, 0xffffff, near ? 12 : 6), x: k * 4 }); for (let i = 0; i < (near ? 6 : 0); i++) o.push({ geo: new T.BoxGeometry(0.22, 1.9, 0.06).translate(0, 0.95, 0).rotateZ((i * pi) / 3), x: k * 4, y: Y + 1.35, z: 4, c: DARK }); o.push(brick(k * 1.7, 0.45, -0.6, 0.35, 0.9, 0.9, DARK)); o.push(wing([k * 0.1, Y + 6, -12.2], [k * 0.1, Y + 6, -14], [k * 3.6, Y + 6.05, -14.2], [k * 3.6, Y + 6.05, -13], 0.14, GREY)); if (near) for (let i = 0; i < 20; i++) o.push(brick(k * (R - 0.01), Y + 0.4, 8.4 - i * 0.76, 0.05, 0.34, 0.26, DARK)) })
  { const f = [[0, Y + 1, -8.8], [0, Y + 1, -13], [0, Y + 6.1, -14.4], [0, Y + 6.1, -12]], v = []; for (const e of [0.14, -0.14]) { const q = f.map((p) => [e, p[1], p[2]]); v.push(q[0], q[1], q[2], q[0], q[2], q[3]) } o.push(tri(v, 0xffffff)) }
  o.push(brick(0, 0.4, 10, 0.4, 0.8, 0.7, DARK), brick(0, 1.1, 10, 0.15, 1.3, 0.15, GREY)); return merge(o)
}
// Шатровая крыша в два яруса с фонарём на коньке: такие стоят на терминале (фото 2025 года на Wikimedia Commons)
const KHAKI = 0x9c9272, CREAM = 0xe4dabd
function hip(x, z, w, d, y0, y1) {
  const o = [], v = [], q = (a, b, c, e) => v.push(a, b, c, a, c, e), ring = (a, b, y) => [[x - a, y, z - b], [x + a, y, z - b], [x + a, y, z + b], [x - a, y, z + b]], slope = (A, B) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; q(A[j], A[i], B[i], B[j]) } }
  const m = Math.min(w, d) / 2, a = w / 2, b = d / 2, H = y1 - y0, k = m * 0.5, mid = y0 + H * 0.46, a1 = a - k, b1 = b - k, r = Math.min(a1, b1) + 0.7
  slope(ring(a, b, y0), ring(a1, b1, mid)); slope(ring(a1 + 0.7, b1 + 0.7, mid + 1), ring(Math.max(0.9, a1 + 0.7 - r * 0.93), Math.max(0.9, b1 + 0.7 - r * 0.93), y1)); o.push(tri(v, KHAKI))
  o.push(brick(x, mid + 0.4, z, a1 * 2 - 0.4, 1.4, b1 * 2 - 0.4, CREAM), brick(x, mid + 0.5, z, a1 * 2 - 0.3, 0.6, b1 * 2 - 0.3, GLASS), brick(x, y0 - 0.25, z, w + 0.2, 0.5, d + 0.2, 0xf0ead8))
  const lx = Math.max(1.6, (a1 - Math.min(a1, b1)) * 2 + 1.6), lz = Math.max(1.6, (b1 - Math.min(a1, b1)) * 2 + 1.6); o.push(brick(x, y1 + 0.3, z, lx, 0.9, lz, CREAM)); const t = []; { const A = ring(lx / 2 + 0.7, lz / 2 + 0.7, y1 + 0.75), B = ring(Math.max(0.05, lx / 2 - 0.8), Math.max(0.05, lz / 2 - 0.8), y1 + 2); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; t.push(A[j], A[i], B[i], A[j], B[i], B[j]) } } o.push(tri(t, KHAKI), brick(x, y1 + 2.7, z, 0.14, 1.6, 0.14, 0xd9c98a)); return o
}
const LIVERY = [0xc62828, 0x5b2a86, 0xd9862b, 0x1f5fa8, 0x2b8a5b, 0xe0b020, 0x1d2f5c, 0xc2447a]
export function airport(scene, a) {
  if (!a?.runway?.length) return { update() {}, near: () => false, flights: { list: [] }, planes: 0, solids: [] }
  const run = a.runway.map(([w, p]) => ({ w: w / 10, p: pairs(p) })), taxi = a.taxi.map(([w, p]) => ({ w: w / 10, p: pairs(p) }))
  // ── Покрытия ──
  const base = new Flat(), way = new Flat(), strip = new Flat(), paint = new Flat()
  for (const r of a.aprons) base.poly(pairs(r), APRON)
  for (const t of taxi) way.line(t.p, t.w + 7, 0x6b6a62, true)
  for (const t of taxi) way.line(t.p, t.w, TAXI, true)
  for (const t of taxi) paint.line(t.p, 0.35, YELLOW)
  for (const l of a.lead) paint.line(pairs(l), 0.3, YELLOW)
  const lights = [], put = (x, z, c, y = 0.18) => lights.push([mat4(x, y, z, 0, 0.32), c])
  for (const { w, p } of run) {
    const A = p[0], B = p.at(-1), L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], at = (s, t) => [A[0] + u[0] * s + u[1] * t, A[1] + u[1] * s - u[0] * t], rect = (s0, s1, t0, t1, c = WHITE) => paint.poly([at(s0, t0), at(s1, t0), at(s1, t1), at(s0, t1)], c), H = w / 2
    strip.line([at(-60, 0), at(L + 60, 0)], w + 14, 0x5f5e59); strip.line([A, B], w, RUNWAY)
    for (const t of [-H + 0.9, H - 0.9]) rect(0, L, t - 0.45, t + 0.45)
    for (let s = 110; s < L - 110; s += 50) rect(s, s + 30, -0.45, 0.45)
    // Цифры собраны из полос 9 м высотой; читает их тот, кто садится навстречу
    const SEG = { 1: 'bc', 3: 'abgcd', 6: 'afgedc', 8: 'abcdefg' }, digit = (n, s, t, k) => { const h = 9, q = 3, e = 0.75, S = { a: [h - e, h, -q / 2, q / 2], g: [h / 2 - e / 2, h / 2 + e / 2, -q / 2, q / 2], d: [0, e, -q / 2, q / 2], f: [h / 2, h, -q / 2, -q / 2 + e], b: [h / 2, h, q / 2 - e, q / 2], e: [0, h / 2, -q / 2, -q / 2 + e], c: [0, h / 2, q / 2 - e, q / 2] }; for (const z of SEG[n]) { const [a0, a1, b0, b1] = S[z]; rect(s + k * a0, s + k * a1, t - k * b0, t - k * b1) } }
    // Курс 18 — с севера на юг: с северного конца читается «18», с южного «36»
    for (const [s, k] of [[0, 1], [L, -1]]) {
      const south = u[1] * k > 0, name = south ? '18' : '36', S = (v) => s + k * v
      for (let i = 0; i < 6; i++) for (const e of [1, -1]) rect(S(6), S(36), e * (2.4 + i * 3.1), e * (4.2 + i * 3.1))
      name.split('').forEach((n, i) => digit(+n, S(48), k * (i ? -2.6 : 2.6), k))
      for (const e of [1, -1]) { rect(S(400), S(445), e * 9, e * 15); for (const [d, n] of [[150, 3], [600, 2], [750, 1]]) for (let i = 0; i < n; i++) rect(S(d), S(d + 22.5), e * (9 + i * 3), e * (10.8 + i * 3)) }
      for (let t = -H; t <= H; t += 3) put(...at(S(-2), t), glow(0x30ff70, 2.4))
      for (let d = 30; d <= 420; d += 30) for (const t of d === 300 ? [-12, -8, -4, 0, 4, 8, 12] : [-1.5, 0, 1.5]) put(...at(S(-d - 60), t), glow(0xfff2d8, 3), 0.5)
      for (let i = 0; i < 4; i++) put(...at(S(310), -H - 12 - i * 6), glow(i < 2 ? 0xffffff : 0xff3020, 3.2), 0.5)
    }
    for (let s = 0; s <= L; s += 60) for (const e of [1, -1]) put(...at(s, e * (H + 1.5)), glow(s > L - 600 ? 0xffd070 : 0xffffff, 2.6))
  }
  const taken = new Set(); for (const t of taxi) for (let i = 1; i < t.p.length; i++) { const [p, q] = [t.p[i - 1], t.p[i]], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; for (let s = 0; s < l; s += 25) for (const e of [1, -1]) { const x = p[0] + ((q[0] - p[0]) * s) / l + ((q[1] - p[1]) / l) * e * (t.w / 2 + 1), z = p[1] + ((q[1] - p[1]) * s) / l - ((q[0] - p[0]) / l) * e * (t.w / 2 + 1), k = Math.round(x / 14) + ':' + Math.round(z / 14); if (!taken.has(k)) (taken.add(k), put(x, z, glow(0x3060ff, 2.6))) } }
  const slab = ground('S', 'vec2 g=abs(fract(p/7.5)-.5)*7.5,w=fwidth(p)+.04;float j=max(smoothstep(3.75-w.x,3.75,g.x),smoothstep(3.75-w.y,3.75,g.y));diffuseColor.rgb*=1.-.22*j*(1.-far);diffuseColor.rgb*=.88+.14*step(.5,hs(floor(p/7.5+.5)));'), tar = ground('T', 'diffuseColor.rgb*=.94+.12*ns(vec2(p.x*.5,p.y*.02));')
  base.mesh(scene, slab, 0.02, -8); way.mesh(scene, tar, 0.03, -7); strip.mesh(scene, tar, 0.035, -6); paint.mesh(scene, ground('P', ''), 0.045, -5)
  lod(scene, 'airlight', painted('airlight'), lights.map(([m]) => [m]), [[2600, merge([brick(0, 0, 0, 1, 1, 1, 0x8a8a86)])]])
  { const m = new T.InstancedMesh(new T.SphereGeometry(0.75, 6, 4), patch(new T.MeshBasicMaterial({ toneMapped: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending }), 'airglow', { fragment: { color_fragment: '#include <color_fragment>\n diffuseColor.rgb*=night;if(night<.02)discard;' } }), lights.length); lights.forEach(([q, c], i) => { m.setMatrixAt(i, q); m.setColorAt(i, c) }); m.frustumCulled = false; m.name = 'airglow'; scene.add(m) }
  // ── Стоянки ──
  const rnd = dice(18), J = [], P = [], solids = [], away = (p) => Math.min(...a.parks.map(([x, z]) => Math.hypot(p[0] - x / 10, p[1] - z / 10))), gates = a.bridges.map((b) => { const p = pairs(b); return away(p[0]) < away(p.at(-1)) ? p.reverse() : p }) /* на карте часть галерей нарисована от самолёта к вокзалу */, docked = new Map(), bays = []
  // Рейсам отданы три стоянки, к которым можно подъехать, не задев соседей: полоса 130 м за стоянкой пуста
  const roomy = a.parks.map(([x, z, h], i) => { const s = Math.sin(h / 1000), k = Math.cos(h / 1000); return a.parks.every(([p, q], j) => { if (i === j) return true; const u = (p - x) / 10, v = (q - z) / 10, back = -(u * s + v * k), side = Math.abs(u * k - v * s); return side > 41 || back < -45 || back > 150 }) }), frees = new Set(a.parks.map((_, i) => i).filter((i) => roomy[i] && a.parks[i][1] > 19000).sort((p, q) => ((p * 7) % 12) - ((q * 7) % 12)).slice(0, 3))
  a.parks.forEach(([x, z, h], i) => { const free = frees.has(i), yaw = h / 1000, gate = gates.findIndex((g) => { const p = g.at(-1), u = p[0] - x / 10, v = p[1] - z / 10, along = u * Math.sin(yaw) + v * Math.cos(yaw); return Math.abs(u * Math.cos(yaw) - v * Math.sin(yaw)) < 5 && along < 6 && along > -30 }); if (free) { const q = { x: x / 10 - Math.sin(yaw) * 15.8, z: z / 10 - Math.cos(yaw) * 15.8, yaw, bridge: gate >= 0 }; bays.push(q); if (gate >= 0) docked.set(gate, { X: q.x, Z: q.z, yaw }); return } // свободные стоянки — для рейсов
    const small = rnd() < 0.22 && gate < 0, back = small ? 13.4 : 18.8, c = LIVERY[(rnd() * LIVERY.length) | 0]
    const X = x / 10 - Math.sin(yaw) * (back - 3), Z = z / 10 - Math.cos(yaw) * (back - 3), hw = small ? 1.4 : 2; if (gate >= 0) docked.set(gate, { X, Z, yaw });
    (small ? P : J).push([mat4(X, 0.03, Z, yaw), c])
    solids.push([small ? 4 : 5.5, [[-hw, -back], [hw, -back], [hw, back], [-hw, back]].map(([u, v]) => [X + u * Math.cos(yaw) + v * Math.sin(yaw), Z - u * Math.sin(yaw) + v * Math.cos(yaw)])]) })
  const skin = painted('plane', { paint: true, roughness: 0.32, metalness: 0.15, flood: 0.16 }); if (J.length) lod(scene, 'jet', skin, J, [[420, jet(true)], [5000, jet(false)]], { shadow: 2 }); if (P.length) lod(scene, 'prop', skin, P, [[360, prop(true)], [4500, prop(false)]], { shadow: 2 })
  // ── Телетрапы: галерея на опорах от вокзала к самолёту ──
  const parts = []; for (const [n, p] of gates.entries()) {
    // На карте галерея кончается на осевой линии. Если самолёт стоит, она подходит к передней двери сбоку, с той стороны, откуда идёт
    const s = docked.get(n); if (s) { const loc = (q) => [(q[0] - s.X) * Math.cos(s.yaw) - (q[1] - s.Z) * Math.sin(s.yaw), (q[0] - s.X) * Math.sin(s.yaw) + (q[1] - s.Z) * Math.cos(s.yaw)], out = (u, v) => [s.X + u * Math.cos(s.yaw) + v * Math.sin(s.yaw), s.Z - u * Math.sin(s.yaw) + v * Math.cos(s.yaw)], side = loc(p[0])[0] < 0 ? -1 : 1
      // Точки, которые заходят в полосу самолёта (нос и фюзеляж), выбрасываем; последний отрезок идёт вдоль борта
      while (p.length > 1 && (loc(p.at(-1))[0] * side < 5.6 || loc(p.at(-1))[1] < 13.6)) p.pop(); if (loc(p.at(-1))[1] > 21) p.push(out(side * 5.6, 20.5)); p.push(out(side * 3.75, 13.6)) } for (let i = 1; i < p.length; i++) { const [q, r] = [p[i - 1], p[i]], l = Math.hypot(r[0] - q[0], r[1] - q[1]), yaw = Math.atan2(r[0] - q[0], r[1] - q[1]), m = [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]; parts.push(brick(m[0], 4.75, m[1], 2.9, 2.7, l + 1.4, 0xe6e0cf, { ry: yaw }), brick(m[0], 5, m[1], 2.96, 1.1, l * 0.94, GLASS, { ry: yaw }), brick(m[0], 1.75, m[1], 0.7, 3.5, 0.7, 0x8c9196, { ry: yaw })) } for (const q of [p[0], p.at(-1)]) parts.push({ geo: new T.CylinderGeometry(1.75, 1.75, 2.9, 16), x: q[0], y: 4.75, z: q[1], c: 0xd8d2c0 }) }
  // Забор по границе лётного поля: места звеньев посчитаны при сборке (tools/pack.mjs)
  const posts = []; for (let i = 0; i < a.fence.length; i += 3) posts.push([mat4(a.fence[i] / 10, 0, a.fence[i + 1] / 10, a.fence[i + 2] / 1000)])
  if (posts.length) lod(scene, 'airfence', painted('airfence'), posts, [[260, merge([brick(0, 1.2, 0, 0.09, 2.4, 0.09, 0x8d9296), ...[0.3, 0.8, 1.3, 1.8, 2.3].map((y) => brick(0, y, 1.5, 0.03, 0.03, 3, 0x9ba0a4)), ...[0.6, 1.2, 1.8, 2.4].map((z) => brick(0, 1.3, z, 0.02, 2.1, 0.02, 0x9ba0a4))])]])
  // Терминал: крыши расставлены по спутниковым высотам (Open Buildings 2.5D): шатры 16–21 м, высокий блок посередине, плоские концы
  if (a.term.length) {
    parts.push(...hip(-1987, 2022, 58, 46, 9.6, 16.5), ...hip(-1989, 2070, 62, 50, 10, 21), ...hip(-1990, 2110, 62, 42, 10, 20.5), ...hip(-2001, 2249, 40, 50, 10.2, 17))
    parts.push(brick(-1995, 10, 1982, 42, 2.2, 34, CREAM), brick(-2016.5, 14, 2170, 9, 10.4, 68, CREAM), brick(-2000, 11, 2170, 26, 4.4, 68, 0xd6cdb4), brick(-1974, 11.4, 2170, 28, 5.2, 68, CREAM), brick(-1990, 10.1, 2292, 62, 3.2, 34, CREAM), brick(-1968, 9.4, 2246, 22, 1.2, 54, 0xc9c1a8))
    parts.push(brick(-2021.05, 16.4, 2170, 0.12, 3.4, 62, GLASS), brick(-1959.95, 11.6, 2170, 0.12, 2.4, 62, GLASS)); for (const [x, w] of [[-1974, 29.6]]) parts.push(tri([[x - w / 2, 14, 2135.4], [x - w / 2, 14, 2204.6], [x, 17.2, 2204.6], [x - w / 2, 14, 2135.4], [x, 17.2, 2204.6], [x, 17.2, 2135.4], [x + w / 2, 14, 2204.6], [x + w / 2, 14, 2135.4], [x, 17.2, 2135.4], [x + w / 2, 14, 2204.6], [x, 17.2, 2135.4], [x, 17.2, 2204.6], [x - w / 2, 14, 2204.6], [x + w / 2, 14, 2204.6], [x, 17.2, 2204.6], [x + w / 2, 14, 2135.4], [x - w / 2, 14, 2135.4], [x, 17.2, 2135.4]], KHAKI))
    // Остекление по стенам: лента второго этажа и витрины первого, с переплётом
    const big = a.term.map(([k, r]) => ({ k, r: pairs(r) })).filter((t) => !t.k).sort((p, q) => Math.abs(area(q.r)) - Math.abs(area(p.r)))[0]?.r || [], s = area(big) > 0 ? 1 : -1
    big.forEach((p, i) => { const q = big[(i + 1) % big.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 5) return; const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [u[1] * s, -u[0] * s], yaw = Math.atan2(u[0], u[1]), at = (t, e, y, w, h, L, c) => brick(p[0] + u[0] * t + n[0] * e, y, p[1] + u[1] * t + n[1] * e, w, h, L, c, { ry: yaw }); parts.push(at(l / 2, 0.08, 6.7, 0.16, 2.6, l - 1.6, GLASS), at(l / 2, 0.08, 2, 0.16, 2.9, l - 1.6, GLASS), at(l / 2, 0.3, 4.4, 0.7, 0.5, l, 0xf0ead8)); for (let t = 0.8; t < l; t += 3.6) parts.push(at(t, 0.14, 6.7, 0.24, 2.6, 0.16, CREAM), at(t, 0.14, 2, 0.24, 2.9, 0.22, CREAM)) })
    // Мачты освещения перрона: на фото они стоят вдоль терминала, точные места условные
    const legs = a.bridges.flatMap((b) => pairs(b)); for (let z = 1985; z < 2330; z += 56) { if (legs.some((q) => Math.abs(q[1] - z) < 6)) z += 12; parts.push({ geo: new T.CylinderGeometry(0.14, 0.26, 22, 8), x: -2031.5, y: 11, z, c: 0xa8adb0 }, { geo: new T.CylinderGeometry(1.1, 0.8, 0.5, 10), x: -2031.5, y: 22, z, c: 0x8d9296 }, brick(-2032.4, 21.7, z, 0.5, 0.35, 1.7, glow(0xfff0d0, 2.6))) }
  }
  // Вокзал: козырёк над подъездом, колонны, вывеска в сторону города
  const T0 = a.term.map(([k, r]) => ({ k, r: pairs(r) })), hall = T0.filter((t) => !t.k).sort((p, q) => Math.abs(area(q.r)) - Math.abs(area(p.r)))[0]
  if (hall) { const xs = hall.r.map((p) => p[0]), zs = hall.r.map((p) => p[1]), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), zc = (z0 + z1) / 2, len = z1 - z0
    parts.push(brick(x1 + 5, 6.6, zc, 13, 0.4, len * 0.86, 0xe9ebec), brick(x1 + 11.4, 6.5, zc, 0.3, 0.9, len * 0.86, 0x2f5f9e)); for (let z = z0 + len * 0.1; z < z1 - len * 0.08; z += 12) parts.push({ geo: new T.CylinderGeometry(0.55, 0.55, 6.5, 14), x: x1 + 9.5, y: 3.25, z, c: 0xd4d7d9 })
    sign(scene, ['ท่าอากาศยานเชียงใหม่', 'CHIANG MAI INTERNATIONAL AIRPORT'], x1 + 11.7, 9.2, zc, pi / 2, 46, 4.4, '#f4f6f7', '#1f4f8e', 0, true) }
  if (parts.length) { const m = new T.Mesh(merge(parts), painted('airparts', { flood: 0.3, decay: 10, roughness: 0.6 })); m.castShadow = m.receiveShadow = true; m.name = 'airparts'; scene.add(freeze(m)) }
  // ── Рейсы ── движение считает src/flights.js, здесь только корпуса и огни
  const [A, B] = [run[0].p[0], run[0].p.at(-1)], [south, north] = A[1] > B[1] ? [A, B] : [B, A], fly = flights({ south, north, taxi: taxi.map((t) => t.p), stands: bays }), MAX = 12
  const hull = (geo) => Array.from({ length: MAX }, () => { const m = new T.InstancedMesh(geo, skin, 1); m.setMatrixAt(0, new T.Matrix4()); m.setColorAt(0, new T.Color()); m.castShadow = true; m.frustumCulled = m.visible = m.matrixAutoUpdate = false; m.name = 'ship'; scene.add(m); return m }) /* корпус двигает одна матрица объекта: пересылать буферы на видеокарту каждый кадр дорого */, ships = { jet: hull(jet(true)), prop: hull(prop(true)) }, M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(0, 0, 0, 'YXZ'), V = new T.Vector3(), W = new T.Vector3(), ONE = new T.Vector3(1, 1, 1), tint = new T.Color()
  // Огни: красный слева, зелёный справа, белый на хвосте, вспышки на концах крыльев, маяк снизу, посадочные фары
  const lamps = new T.InstancedMesh(new T.SphereGeometry(0.5, 6, 4), patch(new T.MeshBasicMaterial({ toneMapped: false, transparent: true, depthWrite: false, blending: T.AdditiveBlending }), 'airlamp', { fragment: { color_fragment: '#include <color_fragment>\n diffuseColor.rgb*=night;' } }), MAX * 9); lamps.count = 0; lamps.frustumCulled = false; lamps.name = 'airlamp'; lamps.setColorAt(0, tint); scene.add(live(lamps))
  const RED = glow(0xff2018, 3), GREEN = glow(0x20ff60, 3), PALE = glow(0xffffff, 4), BEAM = glow(0xfff4dc, 6), LAMP = { jet: [[17.5, 4.2, -4.8, RED], [-17.5, 4.2, -4.8, GREEN], [0, 5, -18.9, PALE], [17.5, 4.5, -5.6, PALE, 1], [-17.5, 4.5, -5.6, PALE, 1], [0, 1.5, 0, RED, 2], [1.7, 2.3, 4.8, BEAM, 3], [-1.7, 2.3, 4.8, BEAM, 3], [0, 1.9, 13.4, BEAM, 4]], prop: [[13.4, 4.6, 0.6, RED], [-13.4, 4.6, 0.6, GREEN], [0, 3.4, -13.7, PALE], [13.4, 4.8, 0, PALE, 1], [-13.4, 4.8, 0, PALE, 1], [0, 1.2, 0, RED, 2], [1, 1.9, 9, BEAM, 3], [-1, 1.9, 9, BEAM, 3], [0, 1.5, 10.2, BEAM, 4]] }
  const draw = (eye) => {
    let nl = 0; const n = { jet: 0, prop: 0 }, c = fly.clock
    for (const o of fly.list) {
      if (n[o.kind] >= MAX || (eye && !sphereInFrustum(o.x, o.y + 4, o.z, o.y < 60 ? 70 : 24))) continue; const m = ships[o.kind][n[o.kind]++]; E.set(-o.tilt, o.yaw, 0); Q.setFromEuler(E); V.set(o.x, o.y + 0.03, o.z); M.compose(V, Q, ONE); m.matrix.copy(M); m.matrixWorldNeedsUpdate = true; m.visible = true; if (m.userData.id !== o.id) { m.userData.id = o.id; m.setColorAt(0, tint.set(LIVERY[o.paint % LIVERY.length])); m.instanceColor.needsUpdate = true } if ((o.mode === 'hold' && o.power < 0.1) || U.night.value < 0.02) continue
      for (const [x, y, z, col, f] of LAMP[o.kind]) { if ((f === 1 && (c + o.id * 0.37) % 1.2 > 0.07) || (f === 2 && (c + o.id * 0.53) % 1.1 > 0.16) || (f === 3 && !['in', 'roll', 'go'].includes(o.mode)) || (f === 4 && o.mode !== 'turn')) continue; W.set(x, y, z).applyMatrix4(M); const k = eye ? Math.min(9, Math.max(0.5, W.distanceTo(eye) / (f === 3 ? 260 : 420))) : 1; const e = lamps.instanceMatrix.array, j = nl * 16; e.fill(0, j, j + 16); e[j] = e[j + 5] = e[j + 10] = k; e[j + 12] = W.x; e[j + 13] = W.y; e[j + 14] = W.z; e[j + 15] = 1; lamps.setColorAt(nl++, col) }
    }
    for (const k of ['jet', 'prop']) for (let i = n[k]; i < MAX; i++) ships[k][i].visible = false; lamps.count = nl; lamps.visible = nl > 0; if (nl) for (const a of [lamps.instanceMatrix, lamps.instanceColor]) { a.clearUpdateRanges(); a.addUpdateRange(0, nl * a.itemSize); a.needsUpdate = true }
  }
  for (let i = 0; i < 2600; i++) fly.step(0.1); draw()
  return { update(dt, hour, eye) { fly.setHour(hour); fly.step(dt); draw(eye) }, planes: J.length + P.length, solids, gates, bays, flights: fly, near: (p, r) => fly.list.some((o) => o.y < 60 && Math.hypot(o.x - p.x, o.z - p.z) < r), state: fly.state, skip: (t) => { for (; t > 0; t -= 0.1) fly.step(0.1) } }
}
