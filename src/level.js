// Высоты улиц: мосты, эстакады, съезды и тоннели. По этим числам ходит камера, ездят машины и стоят фонари.
import { pairs } from './city.js'
export const KIND = { ground: 0, low: 1, river: 2, high: 3, foot: 4, tunnel: 5 }
const S = 40, STEP = 0.75
export function levels(city) {
  const cells = new Map(), portal = new Set(); for (const r of city.roads) if (r[2] === KIND.tunnel) for (const i of [0, r[4].length - 2]) portal.add(r[4][i] + ',' + r[4][i + 1])
  for (const [k, w, kind, , pd, , , yd] of city.roads) {
    if (!yd && !kind) continue; const p = pairs(pd), last = p.length - 1, drive = k <= 6 || k === 13, mouth = kind !== KIND.tunnel, at = (i) => portal.has(pd[i * 2] + ',' + pd[i * 2 + 1]), side = kind === KIND.river && k <= 6 ? 1.7 : kind === KIND.low ? (k <= 3 ? 2.3 : 0.3) : 0
    for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], s = { a, b, w: w / 20 + side, y0: yd ? yd[i - 1] / 10 : 0, y1: yd ? yd[i] / 10 : 0, kind, drive, ca: mouth && i === 1 && at(0), cb: mouth && i === last && at(last), ea: !mouth && i === 1, eb: !mouth && i === last }, r = s.w + 1; for (let x = Math.floor((Math.min(a[0], b[0]) - r) / S); x <= Math.floor((Math.max(a[0], b[0]) + r) / S); x++) for (let z = Math.floor((Math.min(a[1], b[1]) - r) / S); z <= Math.floor((Math.max(a[1], b[1]) + r) / S); z++) { const q = x * 4096 + z; cells.get(q)?.push(s) || cells.set(q, [s]) } }
  }
  const near = (x, z, f) => { for (const s of cells.get(Math.floor(x / S) * 4096 + Math.floor(z / S)) || []) { const dx = s.b[0] - s.a[0], dz = s.b[1] - s.a[1], L = Math.hypot(dx, dz) || 1, q = ((x - s.a[0]) * dx + (z - s.a[1]) * dz) / L / L, t = Math.max(0, Math.min(1, q)), out = Math.max(-q, q - 1) * L; f(s, Math.hypot(x - s.a[0] - dx * t, z - s.a[1] - dz * t), s.y0 + (s.y1 - s.y0) * t, out > 0.05 && (q < 0 ? s.ca || s.ea : s.cb || s.eb)) } }
  // Пол под ногами: самая высокая поверхность, на которую можно встать с высоты y. Над открытым съездом земли нет.
  const floor = (x, z, y = 0) => { let hole = false, best = -99, low = 99; near(x, z, (s, d, h, past) => { if (d > s.w + 0.55) return; if (h < -0.3 && s.kind !== KIND.tunnel && !past) hole = true; low = Math.min(low, h); if (d <= s.w + 0.35 && h <= y + STEP && h > best) best = h }); if (!hole && y + STEP >= 0 && best < 0) best = 0; return best > -99 ? best : low < 99 ? low : 0 }
  // Высота полотна в точке улицы (самое верхнее)
  const deck = (x, z) => { let h = 0, d0 = 1e9; near(x, z, (s, d, y) => { if (d < s.w + 1.5 && d < d0 - 0.01) (d0 = d), (h = y) }); return h }
  // Потолок над головой: плита тоннеля, мост или эстакада
  const roof = (x, z, y) => { let h = 1e9; near(x, z, (s, d, q, past) => { if (d > s.w + 0.3) return; if (s.kind === KIND.tunnel) { if (y < -0.5 && !past) h = Math.min(h, -0.75) } else if (q > y + 0.8 && q > 2) h = Math.min(h, q - 1.1) }); return h }
  // Можно ли телу оказаться в точке на высоте y: под землёй только в тоннеле и выемке, сквозь насыпь съезда нельзя
  const pass = (x, z, y) => { let under = y >= -STEP, bank = false; near(x, z, (s, d, h) => { if (d > s.w + 0.35) return; if (h < -0.3 && h < y + STEP) under = true; if (!s.kind && s.drive && h > y + STEP) bank = true }); return under && !bank }
  // Есть ли под ногами мост: над водой можно стоять только на нём
  const bridge = (x, z, y) => { let on = false; near(x, z, (s, d, h) => { if (d <= s.w + 0.35 && h > -0.35 && h <= y + STEP) on = true }); return on }
  return { floor, deck, roof, pass, bridge }
}
