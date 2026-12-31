import * as T from 'three'
// Четырёхугольник, повёрнутый лицом к нормали n: иначе двусторонний материал вывернет свет
export function quad(buf, v, ps, n) { const [a, b, c] = ps, u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; if ((u[1] * w[2] - u[2] * w[1]) * n[0] + (u[2] * w[0] - u[0] * w[2]) * n[1] + (u[0] * w[1] - u[1] * w[0]) * n[2] > 0) { buf.tri(v[0], v[1], v[2]); buf.tri(v[0], v[2], v[3]) } else { buf.tri(v[0], v[2], v[1]); buf.tri(v[0], v[3], v[2]) } }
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
// Растущий буфер вершин: одна геометрия на квартал (типизированные индексы без раздувания JS-массивов).
export class Buf {
  constructor(sizes) {
    this.sizes = sizes; this.keys = Object.keys(sizes); this.n = 0; this.cap = 2048; this.a = {}
    for (const k of this.keys) this.a[k] = new Float32Array(this.cap * sizes[k])
    this.idx = new Uint32Array(4096); this.in = 0
    this.late = new Uint32Array(1024); this.ln = 0
  }
  need(m) {
    if (this.n + m <= this.cap) return
    while (this.n + m > this.cap) this.cap *= 2
    for (const k of this.keys) { const b = new Float32Array(this.cap * this.sizes[k]); b.set(this.a[k]); this.a[k] = b }
  }
  vert(v) {
    this.need(1)
    for (let j = 0; j < this.keys.length; j++) {
      const k = this.keys[j], s = this.sizes[k], o = this.n * s, q = v[k], dst = this.a[k]
      for (let i = 0; i < s; i++) dst[o + i] = q[i]
    }
    return this.n++
  }
  tri(a, b, c) {
    if (this.in + 3 > this.idx.length) { const q = new Uint32Array(this.idx.length * 2); q.set(this.idx); this.idx = q }
    this.idx[this.in++] = a; this.idx[this.in++] = b; this.idx[this.in++] = c
  }
  extra(a, b, c) {
    if (this.ln + 3 > this.late.length) { const q = new Uint32Array(this.late.length * 2); q.set(this.late); this.late = q }
    this.late[this.ln++] = a; this.late[this.ln++] = b; this.late[this.ln++] = c
  }
  geometry() {
    if (!this.in && !this.ln) return null
    const g = new T.BufferGeometry(), tot = this.in + this.ln
    if (this.ln) g.userData.core = this.in
    for (const k of this.keys) g.setAttribute(k, new T.BufferAttribute(this.a[k].slice(0, this.n * this.sizes[k]), this.sizes[k]))
    const idx = this.n > 65535 ? new Uint32Array(tot) : new Uint16Array(tot)
    idx.set(this.idx.subarray(0, this.in), 0)
    if (this.ln) idx.set(this.late.subarray(0, this.ln), this.in)
    g.setIndex(new T.BufferAttribute(idx, 1))
    g.computeBoundingSphere()
    return g
  }
}
// Детали памятников: список частей {geo,x,y,z,sx,sy,sz,rx,ry,rz,c} -> одна индексированная геометрия с цветом вершин.
const box = new T.BoxGeometry(1, 1, 1)
export const brick = (x, y, z, sx, sy, sz, c, more) => ({ geo: box, x, y, z, sx, sy, sz, c, ...more })
export const lathe = (pts, seg = 24, x = 0, y = 0, z = 0, c = 0xffffff, more) => ({ geo: new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), seg), x, y, z, c, ...more })
export const glow = (c, k) => new T.Color(c).multiplyScalar(k)
const col = new T.Color()
export function merge(parts) { const s = mergeSteps(parts); for (;;) { const q = s.next(); if (q.done) return q.value } }
// Индексированная сборка порциями: в 3-5 раз меньше вершин и памяти, без toNonIndexed()
export function* mergeSteps(parts, small = false) {
  let nVerts = 0, nIdx = 0
  for (let pi0 = 0; pi0 < parts.length; pi0++) {
    const g = parts[pi0].geo, vc = g.attributes.position.count
    nVerts += vc
    nIdx += g.index ? g.index.count : vc
  }
  const pos = new Float32Array(nVerts * 3), w = small ? 4 : 3
  const nor = small ? new Int8Array(nVerts * 4) : new Float32Array(nVerts * 3)
  const clr = small ? new (globalThis.Float16Array || Float32Array)(nVerts * 4) : new Float32Array(nVerts * 3)
  if (small) for (let i = 3; i < clr.length; i += 4) clr[i] = 1
  const idx = nVerts > 65535 ? new Uint32Array(nIdx) : new Uint16Array(nIdx)
  const m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), nm = new T.Matrix3(), at = new T.Vector3(), sc = new T.Vector3()
  let vBase = 0, iBase = 0, o = 0, j = 0, done = 0
  for (let pi0 = 0; pi0 < parts.length; pi0++) {
    if (++done % 35 === 0) yield
    const p = parts[pi0], g = p.geo, P = g.attributes.position.array, N = g.attributes.normal.array, vc = g.attributes.position.count, k = vc * 3, s = p.s ?? 1
    p.c?.isColor ? col.copy(p.c) : col.set(p.c ?? 0xffffff)
    const cr = col.r, cg = col.g, cb = col.b, f = small ? 127 : 1
    const px0 = p.x || 0, py0 = p.y || 0, pz0 = p.z || 0
    const sx = (p.sx ?? 1) * s, sy = (p.sy ?? 1) * s, sz = (p.sz ?? 1) * s
    if (!p.rx && !p.ry && !p.rz) {
      // Быстрый путь без поворота (~70% деталей): без Matrix4/Quaternion/Matrix3
      const nsx = 1 / (sx || 1), nsy = 1 / (sy || 1), nsz = 1 / (sz || 1)
      for (let i = 0; i < k; i += 3, o += 3, j += w) {
        pos[o] = P[i] * sx + px0; pos[o + 1] = P[i + 1] * sy + py0; pos[o + 2] = P[i + 2] * sz + pz0
        const nx = N[i] * nsx, ny = N[i + 1] * nsy, nz = N[i + 2] * nsz
        const inv = f / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1)
        nor[j] = nx * inv; nor[j + 1] = ny * inv; nor[j + 2] = nz * inv
        clr[j] = cr; clr[j + 1] = cg; clr[j + 2] = cb
      }
    } else {
      m.compose(at.set(px0, py0, pz0), q.setFromEuler(e.set(p.rx || 0, p.ry || 0, p.rz || 0, 'YXZ')), sc.set(sx, sy, sz))
      nm.getNormalMatrix(m)
      const me = m.elements, ne = nm.elements
      for (let i = 0; i < k; i += 3, o += 3, j += w) {
        const px = P[i], py = P[i + 1], pz = P[i + 2]
        pos[o] = me[0] * px + me[4] * py + me[8] * pz + me[12]
        pos[o + 1] = me[1] * px + me[5] * py + me[9] * pz + me[13]
        pos[o + 2] = me[2] * px + me[6] * py + me[10] * pz + me[14]
        const nx0 = N[i], ny0 = N[i + 1], nz0 = N[i + 2]
        const nx = ne[0] * nx0 + ne[3] * ny0 + ne[6] * nz0
        const ny = ne[1] * nx0 + ne[4] * ny0 + ne[7] * nz0
        const nz = ne[2] * nx0 + ne[5] * ny0 + ne[8] * nz0
        const inv = f / (Math.sqrt(nx * nx + ny * ny + nz * nz) || 1)
        nor[j] = nx * inv; nor[j + 1] = ny * inv; nor[j + 2] = nz * inv
        clr[j] = cr; clr[j + 1] = cg; clr[j + 2] = cb
      }
    }
    if (g.index) {
      const gi = g.index.array, gl = gi.length
      for (let t = 0; t < gl; t++) idx[iBase++] = vBase + gi[t]
    } else {
      for (let t = 0; t < vc; t++) idx[iBase++] = vBase + t
    }
    vBase += vc
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(pos, 3))
  g.setAttribute('normal', new T.BufferAttribute(nor, w, small))
  g.setAttribute('color', new T.BufferAttribute(clr, w))
  g.setIndex(new T.BufferAttribute(idx, 1))
  g.computeBoundingSphere()
  return g
}
// Неподвижная сетка: после загрузки на видеокарту копия в памяти не нужна
export function freeze(m) { m.geometry.boundingSphere || m.geometry.computeBoundingSphere(); for (const a of [...Object.values(m.geometry.attributes), m.geometry.index]) if (a?.onUpload) a.onUpload(function () { this.array = null }); return m }
// Наибольший размер детали в метрах
export const span = (p) => { const g = p.geo; g.boundingBox || g.computeBoundingBox(); const b = g.boundingBox, s = p.s ?? 1; return Math.max((b.max.x - b.min.x) * (p.sx ?? 1), (b.max.y - b.min.y) * (p.sy ?? 1), (b.max.z - b.min.z) * (p.sz ?? 1)) * s }
// Сетки с drawRange вдали и пары ближний/дальний LOD чанков
const coarse = [], swaps = []
export function thin(m, limit) { const g = m.geometry; if (g.userData.core) { g.boundingSphere || g.computeBoundingSphere(); coarse.push([g, g.boundingSphere, limit]) } return m }
export function unthin(m) { const g = m.geometry; for (let i = coarse.length - 1; i >= 0; i--) if (coarse[i][0] === g) coarse.splice(i, 1) }
export function swapLod(nearM, farM, limit) {
  const s = nearM.geometry.boundingSphere || (nearM.geometry.computeBoundingSphere(), nearM.geometry.boundingSphere)
  swaps.push([nearM, farM, s, limit])
}
// Общие для всех материалов значения: ночь 0..1, время в секундах.
// late: глубокая ночь, 0 до 22 часов и 1 с полуночи до 4 утра
export const U = { night: { value: 0 }, late: { value: 0 }, time: { value: 0 }, wet: { value: 0 }, rain: { value: 0 }, look: { value: 0 }, relief: { value: null }, sat: { value: null }, box: { value: new T.Vector4() } }
export function patch(m, key, { uniforms = {}, vert = '', vertex = {}, frag = '', fragment = {} }) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { night: U.night, late: U.late, time: U.time, wet: U.wet, rain: U.rain, look: U.look, relief: U.relief }, uniforms)
    s.vertexShader = 'uniform float time;\n' + vert + '\n' + s.vertexShader
    s.fragmentShader = 'uniform float night,late,time,wet,rain,look;\n' + frag + '\n' + s.fragmentShader
    for (const k in vertex) s.vertexShader = s.vertexShader.replace(`#include <${k}>`, vertex[k])
    if (!fragment.roughnessmap_fragment) fragment = { ...fragment, roughnessmap_fragment: '#include <roughnessmap_fragment>\n roughnessFactor*=1.-.4*wet;diffuseColor.rgb*=1.-.2*wet;' }
    for (const k in fragment) s.fragmentShader = s.fragmentShader.replace(`#include <${k}>`, fragment[k])
  }
  m.customProgramCacheKey = () => key
  return m
}
export const NOISE = `float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
`
export const PUDDLE = `float pud(vec2 p){return smoothstep(.56,.66,ns(p*.21)*.62+ns(p*.9+5.)*.38);}
vec2 drops(vec2 p,float t){vec2 s=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(k==0?1.7:2.9)+float(k)*7.3,i=floor(q);float h=hs(i),a=fract(t*1.5+h);vec2 c=fract(q)-.5-(vec2(hs(i+3.),hs(i+9.))-.5)*.5;float r=length(c),w=(r-a*.45)*26.;s+=c/max(r,.02)*sin(w)*exp(-w*w*.12)*(1.-a)*step(r,.49);}return s;}
`
// Рельеф (tools/relief.py): слой 0 асфальт, 1 тротуар, 2 тёмная черепица, 3 глиняная, 4 профлист, 5 штукатурка, 6 кирпич.
// slope даёт наклон вправо и вверх по рисунку и шероховатость; рисунок в массиве лежит верхом вниз
export const RELIEF = `precision highp sampler2DArray;uniform sampler2DArray relief;
vec3 slope(vec2 uv,float l,vec2 dx,vec2 dy){vec3 q=textureGrad(relief,vec3(uv,l),dx,dy).rgb;return vec3((q.xy-.5)*2.5,q.z);}
`
// Единый шейдер для раскрашенных деталей: flood и decay в uniform-ах, чтобы 10 материалов делили 2-3 программы вместо 15+.
export function painted(key, { flood = 0, decay = 14, roughness = 0.75, metalness = 0, map = null, bricks = null, paint = false } = {}) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness, metalness, map, side: T.DoubleSide })
  const cacheKey = 'pt' + (bricks ? 'B' : '') + (paint ? 'C' : '')
  return patch(m, cacheKey, {
    uniforms: { uFlood: { value: flood }, uDecay: { value: Math.max(0.1, decay) }, ...(bricks ? { bk: { value: bricks } } : {}) },
    vert: 'varying vec3 vW;varying vec3 vN2;\n',
    vertex: { begin_vertex: '#include <begin_vertex>\n vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n wq=instanceMatrix*wq;\n#endif\n vW=(modelMatrix*wq).xyz;vN2=normal;', ...(paint ? { color_vertex: 'vColor=vec4(color,1.);\n#ifdef USE_INSTANCING_COLOR\n if(all(greaterThan(color,vec3(.99)))&&all(lessThan(color,vec3(1.01))))vColor.rgb*=instanceColor.rgb;\n#endif' } : {}) },
    frag: 'uniform float uFlood,uDecay;varying vec3 vW;varying vec3 vN2;\n' + (bricks ? RELIEF + 'uniform sampler2D bk;\n' : '') + NOISE,
    fragment: {
      ...(bricks ? { normal_fragment_maps: `#include <normal_fragment_maps>
 {vec3 an=abs(vN2),tu=an.y<=.6&&an.x>an.z?vec3(0.,0.,1.):vec3(1.,0.,0.),tv=an.y>.6?vec3(0.,0.,1.):vec3(0.,1.,0.);vec2 q=vec2(dot(vW,tu),-dot(vW,tv))/2.1,dx=dFdx(q),dy=dFdy(q);float k=look*(1.-smoothstep(50.,110.,distance(cameraPosition,vW)));
 if(k>.01){vec3 s=slope(q,6.,dx,dy);normal=normalize(normal+(viewMatrix*vec4(tu*s.x+tv*s.y,0.)).xyz*k);}}` } : {}),
      color_fragment: '#include <color_fragment>\n diffuseColor.rgb=min(diffuseColor.rgb,vec3(1.));{vec3 an=abs(vN2);vec2 q=an.y>.6?vW.xz:vec2(vW.x*an.z+vW.z*an.x,vW.y);diffuseColor.rgb*=.91+.12*ns(q*.55)+.06*ns(q*2.3+7.);}' + (bricks ? '{vec3 an=abs(vN2);vec2 q=an.y>.6?vW.xz:an.x>an.z?vW.zy:vW.xy;vec3 b=texture2D(bk,q/2.1).rgb;float l=dot(b,vec3(.33))/.17;diffuseColor.rgb*=mix(1.,l,.75)*(.7+.5*ns(vW.xz*.23+vW.y*.31));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.7,.52),smoothstep(.55,.85,ns(vW.xz*.4+vW.y*.2))*.6);}' : ''),
      emissivemap_fragment: `#include <emissivemap_fragment>
 if(vColor.r>1.5){totalEmissiveRadiance+=vColor.rgb*(.05+night*.95);}
 else if(uFlood>.001)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.63,.3)*night*uFlood*(.1+exp(-max(vW.y,0.)/uDecay))*(.55+.45*abs(vN2.y*.2+vN2.x));`,
    },
  })
}
const _vP = new T.Vector3(), _vS = new T.Vector3(), _qY = new T.Quaternion(), _upY = new T.Vector3(0, 1, 0)
export const mat4 = (x, y, z, ry = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(_vP.set(x, y, z), _qY.setFromAxisAngle(_upY, ry), _vS.set(sx, sy, sz))
// Быстрая запись матрицы Y-поворота и масштаба прямо в Float32Array без выделения объектов
export function writeMat4(arr, o, x, y, z, ry, sx = 1, sy = sx, sz = sx) {
  const c = Math.cos(ry), s = Math.sin(ry)
  arr[o] = c * sx; arr[o + 1] = 0; arr[o + 2] = -s * sx; arr[o + 3] = 0
  arr[o + 4] = 0; arr[o + 5] = sy; arr[o + 6] = 0; arr[o + 7] = 0
  arr[o + 8] = s * sz; arr[o + 9] = 0; arr[o + 10] = c * sz; arr[o + 11] = 0
  arr[o + 12] = x; arr[o + 13] = y; arr[o + 14] = z; arr[o + 15] = 1
}

// ── Пространственно-ячеистый LOD с отсечением по пирамиде камеры (в 5-15x меньше треугольников и без рывков CPU) ──
const sets = []
let lens = 0 // угол и пропорции кадра: сменились — отсекаем заново
const eye0 = new T.Vector3(1e9, 0, 0), dir0 = new T.Vector3(0, 0, -1), _dir = new T.Vector3()
const _proj = new T.Matrix4(), _planes = new Float32Array(24) // 6 плоскостей (nx,ny,nz,d)
let hasPlanes = false

function updatePlanes(cam) {
  cam.updateMatrixWorld()
  _proj.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
  const e = _proj.elements
  const setP = (i, a, b, c, d) => { const l = Math.hypot(a, b, c) || 1; _planes[i] = a / l; _planes[i + 1] = b / l; _planes[i + 2] = c / l; _planes[i + 3] = d / l }
  setP(0, e[3] - e[0], e[7] - e[4], e[11] - e[8], e[15] - e[12])
  setP(4, e[3] + e[0], e[7] + e[4], e[11] + e[8], e[15] + e[12])
  setP(8, e[3] + e[1], e[7] + e[5], e[11] + e[9], e[15] + e[13])
  setP(12, e[3] - e[1], e[7] - e[5], e[11] - e[9], e[15] - e[13])
  setP(16, e[3] - e[2], e[7] - e[6], e[11] - e[10], e[15] - e[14])
  setP(20, e[3] + e[2], e[7] + e[6], e[11] + e[10], e[15] + e[14])
  hasPlanes = true
}

export function sphereInFrustum(x, y, z, r) {
  if (!hasPlanes) return true
  for (let i = 0; i < 24; i += 4) if (_planes[i] * x + _planes[i + 1] * y + _planes[i + 2] * z + _planes[i + 3] < -r) return false
  return true
}

export function lod(scene, name, material, items, levels, { shadow = 0, receive = true } = {}) {
  // Поддержка как массива [Matrix4, color?], так и готовых плоских буферов { mats: Float32Array, colors?: Uint32Array }
  const isRaw = !Array.isArray(items)
  const n = isRaw ? (items.mats.length >> 4) : items.length
  if (!n) return
  const colored = isRaw ? !!items.colors : items.some((i) => i[1] !== undefined)
  const CELL = 240, buckets = new Map()
  for (let i = 0; i < n; i++) {
    const x = isRaw ? items.mats[i * 16 + 12] : items[i][0].elements[12]
    const z = isRaw ? items.mats[i * 16 + 14] : items[i][0].elements[14]
    const k = Math.floor(x / CELL) * 4096 + Math.floor(z / CELL)
    const b = buckets.get(k); if (b) b.push(i); else buckets.set(k, [i])
  }
  // Укладываем объекты по ячейкам подряд, чтобы копировать целые ячейки одним .set()
  const data = new Float32Array(n * 16), tint = colored ? new Float32Array(n * 3) : null, c = new T.Color()
  const cells = []
  let pos = 0
  for (const list of buckets.values()) {
    const start = pos, count = list.length
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9, minZ = 1e9, maxZ = -1e9
    for (let j = 0; j < count; j++) {
      const idx = list[j], o = pos * 16
      if (isRaw) {
        data.set(items.mats.subarray(idx * 16, idx * 16 + 16), o)
        if (colored) { c.setHex(items.colors[idx]); tint[pos * 3] = c.r; tint[pos * 3 + 1] = c.g; tint[pos * 3 + 2] = c.b }
      } else {
        items[idx][0].toArray(data, o)
        if (colored) { c.set(items[idx][1] ?? 0xffffff); tint[pos * 3] = c.r; tint[pos * 3 + 1] = c.g; tint[pos * 3 + 2] = c.b }
      }
      const x = data[o + 12], y = data[o + 13], z = data[o + 14]
      if (x < minX) minX = x; if (x > maxX) maxX = x
      if (y < minY) minY = y; if (y > maxY) maxY = y
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z
      pos++
    }
    const cx = (minX + maxX) * 0.5, cy = (minY + maxY) * 0.5, cz = (minZ + maxZ) * 0.5
    const r = Math.hypot(maxX - cx, maxY - cy, maxZ - cz) + 12
    cells.push({ cx, cy, cz, r, start, count })
  }
  const limits = levels.map((l) => l[0])
  const meshes = levels.map(([, geo, mt], k) => {
    // Экономим память: для ближних LOD не выделяем буфер на все 17 тыс. объектов, при нехватке расширим автоматически
    const cap = k < limits.length - 1 ? Math.min(n, Math.max(128, Math.ceil(n * Math.min(1, ((limits[k] + 240) / 2200) ** 2 * 3.5)))) : n
    const m = new T.InstancedMesh(geo, mt || material, cap)
    m.name = name + k; m.frustumCulled = false; m.count = 0; m.castShadow = k < shadow; m.receiveShadow = receive
    if (colored) m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3)
    scene.add(live(m)); return m
  })
  const s = { meshes, limits, data, tint, cells, n, shadow, colored, cnt: new Int32Array(levels.length) }
  sets.push(s); return s
}

