// Высокие вывески у дороги: 7-Eleven, заправки, рекламные щиты. Места взяты с карты, а есть ли там высокая вывеска — с уличных снимков (tools/street.mjs):
// у 7-Eleven ставим только увиденные, у заправок пропускаем лишь те, где её точно нет. Размеры, точная точка и рисунок — наши
import * as T from 'three'
import { lod, mat4, merge, painted, brick, patch, inside } from './util.js'
import { pairs } from './city.js'
export const SEVEN = 0, FUEL = ['', 'ปั๊มน้ำมัน', 'ptt', 'บางจาก', 'Shell', 'Caltex', 'Esso', 'PT', 'susco'], BOARD = 20 // вид: 0 — магазин, 1…8 — заправка, 20 — щит вдоль дороги, 21 — щит на столбе
const INK = ['', '#c8402c', '#1c4fa0', '#2e9a4a', '#f2c21a', '#1f7f8c', '#1d3f94', '#2f8f3c', '#d8322a']
const SIZE = (k) => (k === SEVEN ? { r: 0.8, w: 1.5, h: 1.6, y: 5.6 } : k < BOARD ? { r: 1.2, w: 2.2, h: 4.4, y: 4.1 } : { r: 0.6, w: 12, h: 5, y: 9.5 })
// list: [вид, x, z, куда смотрит магазин или длинная сторона щита]. blocked — дом или участок модели, street(x, z, запас) — полотно. Работает и без страницы, в tools/totems.mjs
export function placeTotems(list, blocked, street, taken = () => false) {
  const out = [], skipped = [], CIRC = [...Array(12)].map((_, i) => [Math.cos((i * Math.PI) / 6), Math.sin((i * Math.PI) / 6)])
  const free = (x, z, r) => !blocked(x, z) && !street(x, z, r + 0.3) && !taken(x, z, r) && CIRC.every(([a, b]) => !blocked(x + a * r, z + b * r)) && !out.some((q) => Math.hypot(q.x - x, q.z - z) < r + q.r + 1.5)
  // Ближайшая дорога от точки: направление на неё
  const road = (x, z, far) => { for (let d = 0.5; d < far; d += 0.5) for (const [a, b] of CIRC) if (street(x + a * d, z + b * d, 0)) return [a, b, d]; return null }
  for (const [k, x, z, yaw, seen = 0, eave = 9] of list) {
    if (seen < 0 || (k === SEVEN && !seen)) continue
    const s = SIZE(k), put = (px, pz, turn, more) => out.push({ k, x: px, z: pz, yaw: turn, ...s, ...more })
    if (k >= BOARD) {
      let best = null; for (let d = 0; d < 12 && !best; d += 0.5) for (const [a, b] of CIRC) { const p = [x + a * d, z + b * d]; if (free(...p, s.r) && (k === BOARD || !street(...p, 6.6))) { best = p; break } }
      if (!best) { skipped.push([k, x, z]); continue }
      // Щит на столбе повёрнут поперёк дороги, к едущим; щит вдоль дороги — как нарисован на карте
      const to = road(...best, 40) || [0, 1]; put(...best, k === BOARD ? yaw : Math.atan2(-to[1], to[0])); continue
    }
    let best = null, arm = false
    if (k === SEVEN) {
      // От стены вперёд, к улице: столб у самого края, если до полотна не меньше 4 м
      const n = [Math.sin(yaw), Math.cos(yaw)]; let far = 0; for (let d = 1; d < 30 && !far; d += 0.5) if (street(x + n[0] * d, z + n[1] * d, 0)) far = d
      if (far >= 4) for (let d = far - 0.5; d >= 2.5 && !best; d -= 0.5) for (const t of [3.5, -3.5, 5, -5, 2, -2, 6.5, -6.5, 0]) { const p = [x + n[0] * d + n[1] * t, z + n[1] * d - n[0] * t]; if (free(...p, s.r)) { best = p; break } }
      // У тротуара места нет — вывеска на кронштейне от стены, поперёк улицы
      // Стойка кронштейна прижата к стене и крепится ниже свеса крыши, поэтому подходит и одноэтажному дому
      const at = (t, d) => [x + n[0] * d + n[1] * t, z + n[1] * d - n[0] * t], open = (t) => [0.25, 0.7, 1.05, 1.85].every((d) => !blocked(...at(t, d)))
      if (!best && eave >= 3.2) for (const t of [1.9, -1.9, 2.6, -2.6, 1.2, -1.2, 0.6, -0.6, 0]) { const p = at(t, 1.05); if (blocked(...at(t, -0.25)) && open(t) && !taken(...p, 0.3) && !out.some((q) => Math.hypot(q.x - p[0], q.z - p[1]) < 2)) { best = p; arm = true; break } }
    } else for (let d = 6, bd = 1e9; d < 46 && d < bd; d += 1) for (let i = 0; i < 36; i++) { const a = (i * Math.PI) / 18, p = [x + Math.cos(a) * d, z + Math.sin(a) * d]; if (street(...p, 5) && free(...p, s.r)) { const v = d + (street(...p, 2.5) ? 0 : 3); if (v < bd) (bd = v), (best = p) } }
    if (!best) { skipped.push([k, x, z]); continue }
    if (arm) { put(...best, yaw + Math.PI / 2, { arm: true, y: 6 }); continue }
    const to = road(...best, 14) || [0, 1]; put(...best, Math.atan2(-to[1], to[0]))
  }
  return { list: out, skipped }
}
// Что уже занято: деревья, светофоры, парковки, площадки и навесы
export function taken(city, poles) {
  const S = 20, m = new Map(), key = (x, z) => Math.floor(x / S) + ':' + Math.floor(z / S), add = (x, z, r) => { const k = key(x, z); (m.get(k) || m.set(k, []).get(k)).push([x, z, r]) }
  for (let i = 0; i < city.trees.length; i += 3) add(city.trees[i] / 10, city.trees[i + 1] / 10, 0.8); for (const p of poles) add(p.x, p.z, 1)
  const lots = city.lots.map((l) => { const p = pairs(l[1]), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]); return [p, Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)] })
  return (x, z, r) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of m.get(key(x + i * S, z + j * S)) || []) if (Math.hypot(q[0] - x, q[1] - z) < r + q[2]) return true; return lots.some((l) => x > l[1] && x < l[2] && z > l[3] && z < l[4] && inside(x, z, l[0])) }
}
// Рисунки всех вывесок на одной картинке
const TILE = { [SEVEN]: [0, 0, 256, 272], [BOARD]: [0, 512, 614, 256], [BOARD + 1]: [0, 768, 614, 256] }; for (let i = 1; i < 9; i++) TILE[i] = i < 6 ? [256 + (i - 1) * 150, 0, 150, 300] : [620 + (i - 6) * 130, 512, 130, 260]
function sheet() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const g = cv.getContext('2d'); g.fillStyle = '#e8e8e4'; g.fillRect(0, 0, 1024, 1024); const font = '"Leelawadee UI","Noto Sans Thai",Arial,sans-serif'
  const text = (s, x, y, size, max, c) => { g.fillStyle = c; g.font = `700 ${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(s).width; g.save(); g.translate(x, y); if (w > max) g.scale(max / w, max / w); g.fillText(s, 0, 0); g.restore() }, box = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h) }
  { const [x, y, w, h] = TILE[SEVEN]; box(x, y, w, h, '#ffffff'); box(x, y, w, 30, '#f08a24'); box(x, y + h - 60, w, 30, '#0f8a4c'); box(x, y + h - 30, w, 30, '#d8322a'); text('7', x + w / 2, y + 112, 190, w, '#d8322a'); text('ELEVEN', x + w / 2, y + 182, 46, w - 30, '#0f8a4c') }
  for (let i = 1; i < 9; i++) { const [x, y, w, h] = TILE[i]; box(x, y, w, h, '#f4f4f0'); box(x, y, w, h * 0.34, INK[i]); text(FUEL[i], x + w / 2, y + h * 0.17, w * 0.34, w - 16, i === 4 ? '#c8281e' : '#ffffff'); ['ดีเซล', '95', '91', 'E20'].forEach((s, j) => { const t = y + h * (0.4 + j * 0.145); box(x + 8, t, w - 16, h * 0.115, ['#20242a', '#d08a1c', '#2e8a4a', '#2c6cb0'][j]); text(s, x + w / 2, t + h * 0.06, h * 0.085, w - 30, '#ffffff') }) }
  { const [x, y, w, h] = TILE[BOARD]; box(x, y, w, h, '#f6e7c1'); box(x, y + h - 54, w, 54, '#b3261e'); text('พื้นที่โฆษณาให้เช่า', x + w / 2, y + 92, 76, w - 50, '#b3261e'); text('AD SPACE FOR RENT', x + w / 2, y + 163, 38, w - 60, '#3a2415') }
  { const [x, y, w, h] = TILE[BOARD + 1]; const s = g.createLinearGradient(0, y, 0, y + h); s.addColorStop(0, '#f7b267'); s.addColorStop(1, '#c8553d'); g.fillStyle = s; g.fillRect(x, y, w, h); g.fillStyle = '#3d2c4a'; g.beginPath(); g.moveTo(x, y + h); [[0, 170], [90, 130], [190, 150], [300, 84], [400, 128], [500, 104], [w, 160]].forEach(([a, b]) => g.lineTo(x + a, y + b)); g.lineTo(x + w, y + h); g.fill(); text('เชียงใหม่', x + w / 2, y + 58, 74, w - 60, '#fff8e8'); text('CHIANG MAI', x + w / 2, y + 206, 50, w - 80, '#ffe2ad') }
  const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t
}
export function totems(scene, list, blocked, street, taken) {
  const { list: all, skipped } = placeTotems(list, blocked, street, taken), m = painted('totem', { paint: true, roughness: 0.7 }), kinds = { seven: [], arm: [], fuel: [], board: [] }
  for (const q of all) (q.arm ? kinds.arm : q.k === SEVEN ? kinds.seven : q.k < BOARD ? kinds.fuel : kinds.board).push([mat4(q.x, 0, q.z, q.yaw)])
  const sh = { shadow: 1 }, steel = 0x8a9094
  lod(scene, 'totem7', m, kinds.seven, [[700, merge([brick(0, 3.2, 0, 0.2, 6.4, 0.2, steel), brick(0, 5.6, 0, 1.6, 1.7, 0.26, 0xe8e8e4), brick(0, 0.15, 0, 0.7, 0.3, 0.7, 0xb4b0a6)])]], sh)
  lod(scene, 'totemarm', m, kinds.arm, [[700, merge([brick(0, 6, 0, 1.6, 1.7, 0.26, 0xe8e8e4), brick(0.93, 4.85, 0, 0.12, 4.2, 0.12, steel), brick(0.86, 6.5, 0, 0.16, 0.1, 0.1, steel), brick(0.86, 5.5, 0, 0.16, 0.1, 0.1, steel), brick(1.05, 2.82, 0, 0.24, 0.14, 0.14, steel), brick(1.05, 3.05, 0, 0.24, 0.14, 0.14, steel)])]], sh)
  lod(scene, 'totemfuel', m, kinds.fuel, [[900, merge([brick(0, 4.1, 0, 2.3, 4.5, 0.36, 0xe0e0dc), brick(-0.8, 0.95, 0, 0.22, 1.9, 0.22, steel), brick(0.8, 0.95, 0, 0.22, 1.9, 0.22, steel), brick(0, 0.12, 0, 2.6, 0.24, 0.9, 0xb4b0a6)])]], sh)
  lod(scene, 'billboard', m, kinds.board, [[1600, merge([brick(0, 3.45, 0, 0.8, 6.9, 0.8, steel), brick(0, 9.5, 0, 12.3, 5.3, 0.5, 0x6f767a), brick(0, 6.7, 0, 12.3, 0.12, 1.8, 0x5a6064), brick(0, 0.2, 0, 2, 0.4, 2, 0xa9a59b)])]], sh)
  // Лицо и оборот — одна сетка на все вывески
  const n = all.length * 2, plane = new T.PlaneGeometry(1, 1), part = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); const far = new T.InstancedBufferAttribute(new Float32Array(n), 1); plane.setAttribute('part', part); plane.setAttribute('far', far)
  const face = new T.InstancedMesh(plane, patch(new T.MeshStandardMaterial({ map: sheet(), roughness: 0.6 }), 'totems', { vert: 'attribute vec4 part;attribute float far;\n', vertex: { begin_vertex: '#include <begin_vertex>\n transformed*=step(distance(instanceMatrix[3].xyz,cameraPosition),far);', // лицо пропадает вместе со стойкой
    uv_vertex: '#include <uv_vertex>\n vMapUv=part.xy+uv*part.zw;' }, fragment: { emissivemap_fragment: ' totalEmissiveRadiance+=diffuseColor.rgb*night*.8;' } }), n)
  all.forEach((q, i) => { const off = q.k === SEVEN ? 0.14 : q.k < BOARD ? 0.19 : 0.26; for (const e of [0, 1]) { const yaw = q.yaw + e * Math.PI, [x, y, w, h] = TILE[q.k >= BOARD ? BOARD + e : q.k], j = i * 2 + e; face.setMatrixAt(j, mat4(q.x + Math.sin(yaw) * off, q.y, q.z + Math.cos(yaw) * off, yaw, q.w, q.h, 1)); part.setXYZW(j, (x + 3) / 1024, 1 - (y + h - 3) / 1024, (w - 6) / 1024, (h - 6) / 1024); far.setX(j, q.k === SEVEN ? 700 : q.k < BOARD ? 900 : 1600) } })
  face.name = 'totems'; face.computeBoundingSphere(); scene.add(face)
  return { all, skipped, count: all.length }
}
