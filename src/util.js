import * as T from 'three'
export const pi = Math.PI, tau = pi * 2
// Детерминированная случайность (из прежнего проекта автора): один и тот же дом всегда выглядит одинаково.
export function dice(n) {
  let s = (n * 2654435761) >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const area = (r) => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2 }
export const inside = (x, z, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c }
// Растущий буфер вершин: одна геометрия на квартал.
export class Buf {
  constructor(sizes) { this.sizes = sizes; this.n = 0; this.cap = 4096; this.a = {}; for (const k in sizes) this.a[k] = new Float32Array(this.cap * sizes[k]); this.index = [] }
  need(m) { if (this.n + m <= this.cap) return; while (this.n + m > this.cap) this.cap *= 2; for (const k in this.sizes) { const b = new Float32Array(this.cap * this.sizes[k]); b.set(this.a[k]); this.a[k] = b } }
  vert(v) { this.need(1); for (const k in this.sizes) { const s = this.sizes[k], o = this.n * s, q = v[k]; for (let i = 0; i < s; i++) this.a[k][o + i] = q[i] } return this.n++ }
  tri(a, b, c) { this.index.push(a, b, c) }
  geometry() {
    if (!this.index.length) return null
    const g = new T.BufferGeometry()
    for (const k in this.sizes) g.setAttribute(k, new T.BufferAttribute(this.a[k].slice(0, this.n * this.sizes[k]), this.sizes[k]))
    g.setIndex(this.n > 65535 ? new T.BufferAttribute(new Uint32Array(this.index), 1) : new T.BufferAttribute(new Uint16Array(this.index), 1))
    g.computeBoundingSphere()
    return g
  }
}
// Детали памятников: список частей {geo,x,y,z,sx,sy,sz,rx,ry,rz,c} -> одна геометрия с цветом вершин.
const box = new T.BoxGeometry(1, 1, 1)
export const brick = (x, y, z, sx, sy, sz, c, more) => ({ geo: box, x, y, z, sx, sy, sz, c, ...more })
export const lathe = (pts, seg = 24, x = 0, y = 0, z = 0, c = 0xffffff, more) => ({ geo: new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), seg), x, y, z, c, ...more })
export const glow = (c, k) => new T.Color(c).multiplyScalar(k)
const col = new T.Color()
export function merge(parts) {
  const pos = [], nor = [], clr = [], m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), nm = new T.Matrix3()
  for (const p of parts) {
    const g = p.geo.index ? p.geo.toNonIndexed() : p.geo, P = g.attributes.position, N = g.attributes.normal, s = p.s ?? 1
    m.compose(new T.Vector3(p.x || 0, p.y || 0, p.z || 0), q.setFromEuler(e.set(p.rx || 0, p.ry || 0, p.rz || 0, 'YXZ')), new T.Vector3((p.sx ?? 1) * s, (p.sy ?? 1) * s, (p.sz ?? 1) * s))
    nm.getNormalMatrix(m)
    p.c?.isColor ? col.copy(p.c) : col.set(p.c ?? 0xffffff)
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m); pos.push(v.x, v.y, v.z)
      v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z)
      clr.push(col.r, col.g, col.b)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new T.Float32BufferAttribute(clr, 3))
  return g
}
// Общие для всех материалов значения: ночь 0..1, время в секундах.
export const U = { night: { value: 0 }, time: { value: 0 }, sat: { value: null }, box: { value: new T.Vector4() } }
export function patch(m, key, { uniforms = {}, vert = '', vertex = {}, frag = '', fragment = {} }) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { night: U.night, time: U.time }, uniforms)
    s.vertexShader = 'uniform float time;\n' + vert + '\n' + s.vertexShader
    s.fragmentShader = 'uniform float night,time;\n' + frag + '\n' + s.fragmentShader
    for (const k in vertex) s.vertexShader = s.vertexShader.replace(`#include <${k}>`, vertex[k])
    for (const k in fragment) s.fragmentShader = s.fragmentShader.replace(`#include <${k}>`, fragment[k])
  }
  m.customProgramCacheKey = () => key
  return m
}
export const NOISE = `float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
`
// Раскрашенная деталь: цвет ярче 1.5 светится, ночью нижнюю часть греют прожекторы (приём из прежнего проекта автора).
export function painted(key, { flood = 0, decay = 14, roughness = 0.75, metalness = 0, map = null, bricks = null, paint = false } = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness, metalness, map, side: T.DoubleSide })
  return patch(m, 'painted' + key + flood, {
    uniforms: bricks ? { bk: { value: bricks } } : {},
    vert: 'varying vec3 vW;varying vec3 vN2;\n',
    vertex: { begin_vertex: '#include <begin_vertex>\n vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n wq=instanceMatrix*wq;\n#endif\n vW=(modelMatrix*wq).xyz;vN2=normal;', ...(paint ? { color_vertex: 'vColor=vec4(color,1.);\n#ifdef USE_INSTANCING_COLOR\n if(all(greaterThan(color,vec3(.99)))&&all(lessThan(color,vec3(1.01))))vColor.rgb*=instanceColor.rgb;\n#endif' } : {}) },
    frag: 'varying vec3 vW;varying vec3 vN2;\n' + (bricks ? 'uniform sampler2D bk;\n' : '') + NOISE,
    fragment: {
      color_fragment: '#include <color_fragment>\n diffuseColor.rgb=min(diffuseColor.rgb,vec3(1.));diffuseColor.rgb*=.86+.28*ns(vW.xz*1.7+vW.y*1.3);' + (bricks ? '{vec3 an=abs(vN2);vec2 q=an.y>.6?vW.xz:an.x>an.z?vW.zy:vW.xy;vec3 b=texture2D(bk,q/2.1).rgb;float l=dot(b,vec3(.33))/.17;diffuseColor.rgb*=mix(1.,l,.75)*(.7+.5*ns(vW.xz*.23+vW.y*.31));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.7,.52),smoothstep(.55,.85,ns(vW.xz*.4+vW.y*.2))*.6);}' : ''),
      emissivemap_fragment: `#include <emissivemap_fragment>
 if(vColor.r>1.5){totalEmissiveRadiance+=vColor.rgb*(.05+night*.95);}
 else totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.63,.3)*night*${flood.toFixed(2)}*(.1+exp(-max(vW.y,0.)/${decay.toFixed(1)}))*(.55+.45*abs(vN2.y*.2+vN2.x));`,
    },
  })
}
export const mat4 = (x, y, z, ry = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), ry), new T.Vector3(sx, sy, sz))
// Уровни детализации для тысяч одинаковых предметов (идея near.js из прежнего проекта автора).
const sets = []; let queue = []
const eye0 = new T.Vector3(1e9, 0, 0)
export function lod(scene, name, material, items, levels, { shadow = 0, receive = true } = {}) {
  if (!items.length) return
  const n = items.length, data = new Float32Array(n * 16), tint = new Float32Array(n * 3), c = new T.Color(), colored = items.some((i) => i[1] !== undefined)
  items.forEach(([m, k], i) => { m.toArray(data, i * 16); c.set(k ?? 0xffffff).toArray(tint, i * 3) })
  const meshes = levels.map(([, geo, mt], k) => {
    const m = new T.InstancedMesh(geo, mt || material, n)
    m.name = name + k; m.frustumCulled = false; m.count = 0; m.castShadow = k < shadow; m.receiveShadow = receive
    if (colored) m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3)
    scene.add(m); return m
  })
  const s = { meshes, limits: levels.map((l) => l[0]), data, tint, n }
  sets.push(s); return s
}
function sort(s, eye, k0) {
  const cnt = s.meshes.map(() => 0), last = s.limits.length - 1
  for (let i = 0; i < s.n; i++) {
    const o = i * 16, d = Math.hypot(s.data[o + 12] - eye.x, (s.data[o + 13] - eye.y) * 0.8, s.data[o + 14] - eye.z)
    let k = 0
    while (k <= last && d > s.limits[k] * k0) k++
    if (k > last) continue
    const m = s.meshes[k], at = cnt[k]++
    m.instanceMatrix.array.set(s.data.subarray(o, o + 16), at * 16)
    if (m.instanceColor) m.instanceColor.array.set(s.tint.subarray(i * 3, i * 3 + 3), at * 3)
  }
  s.meshes.forEach((m, k) => { m.count = cnt[k]; for (const a of [m.instanceMatrix, m.instanceColor]) if (a && cnt[k]) { a.clearUpdateRanges(); a.addUpdateRange(0, cnt[k] * a.itemSize); a.needsUpdate = true } })
}
export function focus(eye, k = 1, now = false) {
  if (now || eye.distanceTo(eye0) > 12) { eye0.copy(eye); queue = sets.slice() }
  for (let i = now ? queue.length : 3; i-- > 0 && queue.length; ) sort(queue.shift(), eye0, k)
}
