import * as T from 'three'
// Трасса облёта считается целиком заранее. Раньше высоту правили в миг, когда камера уже внутри дома, и её подбрасывало к крыше.
// path: [откуда, куда смотреть, секунд до следующего кадра]; hit — дома
const STEP = 2, SIDE = 9, OVER = 6, TURN = 38
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))
export function tourTrack(path, hit) {
  const n = path.length, curve = (w) => new T.CatmullRomCurve3(path.map((q) => new T.Vector3(...q[w])), true, 'centripetal'), eye = curve(0), aim = curve(1)
  // Ровные шаги по земле; k — доля пути в кадрах, по ней же берём точку взгляда
  const L = []; let prev = eye.getPoint(0), left = 0
  for (let i = 0, N = n * 400; i < N; i++) { const p = eye.getPoint(i / N), d = p.distanceTo(prev); left += d; if (!i || left >= STEP) { L.push({ p, k: i / N }); left = 0 } prev = p }
  const m = L.length, at = (i) => ((i % m) + m) % m
  const top = (x, z) => { let y = 0, o; for (let i = 0; i < 12 && (o = hit(x, z, y)); i++) y = o.h; return y }
  // Самая высокая крыша в стороне до SIDE метров: крылом не задеваем
  const need = L.map(({ p }) => { let h = top(p.x, p.z); for (const r of [SIDE / 2, SIDE]) for (let a = 0; a < 8; a++) h = Math.max(h, top(p.x + Math.cos(a * 0.7854) * r, p.z + Math.sin(a * 0.7854) * r)); return Math.max(p.y, h ? h + OVER : 0) })
  // Поднимаемся заранее: максимум по окну, потом два усреднения вдвое уже — ниже нужного не окажемся
  const W = 34, wide = need.map((_, i) => { let v = 0; for (let j = -W; j <= W; j++) v = Math.max(v, need[at(i + j)]); return v })
  const mean = (l, w) => l.map((_, i) => { let s = 0; for (let j = -w; j <= w; j++) s += l[at(i + j)]; return s / (2 * w + 1) })
  const y = mean(mean(wide, W / 2), W / 2); L.forEach((q, i) => { q.p.y = y[i] })
  // Скорость: у каждого отрезка своя, переходы сглажены. Время каждой точки — t
  const leg = path.map((q, i) => { const j = L.filter((v) => Math.floor(v.k * n) === i).length; return Math.max(6, (j * STEP) / q[2]) }), v = mean(L.map((q) => leg[Math.floor(q.k * n)]), 60)
  // Взгляд: поворачиваем не быстрее TURN градусов в секунду; там, где кадр требует резче, замедляемся
  const look = (q) => { const a = aim.getPoint(q.k), dx = a.x - q.p.x, dz = a.z - q.p.z; return [Math.atan2(-dx, -dz), Math.atan2(a.y - q.p.y, Math.hypot(dx, dz))] }
  let yaw = [], pitch = []; for (const q of L) { const [a, b] = look(q); yaw.push(yaw.length ? yaw.at(-1) + wrap(a - yaw.at(-1)) : a); pitch.push(b) }
  // Круг замкнут, а взгляд мог обернуться: сглаживаем приращения
  const span = Math.round((wrap(yaw[0] - yaw.at(-1)) + yaw.at(-1) - yaw[0]) / (2 * Math.PI)) * 2 * Math.PI, yawAt = (i) => yaw[at(i)] + Math.floor(i / m) * span, G = 22
  for (let r = 0; r < 2; r++) yaw = yaw.map((_, i) => { let s = 0; for (let j = -G; j <= G; j++) s += yawAt(i + j); return s / (2 * G + 1) })
  pitch = mean(mean(pitch, G), G)
  const t = [0]; for (let i = 0; i < m; i++) { const a = L[i].p, b = L[at(i + 1)].p, dt = Math.max(a.distanceTo(b) / v[i], (Math.abs(yawAt(i + 1) - yaw[i]) * 57.3) / TURN, (Math.abs(pitch[at(i + 1)] - pitch[i]) * 57.3) / TURN); t.push(t[i] + dt) }
  const total = t[m]
  return {
    total, points: L.map((q) => q.p),
    // Ближайшая к камере точка трассы: облёт начинается отсюда
    near(p) { let b = 0, d = 1e18; L.forEach((q, i) => { const e = (q.p.x - p.x) ** 2 + (q.p.z - p.z) ** 2; if (e < d) (d = e), (b = i) }); return t[b] },
    // Положение и взгляд в момент s; i — у какого кадра мы сейчас, название — на подлёте
    at(s, out) {
      s = ((s % total) + total) % total; let a = 0, b = m; while (b - a > 1) { const c = (a + b) >> 1; t[c] <= s ? (a = c) : (b = c) }
      const k = (s - t[a]) / (t[a + 1] - t[a] || 1); out.p.lerpVectors(L[a].p, L[at(a + 1)].p, k); out.yaw = yaw[a] + (yawAt(a + 1) - yaw[a]) * k; out.pitch = pitch[a] + (pitch[at(a + 1)] - pitch[a]) * k; out.i = Math.floor(L[a].k * n + 0.2) % n; return out
    },
  }
}
