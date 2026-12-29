import * as T from 'three'
// Управление как в шутере: мышь — взгляд, WASD — туда, куда смотришь. Пешком и в полёте одинаково.
const SENS = 0.0021, EYE = 1.7, ease = (k) => k * k * (3 - 2 * k), clamp = T.MathUtils.clamp
export function controls({ cam, canvas, pad, wall, hit, level, box, tourPath, on }) {
  const keys = new Set(), vel = new T.Vector3(), want = new T.Vector3(), fwd = new T.Vector3(), tgt = new T.Vector3(), e = new T.Euler(0, 0, 0, 'YXZ'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const c = { mode: 'fly', yaw: 0, pitch: 0, speed: 1, tour: false, locked: false, paused: false }
  let flight = null, tk = 0, vy = 0, drag = null
  const sync = () => { e.setFromQuaternion(cam.quaternion, 'YXZ'); c.yaw = e.y; c.pitch = clamp(e.x, -1.5, 1.5) }, aim = () => cam.rotation.set(c.pitch, c.yaw, 0, 'YXZ')
  const turn = (dx, dy, k) => { if (flight || c.tour || c.paused) return; c.yaw -= dx * k; c.pitch = clamp(c.pitch - dy * k, -1.5, 1.5) }
  // ── Захват мыши ──
  c.lock = () => { if (c.locked || c.paused || matchMedia('(pointer: coarse)').matches) return; if (!canvas.requestPointerLock) return on.nolock(); canvas.focus({ preventScroll: true }); try { canvas.requestPointerLock()?.catch?.(() => on.nolock()) } catch { on.nolock() } }
  document.addEventListener('pointerlockerror', () => on.nolock())
  c.unlock = () => document.pointerLockElement && document.exitPointerLock()
  document.addEventListener('pointerlockchange', () => { c.locked = document.pointerLockElement === canvas; if (!c.locked) keys.clear(); on.lock(c.locked) })
  document.addEventListener('mousemove', (q) => { if (c.locked && Math.abs(q.movementX) < 400 && Math.abs(q.movementY) < 400) turn(q.movementX, q.movementY, SENS) })
  canvas.addEventListener('pointerdown', (q) => { c.cancel(); if (q.pointerType === 'mouse' && q.button === 0) c.lock(); if (!drag) drag = { id: q.pointerId, x: q.clientX, y: q.clientY } })
  addEventListener('pointermove', (q) => { if (drag?.id !== q.pointerId || c.locked) return; turn(q.clientX - drag.x, q.clientY - drag.y, 0.0042); drag.x = q.clientX; drag.y = q.clientY })
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (q) => { if (drag?.id === q.pointerId) drag = null })
  canvas.addEventListener('wheel', (q) => { q.preventDefault(); if (c.mode !== 'fly' || c.paused) return; c.speed = clamp(c.speed * (q.deltaY < 0 ? 1.2 : 1 / 1.2), 0.2, 6); on.speed(c.speed) }, { passive: false })
  // ── Клавиши ──
  const MOVE = /^(Key[WASDEQC]|Arrow\w+|Space|Shift\w+)$/, typing = () => /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName) || !!document.querySelector('dialog[open]')
  addEventListener('keydown', (q) => { if (typing() || c.paused || q.ctrlKey || q.metaKey || q.altKey) return; if (MOVE.test(q.code)) { if (document.activeElement?.tagName === 'BUTTON' && q.code === 'Space') return; q.preventDefault(); keys.add(q.code); if (!/Shift/.test(q.code)) c.cancel() } else if (q.code === 'KeyF' && !q.repeat) c.setMode(c.mode === 'fly' ? 'walk' : 'fly') })
  addEventListener('keyup', (q) => keys.delete(q.code)); addEventListener('blur', () => { keys.clear(); vel.set(0, 0, 0) })
  // ── Перелёты и облёт ──
  c.cancel = () => { if (flight?.land) return; if (flight) { flight = null; sync() } c.stopTour() }
  c.stopTour = () => { if (!c.tour) return; c.tour = false; sync(); on.tour(false) }
  c.startTour = () => { if (c.mode === 'walk') c.setMode('fly'); flight = null; c.tour = true; tk = 0; on.tour(true) }
  // Дуга перелёта. Если она задевает крышу, летим иначе: вверх, поверху, вниз
  const arc = (f, q) => { const far = Math.hypot(f.p0.x - f.p1.x, f.p0.z - f.p1.z); return f.p0.y + (f.p1.y - f.p0.y) * q + Math.sin(q * Math.PI) * Math.min(260, far * 0.16) }
  const plan = (f) => { const far = Math.hypot(f.p0.x - f.p1.x, f.p0.z - f.p1.z), n = Math.ceil(far / 1.5); let roof = 0, bad = false; for (let i = 0; i <= n; i++) { const q = i / n || 0, o = hit(f.p0.x + (f.p1.x - f.p0.x) * q, f.p0.z + (f.p1.z - f.p0.z) * q, 0); if (!o) continue; roof = Math.max(roof, o.h); if (arc(f, q) < o.h + 1) bad = true } if (bad) { f.top = Math.max(roof + 4, f.p0.y, f.p1.y); f.sec = Math.max(f.sec, 1.4) } return f }
  const fly = (p, t, sec, land) => { const d = cam.getWorldDirection(new T.Vector3()); flight = plan({ p0: cam.position.clone(), t0: cam.position.clone().addScaledVector(d, 60), p1: new T.Vector3(...p), t1: new T.Vector3(...t), k: calm ? 0.999 : 0, sec, land }); vel.set(0, 0, 0) }
  const setM = (m) => { c.mode = m; cam.near = m === 'walk' ? 0.12 : 0.5; cam.updateProjectionMatrix(); vy = 0; on.mode(m) }
  // Точка прибытия внутри здания поднимается над его крышей
  const above = ([x, y, z]) => { for (let i = 0, o; i < 8 && (o = hit(x, z, y - 1.5)); i++) y = o.h + 5; return [x, y, z] }
  // Перелёт над улицей по точкам пути. Профиль высоты считаем заранее: крыши впереди поднимают камеру плавно
  const STEP = 4, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), gazeAt = (p, q) => [Math.atan2(p.x - q.x, p.z - q.z), Math.atan2(q.y - p.y, Math.hypot(q.x - p.x, q.z - p.z))]
  c.ride = (way, p, t) => {
    p = above(p); c.stopTour(); if (c.mode === 'walk') setM('fly'); vel.set(0, 0, 0); const a = cam.position
    // Входим в путь там, где он ближе: после остановки или прогулки в сторону не возвращаемся к его началу
    let from = 0, d0 = 1e9; way.forEach(([x, z], i) => { const d = Math.hypot(x - a.x, z - a.z); if (d < d0) { d0 = d; from = i } }); if (d0 > 400) return c.go(p, t)
    const raw = [[a.x, a.z], ...way.slice(from), [p[0], p[2]]], l = [raw[0]]; let left = STEP
    for (let i = 1; i < raw.length; i++) { const [x0, z0] = raw[i - 1], dx = raw[i][0] - x0, dz = raw[i][1] - z0, q = Math.hypot(dx, dz); for (; left <= q; left += STEP) l.push([x0 + (dx * left) / q, z0 + (dz * left) / q]); left -= q } l.push(raw.at(-1))
    const n = l.length, mean = (f, w) => (i) => { const r = Math.min(w, i, n - 1 - i); let s = 0; for (let j = i - r; j <= i + r; j++) s += f(j); return s / (2 * r + 1) }
    const sx = mean((i) => l[i][0], 6), sz = mean((i) => l[i][1], 6), P = l.map((_, i) => new T.Vector3(sx(i), 0, sz(i))), high = n * STEP > 900 ? 45 : 24, side = Math.min(n / 2, 20)
    const need = P.map((v, i) => { const o = hit(v.x, v.z, 0), k = ease(Math.min(1, i / side)), m = ease(Math.min(1, (n - 1 - i) / side)), y = i < n / 2 ? a.y + (Math.max(high, a.y * 0.25) - a.y) * k : p[1] + (high - p[1]) * m; return o ? Math.max(y, o.h + 4) : y })
    const top = need.map((_, i) => { const r = Math.min(7, i, n - 1 - i); let m = need[i]; for (let j = i - r; j <= i + r; j++) m = Math.max(m, need[j]); return m }), sy = mean((i) => top[i], 7); P.forEach((v, i) => (v.y = sy(i))); P[0].copy(a); P[n - 1].set(...p)
    const e0 = new T.Euler().setFromQuaternion(cam.quaternion, 'YXZ'), q = P[n - 1]
    flight = { ride: P, yaw: e0.y, pitch: e0.x, wy: 0, wx: 0, over: 0, gaze1: gazeAt(q, new T.Vector3(...t)), k: calm ? 1 : 0, sec: clamp((n * STEP) / 45, 5, 38) }
  }
  // Разгон и торможение по пятой части времени, между ними ровный ход
  const glide = (k) => (k < 0.2 ? (k * k) / 0.32 : k > 0.8 ? 1 - ((1 - k) * (1 - k)) / 0.32 : (k - 0.1) / 0.8), along = (P, s, out) => { const i = clamp(Math.floor(s), 0, P.length - 2); return out.lerpVectors(P[i], P[i + 1], clamp(s - i, 0, 1)) }
  c.go = (p, t, sec = 2.4) => { p = above(p); c.stopTour(); if (c.mode === 'walk') setM('fly'); fly(p, t, sec, false) }
  const free = (x, z, y) => { x = clamp(x, box[0] + 2, box[2] - 2); z = clamp(z, box[1] + 2, box[3] - 2); if (ok(x, z, y)) return [x, z]; for (let q = 1; q < 90; q += 1.5) for (let a = 0; a < 16; a++) { const X = x + Math.cos(a / 2.546) * q, Z = z + Math.sin(a / 2.546) * q; if (ok(X, Z, y)) return [X, Z] } return [x, z] }
  // Приземлиться в точке и идти пешком, сохранив направление взгляда
  // y — с какой высоты смотреть на место: с карты сверху, иначе от камеры
  c.land = (x, z, sec, y = cam.position.y) => { c.stopTour(); flight = null; const [X, Z] = free(x, z, y), sx = -Math.sin(c.yaw), sz = -Math.cos(c.yaw), far = Math.hypot(X - cam.position.x, Z - cam.position.z, cam.position.y); setM('walk'); const Y = level.floor(X, Z, y) + EYE; fly([X, Y, Z], [X + sx * 60, Y, Z + sz * 60], sec ?? clamp(0.35 + far / 260, 0.4, 2), true) }
  c.setMode = (m) => { if (m === c.mode && !flight) return; if (c.tour) c.stopTour(); if (flight) { flight = null; sync() } if (m === 'walk') c.land(cam.position.x, cam.position.z); else { setM('fly'); vel.y = 14 } }
  // Встать точно туда, куда ведёт ссылка: место, взгляд, пешком или в полёте
  c.put = ([x, y, z], yaw, pitch, mode) => { c.stopTour(); flight = null; vel.set(0, 0, 0); if (mode === 'walk') { [x, z] = free(x, z, y - EYE); y = level.floor(x, z, y) + EYE } else { x = clamp(x, box[0] + 2, box[2] - 2); z = clamp(z, box[1] + 2, box[3] - 2); [x, y, z] = above([x, clamp(y, -6, 2500), z]) } cam.position.set(x, y, z); c.yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw)); c.pitch = clamp(pitch, -1.5, 1.5); aim(); setM(mode) }
  c.look = (p, t) => { c.stopTour(); flight = null; vel.set(0, 0, 0); if (c.mode === 'walk') setM('fly'); cam.position.set(...p); cam.lookAt(...t); sync() }
  // ── Движение ──
  const RING = [...Array(8)].map((_, i) => [Math.cos((i * Math.PI) / 4) * 0.34, Math.sin((i * Math.PI) / 4) * 0.34]), ok = (x, z, y) => !wall(x, z, y) && !RING.some(([i, j]) => wall(x + i, z + j, y))
  // Шаг пешком: стенки тоннеля и выемки, насыпь съезда и перила мостов не пропускают. Кто уже стоит вплотную, может отойти
  const firm = (x, z, y, f0) => level.pass(x, z, y) && level.floor(x, z, y) >= f0 - 0.9, step = (x, z, X, Z) => { const y = cam.position.y - EYE; if (!ok(X, Z, y)) return false; const f = level.floor(x, z, y), f0 = y < f + 1 ? f : -99, all = (a, b) => RING.every(([i, j]) => firm(a + i, b + j, y, f0)); return all(X, Z) || (!all(x, z) && firm(X, Z, y, f0)) }
  const shut = (p, x, z) => solid(x, p.y, z) || (!level.pass(x, z, p.y - 1.3) && level.pass(p.x, p.z, p.y - 1.3))
  const solid = (x, y, z) => hit(x, z, y - 0.7, 1.1)
  // Shift: чем дольше держишь на ходу, тем быстрее, отпустил — сразу обычная скорость
  const TOP = 1200, RUN = 25; let held = 0
  c.move = (dt) => {
    const p = cam.position
    if (c.tour) { const n = tourPath.length; tk += dt; let i = 0, a = tk; while (a > tourPath[i % n][2]) a -= tourPath[i++ % n][2]; const P = (j) => tourPath[(j + n * 9) % n], k = a / P(i)[2], cr = (w) => new T.CatmullRomCurve3([P(i - 1)[w], P(i)[w], P(i + 1)[w], P(i + 2)[w]].map((v) => new T.Vector3(...v)), false, 'centripetal').getPoint((1 + ease(k)) / 3); p.copy(cr(0)); const o = hit(p.x, p.z, p.y - 6); if (o) p.y = o.h + 6; cam.lookAt(cr(1)); return }
    if (flight?.ride) {
      const f = flight, P = f.ride, n = P.length - 1; f.k = Math.min(1, f.k + dt / f.sec); const s = glide(f.k) * n; along(P, s, p); along(P, Math.min(n, s + 14), tgt); tgt.y = Math.min(tgt.y, p.y) - 7
      // Взгляд догоняет цель с ограниченной скоростью: впереди — улица, в последние секунды — само место
      const g = (1 - f.k) * f.sec < 3 ? f.gaze1 : gazeAt(p, tgt), follow = (d, w, top) => w + (clamp(d * 2.6, -top, top) - w) * (1 - Math.exp(-dt * 7)), dy = wrap(g[0] - f.yaw), dx = g[1] - f.pitch
      f.wy = follow(dy, f.wy, 1.25); f.wx = follow(dx, f.wx, 0.8); f.yaw += f.wy * dt; f.pitch = clamp(f.pitch + f.wx * dt, -1.5, 1.5); if (f.k >= 1) f.over += dt
      const done = f.k >= 1 && (calm || f.over > 5 || (Math.abs(dy) < 0.006 && Math.abs(dx) < 0.006)); if (calm) [f.yaw, f.pitch] = f.gaze1
      cam.rotation.set(f.pitch, f.yaw, 0, 'YXZ'); if (done) { flight = null; sync() } return
    }
    if (flight) { const f = flight; f.k = Math.min(1, f.k + dt / f.sec); const q = f.top ? ease(clamp((f.k - 0.28) / 0.44, 0, 1)) : ease(f.k); p.lerpVectors(f.p0, f.p1, q); p.y = !f.top ? arc(f, q) : f.k < 0.5 ? f.p0.y + (f.top - f.p0.y) * ease(Math.min(1, f.k / 0.28)) : f.top + (f.p1.y - f.top) * ease(clamp((f.k - 0.72) / 0.28, 0, 1)); tgt.lerpVectors(f.t0, f.t1, q); if (tgt.distanceToSquared(p) > 4) cam.lookAt(tgt); if (f.k >= 1) { flight = null; sync() } return }
    aim(); const has = (...k) => (k.some((v) => keys.has(v)) ? 1 : 0), f = has('KeyW', 'ArrowUp') - has('KeyS', 'ArrowDown') - pad.y, s = has('KeyD', 'ArrowRight') - has('KeyA', 'ArrowLeft') + pad.x, fast = has('ShiftLeft', 'ShiftRight') || Math.hypot(pad.x, pad.y) > 1.25, sy = Math.sin(c.yaw), cy = Math.cos(c.yaw), len = Math.max(1, Math.hypot(f, s))
    const lift = has('Space', 'KeyE') - has('KeyC', 'KeyQ'); held = fast && (f || s || (lift && c.mode === 'fly')) ? held + dt : 0; const gain = Math.exp(Math.min(held, 12) * 0.55)
    if (c.mode === 'walk') {
      want.set((-sy * f + cy * s) / len, 0, (-cy * f - sy * s) / len).multiplyScalar(fast ? Math.min(RUN, 9 * Math.exp(held * 0.18)) : 4); vel.x += (want.x - vel.x) * (1 - Math.exp(-dt * 14)); vel.z += (want.z - vel.z) * (1 - Math.exp(-dt * 14))
      if (!ok(p.x, p.z, p.y - EYE)) { const [X, Z] = free(p.x, p.z, p.y - EYE); p.x = X; p.z = Z }
      // Мелкими шагами: на бегу не проскочить тонкую стену
      const n = Math.max(1, Math.ceil((Math.hypot(vel.x, vel.z) * dt) / 0.2)); for (let i = 0; i < n; i++) { const dx = (vel.x * dt) / n, dz = (vel.z * dt) / n; if (step(p.x, p.z, p.x + dx, p.z)) p.x += dx; else vel.x = 0; if (step(p.x, p.z, p.x, p.z + dz)) p.z += dz; else vel.z = 0 }
      p.x = clamp(p.x, box[0], box[2]); p.z = clamp(p.z, box[1], box[3]); const g = level.floor(p.x, p.z, p.y - EYE) + EYE, on_ = p.y <= g + 0.02; if (keys.has('Space') && on_) vy = 4.6; vy -= 13 * dt; p.y += vy * dt
      // Вверх по лестнице и съезду поднимаемся плавно, вниз не подпрыгиваем
      if (p.y < g) { p.y += (g - p.y) * Math.min(1, dt * 16); if (g - p.y < 0.01 || g - p.y > 0.8) p.y = g; vy = 0 } else if (on_ === false && vy <= 0 && p.y - g < 0.45) { p.y += (g - p.y) * Math.min(1, dt * 16); vy = 0 } const top = level.roof(p.x, p.z, p.y - EYE); if (p.y > top - 0.25) { p.y = Math.max(g, top - 0.25); vy = Math.min(vy, 0) } return
    }
    const v0 = clamp(p.y * 0.55, 13, 190) * c.speed, v = fast ? Math.min(Math.max(TOP, v0 * 3), v0 * 3 * gain) : v0; fwd.set(-sy * Math.cos(c.pitch), Math.sin(c.pitch), -cy * Math.cos(c.pitch))
    want.copy(fwd).multiplyScalar(f).add(tgt.set(cy * s, lift, -sy * s)); if (want.lengthSq() > 1) want.normalize(); want.multiplyScalar(v); vel.lerp(want, 1 - Math.exp(-dt * 7)); if (vel.lengthSq() < 1e-4) vel.set(0, 0, 0)
    const o = solid(p.x, p.y, p.z); if (o) p.y = o.h + 1.2
    // Стены моделей бывают тоньше тридцати сантиметров: у земли идём мелкими шагами, выше всех крыш — крупными
    const y0 = p.y, n = Math.max(1, Math.ceil((vel.length() * dt) / (Math.min(y0, y0 + vel.y * dt) > 115 ? 1.5 : 0.1))); for (let i = 0; i < n; i++) { const k = dt / n; if (!shut(p, p.x + vel.x * k, p.z)) p.x += vel.x * k; else vel.x = 0; if (!shut(p, p.x, p.z + vel.z * k)) p.z += vel.z * k; else vel.z = 0; if (!solid(p.x, p.y + vel.y * k, p.z)) p.y += vel.y * k; else vel.y = 0 }
    p.x = clamp(p.x, box[0] - 500, box[2] + 500); p.z = clamp(p.z, box[1] - 500, box[3] + 500); // Пол и потолок ищем от высоты до шага: на скорости не проскочить сквозь улицу в тоннель
    const g = level.floor(p.x, p.z, Math.max(y0, p.y) - 1.3) + 1.3, top = level.roof(p.x, p.z, Math.min(y0, p.y) - 1.3); p.y = clamp(p.y, g, 2200); if (p.y > top - 0.4 && p.y - vel.y * dt < top) { p.y = Math.max(g, top - 0.4); vel.y = Math.min(0, vel.y) }
  }
  return Object.assign(c, { free, ok, busy: () => !!flight })
}
