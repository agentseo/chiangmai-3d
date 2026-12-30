// Отражения во рву и реке: сцену второй раз рисуем из-под воды в картинку меньшего размера, вода берёт её в свой шейдер.
// Приём из прежнего проекта автора (city.js, canal). Работает только рядом с водой; у рва и реки уровни разные, берём тот, что ближе
import * as T from 'three'
import { pairs } from './city.js'
export const M = { mir: { value: null }, mvp: { value: new T.Matrix4() }, mirOn: { value: 0 }, mirY: { value: 0 } }
// Берег дальше NEAR метров или камера выше TOP — отражение плавно гаснет и остаётся обычный блеск неба
const NEAR = 170, TOP = 70, SIZE = 0.45
// Вода клетками 24×24 м: берега шагом 6 м, а середину широкой реки закрашиваем построчно. Клетка плоская, поэтому «вода в кадре» — это правда вода
const CELL = 24
export function shores(water) {
  const cells = new Map(), add = (x, z, y) => { const i = Math.floor(x / CELL), j = Math.floor(z / CELL); cells.set(i + ':' + j + ':' + y, [(i + 0.5) * CELL, (j + 0.5) * CELL, y]) }
  for (const w of water) if (w[0] !== 1) {
    const rings = w.slice(1).map(pairs), y = w[0] === 3 ? -3.2 : -1.25; let lo = 1e9, hi = -1e9
    for (const r of rings) for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6)); lo = Math.min(lo, a[1]); hi = Math.max(hi, a[1]); for (let k = 0; k < n; k++) add(a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n, y) }
    for (let z = lo + 6; z < hi; z += 12) { const cut = []; for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z) cut.push(((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]); cut.sort((p, q) => p - q); for (let i = 0; i + 1 < cut.length; i += 2) for (let x = cut[i]; x < cut[i + 1]; x += 12) add(x, z, y) }
  }
  return new Float32Array([...cells.values()].flat())
}
// samples как у основной картинки (post.js): при другом числе драйвер заново собирает все шейдеры, и первый взгляд на воду вешает город на 1,7 с
export function mirror(scene, water, hide) {
  const P = shores(water), tgt = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: true, samples: 4 }), eye = new T.PerspectiveCamera(), v = new T.Vector3(), up = new T.Vector3(), plane = new T.Plane(), c4 = new T.Vector4(), q = new T.Vector4(), last = new T.Vector3(1e9, 0, 0); const fr = new T.Frustum(), m4 = new T.Matrix4(), tile = new T.Box3(), half = CELL / 2; let d0 = 1e9, y0 = -1.25, close = [], odd = false; const dir = new T.Vector3(), was = new T.Vector3()
  eye.matrixAutoUpdate = true; M.mir.value = tgt.texture
  const s = {
    on: true, drawn: 0, get near() { return d0 }, get shown() { return M.mirOn.value }, get aspect() { return eye.aspect },
    draw(r, cam, fresh = false) {
      const p = cam.position
      if (last.distanceTo(p) > 4) { last.copy(p); d0 = 1e9; for (let i = 0; i < P.length; i += 3) { const d = Math.hypot(Math.max(0, Math.abs(P[i] - p.x) - half), Math.max(0, Math.abs(P[i + 1] - p.z) - half)); if (d < d0) (d0 = d), (y0 = P[i + 2]) } close = []; if (d0 < NEAR) for (let i = 0; i < P.length; i += 3) if (P[i + 2] === y0 && Math.hypot(P[i] - p.x, P[i + 1] - p.z) < 440) close.push(P[i], P[i + 1]) }
      const k = s.on ? (1 - T.MathUtils.smoothstep(d0, NEAR * 0.6, NEAR)) * (1 - T.MathUtils.smoothstep(p.y, TOP * 0.6, TOP)) : 0
      M.mirOn.value = 0; if (!k || p.y <= y0 + 0.3) return false
      // Воды в кадре нет — второй раз сцену не рисуем
      fr.setFromProjectionMatrix(m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let seen = false
      for (let i = 0; i < close.length && !seen; i += 2) { tile.min.set(close[i] - half, y0 - 0.1, close[i + 1] - half); tile.max.set(close[i] + half, y0 + 0.1, close[i + 1] + half); seen = fr.intersectsBox(tile) }
      if (!seen) return false
      // Через кадр: картинка привязана к воде своей матрицей, поэтому при плавном движении разницы не видно. На резком повороте рисуем каждый кадр
      const b = r.getDrawingBufferSize(v), w = Math.max(1, Math.round(b.x * SIZE)), h = Math.max(1, Math.round(b.y * SIZE)), same = tgt.width === w && tgt.height === h && eye.aspect === cam.aspect && eye.fov === cam.fov
      odd = !odd; cam.getWorldDirection(v); if (odd && !fresh && same && s.drawn && s.at === y0 && dir.dot(v) > 0.9995 && was.distanceTo(p) < 1.5) { M.mirOn.value = k; return true } dir.copy(v); was.copy(p); s.at = y0
      if (tgt.width !== w || tgt.height !== h) tgt.setSize(w, h)
      M.mirY.value = y0
      cam.getWorldDirection(v); up.set(0, 1, 0).applyQuaternion(cam.quaternion); eye.position.set(p.x, 2 * y0 - p.y, p.z); eye.up.set(up.x, -up.y, up.z)
      eye.lookAt(p.x + v.x, 2 * y0 - p.y - v.y, p.z + v.z); eye.near = cam.near; eye.far = 3000; eye.fov = cam.fov; eye.aspect = cam.aspect; eye.updateProjectionMatrix(); eye.updateMatrixWorld()
      // Всё, что ниже воды, срезаем наклонной ближней плоскостью (Lengyel): иначе в отражение попадёт дно и низ набережной
      plane.set(up.set(0, 1, 0), -(y0 + 0.02)).applyMatrix4(eye.matrixWorldInverse); c4.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const e = eye.projectionMatrix.elements
      q.set((Math.sign(c4.x) + e[8]) / e[0], (Math.sign(c4.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); const den = c4.dot(q); if (!(den > 1e-4)) { s.at = null; return false } c4.multiplyScalar(2 / den); e[2] = c4.x; e[6] = c4.y; e[10] = c4.z + 1; e[14] = c4.w; eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
      M.mvp.value.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse)
      const off = hide().filter((m) => m && m.visible); for (const m of off) m.visible = false
      const old = r.getRenderTarget(); r.setRenderTarget(tgt); r.clear(); r.render(scene, eye); r.setRenderTarget(old); M.mirOn.value = k; for (const m of off) m.visible = true; s.drawn++; return true
    },
  }
  return s
}
