// «1517 Nimman» между сойями 15 и 17 (Sansiri, 2021): шесть корпусов вокруг двора, во дворе 4Seas, на сойе 15 — Zuzalu Library.
// Места и повороты — со спутника; секции, портал и этажи — по фото 4seas.xyz, ns.com и каталогу застройщика (см. SOURCES.md).
// Правило модели: проёмы настоящие, накладки выступают не меньше чем на 5 см, одна грань на одном месте — иначе поверхности мерцают
import * as T from 'three'
import { glow, pi } from './util.js'

const PORTAL = 0xefede6, PANEL = 0xd6d4d2, STRIP = 0x68696c, ROOF = 0x3c4046, FRAME = 0x1f2325, GLASS = 0x35514c, GLASS2 = 0x4d6f69, AC = 0xe4e5e2, STEEL = 0x74787c, TILE = 0xa8a398
export const LO = 6.5, H = 12, UP = H - LO // верх портала и крыши, м
// Профиль вдоль фасада: точки [наружу, вверх], длина по x
const along = (k, x0, len, pts, c) => { const s = new T.Shape(pts.map(([z, y]) => new T.Vector2(-z, y))); k.put({ geo: new T.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }), x: x0, y: 0, z: 0, ry: pi / 2, c }) }
const quad = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

