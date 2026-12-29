// Постоптимизация сцены без правки закрытых модулей (temples.js, malls.js, legends.js):
// 1) объединение 102 мелких сеток templeFar в 550 м ячейки с плотным thin(260);
// 2) порционная компиляция шейдеров (сначала только видимые в первом кадре, затем фоном)
//    и фоновая выгрузка статических VBO на GPU (освобождает ~100 МБ JS-памяти через freeze).
import * as T from 'three'
import { freeze, thin, unthin, sphereInFrustum } from './util.js'

export function mergeTempleFar(scene, cellSize = 550, thinDist = 260) {
  const list = []
  scene.traverse((o) => { if (o.isMesh && o.name === 'templeFar') list.push(o) })
  if (list.length < 4) return 0
  const mat = list[0].material
  const cells = new Map()
  for (const m of list) {
    const g = m.geometry
    const s = g.boundingSphere || (g.computeBoundingSphere(), g.boundingSphere)
    const k = Math.floor(s.center.x / cellSize) + ':' + Math.floor(s.center.z / cellSize)
    const arr = cells.get(k); if (arr) arr.push(m); else cells.set(k, [m])
  }
  for (const group of cells.values()) {
    if (group.length === 1) {
      unthin(group[0]); thin(group[0], thinDist)
      continue
    }
    let nVerts = 0, nCore = 0, nExtra = 0
    for (const m of group) {
      const g = m.geometry, pos = g.attributes.position
      if (!pos?.array) continue
      nVerts += pos.count
      const totalIdx = g.index ? g.index.count : pos.count
      const core = g.userData.core && g.userData.core < totalIdx ? g.userData.core : totalIdx
      nCore += core; nExtra += totalIdx - core
    }
    if (!nVerts) continue
    const sample = group[0].geometry
    const nItem = sample.attributes.normal.itemSize, cItem = sample.attributes.color.itemSize
    const nNorm = sample.attributes.normal.normalized
    const pos = new Float32Array(nVerts * 3)
    const nor = new sample.attributes.normal.array.constructor(nVerts * nItem)
    const clr = new sample.attributes.color.array.constructor(nVerts * cItem)
    const idx = nVerts > 65535 ? new Uint32Array(nCore + nExtra) : new Uint16Array(nCore + nExtra)
    let vOff = 0, ci = 0, ei = nCore
    for (const m of group) {
      const g = m.geometry, pa = g.attributes.position?.array
      if (!pa) continue
      const vc = g.attributes.position.count
      pos.set(pa, vOff * 3)
      nor.set(g.attributes.normal.array, vOff * nItem)
      clr.set(g.attributes.color.array, vOff * cItem)
      const gi = g.index?.array, totalIdx = gi ? gi.length : vc
      const core = g.userData.core && g.userData.core < totalIdx ? g.userData.core : totalIdx
      if (gi) {
        for (let i = 0; i < core; i++) idx[ci++] = vOff + gi[i]
        for (let i = core; i < totalIdx; i++) idx[ei++] = vOff + gi[i]
      } else {
        for (let i = 0; i < core; i++) idx[ci++] = vOff + i
        for (let i = core; i < totalIdx; i++) idx[ei++] = vOff + i
      }
      vOff += vc
      unthin(m)
      scene.remove(m)
      g.dispose()
    }
    const mg = new T.BufferGeometry()
    mg.setAttribute('position', new T.BufferAttribute(pos, 3))
    mg.setAttribute('normal', new T.BufferAttribute(nor, nItem, nNorm))
    mg.setAttribute('color', new T.BufferAttribute(clr, cItem))
    mg.setIndex(new T.BufferAttribute(idx, 1))
    if (nExtra > 0) mg.userData.core = nCore
    mg.computeBoundingSphere()
    const mesh = new T.Mesh(mg, mat)
    mesh.name = 'templeFar'; mesh.castShadow = mesh.receiveShadow = true; mesh.matrixAutoUpdate = false
    scene.add(thin(freeze(mesh), thinDist))
  }
  return cells.size
}

const nextFrame = () => new Promise((q) => requestAnimationFrame(q))

