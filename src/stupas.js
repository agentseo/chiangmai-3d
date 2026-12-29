// Виды чеди Чиангмая. Пропорции и цвет — по фото из статей; s — половина основания, H — высота
import * as T from 'three'
import { brick, lathe, pi, tau, dice } from './util.js'
const GOLD = 0xb98232, GOLD2 = 0xd39b3e, WHITE = 0xf0ebe0, OLD = 0xd6cfc0, BRICK = 0xa86a4c, BRICK2 = 0xc08a66, HOLE = 0x2a1a14
export function stupa(parts, X, Z, s, H, a, look, seed) {
  const kind = look.c, tone = look.tone || [], r = dice(seed + 77), ca = Math.cos(a), sa = Math.sin(a), out = (p) => { const x = p.x || 0, z = p.z || 0; parts.push({ ...p, x: X + x * ca - z * sa, z: Z + x * sa + z * ca, ry: (p.ry || 0) - a }) }
  // Гранёный ярус: n граней, радиусы в долях s — до середины грани
  const N = (n, r0, r1, y0, y1, c, x = 0, z = 0, k = s) => { const q = 1 / Math.cos(pi / n); out({ geo: new T.CylinderGeometry(r1 * k * q, r0 * k * q, (y1 - y0) * H, n).rotateY(pi / n), x, y: ((y0 + y1) / 2) * H, z, c }) }
  const L = (pts, c, seg = 20, x = 0, z = 0) => out(lathe(pts.map(([p, y]) => [p * s, y * H]), seg, x, 0, z, c))
  // Шпиль: кольца и игла с ярусным зонтиком
  const tip = (r0, y0, y1, c, n = 8, x = 0, z = 0, k = 1) => { const h = y1 - y0, y = (t) => y0 + h * t; for (let i = 0; i < n; i++) L([[0, y((i * 0.5) / n)], [r0 * (1 - i / n / 1.6), y((i * 0.5) / n)], [r0 * (1 - i / n / 1.6), y(((i + 0.62) * 0.5) / n)], [0, y(((i + 0.62) * 0.5) / n)]], c, k < 1 ? 6 : 12, x, z); L([[r0 * 0.42, y(0.45)], [r0 * 0.2, y(0.75)], [0, y(1)]], c, 8, x, z); if (k === 1) for (let i = 0; i < 3; i++) L([[0, y(0.8 + i * 0.05)], [r0 * (0.55 - i * 0.14), y(0.785 + i * 0.05)], [r0 * (0.5 - i * 0.14), y(0.805 + i * 0.05)], [0, y(0.81 + i * 0.05)]], GOLD2, 10, x, z) }
  const bell = (R, y0, y1, c, seg = 20) => { const y = (t) => y0 + (y1 - y0) * t; L([[R * 1.12, y(0)], [R * 1.05, y(0.08)], [R * 0.94, y(0.3)], [R * 0.86, y(0.55)], [R * 0.66, y(0.8)], [R * 0.36, y(0.95)], [0, y(1)]], c, seg) }
  const mini = (x, z, k, h, c, c2) => { N(4, k, k, 0, h * 0.25, c, x, z, 1); L([[k / s, h * 0.25], [(k * 0.8) / s, h * 0.45], [(k * 0.35) / s, h * 0.62], [0, h]], c2, 8, x, z) }
  // Ниша на грани f: проём и светлая рамка с острым верхом
  const niche = (f, R, u, y, w, h, c, hole = HOLE) => { const C = Math.cos((f * pi) / 2), S = Math.sin((f * pi) / 2), put = (o, v, p) => out({ ...p, x: o * C - v * S, z: o * S + v * C, ry: (-f * pi) / 2 }); put(R * s, u * s, { ...brick(0, (y + h * 0.4) * H, 0, 0.16, h * H * 0.8, w * s, c) }); put(R * s + 0.06, u * s, { ...brick(0, (y + h * 0.36) * H, 0, 0.16, h * H * 0.66, w * s * 0.62, hole) }); put(R * s, u * s, { geo: new T.ConeGeometry(w * s * 0.6, h * H * 0.4, 4).rotateY(pi / 4).scale(0.2, 1, 1), y: (y + h * 0.98) * H, c }) }
  if (kind === 'steps') {
    // Много карнизов один над другим, белёный низ и позолоченный верх (Чианг Юн, Янг Куанг, Пхан Вен, Упакут)
    const [body = WHITE, alt = GOLD2, n = 12, goldTop = 0, lv = 8] = tone; N(4, 1, 1, 0, 0.05, OLD); N(4, 0.94, 0.9, 0.05, 0.13, body); N(4, 0.96, 0.96, 0.13, 0.145, alt); const y0 = 0.145, dh = 0.4 / lv
    for (let i = 0; i < lv; i++) { const R = 0.84 - (0.5 * i) / lv, y = y0 + i * dh; N(n, R, R - 0.02, y, y + dh * 0.62, body); N(n, R + 0.04, R + 0.02, y + dh * 0.62, y + dh, i % 3 === 1 ? alt : body) }
    const top = goldTop ? GOLD2 : body; bell(0.31, 0.545, 0.66, top); tip(0.13, 0.65, 1, goldTop || alt !== body ? GOLD2 : top)
  } else if (kind === 'liem') {
    // Чеди Лием: пять сужающихся белых ярусов, на каждой стороне по три ниши, на углах башенки
    N(4, 1, 1, 0, 0.05, OLD); N(4, 0.92, 0.9, 0.05, 0.1, WHITE); for (let i = 0; i < 5; i++) { const R = 0.76 - i * 0.12, y = 0.1 + i * 0.115; N(4, R, R - 0.015, y, y + 0.095, WHITE); N(4, R + 0.05, R + 0.05, y + 0.095, y + 0.115, 0xdcc9a0); for (let f = 0; f < 4; f++) for (const u of [-0.6, 0, 0.6]) niche(f, R, u * R, y + 0.008, R * 0.42, 0.078, 0xe2cfa4, 0xb89a62); for (const q of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) out({ geo: new T.ConeGeometry(0.06 * s, 0.07 * H, 6), x: q[0] * R * s, y: (y + 0.145) * H, z: q[1] * R * s, c: WHITE }) }
    N(8, 0.2, 0.13, 0.675, 0.74, WHITE); tip(0.11, 0.74, 1, 0xe0b868)
  } else if (kind === 'rings') {
    // Чеди Плонг: круглая башня из семи сужающихся ярусов с нишами по кругу
    const [body = BRICK, alt = BRICK2] = tone; N(4, 1, 1, 0, 0.05, alt); N(20, 0.9, 0.88, 0.05, 0.12, body); for (let i = 0; i < 7; i++) { const R = 0.76 - i * 0.092, y = 0.12 + i * 0.105; N(20, R, R - 0.02, y, y + 0.075, body); N(20, R + 0.07, R + 0.04, y + 0.075, y + 0.09, alt); N(20, R + 0.02, R, y + 0.09, y + 0.105, body); const n = Math.max(6, 12 - i); for (let j = 0; j < n; j++) { const t = (j / n) * tau; out({ ...brick(Math.cos(t) * R * s, (y + 0.036) * H, Math.sin(t) * R * s, 0.22, 0.056 * H, ((R * tau) / n) * s * 0.42, HOLE), ry: -t }) } }
    bell(0.14, 0.855, 0.92, alt); tip(0.06, 0.91, 1, alt, 5)
  } else if (kind === 'prasat' || kind === 'brickgold') {
    // Кирпичный прасат: ступени, куб с нишами, ярусный верх (Лок Моли, Умонг)
    for (let i = 0; i < 4; i++) N(4, 1 - i * 0.08, 1 - i * 0.08, i * 0.03, (i + 1) * 0.03, i % 2 ? BRICK2 : BRICK); N(4, 0.66, 0.64, 0.12, 0.18, BRICK2); N(4, 0.56, 0.55, 0.18, 0.44, BRICK); for (const [u, v] of [[1.12, 0.62], [0.62, 1.12]]) out(brick(0, 0.31 * H, 0, 0.56 * 2 * s * u, 0.26 * H, 0.56 * 2 * s * v, BRICK))
    for (let f = 0; f < 4; f++) niche(f, 0.635, 0, 0.19, 0.4, 0.23, 0xd9b48c); N(4, 0.68, 0.68, 0.44, 0.46, BRICK2); for (let i = 0; i < 5; i++) { const R = 0.58 - i * 0.075, y = 0.46 + i * 0.045; N(i < 2 ? 4 : 12, R, R - 0.03, y, y + 0.03, BRICK); N(i < 2 ? 4 : 12, R + 0.03, R + 0.03, y + 0.03, y + 0.045, BRICK2) }
    const top = kind === 'brickgold' ? GOLD2 : BRICK2; bell(0.24, 0.685, 0.79, top); tip(0.1, 0.78, 1, top === GOLD2 ? GOLD2 : 0xc98d55)
  } else if (kind === 'spires') {
    // Чет Йот: латеритовый куб с рельефами и семь шпилей, как в Бодхгая
    const D = 0xa08270, E = 0x8a6d5c, put = (x, z, w, h, y) => { for (let i = 0; i < 7; i++) { const k = 1 - i * 0.125; out(brick(x, y + ((i + 0.5) * h) / 8, z, w * k, h / 8 - 0.06, w * k, i % 2 ? E : D)) } out(lathe([[w * 0.14, y + h * 0.86], [w * 0.1, y + h * 0.95], [0, y + h * 1.12]], 8, x, 0, z, D)) }
    out(brick(0, 0.04 * H, 0, 2.05 * s, 0.08 * H, 1.6 * s, E)); out(brick(0, 0.25 * H, 0, 1.86 * s, 0.38 * H, 1.36 * s, D)); for (const y of [0.1, 0.27, 0.44]) out(brick(0, y * H, 0, 1.94 * s, 0.022 * H, 1.44 * s, E)); out(brick(0.95 * s, 0.22 * H, 0, 0.16, 0.26 * H, 0.34 * s, HOLE))
    for (const [n, w, m] of [[7, 1.86, 1.36], [5, 1.36, 1.86]]) for (const v of [-1, 1]) for (let i = 0; i < n; i++) for (const y of [0.185, 0.355]) { const u = ((i + 0.5) / n - 0.5) * w * s, q = (v * (m * s)) / 2, p = n === 7 ? [u, q] : [q, u]; if (n === 5 && i === 2 && v > 0) continue; out(brick(p[0], y * H, p[1], n === 7 ? 0.62 : 0.24, 0.11 * H, n === 7 ? 0.24 : 0.62, 0xc9b09a)); out({ geo: new T.SphereGeometry(0.26, 8, 6), x: p[0], y: (y + 0.07) * H, z: p[1], c: 0xc9b09a }) }
    put(-0.1 * s, 0, 0.8 * s, 0.48 * H, 0.45 * H); for (const [i, j] of [[-0.72, 1], [-0.72, -1], [0.5, 1], [0.5, -1]]) put(i * s, j * 0.5 * s, 0.36 * s, 0.24 * H, 0.45 * H); for (const j of [-1, 1]) out(lathe([[0.15 * s, 0.45 * H], [0.15 * s, 0.5 * H], [0.09 * s, 0.56 * H], [0, 0.66 * H]], 10, 0.8 * s, 0, j * 0.3 * s, D))
  } else if (kind === 'gourd') {
    // Ку Тао: поставленные друг на друга сплюснутые шары, «чаши для подаяния»
    const C = 0xcfc9bb; N(4, 1, 1, 0, 0.06, OLD); N(4, 0.86, 0.84, 0.06, 0.13, C); N(4, 0.9, 0.9, 0.13, 0.15, 0xb8b1a2); N(20, 0.74, 0.72, 0.15, 0.2, 0xd98a3a); let y = 0.2; for (let i = 0; i < 5; i++) { const R = [0.66, 0.53, 0.42, 0.32, 0.23][i], h = [0.185, 0.15, 0.12, 0.09, 0.07][i]; out({ geo: new T.SphereGeometry(1, 20, 12), y: (y + h / 2) * H, sx: R * s, sy: h * 0.56 * H, sz: R * s, c: i % 2 ? 0xc2bbab : C }); N(16, R * 0.72, R * 0.72, y + h - 0.012, y + h + 0.012, 0xa9a192); for (let f = 0; f < 4; f++) { const q = (f * pi) / 2; out({ ...brick(Math.cos(q) * R * s, (y + h * 0.5) * H, Math.sin(q) * R * s, 0.25, h * 0.6 * H, R * s * 0.3, 0x6c6558), ry: -q }) } y += h }
    tip(0.12, y, 1, C, 6)
  } else if (kind === 'fort') {
    // Сэн Фанг: белый квадратный цоколь с рамами, по краю ряд башенок, в середине бирманское чеди с золотым верхом
    N(4, 1, 1, 0, 0.03, OLD); N(4, 0.96, 0.96, 0.03, 0.2, WHITE); N(4, 1, 1, 0.2, 0.22, WHITE); for (let f = 0; f < 4; f++) { const C = Math.cos((f * pi) / 2), S = Math.sin((f * pi) / 2); for (let i = 0; i < 8; i++) { const v = ((i + 0.5) / 8 - 0.5) * 1.86 * s, o = 0.965 * s; out({ ...brick(o * C - v * S, 0.12 * H, o * S + v * C, 0.12, 0.09 * H, s * 0.16, 0xb9b8b2), ry: (-f * pi) / 2 }); out({ ...brick((o + 0.05) * C - v * S, 0.12 * H, (o + 0.05) * S + v * C, 0.12, 0.05 * H, s * 0.1, WHITE), ry: (-f * pi) / 2 }) } for (let i = 0; i < 7; i++) { const v = (i / 7 - 0.5) * 1.88 * s, o = 0.94 * s; out(lathe([[0.42, 0.22 * H], [0.42, 0.25 * H], [0.26, 0.28 * H], [0.1, 0.32 * H], [0, i ? 0.37 * H : 0.43 * H]], 8, o * C - v * S, 0, o * S + v * C, i % 2 ? WHITE : 0xd9b468)) } }
    for (let i = 0; i < 4; i++) N(8, 0.66 - i * 0.08, 0.64 - i * 0.08, 0.22 + i * 0.05, 0.27 + i * 0.05, i % 2 ? OLD : WHITE); bell(0.32, 0.42, 0.62, WHITE); tip(0.16, 0.6, 1, GOLD2)
  } else if (kind === 'burma' || kind === 'burmawhite' || kind === 'suan') {
    // Плавный бирманский колокол; у Суан Док он стоит на высоком белом цоколе
    const c = kind === 'burmawhite' ? WHITE : GOLD2, d = kind === 'burmawhite' ? OLD : GOLD, y0 = kind === 'suan' ? 0.16 : 0; if (kind === 'suan') { N(4, 1, 1, 0, 0.03, OLD); N(4, 0.94, 0.93, 0.03, 0.14, WHITE); N(4, 0.98, 0.98, 0.14, 0.16, WHITE); for (let f = 0; f < 4; f++) niche(f, 0.94, 0, 0.03, 0.3, 0.1, 0xd9b468) } else { N(4, 1, 1, 0, 0.04, OLD) }
    const b = Math.max(y0, 0.04), e = 0.4; for (let i = 0; i < 5; i++) { const y = b + ((e - b) * i) / 5, k = (e - b) / 5; N(i < 2 ? 4 : 16, 0.86 - i * 0.1, 0.83 - i * 0.1, y, y + k * 0.7, i % 2 ? d : c); N(i < 2 ? 4 : 16, 0.88 - i * 0.1, 0.87 - i * 0.1, y + k * 0.7, y + k, c) } bell(0.37, e, 0.64, c, 24); L([[0.4, e + 0.09], [0.4, e + 0.1], [0.36, e + 0.11]], d, 24); tip(0.17, 0.61, 1, kind === 'burmawhite' ? GOLD2 : c, 9)
    for (const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) if (s > 3) mini(i * 0.88 * s, j * 0.88 * s, s * 0.09, y0 + 0.2, kind === 'suan' ? WHITE : c, c)
  } else if (kind === 'bands') {
    // Пхуак Тэм: чёрно-белые полосы и золотой верх
    N(4, 1, 1, 0, 0.05, OLD); N(4, 0.92, 0.9, 0.05, 0.14, WHITE); for (let i = 0; i < 7; i++) N(8, 0.86 - i * 0.06, 0.82 - i * 0.06, 0.14 + i * 0.045, 0.185 + i * 0.045, i % 2 ? WHITE : 0x3a3836); L([[0.44, 0.455], [0.4, 0.48], [0.28, 0.56], [0.2, 0.64], [0, 0.66]], GOLD2); tip(0.14, 0.64, 1, GOLD2)
  } else if (kind === 'cone') {
    // Чеди Као (Киу): белый улей, золотая лента, кольчатый шпиль, внизу красно-белый бордюр
    for (let i = 0; i < 24; i++) { const t = (i / 24) * tau; out({ ...brick(Math.cos(t) * s * 1.12, 0.012 * H, Math.sin(t) * s * 1.12, 0.3, 0.024 * H, s * 0.3, i % 2 ? 0xc0392b : WHITE), ry: -t }) } L([[1, 0], [0.98, 0.06], [0.9, 0.2], [0.76, 0.36], [0.56, 0.52], [0.42, 0.6], [0.4, 0.6]], WHITE, 32); L([[0.44, 0.59], [0.36, 0.67]], 0xd99a2e, 28); for (let i = 0; i < 5; i++) L([[0, 0.67 + i * 0.035], [0.33 - i * 0.05, 0.67 + i * 0.035], [0.29 - i * 0.05, 0.7 + i * 0.035], [0, 0.705 + i * 0.035]], WHITE, 20); L([[0.09, 0.84], [0.04, 0.92], [0, 1]], 0xcfae66, 8)
  } else if (kind === 'mound') {
    // Лам Чанг: остаток кирпичного чеди, обрушенный купол
    N(4, 1, 0.98, 0, 0.18, BRICK); N(20, 0.9, 0.88, 0.18, 0.5, BRICK2); N(20, 0.95, 0.95, 0.5, 0.56, BRICK); L([[0.88, 0.56], [0.8, 0.74], [0.55, 0.92], [0.2, 1], [0, 0.98]], 0x9a6a50, 14); for (let i = 0; i < 14; i++) { const t = r() * tau, q = 0.4 + r() * 0.45; out(brick(Math.cos(t) * q * s, (0.6 + (1 - q) * 0.45) * H, Math.sin(t) * q * s, 0.6, 0.4, 0.7, r() < 0.5 ? BRICK : 0x7a7a50)) }
  } else if (kind === 'shan') {
    // Па Пао: шанский храм, потемневшая штукатурка, башенки по ступеням
    const D = 0x57534a, E = 0x7b7566; for (let i = 0; i < 4; i++) { const R = 1 - i * 0.17; N(4, R, R - 0.02, i * 0.12, i * 0.12 + 0.1, i % 2 ? E : D); N(4, R + 0.03, R + 0.03, i * 0.12 + 0.1, (i + 1) * 0.12, E); for (const [u, v] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) out(lathe([[0.09 * s, (i * 0.12 + 0.12) * H], [0.06 * s, (i * 0.12 + 0.18) * H], [0, (i * 0.12 + 0.3) * H]], 6, u * R * 0.93 * s, 0, v * R * 0.93 * s, i % 2 ? D : E)) } for (let f = 0; f < 4; f++) niche(f, 0.99, 0, 0, 0.5, 0.11, E); bell(0.3, 0.48, 0.66, E); tip(0.14, 0.65, 1, GOLD)
  } else return false
  return true
}