function front(k, f, w, d, n, { room = false } = {}) {
  const q = w / n, F = d / 2, U = F - 1.1, G = F - 1.5, col = 1.1, L = -w / 2
  // Портал: лоб со скруглённым низом, колонны, ступень
  const nose = Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * (pi / 2); return [F - 0.7 + Math.cos(t) * 0.7, 5.75 - Math.sin(t) * 0.6] })
  along(k, L, w, [[U - 0.3, LO], [F, LO], ...nose, [G - 0.05, 5.15], [G - 0.05, 5.4], [U - 0.3, 5.4]], PORTAL)
  for (let i = 0; i <= n; i++) {
    const x = L + i * q, l = i === 0 ? 0 : col / 2, r = i === n ? 0 : col / 2, R = 0.28
    // Колонна со скруглёнными рёбрами: контур в плане, вытянутый вверх
    const s = new T.Shape(), a = x - l, b = x + r, z0 = G - 0.05
    s.moveTo(a, -z0); s.lineTo(b, -z0); if (r) { s.lineTo(b, -(F - R)); s.quadraticCurveTo(b, -F, b - R, -F) } else s.lineTo(b, -F); if (l) { s.lineTo(a + R, -F); s.quadraticCurveTo(a, -F, a, -(F - R)) } else s.lineTo(a, -F)
    k.put({ geo: new T.ExtrudeGeometry(s, { depth: 5.75, bevelEnabled: false, curveSegments: 4 }).rotateX(-pi / 2), x: 0, y: 0, z: 0, c: PORTAL })
  }
  k.box(0, 0, F - 0.35, w - 0.1, 0.16, 2.2, TILE)
  for (let i = 0; i < n; i++) {
    const x = L + (i + 0.5) * q, o = q - col, open = room && i === 2
    if (!room) { k.box(x, 0.16, G - 0.25, o, 3.4, 0.3, GLASS); k.box(x, 4.2, G - 0.25, o, 1.1, 0.3, GLASS2) }
    k.box(x, 3.5, G - 0.05, o, 0.72, 0.34, PORTAL)
    // Переплёт: двери в четыре створки, над ними антресольное окно
    for (const [y, h] of [[0.16, 3.34], [4.22, 0.95]]) { for (let j = 0; j <= 4; j++) if (!(open && y < 1 && j === 2)) k.box(x + (j / 4 - 0.5) * (o - 0.1), y, G, 0.09, h, 0.12, FRAME); k.box(x, y + h - 0.1, G + 0.002, o, 0.1, 0.11, FRAME); if (!(open && y < 1)) k.box(x, y, G + 0.002, o, 0.1, 0.11, FRAME) }
    f.box(x, 4.98, F - 0.9, 0.16, 0.2, 0.16, FRAME); f.cyl(x + o / 2 - 0.12, 0.4, G + 0.22, 0.035, 0.035, 4.6, 0xf4f3ef, 8); f.box(x + o / 2 - 0.12, 1.3, G + 0.24, 0.2, 0.3, 0.12, AC)
    if (!room && i % 2) { f.box(x - o * 0.36, 0.3, G - 0.06, o * 0.2, 3.1, 0.06, 0x7fae9f) }
  }
  // Верх: стена с настоящими проёмами. Доли секции сняты с фото: лоджия, узкое окно, нижняя лента
  const Y = (t) => H - 0.16 - t * (UP - 0.16), holes = []
  for (let i = 0; i < n; i++) { const x = L + i * q, X = (t) => x + t * q; holes.push(quad(X(0.05), Y(0.66), X(0.32), Y(0.24)), quad(X(0.6), Y(0.66), X(0.67), Y(0.22)), quad(X(0.38), Y(0.985), X(0.96), Y(0.79))) }
  k.shape(0, 0, U - 0.3, quad(L, LO, -L, H - 0.16), 0.3, PANEL, holes)
  for (let i = 0; i < n; i++) {
    const x = L + i * q, X = (t) => x + t * q, bar = (t0, t1, a, b, c = STRIP) => k.box((X(t0) + X(t1)) / 2, Y(b), U + 0.03, (t1 - t0) * q, Y(a) - Y(b), 0.08, c)
    // Лоджия: ниша 1,3 м с дверью, потолком и лампой
    const lx = (X(0.05) + X(0.32)) / 2, lw = 0.27 * q, y0 = Y(0.66), lh = Y(0.24) - y0
    k.box(lx, y0 - 0.12, U - 0.95, lw + 0.2, 0.12, 1.3, PANEL); k.box(lx, y0 + lh, U - 0.95, lw + 0.2, 0.12, 1.3, PANEL); for (const s of [-1, 1]) k.box(lx + s * (lw / 2 + 0.05), y0, U - 0.95, 0.1, lh, 1.3, PANEL)
    k.box(lx, y0, U - 1.62, lw + 0.2, lh, 0.1, 0xbfbebb); k.box(lx + lw * 0.12, y0, U - 1.55, lw * 0.7, lh * 0.88, 0.08, GLASS); k.box(lx + lw * 0.12, y0, U - 1.49, 0.06, lh * 0.88, 0.06, FRAME); f.box(lx, y0 + lh - 0.05, U - 0.9, 0.14, 0.05, 0.14, glow(0xffe2b0, 1.6))
    k.box(lx, y0 + 0.98, U + 0.05, lw, 0.07, 0.07, STEEL); k.box(lx, y0 + 0.04, U + 0.05, lw, 0.06, 0.06, STEEL); for (let j = 0; j < 12; j++) f.box(lx + ((j + 0.5) / 12 - 0.5) * lw, y0 + 0.1, U + 0.05, 0.035, 0.88, 0.035, STEEL)
    // Стёкла сидят в глубине стены, рамы — между ними
    const pane = (t0, t1, a, b, c, m) => { const cx = (X(t0) + X(t1)) / 2, W = (t1 - t0) * q; k.box(cx, Y(b) - 0.05, U - 0.62, W + 0.1, Y(a) - Y(b) + 0.1, 0.8, c); for (const v of m) k.box(X(t0) + v * W, Y(b), U - 0.18, 0.08, Y(a) - Y(b), 0.1, FRAME) }
    pane(0.6, 0.67, 0.22, 0.66, GLASS, []); k.box(X(0.635), Y(0.52), U - 0.18, 0.07 * q, 0.07, 0.1, FRAME); pane(0.38, 0.96, 0.79, 0.985, GLASS2, [0.1, 0.42, 0.74, 0.99])
    bar(0.6, 0.67, 0, 0.22); bar(0.6, 0.67, 0.66, 0.79); bar(0.39, 0.47, 0.67, 0.79); bar(0.96, 1, 0, 1)
    // Кондиционер под лоджией
    f.box(X(0.17), Y(0.985), U + 0.22, 0.86, 0.68, 0.34, AC); f.put({ geo: new T.CylinderGeometry(0.25, 0.25, 0.04, 16).rotateX(pi / 2), x: X(0.17) - 0.1, y: Y(0.985) + 0.34, z: U + 0.41, c: 0x9b9d9c })
    for (const t of [0.345, 0.49]) f.box(X(t), Y(0.78), U + 0.012, 0.025, Y(0) - Y(0.78), 0.03, 0xaeaca9)
  }
}
function rear(k, f, w, d, n, s) {
  const q = w / n, B = d / 2, m = (z) => s * z
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (i + 0.5) * q, flip = i % 2 ? -1 : 1
    // Серые рёбра между секциями, балконы с горизонтальными поручнями, окна в тёмных рамах
    k.box(x - flip * (q / 2 - 0.3), 2.9, m(B + 0.42), 0.5, H - 3.6, 0.84, STRIP); k.box(x, 0, m(B + 0.05), q * 0.6, 2.5, 0.1, 0x8d8f90); f.box(x + q * 0.4, 0, m(B + 0.05), 0.8, 2.1, 0.1, FRAME)
    for (const [l, y] of [3.1, 6.1, 9.1].entries()) {
      k.box(x + flip * q * 0.2, y + 0.75, m(B + 0.04), q * 0.36, 1.45, 0.1, FRAME); k.box(x + flip * q * 0.2, y + 0.82, m(B + 0.07), q * 0.33, 1.3, 0.1, GLASS2); k.box(x + flip * q * 0.2, y + 0.82, m(B + 0.1), 0.07, 1.3, 0.1, FRAME)
      k.box(x - flip * q * 0.16, y, m(B + 0.05), 0.95, 2.15, 0.12, GLASS)
      if (l < 2) { const bx = x - flip * q * 0.13, bw = q * 0.52; k.box(bx, y - 0.16, m(B + 0.55), bw, 0.14, 1.1, 0xb9bab8); k.box(bx, y + 0.95, m(B + 1.05), bw, 0.07, 0.07, STEEL); for (let j = 0; j < 4; j++) f.box(bx, y + 0.12 + j * 0.2, m(B + 1.05), bw, 0.04, 0.04, STEEL); for (const u of [-0.5, 0.5]) k.box(bx + u * (bw - 0.08), y, m(B + 1.05), 0.07, 0.95, 0.07, STEEL) }
      f.box(x + flip * q * 0.38, y - 0.1, m(B + 0.24), 0.8, 0.62, 0.36, AC); f.put({ geo: new T.CylinderGeometry(0.23, 0.23, 0.04, 14).rotateX(pi / 2), x: x + flip * q * 0.38 - 0.08, y: y + 0.21, z: m(B + 0.43), c: 0x9b9d9c })
    }
  }
}
function block(kit, X, Z, a, w, d, n, { room = false, signs = [] } = {}) {
  const k = kit(X, Z, a), f = kit(X, Z, a), F = d / 2, G = F - 1.5, U = F - 1.1; f.near = 70; k.signs = signs
  const deep = room ? 5 : 0.4, z1 = G - deep, core = (y, h, za, zb, c) => k.box(0, y, (za + zb) / 2, w, h, zb - za, c)
  core(0, 5.4, -F, z1, PORTAL); core(5.4, LO - 5.4, -F, U - 0.3, PORTAL); core(LO, H - 0.16 - LO, -F, U - 1.67, PANEL)
  for (const s of [-1, 1]) { k.box(s * (w / 2 - 0.15), 0, (z1 + G - 0.05) / 2, 0.3, 5.4, G - 0.05 - z1, PORTAL); k.box(s * (w / 2 - 0.1), LO, U - 0.985, 0.2, H - 0.16 - LO, 1.37, PANEL) }
  k.box(0, H - 0.16, -0.5, w + 0.3, 0.24, d - 0.8, ROOF)
  front(k, f, w, d, n, { room }); rear(k, f, w, d, n, -1)
  // Торцы: большие панели и серые полосы вразбежку, как на фото
  for (const s of [-1, 1]) for (const [u, y, h] of [[-0.42, LO, UP - 0.3], [-0.2, 8.6, 3], [0.02, LO, 2.6], [0.16, 8.9, 2.8], [-0.31, 3.2, 3], [0.3, LO, 2.4]]) k.box(s * (w / 2 + 0.03), y, u * d, 0.08, h, 0.42, STRIP)
  return { k, f, G, F, U, q: w / n, z1 }
}
// Кусты и кашпо
const pot = (f, x, z, s = 1, c = 0x4d7a3a) => { f.cyl(x, 0, z, 0.2 * s, 0.26 * s, 0.45 * s, 0x2b2d2f, 10); for (let i = 0; i < 9; i++) { const t = i * 2.4; f.put({ geo: new T.ConeGeometry(0.09 * s, 0.95 * s, 4), x: x + Math.cos(t) * 0.2 * s, y: 0.85 * s, z: z + Math.sin(t) * 0.2 * s, rx: Math.sin(t) * 0.55, rz: -Math.cos(t) * 0.55, c: i % 3 ? c : 0x6a9a48 }) } }

