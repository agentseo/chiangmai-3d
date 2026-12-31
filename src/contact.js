// Мягкая тень у основания: под деревьями, машинами, людьми и столбами земля чуть темнее. Приём из прежнего проекта автора (models.js).
// Пятно берёт матрицы у самих предметов, поэтому едет и поворачивается вместе с ними и ничего не считает само
import * as T from 'three'
const FAR = 150
// имя набора: [полуширина, полудлина, сила] в единицах самого предмета; 0 — взять из размеров модели
const SET = { tree0: [0.3, 0.3, 0.75], palm0: [0.13, 0.13, 0.7], car0: [0, 0, 0.8], car1: [0, 0, 0.8], parked0: [0, 0, 0.8], parked1: [0, 0, 0.8], people: [0.6, 0.6, 0.75], people2: [0.6, 0.6, 0.75], folk: [0.6, 0.6, 0.75], lampA0: [0.9, 0.9, 0.7], lampB0: [0.9, 0.9, 0.7], lampC0: [0.9, 0.9, 0.7], lampD0: [0.9, 0.9, 0.7], pole0: [1.1, 1.1, 0.7] }
const CAR = /^lot(sedan|pickup|bike)[01]$/
export function contacts(scene) {
  const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -36, uniforms: { far: { value: FAR } },
    vertexShader: `attribute vec4 pad;uniform float far;varying vec2 v;varying float f;varying vec2 e;void main(){v=position.xz;e=pad.zw;vec4 w=instanceMatrix*vec4(position.x*pad.x,0.,position.z*pad.y,1.);
 float d=distance(w.xyz,cameraPosition);f=1.-smoothstep(far*.55,far,d);w.y=(pad.w>1.5&&w.y>-1.6&&w.y<0.?0.:w.y)+.03;vec4 p=viewMatrix*w;gl_Position=f>0.?projectionMatrix*p:vec4(2.,2.,2.,1.);}`,
    // e.x — сила, e.y — 1 у прямоугольного пятна, 2 у кустов, утопленных в землю: под машиной тень плотная до бортов, под деревом сходит на нет от ствола
    fragmentShader: `varying vec2 v;varying float f;varying vec2 e;void main(){vec2 a=abs(v);float r=1.-length(v),b=(1.-smoothstep(.55,1.,a.x))*(1.-smoothstep(.72,1.,a.y));gl_FragColor=vec4(0.,0.,0.,e.x*f*mix(pow(max(r,0.),1.25),b,e.y*(2.-e.y)));}` })
  const list = []
  const add = (m) => {
    if (!m.isInstancedMesh) return; const lot = CAR.test(m.name), s = SET[m.name] || (lot && [0, 0, 0.8]); if (!s) return
    let [w, l, k] = s, box = m.name === 'tree0' ? 2 : 0; if (!w) { m.geometry.boundingBox || m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; w = Math.max(b.max.x, -b.min.x) * 1.28; l = Math.max(b.max.z, -b.min.z) * 1.12; box = 1 }
    const g = new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2); g.setAttribute('pad', new T.InstancedBufferAttribute(new Float32Array([w, l, k, box]), 4, false, 1e6))
    const d = new T.InstancedMesh(g, mat, 0); d.instanceMatrix = m.instanceMatrix; d.name = 'contact'; d.frustumCulled = false; d.renderOrder = 2; d.count = 0; d.matrixAutoUpdate = false; list.push([d, m])
  }
  scene.traverse(add); for (const [d] of list) scene.add(d)
  // add — предметы, которые загрузились позже
  return { list, add(m) { add(m); scene.add(list.at(-1)[0]) }, sync(show) { for (const [d, m] of list) { d.visible = show && m.visible && m.count > 0; if (d.instanceMatrix !== m.instanceMatrix) d.instanceMatrix = m.instanceMatrix; d.count = m.count } } }
}
