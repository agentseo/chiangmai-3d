import { pairs } from './city.js'
import { t as tr, nameOf, street, onLang } from './i18n.js'
// Плоская карта: растр строится в воркере на OffscreenCanvas (0 мс при старте), векторные ячейки — лениво при сильном зуме.
const CELL = 400, S = 0.75, C = { land: '#2a211b', green: '#3c5232', yard: '#4b3a28', water: '#3f8696', house: '#6b5545', road: '#a58c6c', big: '#e2c594', wall: '#d2764a', temple: '#f0b64a', text: '#fdf3e1', dim: '#cdb897' }

export function cityMap(city, { raw, tiersPromise, places, shops, cars, player, pick, go, walks = () => [], blank = () => false, flow = () => null, signals = () => [] }) {
  const [x0, z0, x1, z1] = city.box
  let tiers = null, dirty = false, open = false, spots = []
  tiersPromise.then((t) => { tiers = t; dirty = true; drawMini(true) }).catch(() => {
    // Воркер не справился (нет OffscreenCanvas): рисуем растр здесь, на обычном холсте
    const cv = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h }), a = cv(Math.round((x1 - x0) * S), Math.round((z1 - z0) * S)), c = a.getContext('2d')
    c.setTransform(S, 0, 0, S, -x0 * S, -z0 * S); world(c, S, x0, z0, x1, z1); const l = [a]
    for (let i = 1; i < 4; i++) { const p = l[i - 1], q = cv(Math.max(1, p.width >> 1), Math.max(1, p.height >> 1)); q.getContext('2d').drawImage(p, 0, 0, q.width, q.height); l.push(q) }
    tiers = l; dirty = true; drawMini(true)
  })

  // Ленивые структуры для полной карты (строятся только при первом открытии / глубоком зуме)
  let streets = null, glob = null, cells = null
  const ensureStreets = () => {
    if (streets) return
    streets = []
    for (const [k, , , id, pd] of city.roads) {
      const g = k <= 3 ? 3 : k <= 5 || k === 13 ? 2 : k === 6 ? 1 : 0
      if (id < 0 || g <= 1) continue
      const nPts = pd.length >> 1; if (nPts < 2) continue
      let l = 0; for (let i = 2; i < pd.length; i += 2) l += Math.hypot((pd[i] - pd[i - 2]) / 10, (pd[i + 1] - pd[i - 1]) / 10)
      const m = Math.max(1, nPts >> 1), ax = pd[(m - 1) * 2] / 10, az = pd[(m - 1) * 2 + 1] / 10, bx = pd[m * 2] / 10, bz = pd[m * 2 + 1] / 10
      let t = Math.atan2(bz - az, bx - ax); if (Math.abs(t) > Math.PI / 2) t += Math.PI
      streets.push({ n: city.names[id], x: (ax + bx) * 0.5, z: (az + bz) * 0.5, t, g, l })
    }
    streets.sort((a, b) => b.g - a.g || b.l - a.l)
  }
  const ensureVector = () => {
    if (cells) return
    cells = new Map(); glob = { green: new Path2D(), yard: new Path2D(), water: new Path2D(), wall: new Path2D(), apron: new Path2D(), taxi: new Path2D(), runway: new Path2D() }
    const ring = (p, r) => { for (let i = 0; i < r.length; i += 2) i ? p.lineTo(r[i] / 10, r[i + 1] / 10) : p.moveTo(r[i] / 10, r[i + 1] / 10); p.closePath() }
    const cell = (x, z) => { const i = Math.floor(x / CELL), j = Math.floor(z / CELL), k = i + ':' + j; return cells.get(k) || cells.set(k, { x0: i * CELL, z0: j * CELL, x1: (i + 1) * CELL, z1: (j + 1) * CELL, house: new Path2D(), temple: new Path2D(), r: [new Path2D(), new Path2D(), new Path2D(), new Path2D()] }).get(k) }
    if (city.air) { for (const a of city.air.aprons) ring(glob.apron, a); for (const k of ['taxi', 'runway']) for (const [, l] of city.air[k]) for (let i = 0; i < l.length; i += 2) i ? glob[k].lineTo(l[i] / 10, l[i + 1] / 10) : glob[k].moveTo(l[i] / 10, l[i + 1] / 10) }
    for (const g of city.greens) ring(glob.green, g[1]); for (const y of city.yards) ring(glob.yard, y); for (const w of city.water) for (let i = 1; i < w.length; i++) ring(glob.water, w[i]); for (const w of city.walls) ring(glob.wall, w[1])
    if (raw) {
      const bc = raw.bCoords, bo = raw.bOff
      for (let i = 0; i < raw.nb; i++) {
        const s0 = bo[i], s1 = bo[i + 1], p = cell(bc[s0] / 10, bc[s0 + 1] / 10).house
        p.moveTo(bc[s0] / 10, bc[s0 + 1] / 10)
        for (let j = s0 + 2; j < s1; j += 2) p.lineTo(bc[j] / 10, bc[j + 1] / 10)
        p.closePath()
      }
    }
    const box = (p, x, z, w, d, a) => { const cs = Math.cos(a), sn = Math.sin(a); for (let q = 0; q < 4; q++) { const i = q === 0 || q === 3 ? -1 : 1, j = q < 2 ? -1 : 1, X = x + (i * w * cs - j * d * sn) * 0.5, Z = z + (i * w * sn + j * d * cs) * 0.5; q ? p.lineTo(X, Z) : p.moveTo(X, Z) } p.closePath() }
    for (const m of [...city.malls, ...city.marks]) { const pd = m[2], q = cell(pd[0] / 10, pd[1] / 10); ring(q.house, pd); for (let i = 0; i < pd.length; i += 2) { const x = pd[i] / 10, z = pd[i + 1] / 10; q.x0 = Math.min(q.x0, x); q.x1 = Math.max(q.x1, x); q.z0 = Math.min(q.z0, z); q.z1 = Math.max(q.z1, z) } }
    for (const t of city.temples) box(cell(t[0] / 10, t[1] / 10).temple, t[0] / 10, t[1] / 10, t[2] / 10, t[3] / 10, t[4] / 1000)
    for (const t of city.chedis) box(cell(t[0] / 10, t[1] / 10).temple, t[0] / 10, t[1] / 10, t[2] / 10, t[2] / 10, t[4] / 1000)
    box(cell(219.8, -607.7).temple, 219.8, -607.7, 11, 11, 0)
    for (const [k, , , , pd] of city.roads) {
      const g = k <= 3 ? 3 : k <= 5 || k === 13 ? 2 : k === 6 ? 1 : 0, home = cell(pd[0] / 10, pd[1] / 10), path = home.r[g]
      for (let i = 0; i < pd.length; i += 2) {
        const x = pd[i] / 10, z = pd[i + 1] / 10
        home.x0 = Math.min(home.x0, x); home.x1 = Math.max(home.x1, x); home.z0 = Math.min(home.z0, z); home.z1 = Math.max(home.z1, z)
        i ? path.lineTo(x, z) : path.moveTo(x, z)
      }
    }
  }
  function world(c, s, ax, az, bx, bz) {
    ensureVector()
    c.fillStyle = C.land; c.fillRect(x0, z0, x1 - x0, z1 - z0); c.fillStyle = C.green; c.fill(glob.green); c.fillStyle = C.yard; c.fill(glob.yard); c.fillStyle = C.water; c.fill(glob.water, 'evenodd'); c.lineCap = c.lineJoin = 'round'
    if (city.air) { c.fillStyle = '#6d655a'; c.fill(glob.apron); c.strokeStyle = '#5f584f'; c.lineWidth = 23; c.stroke(glob.taxi); c.strokeStyle = '#8d867a'; c.lineWidth = 45; c.stroke(glob.runway) }
    const vis = []; for (const q of cells.values()) if (q.x0 < bx + 120 && q.x1 > ax - 120 && q.z0 < bz + 120 && q.z1 > az - 120) vis.push(q)
    const W = [1.6, 3.4, 5.4, 11], M = [0, 0.5, 0.9, 1.8]
    for (let g = 0; g < 4; g++) { if (!g && s < 1) continue; c.strokeStyle = g === 3 ? C.big : C.road; c.globalAlpha = g === 0 ? 0.55 : g === 1 ? 0.6 : 0.9; c.lineWidth = Math.max(W[g], M[g] / s); for (const q of vis) c.stroke(q.r[g]) }
    c.globalAlpha = 1; c.fillStyle = C.house; for (const q of vis) c.fill(q.house); c.fillStyle = C.temple; for (const q of vis) c.fill(q.temple); c.fillStyle = C.wall; c.strokeStyle = C.wall; c.lineWidth = 1.5 / s; c.fill(glob.wall); c.stroke(glob.wall)
  }
  const arrow = (c, k) => { c.beginPath(); c.moveTo(0, -9 * k); c.lineTo(6.5 * k, 7 * k); c.lineTo(0, 3.5 * k); c.lineTo(-6.5 * k, 7 * k); c.closePath(); c.fillStyle = '#fff'; c.strokeStyle = '#1c100c'; c.lineWidth = 2 * k; c.stroke(); c.fill() }
  // ── Экскурсии: линия по улицам в тёмной кайме, поверх неё номера точек ──
  const paths = new Map(), pathOf = (w) => paths.get(w.id) || paths.set(w.id, w.legs.map((l) => { const p = new Path2D(); for (let i = 0; i < l.length; i += 2) i ? p.lineTo(l[i] / 10, l[i + 1] / 10) : p.moveTo(l[i] / 10, l[i + 1] / 10); return p })).get(w.id)
  const track = (c, w, k) => { c.lineCap = c.lineJoin = 'round'; c.globalAlpha = w.faint ? 0.35 : 1; for (const [col, b] of [['#1c100c', 7], [w.color, 4]]) { c.strokeStyle = col; c.lineWidth = b / k; for (const p of pathOf(w)) c.stroke(p) } c.globalAlpha = 1 }
  const badge = (c, x, y, w, i, r) => { c.globalAlpha = w.faint ? 0.45 : 1; c.beginPath(); c.arc(x, y, i === w.now ? r * 1.25 : r, 0, 7); c.fillStyle = i === w.now ? '#fff' : w.color; c.fill(); c.lineWidth = r * 0.2; c.strokeStyle = '#1c100c'; c.stroke(); c.fillStyle = '#1c100c'; c.font = `700 ${r * 1.25}px "Segoe UI",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i + 1, x, y + r * 0.06); c.globalAlpha = 1 }
  // ── Мини-карта: поворачивается вместе со взглядом ──
  const mini = document.querySelector('#mini canvas'), mc = mini.getContext('2d'); let ms = 0.5, top = places.filter((p) => p.rank >= 1.5), coneGrad = null, coneN = 0
  function drawMini(force = false) {
    if (!tiers && !force) return
    const css = mini.clientWidth, d = Math.min(2, devicePixelRatio || 1), n = Math.round(css * d); if (!n) return; if (mini.width !== n) mini.width = mini.height = n
    const p = player(), goal = Math.max(0.07, Math.min(0.55, 0.62 / (1 + p.y / 90))); ms += (goal - ms) * 0.12; const k = ms * d
    mc.setTransform(1, 0, 0, 1, 0, 0); mc.fillStyle = '#1c1511'; mc.fillRect(0, 0, n, n)
    if (tiers) {
      mc.translate(n / 2, n / 2); mc.rotate(p.yaw); mc.scale(k, k); mc.translate(-p.x, -p.z)
      const R = n / 2 / k, im = tiers[Math.max(0, Math.min(3, Math.floor(Math.log2(S / k))))], f = im.width / (x1 - x0)
      const a0 = Math.max(x0, p.x - R * 1.45), b0 = Math.max(z0, p.z - R * 1.45), a1 = Math.min(x1, p.x + R * 1.45), b1 = Math.min(z1, p.z + R * 1.45)
      mc.imageSmoothingQuality = 'low'
      if (a1 > a0 && b1 > b0) mc.drawImage(im, (a0 - x0) * f, (b0 - z0) * f, (a1 - a0) * f, (b1 - b0) * f, a0, b0, a1 - a0, b1 - b0)
      for (const w of walks()) track(mc, w, k / d)
      if (ms > 0.2) {
        const w = (2.6 / k) * d * 0.5
        for (let i = 0; i < cars.length; i++) {
          const q = cars[i]; if (Math.abs(q.x - p.x) < R && Math.abs(q.z - p.z) < R) { mc.fillStyle = q.k === 'songthaew' ? '#ff5a4a' : '#fff'; mc.fillRect(q.x - w, q.z - w, 2 * w, 2 * w) }
        }
      }
    }
    const cs = Math.cos(p.yaw), sn = Math.sin(p.yaw), half = n * 0.5
    mc.setTransform(1, 0, 0, 1, 0, 0)
    for (let i = 0; i < top.length; i++) {
      const q = top[i], a = (q.x - p.x) * k, b = (q.z - p.z) * k, x = half + a * cs - b * sn, y = half + a * sn + b * cs
      if ((x - half) ** 2 + (y - half) ** 2 > half * half) continue
      mc.beginPath(); mc.arc(x, y, 3.4 * d, 0, 7); mc.fillStyle = C.temple; mc.fill(); mc.lineWidth = 1.2 * d; mc.strokeStyle = '#1c100c'; mc.stroke()
    }
    for (const w of walks()) w.at.forEach(([X, Z], i) => { const a = (X - p.x) * k, b = (Z - p.z) * k, x = half + a * cs - b * sn, y = half + a * sn + b * cs; const l = Math.hypot(x - half, y - half), e = half - 10 * d; if (l < e) badge(mc, x, y, w, i, 7.5 * d); else if (i === w.now + 1) badge(mc, half + ((x - half) * e) / l, half + ((y - half) * e) / l, w, i, 7.5 * d) })
    mc.translate(half, half)
    if (!coneGrad || coneN !== n) { coneN = n; coneGrad = mc.createRadialGradient(0, 0, 0, 0, 0, n * 0.34); coneGrad.addColorStop(0, 'rgba(255,240,205,.5)'); coneGrad.addColorStop(1, 'rgba(255,240,205,0)') }
    mc.fillStyle = coneGrad; mc.beginPath(); mc.moveTo(0, 0); mc.arc(0, 0, n * 0.34, -Math.PI / 2 - 0.72, -Math.PI / 2 + 0.72); mc.fill(); arrow(mc, d * 0.95)
    const r = half - 13 * d; mc.font = `700 ${13 * d}px "Segoe UI",sans-serif`; mc.textAlign = 'center'; mc.textBaseline = 'middle'; mc.lineWidth = 4 * d; mc.strokeStyle = '#1c100c'; mc.strokeText(tr('north'), sn * r, -cs * r); mc.fillStyle = C.text; mc.fillText(tr('north'), sn * r, -cs * r)
  }
  // ── Полная карта ──
  const el = document.querySelector('#map'), cv = el.querySelector('canvas'), c = cv.getContext('2d'), view = { x: 0, z: 0, s: 0.2 }
  const BAR = 76, size = () => { const d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(cv.clientWidth * d); cv.height = Math.round(cv.clientHeight * d); return d }, min = () => Math.min(cv.clientWidth / (x1 - x0), (cv.clientHeight - BAR) / (z1 - z0)) * 0.97
  const limit = (still = false) => { view.s = Math.max(min(), Math.min(6, view.s)); const keep = (v, a, b, h0, h1) => (b - a < h0 + h1 ? (a + b + h0 - h1) / 2 : Math.max(a + h0, Math.min(b - h1, v))), X = cv.clientWidth / 2 / view.s, Z = cv.clientHeight / 2 / view.s; if (!still) { view.x = keep(view.x, x0, x1, X, X); view.z = keep(view.z, z0, z1, Z - BAR / view.s, Z) } dirty = true }
  function draw() {
    dirty = false; ensureStreets()
    const d = size(), w = cv.width, h = cv.height, s = view.s * d, ax = view.x - w / 2 / s, az = view.z - h / 2 / s
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#1c1511'; c.fillRect(0, 0, w, h); c.setTransform(s, 0, 0, s, -ax * s, -az * s)
    if (tiers && s < S * 1.15) { c.imageSmoothingQuality = 'high'; c.drawImage(tiers[0], x0, z0, x1 - x0, z1 - z0) } else world(c, s, ax, az, ax + w / s, az + h / s)
    if (jams && !blank()) traffic(view.s)
    const ways = walks().sort((a, b) => a.named - b.named); for (const v of ways) track(c, v, view.s)
    c.setTransform(d, 0, 0, d, 0, 0); const W = w / d, H = h / d, X = (x) => (x - ax) * view.s, Y = (z) => (z - az) * view.s, busy = [[W / 2, 40, W / 2, 32]], fit = (x, y, a, b) => { if (x - a < 4 || x + a > W - 4 || y - b < 4 || y + b > H - 4 || busy.some((q) => Math.abs(q[0] - x) < q[2] + a && Math.abs(q[1] - y) < q[3] + b)) return false; busy.push([x, y, a, b]); return true }
    const text = (t, x, y, col, size, wt = 600) => { c.font = `${wt} ${size}px "Segoe UI","Noto Sans Thai","Leelawadee UI",sans-serif`; c.lineWidth = 3.5; c.lineJoin = 'round'; c.strokeStyle = 'rgba(28,16,12,.88)'; c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y) }; c.textAlign = 'center'; c.textBaseline = 'middle'; spots = []
    for (const v of ways.slice().reverse()) v.at.forEach(([X0, Z0], i) => { const x = X(X0), y = Y(Z0); badge(c, x, y, v, i, 10); busy.push([x, y, 13, 13]); spots.push([x, y, { walk: v.id, i }, 0]) })
    for (const v of ways) if (v.named) v.at.forEach(([X0, Z0], i) => { const n = v.name(i), x = X(X0), y = Y(Z0) + 21; c.font = '650 14px "Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif'; const hw = c.measureText(n).width / 2 + 5; if (fit(x, y, hw, 8)) { text(n, x, y, C.text, 14, 650); spots.push([x, y, { walk: v.id, i }, hw]) } })
    // Светофоры: вблизи все, издали только те, которыми управляют
    if (!blank()) for (const [X0, Z0, sig, mine] of signals()) { const x = X(X0), y = Y(Z0); if ((view.s < 0.45 && !mine) || x < 0 || y < 0 || x > W || y > H) continue; c.beginPath(); c.roundRect(x - 6, y - 11, 12, 22, 4); c.fillStyle = '#1c100c'; c.fill(); c.lineWidth = mine ? 2.5 : 1.2; c.strokeStyle = mine ? '#f0b64a' : 'rgba(255,255,255,.55)'; c.stroke(); HUE.toReversed().forEach((h, i) => { c.beginPath(); c.arc(x, y - 6.4 + i * 6.4, 2.3, 0, 7); c.fillStyle = h; c.fill() }); busy.push([x, y, 8, 13]); spots.push([x, y, { sig }, 0]) }
    const list = places.filter((p) => p.rank >= (view.s > 0.45 ? 1 : 1.5)).sort((a, b) => !!b.top - !!a.top || b.rank - a.rank); for (const p of list) { const x = X(p.x), y = Y(p.z); if (x < 0 || y < 0 || x > W || y > H) continue; const t = nameOf(p), big = p.top ? 15 : 13; c.font = `600 ${big}px "Segoe UI","Leelawadee UI","Noto Sans Thai",sans-serif`; const hw = c.measureText(t).width / 2 + 5; if (busy.some((q) => Math.hypot(q[0] - x, q[1] - y) < 10)) continue; c.beginPath(); c.arc(x, y, p.top ? 5.5 : 4, 0, 7); c.fillStyle = C.temple; c.fill(); c.lineWidth = 1.5; c.strokeStyle = '#1c100c'; c.stroke(); spots.push([x, y, p, 0]); if (fit(x, y + 16, hw, 9)) { text(t, x, y + 16, C.text, big); spots.push([x, y + 16, p, hw]) } }
    if (view.s > 0.3) { const near = new Map(); for (const q of streets) { if (q.g < 3 && view.s < 1.1) break; const x = X(q.x), y = Y(q.z); if (x < 0 || y < 0 || x > W || y > H) continue; const f = q.g === 3 ? 13 : 12; c.font = `500 ${f}px "Segoe UI","Noto Sans Thai","Leelawadee UI",sans-serif`; const nm = street(q.n), l = c.measureText(nm).width, was = near.get(nm) || []; if (l > q.l * view.s * 1.6 || was.some((v) => Math.hypot(v[0] - x, v[1] - y) < 340)) continue; const a = Math.abs(Math.cos(q.t)) * l / 2 + 8, b = Math.abs(Math.sin(q.t)) * l / 2 + 8; if (!fit(x, y, a, b)) continue; was.push([x, y]); near.set(nm, was); c.save(); c.translate(x, y); c.rotate(q.t); text(nm, 0, 0, C.dim, f, 500); c.restore() } }
    if (view.s > 2.2) for (const q of shops) { const x = X(q.x), y = Y(q.z); if (x < 0 || y < 0 || x > W || y > H) continue; c.font = '500 12px "Segoe UI","Noto Sans Thai",sans-serif'; const l = c.measureText(q.en).width / 2 + 4; if (fit(x, y, l, 8)) { text(q.en, x, y, '#ffd9b0', 12, 500); spots.push([x, y, q, l]) } }
    const p = player(); c.translate(X(p.x), Y(p.z)); c.rotate(-p.yaw); c.beginPath(); c.arc(0, 0, 17, 0, 7); c.fillStyle = 'rgba(255,255,255,.2)'; c.fill(); arrow(c, 1.35)
  }
  // ── Скорость на улицах: каждое направление своим цветом, слева от оси ── Мелкие улицы — только вблизи и только там, где медленно: иначе за зелёным не видно города
  let jams = true, seen = null; const HUE = ['#4fb86a', '#f2b632', '#e2402f']
  function traffic(z) {
    const m = flow(); if (!m) return; seen = m.levels; const top = z > 0.45 ? 4 : 3, wide = Math.max(2.4, Math.min(6, 9 * z)), min = (wide * 0.62) / z, P = HUE.map(() => new Path2D())
    for (let i = 0; i < m.lines.length; i++) {
      const [k, side, p] = m.lines[i], v = m.levels[i]; if (k > top || v > 2 || (k > 3 && !v)) continue; const o = side ? Math.max(side, min) : 0, q = P[v], n = p.length
      for (let j = 0; j < n; j += 2) { const a = j ? j - 2 : 0, b = j < n - 2 ? j + 2 : j, dx = p[b] - p[a], dz = p[b + 1] - p[a + 1], l = Math.hypot(dx, dz) || 1, X = p[j] + (dz / l) * o, Z = p[j + 1] - (dx / l) * o; j ? q.lineTo(X, Z) : q.moveTo(X, Z) }
    }
    c.lineCap = c.lineJoin = 'round'; P.forEach((q, i) => { c.lineWidth = (wide + 1.6) / z; c.strokeStyle = 'rgba(28,16,12,.55)'; c.stroke(q); c.lineWidth = wide / z; c.strokeStyle = HUE[i]; c.stroke(q) })
  }
  const jamKey = el.querySelector('#flow'); jamKey.onclick = () => { jams = !jams; jamKey.setAttribute('aria-pressed', jams); dirty = true }
  const loop = () => { if (!open) return; if (jams && !dirty) { const m = flow(); if (m && m.levels !== seen) dirty = true } if (dirty) draw(); requestAnimationFrame(loop) }
  const show = (v) => { if (v === open) return; open = v; el.hidden = !v; if (v) { const p = player(); view.x = p.x; view.z = p.z; view.s = Math.max(min(), p.y > 250 ? min() : 0.55); limit(); cv.focus({ preventScroll: true }); loop() } }
  // Линия под пальцем: ближе десяти точек экрана
  const onLine = (x, z) => { let r = null, d0 = 10 / view.s; for (const w of walks()) for (const l of w.legs) for (let i = 2; i < l.length; i += 2) { const ax = l[i - 2] / 10, az = l[i - 1] / 10, dx = l[i] / 10 - ax, dz = l[i + 1] / 10 - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(ax + dx * k - x, az + dz * k - z); if (d < d0) { d0 = d; r = w } } return r }
  // Показать все точки в части карты, не занятой панелью: отступы слева, сверху, справа, снизу
  const frame = (l, [a, b, e, f]) => { const X = l.map((p) => p[0]), Z = l.map((p) => p[1]), u0 = Math.min(...X), u1 = Math.max(...X), v0 = Math.min(...Z), v1 = Math.max(...Z), W = cv.clientWidth, H = cv.clientHeight; view.s = Math.max(min(), Math.min(2, (W - a - e) / (u1 - u0), (H - b - f) / (v1 - v0))); view.x = (u0 + u1) / 2 - (a - e) / 2 / view.s; view.z = (v0 + v1) / 2 - (b - f) / 2 / view.s; dirty = true }
  const fingers = new Map(); let moved = 0, gap = 0
  cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 1) moved = 0; gap = 0 })
  const zoom = (k, x, y) => { const b = cv.getBoundingClientRect(), dx = x - b.left - b.width / 2, dy = y - b.top - b.height / 2, s = Math.max(min(), Math.min(6, view.s * k)); view.x += dx / view.s - dx / s; view.z += dy / view.s - dy / s; view.s = s; limit() }
  cv.addEventListener('pointermove', (e) => { const f = fingers.get(e.pointerId); if (!f) return; const dx = e.clientX - f[0], dy = e.clientY - f[1]; fingers.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); if (fingers.size === 2) { const [a, b] = [...fingers.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(g / gap, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); gap = g; moved += 9 } else { view.x -= dx / view.s; view.z -= dy / view.s; limit() } })
  cv.addEventListener('pointerup', (e) => { const one = fingers.size === 1; fingers.delete(e.pointerId); gap = 0; if (!one || moved > 6) return; const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, s = spots.filter((q) => !q[3] && Math.hypot(q[0] - x, q[1] - y) < 11).sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0] || spots.find((q) => q[3] && Math.abs(q[0] - x) < q[3] && Math.abs(q[1] - y) < 10), X = view.x + (x - b.width / 2) / view.s, Z = view.z + (y - b.height / 2) / view.s; if (blank()) { const w = s?.[2].walk || onLine(X, Z)?.id; if (w) pick({ walk: w, i: -1 }) } else if (s) pick(s[2]); else go(X, Z) }); cv.addEventListener('pointercancel', (e) => fingers.delete(e.pointerId))
  cv.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY) }, { passive: false }); addEventListener('resize', () => open && limit(true))
  el.addEventListener('keydown', (e) => { const k = { Equal: 1.4, NumpadAdd: 1.4, Minus: 1 / 1.4, NumpadSubtract: 1 / 1.4 }[e.code], a = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.code]; if (k) { view.s *= k; limit() } if (a) { view.x += (a[0] * 90) / view.s; view.z += (a[1] * 90) / view.s; limit(); e.preventDefault() } })
  onLang(() => (dirty = true))
  return { drawMini, show, frame, touch: () => (dirty = true), get open() { return open }, view }
}