export function seas(kit) {
  const A = block(kit, -2210.3, -841, -1.908, 26, 13, 5), B = block(kit, -2220, -815, -1.908, 21, 12.6, 4), C = block(kit, -2201.6, -807.8, -0.17, 17, 12, 4), D = block(kit, -2181.6, -803.6, -0.17, 20, 12.4, 4)
  const M = block(kit, -2178.6, -823.4, -1.72, 19.6, 14, 4, { room: true, signs: [{ t: ['ETHChiangmai & Longevity Hackathon', 'long life, no sleep'], x: -2.45, y: 6.1, z: 7.05, w: 4.6, h: 0.72, bg: '#352b78', fg: '#e9f4ff' }, { t: ['4SEAS'], x: 7.1, y: 6.12, z: 7.05, w: 3.4, h: 0.62, bg: null, fg: '#85888b', logo: 1 }] })
  const N = block(kit, -2176.8, -843.4, pi - 0.12, 15.4, 13.4, 3, { signs: [{ t: ['ZUZALU  LIBRARY'], x: 0, y: 6.12, z: 6.75, w: 5.2, h: 0.6, bg: null, fg: '#1f6f68' }] })
  { // 4Seas внутри: красный ковёр, занавес, пуфы, лампы
    const { k, f, G, z1, q } = M, zc = (G + z1) / 2, CR = 0x8c1f3a
    k.box(0, 0, zc, 19, 0.17, G - z1 - 0.1, 0xc9c8c2); k.box(-2.4, 0.17, zc, 9.5, 0.04, 4.4, CR); k.box(-2.4, 0.17, z1 + 0.16, 8, 4.4, 0.16, 0x7a1830); k.box(-2.4, 1.2, z1 + 0.32, 2.4, 1.4, 0.08, 0x15171a); for (let i = 0; i < 20; i++) f.box(-6.2 + i * 0.4, 0.2, z1 + 0.27, 0.12, 4.3, 0.1, 0x92203c)
    for (const [x, z, c, s] of [[-5.6, 1.2, 0x4a4d50, 1], [-4.2, 0.2, 0x8d8a84, 1.1], [-2.9, 1.5, 0xb02a35, 1.2], [-1.4, 0.4, 0x9c988f, 1], [-0.2, 1.6, 0x4a4d50, 1.1], [0.9, 0.3, 0xb02a35, 1]]) f.ball(x, 0.42 * s, zc + z, 0.5 * s, c, 0.72)
    for (const x of [5.2, 8]) { k.box(x, 0.88, zc, 1.9, 0.05, 1, 0xf1f1ee); for (const u of [-0.85, 0.85]) f.box(x + u, 0.17, zc, 0.05, 0.71, 0.9, 0xe4e4e0); for (const u of [-0.5, 0.5]) f.box(x + u, 0.17, zc + 0.95, 0.44, 0.5, 0.44, 0x222427) }
    for (let i = 0; i < 4; i++) { const x = -9.8 + (i + 0.5) * q; f.box(x, 3.9, G - 2, 0.03, 1.5, 0.03, FRAME); f.cone(x, 3.65, G - 2, 0.24, 0.26, FRAME, 14); f.ball(x, 3.66, G - 2, 0.1, glow(0xffd9a0, 2.2)) }
    // Вход: зелёная маркиза, коврик, полка и обувь у порога
    const x = -9.8 + 2.5 * q, F = 7; k.put({ geo: new T.BoxGeometry(4.3, 0.06, 1.9), x, y: 3.55, z: F + 0.2, rx: 0.42, c: 0x1f7a55 }); k.box(x, 2.88, F + 1.06, 4.3, 0.36, 0.05, 0x1f7a55); for (const s of [-1, 1]) f.box(x + s * 2.1, 3.1, F + 0.1, 0.04, 0.05, 1.9, FRAME)
    for (const u of [-1.4, 0, 1.4]) M.k.signs.push({ t: ['4SEAS'], x: x + u, y: 3.06, z: F + 1.1, w: 1.15, h: 0.24, bg: null, fg: '#f3f5f1', logo: 1 })
    k.box(x + 0.2, 0, F + 2.6, 5, 0.03, 2.8, 0x4c8f3a); k.box(x + 2.45, 0.16, F - 0.2, 0.95, 1.7, 0.4, 0xd9d9d6); for (let i = 1; i < 4; i++) f.box(x + 2.45, 0.16 + i * 0.42, F + 0.02, 0.9, 0.02, 0.05, 0x8a8b8a)
    const SH = [0xf0eee8, 0x26282b, 0x6d4c36, 0xa8a49b, 0xb3323a, 0x3f7a56, 0x55606e, 0xd8c7ae]; let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647
    for (let i = 0; i < 46; i++) { const u = x - 2.1 + R() * 4.2, v = i < 16 ? F + 0.3 + R() * 0.35 : F + 0.95 + R() * 2.6, y = i < 16 ? 0.16 : 0.03, r = R() * 6.28, c = SH[(R() * 8) | 0]; for (const e of [-0.07, 0.07]) f.put({ geo: new T.BoxGeometry(0.1, 0.09, 0.27), x: u + Math.cos(r) * e, y: y + 0.045, z: v - Math.sin(r) * e, ry: r + e, c }) }
    f.box(x + 3.3, 0, F + 0.75, 0.04, 2.3, 0.04, 0xb9bcbe); f.box(x + 3.68, 0.45, F + 0.75, 0.7, 1.8, 0.03, 0x1f7a55); M.k.signs.push({ t: ['4SEAS'], x: x + 3.68, y: 1.35, z: F + 0.79, w: 0.62, h: 0.16, bg: null, fg: '#a8f0c0', logo: 1 })
    for (const u of [-9.3, -4.9, 5.2, 9.3]) pot(f, u, F + 0.6, 1.2)
  }
  { // Zuzalu: серая ограда вдоль тротуара
    const { k, f, F } = N; for (const [x0, x1] of [[-7.6, -3.2], [-1.9, 1.7], [3, 7.6]]) { for (const y of [0.15, 1]) k.box((x0 + x1) / 2, y, F + 1.9, x1 - x0, 0.06, 0.06, STEEL); for (const x of [x0, x1]) k.box(x, 0, F + 1.9, 0.07, 1.06, 0.07, STEEL); for (let x = x0 + 0.16; x < x1; x += 0.16) f.box(x, 0.2, F + 1.9, 0.03, 0.8, 0.03, STEEL) }
  }
  for (const [o, awn] of [[A, [0, 0xf2efe8, 0xf2efe8, 0x2f6fa3, 0]], [B, [0x3c5a40, 0xf2efe8, 0x9a5a3c, 0]]]) awn.forEach((c, i) => { const x = (i + 0.5 - awn.length / 2) * o.q; if (c) o.k.put({ geo: new T.BoxGeometry(o.q - 1.3, 0.06, 1.3), x, y: 3.3, z: o.F + 0.35, rx: 0.4, c }); pot(o.f, x + o.q / 2 - 0.1, o.F + 0.6, 1.1) })
  const g = kit(-2214.6, -828.2, -1.908); g.box(0, 4.3, 5.4, 5.6, 0.14, 0.14, FRAME); g.box(0, 4.05, 5.4, 2.1, 1.05, 0.16, 0x17191b); for (const s of [-1, 1]) g.box(s * 1.9, 3.2, 5.4, 0.5, 1.1, 0.12, 0xf2efe6); g.signs = [{ t: ['1517'], x: 0, y: 4.57, z: 5.5, w: 1.9, h: 0.9, bg: '#17191b', fg: '#f2f2ee' }]; g.open = true
  // Живая изгородь вдоль тыла уличного корпуса
  const h = kit(-2210.3, -841, -1.908); h.box(-1.5, 0, -8.4, 19, 1.5, 0.7, 0x4a6b35); h.box(-1.5, 1.5, -8.4, 19, 0.1, 0.8, 0x5b7f3f)
  return [A, B, C, D, M, N].flatMap((o) => [o.k, o.f]).concat(g, h)
}