// Инкрементальный прогрев шейдеров и VBO: без многосекундного подвисания на старте и без рывков в полёте
export function createWarmer(renderer, scene, cam, targetRT) {
  const seenKey = new Set()
  const keyOf = (o) => {
    const m = Array.isArray(o.material) ? o.material[0] : o.material
    if (!m) return ''
    return `${m.id}|${o.isInstancedMesh ? 1 : 0}|${o.instanceColor ? 1 : 0}|${o.castShadow ? 1 : 0}|${o.receiveShadow ? 1 : 0}`
  }
  const isActuallyVisible = (o) => {
    let p = o
    while (p) { if (!p.visible) return false; p = p.parent }
    if (o.isInstancedMesh && !o.count) return false
    if (o.frustumCulled && o.geometry) {
      const s = o.geometry.boundingSphere || (o.geometry.computeBoundingSphere(), o.geometry.boundingSphere)
      if (s && !sphereInFrustum(s.center.x, s.center.y, s.center.z, s.radius + 10)) return false
    }
    return true
  }

  let bgShaders = [], bgVBOs = [], tinyRT = null, uScene = null, uCam = null, uMat = null, done = false

  // Прогрев только видимых в первом кадре материалов (1-2 за rAF — без блокировки главного потока)
  async function warmVisible() {
    const vis = [], rest = []
    scene.traverse((o) => {
      if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.material) return
      const k = keyOf(o); if (!k || seenKey.has(k)) return
      if (isActuallyVisible(o)) { seenKey.add(k); vis.push(o) }
      else rest.push([k, o])
    })
    for (const [k, o] of rest) {
      if (seenKey.has(k)) continue
      seenKey.add(k); bgShaders.push(o)
    }
    renderer.setRenderTarget(targetRT)
    for (let i = 0; i < vis.length; i++) {
      renderer.compile(vis[i], cam, scene)
      await nextFrame()
    }
  }

  function collectVBOs() {
    const list = []
    scene.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || !o.geometry) return
      const p = o.geometry.attributes.position
      if (p && p.array && p.onUploadCallback) list.push(o)
    })
    return list
  }

  // Вызывается по 1 шагу на спокойном кадре после body.ready
  function stepIdle() {
    if (done) return
    if (bgShaders.length) {
      const o = bgShaders.pop()
      renderer.setRenderTarget(targetRT)
      renderer.compile(o, cam, scene)
      if (!bgShaders.length) bgVBOs = collectVBOs()
      return
    }
    if (!bgVBOs.length) {
      if (tinyRT) { tinyRT.dispose(); uMat.dispose(); tinyRT = uScene = uCam = uMat = null }
      done = true
      return
    }
    if (!tinyRT) {
      tinyRT = new T.WebGLRenderTarget(1, 1, { depthBuffer: false, stencilBuffer: false })
      uScene = new T.Scene()
      uCam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
      // Один крошечный шейдер привязывает все возможные атрибуты статики, чтобы WebGL загрузил VBO и вызвал freeze()
      uMat = new T.ShaderMaterial({
        vertexColors: true, depthTest: false, depthWrite: false, colorWrite: false,
        vertexShader: 'attribute vec4 cell;attribute vec4 road;attribute vec3 kind;void main(){vec4 s=vec4(position,1.)+vec4(normal,0.)+vec4(uv,0.,0.)+vec4(color.rgb,0.)+cell+road+vec4(kind,0.);gl_Position=vec4(s.xy*0.,0.,1.);}',
        fragmentShader: 'void main(){gl_FragColor=vec4(0.);}',
      })
    }
    const prevSh = renderer.shadowMap.enabled
    renderer.shadowMap.enabled = false
    renderer.setRenderTarget(tinyRT)
    let n = 0
    while (bgVBOs.length && n < 3) {
      const src = bgVBOs.pop()
      const pos = src.geometry.attributes.position
      if (!pos || !pos.array) continue // уже выгружено при обычном рендере
      const proxy = new T.Mesh(src.geometry, uMat)
      proxy.frustumCulled = false
      uScene.add(proxy)
      renderer.render(uScene, uCam)
      uScene.remove(proxy)
      n++
    }
    renderer.shadowMap.enabled = prevSh
    renderer.setRenderTarget(null)
  }

  return { warmVisible, stepIdle }
}
