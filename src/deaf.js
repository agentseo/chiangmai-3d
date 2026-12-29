// Deaf Shop, Пхра Поккло, 36. Зал, полки, бар, вертушки и жёлтая стена с меловой доской — по фото Mixmag Asia и Time Out;
// облик второго этажа по фото не известен, он собран как обычный дом этой улицы
import * as T from 'three'
import { glow, pi } from './util.js'
const GREEN = 0x3f9a78, BLUE = 0x27336f, YELLOW = 0xe6c04e, WOOD = 0x5a3420, CREAM = 0xd9cdb2, DARK = 0x241a15
const COVERS = [0xc8452e, 0xe3b23c, 0x2f6f8f, 0xd8d2c2, 0x7a2f5a, 0x2d5a3c, 0xe07a3a, 0x34343c, 0x8fb0c0, 0xb03048]
export function deaf(kit) {
  const k = kit(207.7, 693.25, -1.34), f = kit(207.7, 693.25, -1.34); f.near = 80
  const w = 7.4, d = 11.4, h = 7.1, F = d / 2, x0 = -3.7, x1 = 1.1, back = -2.6, top = 3.25, cx = (x0 + x1) / 2
  // Коробка дома: глухая часть справа и сзади, зал открыт на улицу
  k.box((x1 + w / 2) / 2, 0, 0, w / 2 - x1, 3.5, d, YELLOW); k.box(cx, 0, (-F + back) / 2, x1 - x0, 3.5, back + F, CREAM); k.box(0, 3.5, 0, w, h - 3.5, d, CREAM); k.box(0, h, 0, w + 0.3, 0.25, d + 0.3, 0xb9ab90)
  k.box(x0 + 0.1, 0, (F + back) / 2, 0.2, 3.5, F - back, CREAM); k.box(cx, top, (F + back) / 2, x1 - x0 - 0.2, 0.2, F - back - 0.02, 0xcfc6b4); k.box(cx, 0, (F + back) / 2, x1 - x0 - 0.2, 0.06, F - back - 0.02, 0x77736c)
  k.box(x0 + 0.23, 0.06, (F + back) / 2, 0.06, top - 0.06, F - back - 0.4, GREEN); k.box(cx - 0.6, 0.06, back + 0.05, 3.2, top - 0.06, 0.08, GREEN); k.box(x1 - 0.75, 0.06, back + 0.06, 1.4, top - 0.06, 0.1, BLUE); k.box(x1 - 0.05, 0.06, back + 2, 0.08, top - 0.06, 3.9, BLUE); k.box(cx - 0.4, 0.06, back + 0.12, 0.95, 2.1, 0.06, 0x17191c)
  // Винил: лотки у стены и три ряда обложек над ними
  const X = x0 + 0.27, z0 = back + 0.8, L = 5.4; k.box(X + 0.32, 0.06, z0 + L / 2, 0.62, 0.72, L, WOOD)
  for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) f.box(X + 0.18 + j * 0.28, 0.74 + (1 - j) * 0.1, z0 + (i + 0.5) * (L / 16), 0.2, 0.26, 0.29, COVERS[(i * 7 + j * 3) % 10])
  for (const [r, y] of [1.45, 1.95, 2.45].entries()) { k.box(X + 0.08, y - 0.05, z0 + L / 2, 0.16, 0.04, L, WOOD); for (let i = 0; i < 14; i++) { const z = z0 + (i + 0.5) * (L / 14), c = COVERS[(i * 3 + r * 4) % 10]; f.box(X + 0.05, y, z, 0.03, 0.31, 0.31, c); f.box(X + 0.075, y + 0.08, z, 0.02, 0.15, 0.16, COVERS[(i * 5 + r + 4) % 10]) } }
  // Стойка с вертушками, пульт, табуреты, колонка DEAF
  k.box(x1 - 1.15, 0.06, back + 3, 0.6, 1, 3.4, WOOD); k.box(x1 - 1.15, 1.06, back + 3, 0.75, 0.06, 3.5, 0x2e1c14)
  for (const z of [1.9, 3.1]) { f.box(x1 - 1.15, 1.12, back + z, 0.5, 0.1, 0.44, 0x1a1a1c); f.cyl(x1 - 1.15, 1.22, back + z, 0.17, 0.17, 0.02, 0x0c0c0e, 20); f.cyl(x1 - 1.15, 1.24, back + z, 0.055, 0.055, 0.01, 0xe2682c, 12) } f.box(x1 - 1.15, 1.12, back + 2.5, 0.42, 0.09, 0.32, 0x8b8d90)
  for (const z of [3.9, 4.5]) f.cyl(x1 - 1.75, 0.06, back + z, 0.16, 0.16, 0.66, 0x8a5630, 12); k.box(x1 - 0.32, 0.06, back + 0.5, 0.5, 1.7, 0.6, 0xe8e6e0)
  for (const z of [1.4, 3.4, 5.4]) { f.box(cx + 0.3, top - 0.55, back + z, 0.015, 0.55, 0.015, DARK); f.ball(cx + 0.3, top - 0.72, back + z, 0.17, glow(0xffc878, 1.7), 1.2) } for (const [z, c] of [[1.2, 0x3cffb0], [2.6, 0x5a6cff], [4, 0xff5ab0]]) f.box(x0 + 0.34, top - 0.12, back + z, 0.08, 0.06, 0.5, new T.Color(c).multiplyScalar(1).addScalar(1.55))
  // Улица: складные ставни, колонны, маркиза, доска, жёлтая стена с наклеенными рисунками
  for (const x of [x0 + 0.1, x1]) k.box(x, 0, F + 0.05, 0.28, 3.5, 0.3, CREAM); k.box(cx, 3, F + 0.02, x1 - x0, 0.5, 0.24, DARK); for (const s of [0, 1]) for (let i = 0; i < 3; i++) f.box((s ? x1 - 0.2 : x0 + 0.3) + (s ? -1 : 1) * (0.05 + i * 0.05), 0.06, F + 0.25 + (i % 2) * 0.12, 0.035, 2.9, 0.55, 0x3a6a58)
  k.put({ geo: new T.BoxGeometry(5, 0.06, 1.5), x: cx, y: 3.45, z: F + 0.75, rx: 0.24, c: 0x7c5a3c })
  const G = [0x2a2826, 0x4a4540, 0x6d675d]; let s = 11; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; k.box(2.45, 1.05, F + 0.03, 2, 1.9, 0.06, 0xd8d2c0); for (let i = 0; i < 34; i++) { const v = R() < 0.5; f.box(1.62 + R() * 1.66, 1.12 + R() * 1.6, F + 0.075, v ? 0.05 : 0.12 + R() * 0.3, v ? 0.12 + R() * 0.3 : 0.05, 0.03, G[(R() * 3) | 0]) }
  k.box(1.72, 0, F + 0.35, 0.8, 1.3, 0.06, 0x1b1c1d)
  k.signs = [{ t: ['OPEN  ◄', 'DRINKS', 'VINYLS', 'LISTENING BAR'], x: 1.72, y: 0.68, z: F + 0.39, w: 0.74, h: 1.16, bg: '#1b1c1d', fg: '#f0dfe0' }, { t: ['DEAF SHOP'], x: cx, y: 3.25, z: F + 0.15, w: 2.6, h: 0.4, bg: '#241a15', fg: '#f3e6c8' }]
  // Второй этаж: ставни и балкончик
  for (const x of [-2.4, 0, 2.4]) { k.box(x, 4.35, F + 0.04, 1.6, 1.75, 0.1, 0xb9ab90); for (const q of [-0.37, 0.37]) { k.box(x + q, 4.43, F + 0.08, 0.68, 1.58, 0.1, 0x3a6a58); for (let i = 0; i < 9; i++) f.box(x + q, 4.52 + i * 0.165, F + 0.14, 0.56, 0.06, 0.04, 0x2f5a4a) } } k.box(0, 3.78, F + 0.06, w, 0.14, 0.2, 0xb9ab90); k.box(0, h - 0.55, F + 0.05, w, 0.12, 0.18, 0xb9ab90)
  f.put({ geo: new T.CylinderGeometry(0.3, 0.3, 0.05, 20).rotateX(pi / 2), x: x1 - 0.32, y: 2.2, z: back + 0.6, c: 0xe8e6e0 })
  return [k, f]
}
