// Одетые прохожие рядом со зрителем: восемь моделей Microsoft Rocketbox (MIT), собраны в tools/people.py и tools/people.mjs.
// Матрицы костей цикла шага лежат в текстуре, вершина сама берёт две свои кости и два соседних кадра, поэтому процессор считает только место и фазу
import * as T from 'three'
import { patch, live, writeMat4 } from './util.js'
export const FAR = 40, KEEP = 5 // метров: дальше — простая фигура; запас, чтобы на границе не мигало
const TALL = [1.5, 1.9] // рост в городе
export const folkSize = (tall, h) => Math.max(TALL[0], Math.min(TALL[1], tall * h)) / tall
const GLSL = `precision highp sampler2D;uniform sampler2D pose;uniform float hold;attribute vec3 bone;attribute float wt;attribute float phase;vec4 K0,K1,K2;
vec4 kr(float b,int r,float f){if(hold>.5&&b>20.&&b<28.)b+=45.;return texelFetch(pose,ivec2(int(b+.5)+r,int(bone.z+f+.5)),0);}
void skin(){float f=fract(phase)*24.,a=floor(f),b=a>22.5?0.:a+1.,k=f-a;vec4 q[3];for(int r=0;r<3;r++)q[r]=mix(mix(kr(bone.y,r,a),kr(bone.y,r,b),k),mix(kr(bone.x,r,a),kr(bone.x,r,b),k),wt);K0=q[0];K1=q[1];K2=q[2];}
vec3 bent(vec4 p){return vec3(dot(K0,p),dot(K1,p),dot(K2,p));}
`
// Разбор web/people.bin: заголовок JSON, дальше массивы по его адресам
export function unpack(buf) {
  const n = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), base = 4 + n, arr = (C, [o, l]) => new C(buf, base + o, l)
  for (const m of H.models) Object.assign(m, { pos: arr(Int16Array, m.pos), nor: arr(Int8Array, m.nor), uv: arr(Uint16Array, m.uv), bone: arr(Uint8Array, m.bone), wt: arr(Uint8Array, m.wt), index: arr(Uint16Array, m.index), pose: arr(Uint16Array, m.pose) })
  return H
}
export async function folk(scene, cap) {
  const [buf, img] = await Promise.all([fetch('people.bin').then((q) => { if (!q.ok) throw Error('people.bin ' + q.status); return q.arrayBuffer() }), fetch('tex/people.webp').then((q) => { if (!q.ok) throw Error('people.webp ' + q.status); return q.blob() }).then((b) => createImageBitmap(b, { premultiplyAlpha: 'none' }))])
  const H = unpack(buf), F = H.frames, B = H.bones, W = B * 3, px = new Uint16Array(W * F * H.models.length * 4); H.models.forEach((m, i) => px.set(m.pose, i * F * W * 4))
  // Фильтрации нет: соседние точки текстуры — разные кости
  const pose = new T.DataTexture(px, W, F * H.models.length, T.RGBAFormat, T.HalfFloatType); pose.minFilter = pose.magFilter = T.NearestFilter; pose.needsUpdate = true
  const map = new T.Texture(img); map.flipY = false; map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4; map.needsUpdate = true
  const uniforms = { pose: { value: pose }, hold: { value: 0 } } /* hold: левая рука (кости 7–9) берётся из запасных 22–24 и держит зонт */, mat = patch(new T.MeshStandardMaterial({ map, roughness: 0.86, alphaTest: 0.45, alphaToCoverage: true, side: T.DoubleSide }), 'folk', { uniforms, vert: GLSL + 'varying vec3 vW;',
    vertex: { beginnormal_vertex: 'skin();vec3 objectNormal=normalize(bent(vec4(normal,0.)));', begin_vertex: 'vec3 transformed=bent(vec4(position,1.));vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;' }, frag: 'varying vec3 vW;',
    // Ночью снизу греют фонари и витрины, как у остальных раскрашенных предметов
    fragment: { emissivemap_fragment: '#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.63,.3)*night*.3*(.1+exp(-max(vW.y,0.)/4.))*.6;' } })
  const depth = new T.MeshDepthMaterial({ map, alphaTest: 0.45, side: T.DoubleSide }); depth.onBeforeCompile = (s) => { Object.assign(s.uniforms, uniforms); s.vertexShader = GLSL + s.vertexShader.replace('#include <begin_vertex>', 'skin();vec3 transformed=bent(vec4(position,1.));') }; depth.customProgramCacheKey = () => 'folkD'
  const list = H.models.map((m, i) => {
    const g = new T.BufferGeometry(), n = m.verts, pos = new Float32Array(n * 3), bone = new Float32Array(n * 3); for (let v = 0; v < n * 3; v++) pos[v] = m.pos[v] / 1e4; for (let v = 0; v < n; v++) (bone[v * 3] = m.bone[v * 2] * 3), (bone[v * 3 + 1] = m.bone[v * 2 + 1] * 3), (bone[v * 3 + 2] = i * F)
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(m.nor, 3, true)); g.setAttribute('uv', new T.BufferAttribute(m.uv, 2, true)); g.setAttribute('bone', new T.BufferAttribute(bone, 3)); g.setAttribute('wt', new T.BufferAttribute(m.wt, 1, true)); g.setIndex(new T.BufferAttribute(m.index, 1))
    const phase = new T.InstancedBufferAttribute(new Float32Array(cap), 1).setUsage(T.DynamicDrawUsage); g.setAttribute('phase', phase)
    const im = live(new T.InstancedMesh(g, mat, cap)); im.name = 'folk'; im.frustumCulled = false; im.castShadow = im.receiveShadow = true; im.customDepthMaterial = depth; im.count = 0; im.visible = false; scene.add(im); return { im, phase, tall: m.tall, stride: m.stride }
  })
  const send = (a, n) => { a.clearUpdateRanges(); a.addUpdateRange(0, n); a.needsUpdate = true }
  let count = 0
  const s = {
    list, cap, mat, set hold(v) { uniforms.hold.value = v ? 1 : 0 }, get hold() { return uniforms.hold.value }, get count() { return count }, start() { count = 0; for (const q of list) q.im.count = 0 },
    // c: место на земле, поворот, свой множитель роста h и фаза шага
    add(c, x, y, z, yaw) { const q = list[c.m], i = q.im.count++; writeMat4(q.im.instanceMatrix.array, i * 16, x, y, z, yaw, s.size(c)); q.phase.array[i] = c.ph; count++ },
    size: (c) => folkSize(list[c.m].tall, c.h),
    // Зонт сделан под рост 1.8
    umb: (c) => (s.size(c) * list[c.m].tall) / 1.8,
    // Сколько шага проходит нога за метр пути: ступня стоит на месте при любой скорости и росте
    pace: (c) => 1 / (list[c.m].stride * s.size(c)),
    done() { for (const { im, phase } of list) { im.visible = im.count > 0; if (im.count) { send(im.instanceMatrix, im.count * 16); send(phase, im.count) } } },
  }
  return s
}