function ensureCap(m, need, colored) {
  const cur = m.instanceMatrix.count
  if (need <= cur) return
  let cap = cur || 128; while (cap < need) cap *= 2
  const nm = new Float32Array(cap * 16); nm.set(m.instanceMatrix.array)
  m.instanceMatrix = new T.InstancedBufferAttribute(nm, 16).setUsage(T.DynamicDrawUsage)
  if (colored) {
    const nc = new Float32Array(cap * 3); nc.set(m.instanceColor.array)
    m.instanceColor = new T.InstancedBufferAttribute(nc, 3).setUsage(T.DynamicDrawUsage)
  }
}

function sortSet(s, eye, k0) {
  const { meshes, limits, data, tint, cells, shadow, colored, cnt } = s
  const last = limits.length - 1, maxLim = limits[last] * k0
  cnt.fill(0)
  const ex = eye.x, ey = eye.y, ez = eye.z
  for (let ci = 0; ci < cells.length; ci++) {
    const cell = cells[ci]
    const dx = cell.cx - ex, dy = (cell.cy - ey) * 0.8, dz = cell.cz - ez
    const dCenter = Math.hypot(dx, dy, dz)
    const dMin = dCenter - cell.r
    if (dMin > maxLim) continue
    // Запас +90 м вокруг камеры для теневых уровней (чтобы деревья и столбы сразу за спиной бросали тень в кадр)
    // и запас на поворот до 3° между пересчётами: чем дальше ячейка, тем он шире
    const pad = ((shadow > 0 && dMin < 140) ? 140 : 45) + Math.max(0, dCenter) * 0.055
    if (dMin > pad && !sphereInFrustum(cell.cx, cell.cy, cell.cz, cell.r + pad)) continue
    const dMax = dCenter + cell.r
    // Быстрый путь: вся ячейка целиком попадает в один уровень LOD -> одно копирование блока памяти
    let kAll = -1
    for (let k = 0; k <= last; k++) {
      const lo = k === 0 ? -1e9 : limits[k - 1] * k0, hi = limits[k] * k0
      if (dMin > lo && dMax <= hi) { kAll = k; break }
    }
    if (kAll >= 0) {
      const m = meshes[kAll], at = cnt[kAll], c = cell.count, st = cell.start
      ensureCap(m, at + c, colored)
      m.instanceMatrix.array.set(data.subarray(st * 16, (st + c) * 16), at * 16)
      if (colored) m.instanceColor.array.set(tint.subarray(st * 3, (st + c) * 3), at * 3)
      cnt[kAll] = at + c
      continue
    }
    const end = cell.start + cell.count
    for (let i = cell.start; i < end; i++) {
      const o = i * 16
      const d = Math.hypot(data[o + 12] - ex, (data[o + 13] - ey) * 0.8, data[o + 14] - ez)
      let k = 0
      while (k <= last && d > limits[k] * k0) k++
      if (k > last) continue
      const m = meshes[k], at = cnt[k]++
      ensureCap(m, at + 1, colored)
      m.instanceMatrix.array.set(data.subarray(o, o + 16), at * 16)
      if (colored) { const i3 = i * 3, a3 = at * 3, dst = m.instanceColor.array; dst[a3] = tint[i3]; dst[a3 + 1] = tint[i3 + 1]; dst[a3 + 2] = tint[i3 + 2] }
    }
  }
  for (let k = 0; k <= last; k++) {
    const m = meshes[k], c = cnt[k]
    m.count = c
    if (c) {
      const im = m.instanceMatrix; im.clearUpdateRanges(); im.addUpdateRange(0, c * 16); im.needsUpdate = true
      if (colored) { const ic = m.instanceColor; ic.clearUpdateRanges(); ic.addUpdateRange(0, c * 3); ic.needsUpdate = true }
    }
  }
}

