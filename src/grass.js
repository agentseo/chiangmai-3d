// Трава и бурьян вблизи: пучки стоят только вокруг камеры и только там, где земля свободна (web/land.bin, tools/empty.mjs).
import * as T from 'three'
import { patch, writeMat4, dice, pi } from './util.js'
const R = 46, STEP = 9, CAP = 7000
// Пучок: восемь изогнутых травинок, каждая из двух сужающихся кусков
function tuft() {
  const p = [], n = [], c = [], id = [], r = dice(5)
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * pi * 2 + r(), d = 0.05 + r() * 0.16, h = 0.6 + r() * 0.4, w = 0.028 + r() * 0.02, lean = 0.12 + r() * 0.26, x = Math.cos(a), z = Math.sin(a), o = p.length / 3
    for (const [t, k] of [[0, 1], [0.55, 0.75], [1, 0]]) for (const e of k ? [-1, 1] : [0]) { p.push(x * (d + lean * t * t) - z * w * k * e, h * t, z * (d + lean * t * t) + x * w * k * e); n.push(x * 0.3, 0.9, z * 0.3); c.push(...Array(3).fill(0.5 + 0.6 * t)) }
    id.push(o, o + 1, o + 3, o, o + 3, o + 2, o + 2, o + 3, o + 4)
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(id); return g
}
export function grass(scene, taken) {
  const mat = patch(new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 1 }), 'tuft', { vertex: { begin_vertex: '#include <begin_vertex>\n {float ph=instanceMatrix[3].x*.7+instanceMatrix[3].z*.9;transformed.x+=sin(time*1.7+ph)*.07*position.y*position.y;transformed.z+=cos(time*1.3+ph)*.05*position.y*position.y;}' }, fragment: { normal_fragment_begin: 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;' } })
  const mesh = new T.InstancedMesh(tuft(), mat, CAP); mesh.count = 0; mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.name = 'tuft'; mesh.setColorAt(0, new T.Color(1, 1, 1)); mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); mesh.instanceColor.setUsage(T.DynamicDrawUsage); scene.add(mesh)
  let grid = null, W = 0, H = 0, x0 = 0, z0 = 0, cx = 1e9, cz = 1e9; const c = new T.Color()
  const ready = fetch('land.bin').then((r) => (r.ok ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : Promise.reject(Error(r.status)))).then((b) => { const v = new DataView(b); W = v.getInt32(0, true); H = v.getInt32(4, true); x0 = v.getInt32(8, true) / 10; z0 = v.getInt32(12, true) / 10; grid = new Uint8Array(b, 16) }).catch((e) => console.warn('трава не загрузилась:', e.message))
  const at = (x, z) => { const i = Math.floor((x - x0) / 4), j = Math.floor((z - z0) / 4); return i < 0 || j < 0 || i >= W || j >= H ? 0 : grid[j * W + i] }
  return { mesh, ready, at: (x, z) => (grid ? at(x, z) : 0), get count() { return mesh.count }, update(eye) {
    if (!grid) return
    if (eye.y > 32) { mesh.visible = false; cx = 1e9; return }
    mesh.visible = true; if (Math.hypot(eye.x - cx, eye.z - cz) < STEP) return
    cx = eye.x; cz = eye.z; let n = 0; const A = mesh.instanceMatrix.array, i0 = Math.floor((cx - R - x0) / 4), i1 = Math.floor((cx + R - x0) / 4), j0 = Math.floor((cz - R - z0) / 4), j1 = Math.floor((cz + R - z0) / 4)
    // От камеры к краю пучки мельчают: граница не видна
    for (let j = Math.max(0, j0); j <= Math.min(H - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(W - 1, i1); i++) {
      const k = grid[j * W + i]; if (k !== 1 && k !== 2) continue; const r = dice(j * W + i + 1), m = k === 1 ? 16 : 5
      for (let q = 0; q < m && n < CAP; q++) {
        const x = x0 + (i + r()) * 4, z = z0 + (j + r()) * 4, s = r(), yaw = r() * 6.28, tone = r(), d = Math.hypot(x - cx, z - cz), f = Math.min(1, (R - d) / 14); if (f <= 0.05 || taken(x, z)) continue
        const h = (k === 1 ? 0.22 + 0.42 * s * s : 0.16 + 0.5 * s * s) * f; writeMat4(A, n * 16, x, -0.02, z, yaw, h * 1.25 + 0.12, h, h * 1.25 + 0.12); k === 1 ? c.setHSL(0.165 + tone * 0.06, 0.52, 0.15 + tone * 0.1) : c.setHSL(0.115 + tone * 0.07, 0.42, 0.24 + tone * 0.12); mesh.setColorAt(n++, c)
      }
    }
    mesh.count = n; mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true
  } }
}
