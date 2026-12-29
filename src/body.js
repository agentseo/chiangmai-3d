// Фигуры людей: гладкие тела, одежда, причёски и позы. Белый цвет детали — «одежда», её красит цвет экземпляра
import * as T from 'three'
import { lathe } from './util.js'
const V = (a) => new T.Vector3(...a), UP = new T.Vector3(0, 1, 0), SHIRT = 0xffffff
// Округлый отрезок между двумя точками: рука, нога
export const limb = (a, b, r, c) => { const p = V(a), q = V(b), d = q.clone().sub(p), L = d.length(); return { geo: new T.CapsuleGeometry(r, L, 3, 7).applyQuaternion(new T.Quaternion().setFromUnitVectors(UP, d.normalize())), x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, z: (p.z + q.z) / 2, c } }
const ell = (x, y, z, sx, sy, sz, c, seg = 10) => ({ geo: new T.SphereGeometry(1, seg, Math.max(6, seg - 2)), x, y, z, sx, sy, sz, c })
const shoe = (x, z, c, y = 0.045) => ell(x, y, z + 0.045, 0.05, 0.05, 0.13, c, 8)
export const torso = (y = 0) => lathe([[0.172, 0.83], [0.176, 0.88], [0.165, 1.02], [0.175, 1.18], [0.195, 1.32], [0.15, 1.41], [0.06, 1.46], [0, 1.465]].map(([r, h]) => [r, h + y]), 14, 0, 0, 0, SHIRT, { sz: 0.7 })
export const head = (skin, hair, kind = 'short', y = 0, z = 0) => {
  const l = [limb([0, 1.42 + y, z], [0, 1.52 + y, z + 0.01], 0.047, skin), ell(0, 1.62 + y, z + 0.015, 0.086, 0.115, 0.1, skin, 12), ell(0, 1.605 + y, z + 0.115, 0.013, 0.02, 0.018, skin, 6)]
  if (kind !== 'bald') l.push(ell(0, 1.662 + y, z - 0.012, 0.096, 0.092, 0.107, hair, 12))
  if (kind === 'long') l.push(ell(0, 1.54 + y, z - 0.075, 0.1, 0.19, 0.055, hair)); if (kind === 'bun') l.push(ell(0, 1.77 + y, z - 0.04, 0.05, 0.05, 0.05, hair, 8))
  if (kind === 'cap') l.push(ell(0, 1.685 + y, z - 0.005, 0.104, 0.08, 0.114, 0x23262c, 12), ell(0, 1.675 + y, z + 0.12, 0.07, 0.012, 0.08, 0x23262c, 8))
  if (kind === 'bucket') l.push({ geo: new T.CylinderGeometry(0.09, 0.15, 0.13, 12), y: 1.7 + y, z, c: 0xd9cfb6 }); return l
}
const PINK = 0xe0b090, TAN = 0xc08a63, BROWN = 0x8d5f41, BLACK = 0x17130f
const legs = (c, { shorts = false, skin = TAN, shoes = 0xe8e6e0, wide = 0.095 } = {}) => [ell(0, 0.83, 0, 0.155, 0.09, 0.105, c), ...[-1, 1].flatMap((s) => { const h = [s * 0.08, 0.8, 0], k = [s * wide, 0.47, 0.015], f = [s * (wide + 0.005), 0.1, -0.005]; return [limb(h, k, 0.078, c), limb(k, f, shorts ? 0.045 : 0.055, shorts ? skin : c), shoe(f[0], 0, shoes)] })]
const arm = (s, skin, el, ha, sleeve = 0.55) => { const sh = [s * 0.185, 1.34, 0], m = sh.map((v, i) => v + (el[i] - v) * sleeve); return [limb(sh, m, 0.055, SHIRT), limb(m, el, 0.038, skin), limb(el, ha, 0.034, skin), ell(...ha, 0.036, 0.045, 0.04, skin, 8)] }
const bottle = (x, y, z) => [{ geo: new T.CylinderGeometry(0.028, 0.03, 0.15, 8), x, y: y + 0.03, z, c: 0x3f6a2c }, { geo: new T.CylinderGeometry(0.011, 0.02, 0.08, 6), x, y: y + 0.14, z, c: 0x3f6a2c }]
// Пять стоящих фигур: с бутылкой, с телефоном, в платье, с рюкзаком, в танце
export const standing = () => [
  [torso(), ...head(TAN, BLACK), ...legs(0x2b3547), ...arm(-1, TAN, [-0.25, 1.1, -0.03], [-0.2, 0.86, 0.06]), ...arm(1, TAN, [0.25, 1.1, 0.05], [0.13, 1.18, 0.27]), ...bottle(0.13, 1.18, 0.3)],
  [torso(), ...head(PINK, 0x7a5230, 'cap'), ...legs(0x6b6250, { shorts: true, skin: PINK, shoes: 0x2a2c30 }), ...arm(-1, PINK, [-0.24, 1.09, 0.03], [-0.07, 1.2, 0.25]), ...arm(1, PINK, [0.24, 1.09, 0.03], [0.07, 1.2, 0.25]), { geo: new T.BoxGeometry(0.07, 0.14, 0.012), y: 1.25, z: 0.28, rx: -0.5, c: 0x15171a }],
  [torso(), lathe([[0.27, 0.5], [0.24, 0.62], [0.17, 0.88], [0.14, 1]], 14, 0, 0, 0, SHIRT, { sz: 0.8 }), ...head(TAN, 0x201712, 'long'), ...legs(TAN, { shoes: 0xb58a5a, wide: 0.07 }), ...arm(-1, TAN, [-0.24, 1.1, -0.02], [-0.21, 0.87, 0.08], 0.3), ...arm(1, TAN, [0.26, 1.12, 0.06], [0.1, 1.24, 0.22], 0.3), { geo: new T.CylinderGeometry(0.034, 0.028, 0.11, 8), x: 0.1, y: 1.29, z: 0.25, c: 0xd98a3c }],
  [torso(), ...head(BROWN, BLACK, 'bucket'), ...legs(0x4a5a72, { shoes: 0xf0eee8, wide: 0.11 }), ...arm(-1, BROWN, [-0.25, 1.09, 0], [-0.17, 0.92, 0.12]), ...arm(1, BROWN, [0.25, 1.09, 0], [0.17, 0.92, 0.12]), ell(0, 1.18, -0.17, 0.15, 0.22, 0.09, 0x3a4a3e, 10), ...[-1, 1].map((s) => limb([s * 0.1, 1.4, 0.03], [s * 0.12, 1.08, 0.11], 0.016, 0x2c382f))],
  [torso(), ...head(PINK, 0xb98a4a, 'bun'), ...legs(0x1f2126, { shoes: 0x1a1a1c, wide: 0.13 }), ...arm(-1, PINK, [-0.33, 1.28, 0.08], [-0.24, 1.52, 0.16], 0.4), ...arm(1, PINK, [0.31, 1.16, 0.08], [0.24, 1.33, 0.25], 0.4)],
]
// Сидящие за столом: руки на клавиатуре
export const sitting = () => [[TAN, BLACK, 'short', 0x2b3547], [PINK, 0x6a4528, 'long', 0x50443a], [BROWN, BLACK, 'cap', 0x2a2c30]].map(([skin, hair, kind, pants]) => [torso(-0.38), ...head(skin, hair, kind, -0.38, 0.02),
  ...[-1, 1].flatMap((s) => [limb([s * 0.09, 0.5, 0.02], [s * 0.11, 0.5, 0.42], 0.078, pants), limb([s * 0.11, 0.48, 0.44], [s * 0.11, 0.1, 0.42], 0.055, pants), shoe(s * 0.11, 0.42, 0xe8e6e0), limb([s * 0.185, 0.96, 0], [s * 0.23, 0.78, 0.12], 0.05, SHIRT), limb([s * 0.23, 0.78, 0.12], [s * 0.1, 0.82, 0.4], 0.035, skin), ell(s * 0.1, 0.82, 0.42, 0.036, 0.03, 0.045, skin, 8)])])
// Прохожий: [деталь, доля маха]; ноги качаются от бедра, руки от плеча
export const walker = () => [[torso(), 0], [ell(0, 0.83, 0, 0.155, 0.09, 0.105, 0x2c3442), 0], ...head(TAN, BLACK).map((p) => [p, 0]), ...[-1, 1].flatMap((s) => [...[limb([s * 0.08, 0.8, 0], [s * 0.09, 0.47, 0.01], 0.076, 0x2c3442), limb([s * 0.09, 0.47, 0.01], [s * 0.09, 0.1, -0.005], 0.055, 0x2c3442), shoe(s * 0.09, 0, 0xe4e1da)].map((p) => [p, s]), ...[limb([s * 0.19, 1.34, 0], [s * 0.225, 1.19, 0], 0.053, SHIRT), limb([s * 0.225, 1.19, 0], [s * 0.24, 1.08, 0.01], 0.037, TAN), limb([s * 0.24, 1.08, 0.01], [s * 0.23, 0.86, 0.07], 0.033, TAN)].map((p) => [p, -s * 0.8])])]