export const live = (m) => { m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.instanceColor?.setUsage(T.DynamicDrawUsage); return m }

export function focus(eye, k = 1, now = false, cam = null) {
  let turned = false
  if (cam) {
    cam.getWorldDirection(_dir)
    const e = cam.projectionMatrix.elements, l = e[0] * 1000 + e[5]
    turned = _dir.dot(dir0) < 0.9986 || l !== lens // > ~3°; запас на этот угол заложен в sortSet
    lens = l; updatePlanes(cam) // пирамида всегда свежая: по ней каждый кадр отсекаются машины
  }
  if (now || turned || eye.distanceTo(eye0) > 14) {
    eye0.copy(eye)
    if (cam) dir0.copy(_dir)
    for (let i = 0; i < coarse.length; i++) {
      const [g, s, l] = coarse[i]
      g.setDrawRange(0, eye.distanceTo(s.center) - s.radius > l ? g.userData.core : Infinity)
    }
    for (let i = 0; i < swaps.length; i++) {
      const [nearM, farM, s, l] = swaps[i]
      const isFar = eye.distanceTo(s.center) - s.radius > l
      nearM.visible = !isFar
      farM.visible = isFar
    }
    // Ячеистая сортировка всех наборов занимает < 0.4 мс — обновляем сразу без задержки появления при повороте
    for (let i = 0; i < sets.length; i++) sortSet(sets[i], eye0, k)
  }
}
