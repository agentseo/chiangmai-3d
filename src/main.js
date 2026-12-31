import * as T from 'three'
import { airport } from './airport.js'
import { engines } from './engines.js'
import { grass } from './grass.js'
import { U, focus, inside, freeze } from './util.js'
import { pace } from './pace.js'
import { visits } from './visits.js'
import { loadCityData, buildHitGrid, buildRoadGrid } from './fast-data.js'
import { mergeTempleFar, createWarmer } from './opt-scene.js'
import { facadeArray, photoArray, stripArray, wallMaterial, roofMaterial } from './facades.js'
import { relief } from './relief.js'
import { mountBuildings, ground, water, mountRoads, pairs, Chunks } from './city.js'
import { landmarks } from './landmarks.js'
import { temples, solids } from './temples.js'
import { sky, mountains, trees } from './nature.js'
import { places } from './places.js'
import { totems, taken } from './totems.js'
import { sevens, placeDoors } from './seven.js'
import { board } from './board.js'
import { mirror } from './mirror.js'
import { contacts } from './contact.js'
import { traffic, street, people, signs, lanterns } from './life.js'
import { crowdAt, RUSH } from './traffic/engine.js'
import { pipeline } from './post.js'
import { legends } from './legends.js'
import { TALES } from './tales.js'
import { controls } from './controls.js'
import { levels } from './level.js'
import { bridges } from './bridges.js'
import { malls, TOWER } from './malls.js'
import { weather, WEATHER } from './weather.js'
import { cityMap } from './map.js'
import { walks } from './walks.js'
import { newYear, NEWYEAR } from './newyear.js'
import { kindName } from './kinds.js'
import { touch } from './touch.js'
import { lights } from './lights.js'
import { t, cur, LANGS, nameOf, onLang, setLang, apply, PLACE, GATE } from './i18n.js'
apply()
const $ = (s) => document.querySelector(s), qs = new URLSearchParams(location.search), shooting = qs.has('shots')
const say = (m) => { console.log(m); if (shooting) return fetch('/shot/log', { method: 'POST', body: String(m) }) }
addEventListener('error', (e) => say('ОШИБКА ' + e.message + ' ' + e.filename + ':' + e.lineno)); addEventListener('unhandledrejection', (e) => say('ОШИБКА ' + (e.reason?.stack || e.reason)))
if (shooting) for (const k of ['error', 'warn']) { const old = console[k]; let n = 0; console[k] = (...a) => { old(...a); if (n++ < 6) say(k + ': ' + a.join(' ').replace(/[\s\S]*?(ERROR:)/, '$1').slice(0, 900)) } }
const startHour = ((h) => (h >= 0 && h < 24 ? h : 17.35))(parseFloat(qs.get('hour')))
const bar = (k, t) => { $('#bar i').style.width = Math.round(k * 100) + '%'; if (t) $('#what').textContent = t }
const at = (lon, lat) => [(lon - 98.987) * 111320 * Math.cos((18.7883 * Math.PI) / 180), -(lat - 18.7883) * 110650]
const SPOTS = [
  [{ en: 'Tha Phae Gate', th: 'ประตูท่าแพ', ru: 'Тха Пхэ' }, 657, 59, [691, 4, 94], 3], [{ en: 'Chedi Luang', th: 'เจดีย์หลวง', ru: 'Чеди Луанг' }, -45, 149, [88, 46, 58], 24], [{ en: 'Three Kings', th: 'สามกษัตริย์', ru: 'Три короля' }, 37, -213, [37, 6, -178], 3], [{ en: 'Wat Phra Singh', th: 'วัดพระสิงห์', ru: 'Ват Пхра Синг' }, ...at(98.98142, 18.7886), [0, 0, 0], 8], [{ en: 'Si Phum Corner', th: 'แจ่งศรีภูมิ', ru: 'Угол Си Пхум' }, 650, -770, [735, 26, -850], 0], [{ en: 'Wat Chiang Man', th: 'วัดเชียงมั่น', ru: 'Ват Чианг Ман' }, 219.8, -607.7, [199, 9, -578], 6],
  [{ en: 'Wat Suan Dok', th: 'วัดสวนดอก', ru: 'Ват Суан Док' }, ...at(98.96765, 18.78822), [0, 0, 0], 12], [{ en: 'Maya and Rin Kham', th: 'เมญ่า รินคำ', ru: 'Maya и Rin Kham' }, -2055, -1500, [-1975, 34, -1400], 14], [{ en: 'One Nimman', th: 'วันนิมมาน', ru: 'One Nimman' }, -2012, -1293, [-2085, 30, -1235], 16], [{ en: 'Central Chiang Mai', th: 'เซ็นทรัล เชียงใหม่', ru: 'Central Festival' }, 3330, -1840, [3345, 42, -1655], 12], [{ en: 'Iron Bridge', th: 'ขัวเหล็ก', ru: 'Железный мост' }, 1856, 473, [1822, 9, 565], 1], [{ en: 'Nawarat Bridge', th: 'สะพานนวรัฐ', ru: 'Мост Наварат' }, 1833, 74, [1745, 16, 145], 2], [{ en: 'Whole city', th: 'ทั้งเมือง', ru: 'Весь город' }, 0, 0, [1450, 620, 900], 0],
]
for (const s of SPOTS) if (!s[3].some(Boolean)) s[3] = [s[1] + 85, 38, s[2] + 55]

// Декодирование изображений вне главного потока через createImageBitmap
const loadBmp = (url, flipY = true) => fetch(url).then((q) => { if (!q.ok) throw Error('нет файла ' + url); return q.blob() }).then((b) => createImageBitmap(b, { imageOrientation: flipY ? 'flipY' : 'none', premultiplyAlpha: 'none' }))
const imgEl = (n) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('нет файла ' + n)); i.src = n })
const runWorker = (w, msg) => new Promise((ok, no) => {
  const off = () => { w.removeEventListener('message', onMsg); w.removeEventListener('error', onErr); w.removeEventListener('messageerror', onErr) }
  const onMsg = (e) => { off(); e.data.error ? no(Error(e.data.error)) : ok(e.data.payload) }
  // Воркер не загрузился или упал: без этого страница ждала бы его вечно
  const onErr = (e) => { off(); w.terminate(); no(Error('worker.js: ' + (e.message || e.type))) }
  w.addEventListener('message', onMsg); w.addEventListener('error', onErr); w.addEventListener('messageerror', onErr); w.postMessage(msg)
})
const yieldFrame = () => new Promise((q) => requestAnimationFrame(q))

async function start() {
  const canvas = $('canvas'), r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: shooting })
  r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(58, 1, 0.5, 16000), post = pipeline(r)
  bar(0.04, t('l1'))

  // Запускаем параллельную загрузку data.bin, готовых масок и всех текстур
  const names = ['tile_dark', 'tile_clay', 'metal', 'concrete', 'asphalt', 'paving', 'grass', 'ground', 'brick', 'planks', 'plaster']
  const loadImgs = Object.fromEntries(names.map((n) => [n, imgEl(`tex/${n}.jpg`)]))
  const reliefImg = imgEl('tex/relief.jpg')
  let [{ raw, city }, skyBmp, satBmp, gmaskBmp, treeBmp, palmBmp] = await Promise.all([
    loadCityData('data.bin'),
    loadBmp('tex/sky.webp', true),
    loadBmp('ground.jpg', false),
    loadBmp('gmask.png', false),
    loadBmp('tex/tree.webp', true),
    loadBmp('tex/palm.webp', true),
  ])
  const I = {}; for (const n of names) I[n] = await loadImgs[n]
  U.relief.value = stripArray(await reliefImg, 7)
  const map = (i, rep = true, flip = true, cs = T.SRGBColorSpace) => {
    const tx = new T.Texture(i); tx.colorSpace = cs; tx.anisotropy = 8; tx.flipY = flip
    tx.wrapS = tx.wrapT = rep ? T.RepeatWrapping : T.ClampToEdgeWrapping; tx.needsUpdate = true; return tx
  }
  const tex = Object.fromEntries(names.map((n) => [n, map(I[n])]))
  tex.sat = map(satBmp, false, false)
  tex.gmask = map(gmaskBmp, false, false, T.NoColorSpace)
  tex.gmask.generateMipmaps = false; tex.gmask.minFilter = T.LinearFilter; tex.gmask.anisotropy = 1
  tex.tree = map(treeBmp, false, false)
  tex.palm = map(palmBmp, false, false)
  const skyTex = map(skyBmp, false, false)
  skyTex.generateMipmaps = false; skyTex.anisotropy = 1

  // Поднимаем пул из 4 воркеров: дома (4 потока) и дороги считаются параллельно, пока главный поток строит остальное
  const NW = Math.min(4, Math.max(2, navigator.hardwareConcurrency || 4))
  const workers = Array.from({ length: NW }, () => new Worker('worker.js', { type: 'module' }))
  const bMsgBase = { task: 'buildings', nWorkers: NW, nb: raw.nb, bHd: raw.bHd, bLays: raw.bLays, bRt: raw.bRt, bRc: raw.bRc, bWc: raw.bWc, bCoords: raw.bCoords, bOff: raw.bOff }
  const bPromises = workers.map((w, wid) => runWorker(w, { ...bMsgBase, wid }))
  const roadWorker = new Worker('worker.js', { type: 'module' })
  const rPromise = runWorker(roadWorker, { task: 'roads', nr: raw.nr, rK: raw.rK, rWd: raw.rWd, rKind: raw.rKind, rLen: raw.rLen, rHasY: raw.rHasY, rPts: raw.rPts, rYs: raw.rYs, rOne: raw.rOne, rN: raw.rN, rHasW: raw.rHasW, rWs: raw.rWs, rNf: raw.rNf, signals: city.furn.traffic_signals })

  bar(0.15, t('l2'))
  const air = sky(r, scene, skyTex, city.skyHu), hills = mountains(scene, city)
  ground(scene, city, tex); water(scene, city, tex)
  r.initTexture(tex.gmask); r.initTexture(tex.sat)
  await yieldFrame()
  const level = levels(city); bridges(scene, city); malls(scene, city)
  await yieldFrame()
  const marksSolid = landmarks(scene, city)
  await yieldFrame()

  bar(0.35, t('l3'))
  const facTex = facadeArray({ plaster: I.plaster, planks: I.planks, brick: I.brick })
  const rfTex = photoArray([I.tile_dark, I.tile_clay, I.metal, I.concrete])
  const wallM = wallMaterial(facTex)
  const roofM = roofMaterial(rfTex)
  r.initTexture(facTex); r.initTexture(rfTex); r.initTexture(U.relief.value)
  for (const n of names) delete I[n]
  await yieldFrame()
  const chunks = new Chunks()
  const holy = temples(scene, city, chunks, tex)
  chunks.flush(scene, wallM, roofM)
  await yieldFrame()
  mergeTempleFar(scene, 550, 700)
  await yieldFrame()

  // Плоские пространственные сетки домов и улиц (в ~10 раз меньше памяти, без вложенных массивов)
  const obb = (x, z, w, d, a) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x + (i * w * Math.cos(a) - j * d * Math.sin(a)) / 2, z + (i * w * Math.sin(a) + j * d * Math.cos(a)) / 2])
  const extraPolys = [...solids(city)]
  // Кад стоит по контуру с карты; у прочих моделей по фото стены берём из самих моделей, чтобы под навесами и портиками можно было пройти
  for (const m of [...city.malls, ...city.marks.filter((q) => q[0] === 'kad')]) extraPolys.push([m[1] / 10, pairs(m[2])])
  const plots = city.marks.map((m) => { const p = pairs(m[2]), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), p] })
  for (const w of city.water) if (w[0] === 1) extraPolys.push([1.2, pairs(w[1])])
  extraPolys.push(...marksSolid)
  extraPolys.push([41, obb(...TOWER, 5.6, 5.6, 0)], [20, obb(219.8, -607.7, 13, 13, 0)], [7, obb(37.1, -213.5, 12, 9, 0)])
  const { onRoad, streetAt } = buildRoadGrid(city.roads, city.names)
  const roar = engines(), port = airport(scene, city.air); extraPolys.push(...port.solids)
  const { hit } = buildHitGrid(raw, extraPolys), turf = grass(scene, (x, z) => onRoad(x, z, 0.2))
  const moat = city.water.filter((w) => w[0] === 2 || w[0] === 3).map((w) => { const p = pairs(w[1]), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]); return { p, a: Math.min(...xs), b: Math.max(...xs), c: Math.min(...zs), d: Math.max(...zs) } })
  // blocked — куда ничего не ставим (весь участок модели), wall — куда нельзя пройти
  const blocked = (x, z) => !!hit(x, z) || plots.some((q) => x > q[0] && x < q[1] && z > q[2] && z < q[3] && inside(x, z, q[4]))
  let shield = null; const wall = (x, z, y = 99) => !!hit(x, z, 1, 1.1) || (y < 4 && !!shield?.solid(x, z)) || (moat.some((m) => x > m.a && x < m.b && z > m.c && z < m.d && inside(x, z, m.p)) && !level.bridge(x, z, y) && !onRoad(x, z, 0, true))
  await yieldFrame()

  bar(0.55, t('l5'))
  const green = trees(scene, city.trees, tex)
  await yieldFrame()
  const st = street(scene, city, blocked, onRoad, level, (await rPromise).cross.poles.map((q) => [q.x, q.z]))
  await yieldFrame()
  const lots = places(scene, city, blocked, (x, z, m) => onRoad(x, z, m, true), tex)
  const tall = totems(scene, city.furn.totems, blocked, (x, z, m) => onRoad(x, z, m, true), taken(city, (await rPromise).cross.poles))
  await yieldFrame()

  // Забираем готовые буферы домов и дорог из воркеров
  bar(0.75, t('l4'))
  const [bResults, rResult] = await Promise.all([Promise.all(bPromises), rPromise])
  mountBuildings(scene, bResults, wallM, roofM)
  const eaves = new Float32Array(raw.nb); for (const q of bResults) for (let i = 0; i < q.eaveI.length; i++) eaves[q.eaveI[i]] = q.eaveV[i]
  const detail = relief(scene, raw, eaves, hit)
  const info = mountRoads(scene, rResult, tex)
  for (const w of workers) w.terminate()
  // Растр карты города строим в том же roadWorker уже фоном, не задерживая body.ready
  const mapRaw = { nb: raw.nb, bCoords: raw.bCoords, bOff: raw.bOff }
  const tiersPromise = runWorker(roadWorker, {
    task: 'map', box: city.box, air: city.air, greens: city.greens, yards: city.yards, water: city.water, walls: city.walls,
    malls: [...city.malls, ...city.marks], temples: city.temples, chedis: city.chedis,
    nb: raw.nb, bCoords: raw.bCoords, bOff: raw.bOff, nr: raw.nr, rK: raw.rK, rLen: raw.rLen, rPts: raw.rPts,
  }).then((res) => { roadWorker.terminate(); return res.tiers })
  raw = null
  await yieldFrame()

  bar(0.86, t('l6'))
  const cars = traffic(scene, city, info, RUSH, Math.round(RUSH * crowdAt(startHour)))
  await yieldFrame()
  const folk = people(scene, city, blocked, level)
  let doors; const sg = signs(scene, city.signs, r, (boards) => { doors = placeDoors(boards, hit, (x, z) => onRoad(x, z, 0, true)) }); detail.boards(sg.all)
  const shops7 = sevens(scene, doors, () => tales.sound.on)
  const sl = lanterns(scene)
  await yieldFrame()

  // Скан Ват Чианг Ман: загрузчик GLB/meshopt подгружается динамически только рядом с храмом (< 1350 м) или в shots
  let scanPromise = null, scanLoaded = false
  const loadScan = () => {
    if (scanPromise) return scanPromise
    scanPromise = import('./scan-loader.js').then(({ loadGlb }) => loadGlb('models/chiangman.glb')).then((g) => {
      g.scene.position.set(219.8, 0, -607.7)
      g.scene.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = o.receiveShadow = true; o.matrixAutoUpdate = false; o.updateMatrix()
          for (const m of [].concat(o.material)) { m.metalness = 0; m.roughness = Math.max(0.8, m.roughness); m.side = T.DoubleSide }
          freeze(o)
        }
      })
      scene.add(g.scene); scanLoaded = true; need = 3; say('скан Ват Чианг Ман на месте')
    }).catch((e) => say('скан не загрузился: ' + e.message))
    return scanPromise
  }
  if (shooting) loadScan()
  console.log({ ...green, ...st.count, ...lots.count, вывески: sg.count, столбы: tall.count })

  // ── Камера ──
  // Новая картинка: тени в углах, кривая AgX, отскок света. Прежняя — ?look=old
  // Медленно даже при чёткости 1: тень в углах выключается раньше, чем картинка станет мельче экрана
  // Простые фигуры вместо одетых: прежний вид или самая слабая ступень качества
  const thrift = () => { const u = post.uniforms; folk.plain = !u.look.value || (!u.nooks.value && gear.scale <= 0.75 && (gear.drops > 0 || gear.scale < gear.cap)) }
  const nooks = (v) => { post.uniforms.nooks.value = v; post.raw.resolveDepthBuffer = !!(v && post.uniforms.look.value); need = 3; thrift() }
  const setLook = (v) => { post.uniforms.look.value = +v; U.look.value = v ? 1 : 0; nooks(post.uniforms.nooks.value); air.look = v ? 1 : 0; air.set(hour); need = 3 }
  let need = 3, hour = startHour, crowdT = 0, crowd = Math.round(RUSH * crowdAt(startHour)), hintT = 0, toastT = 0
  const gait = () => { const w = document.body.dataset.mode === 'walk'; $('#gait span').textContent = t(w ? 'fly' : 'walk'); $('#up').setAttribute('aria-label', t(w ? 'jump' : 'up')) }; onLang(gait); gait()
  const pad = { x: 0, y: 0, lift: 0, run: false, id: null }, cls = document.body.classList, press = (id, v) => $(id).setAttribute('aria-pressed', v)
  const toast = (t, ms = 1100) => { $('#toast').textContent = t; cls.add('toast'); clearTimeout(toastT); toastT = setTimeout(() => cls.remove('toast'), ms) }, hint = () => { cls.add('hint'); clearTimeout(hintT); hintT = setTimeout(() => cls.remove('hint'), 9000) }
  const TOUR = [[[1080, 60, 160], [657, 5, 59], 9], [[720, 24, 60], [560, 8, 60], 9], [[120, 46, 60], [-45, 24, 149], 10], [[-130, 60, 290], [-45, 20, 149], 9], [[80, 14, -160], [37, 4, -213], 8], [[820, 60, -930], [560, 0, -640], 10], [[-300, 210, -380], [-1500, 0, -900], 11], [[-1960, 70, -1330], [-2070, 6, -1520], 10], [[900, 520, 1100], [-600, 0, -300], 12]]
  let passed = null
  const ctl = controls({ cam, canvas, pad, wall, hit, level, box: city.box, tourPath: TOUR, on: {
    mode: (m) => { document.body.dataset.mode = m; press('#walk', m === 'walk'); gait(); ctl.finger?.free(); hint() }, lock: (v) => { cls.toggle('locked', v); if (v) { cls.remove('nolock'); cls.add('once'); hint(); $('#found').hidden = true } }, nolock: () => { cls.add('nolock'); toast(t('drag')) }, tour: (v) => { press('#tour', v); passed = null; if (v) toast(t('tourhint'), 5000) }, sight: (i) => { const [x, , z] = TOUR[i][1], q = SPOTS.find((s) => Math.hypot(s[1] - x, s[2] - z) < 200); if (q && q !== passed && passed !== null) toast(nameOf(q[0]), 3500); passed = q || 0 }, speed: (v) => toast(t('speed') + ' ×' + v.toFixed(1)) } })
  const go = ctl.go, stopTour = ctl.stopTour
  // ── Находки ──
  const ny = newYear(scene, { wall, street: (x, z, m) => onRoad(x, z, m, true), calm: matchMedia('(prefers-reduced-motion: reduce)').matches })
  const say3 = (l) => l[LANGS.indexOf(cur())], tales = legends(scene, { city, wall, street: (x, z, m) => onRoad(x, z, m, true), on: (s, fresh) => { told = [s.id, fresh]; story(); clearTimeout(storyT); storyT = setTimeout(() => cls.remove('tale'), 11000) } })
  let told = null, storyT = 0; const story = () => { count(); if (!told) return; const [n, x] = TALES[told[0]]; $('#tale b').textContent = (told[1] ? t('newfind') + ' ' + tales.found.size + '/' + tales.total + ': ' : '') + say3(n); $('#tale span').textContent = say3(x); cls.add('tale') }, count = () => { $('#finds').textContent = `${t('finds')} ${tales.found.size}/${tales.total}` }
  const listFinds = () => $('#log ol').replaceChildren(...tales.spots.map((s) => { const [n, x, h] = TALES[s.id], got = tales.found.has(s.id), li = document.createElement('li'), b = document.createElement('button'), i = document.createElement('small'); b.type = 'button'; b.textContent = got ? say3(n) : '???'; i.textContent = say3(got ? x : h); b.append(i); b.classList.toggle('got', got); b.onclick = () => { $('#log').close(); stopTour(); guide.end(); canvas.focus({ preventScroll: true }); const p = tales.view(s); go(p, [s.x, 1.2, s.z]) }; li.append(b); return li }))
  $('#finds').onclick = () => { listFinds(); $('#log').showModal() }; $('#log .close').onclick = () => $('#log').close(); const hear = () => $('#sound').setAttribute('aria-pressed', tales.sound.on); $('#sound').onclick = () => { tales.sound.toggle(); hear() }; hear(); count(); onLang(() => { count(); if (cls.contains('tale')) story(); if ($('#log').open) listFinds() })
  // ── Доска записок ──
  const pins = board(scene, { wall, street: (x, z, m) => onRoad(x, z, m, true), ctl, busy: () => plan.open || !!document.querySelector('dialog[open]'), toast }); shield = pins
  // ── Погода ──
  const sky_ = weather(scene, air, level), setWeather = (n, now) => { sky_.set(n, now); for (const b of document.querySelectorAll('[data-weather]')) b.setAttribute('aria-pressed', b.dataset.weather === n); if (now) { air.set(hour); need = 3 } }
  for (const b of document.querySelectorAll('[data-weather]')) { const set = () => { b.title = t(b.dataset.weather); b.setAttribute('aria-label', b.title) }; set(); onLang(set); b.onclick = () => { setWeather(b.dataset.weather); toast(t(b.dataset.weather)) } }
  // ── Время суток ──
  // Сменился час — сменилось и число машин. Ползунок тянут: ждём, пока остановится
  const setHour = (h, now) => { hour = h; clearTimeout(crowdT); const people = () => { const n = Math.round(RUSH * crowdAt(hour)); cars.crowd(n, now || Math.abs(n - crowd) > 300); crowd = n }; if (now) people(); else crowdT = setTimeout(people, 250); air.set(h); r.shadowMap.needsUpdate = true; need = 3; const m = Math.round(h * 60), t = `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; $('#clock').textContent = $('#clock2').textContent = t; $('#time').value = h; $('#time').setAttribute('aria-valuetext', t) }
  $('#time').addEventListener('input', (e) => pickHour(+e.target.value)); for (const b of document.querySelectorAll('[data-hour]')) b.onclick = () => pickHour(+b.dataset.hour, true)
  // Телефон: панели спрятаны за двумя кнопками, открыта не больше чем одна
  const small = matchMedia('(max-width:760px),(max-height:520px)'), sheet = (n) => { for (const k of ['mtop', 'mdock']) { const v = k === n && !cls.contains(k); cls.toggle(k, v); $('#' + k).setAttribute('aria-expanded', v) } if (small.matches && !cls.contains('mtop')) { $('#found').hidden = true; $('#q').blur() } }
  $('#mtop').onclick = () => sheet('mtop'); $('#mdock').onclick = () => sheet('mdock'); canvas.addEventListener('pointerdown', () => sheet('')); $('#dock').addEventListener('click', (e) => e.target.closest('#spots button') && sheet('')); $('#modes').addEventListener('click', (e) => e.target.closest('button') && !e.target.closest('#names,#sound,#lant') && sheet(''))
  canvas.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && cls.add('once'))
  $('#walk').onclick = () => { ctl.setMode(ctl.mode === 'fly' ? 'walk' : 'fly'); ctl.lock() }; $('#tour').onclick = () => { if (ctl.tour) return ctl.cancel(); guide.end(); ctl.startTour() }; { const set = () => { $('#tour').title = t('tourhint') }; set(); onLang(set) }
  // ── Новый год: десять секунд до полуночи, потом салют, пока режим включён ──
  const ticker = (s, big) => { const e = $('#count'); e.textContent = s; e.className = big ? 'big' : ''; e.hidden = !s }
  const PARTY = { en: 'Chiang Mai Countdown', th: 'เคาท์ดาวน์เชียงใหม่', ru: 'Новый год в Чиангмае', x: 1833, z: 73, facts: NEWYEAR }
  // Час выбрал человек: начатый отсчёт до полуночи отменяется
  const pickHour = (h, now) => { if (ny.on) { ny.skip(); clearTimeout(partyT); ticker('') } setHour(h, now) }
  // back: праздник из ссылки. Место и час там уже заданы; отсчёт нужен, только если ссылку сняли до полуночи
  const setParty = (v, back = false) => {
    $('#ny').setAttribute('aria-pressed', v); clearTimeout(partyT); ticker(''); air.party = v; if (v && !back) guide.end()
    if (!v) { ny.stop(); setHour(hour); if (shown === PARTY) hideCard(); return }
    const count = !back || hour > 23.9; setHour(count ? 23.99 : qs.get('hour') === null ? 0 : hour); if (!back) { stopTour(); go([1874, 13, 268], [1838, 40, 70]); if (!small.matches) card(PARTY) }
    ny.start(count ? 12 : 0, { onTick: (n) => ticker(String(n), true), onMidnight: () => { setHour(0); ticker(t('happy').replace('{y}', cur() === 'th' ? ny.year + 543 : ny.year)); partyT = setTimeout(() => ticker(''), 7000) } })
  }
  let partyT = 0; $('#ny').onclick = () => setParty(!ny.on)
  $('#lant').onclick = () => { sl.visible = !sl.visible; sl.material.uniforms.on.value = sl.visible ? 1 : 0; $('#lant').setAttribute('aria-pressed', sl.visible) }
  $('#names').onclick = () => { const v = document.body.classList.toggle('noname'); $('#names').setAttribute('aria-pressed', !v) }
  $('#about').onclick = () => $('#src').showModal(); $('#src button').onclick = () => $('#src').close()
  $('#spots').append(...SPOTS.map(([n, x, z, p, y]) => { const b = document.createElement('button'); const set = () => (b.textContent = nameOf(n)); set(); onLang(set); b.onclick = () => { stopTour(); go(p, [x, y, z]); const at = all.find((v) => v.spot === n); at ? card(at) : hideCard() }; return b })); for (const b of document.querySelectorAll('[data-lang]')) b.onclick = () => setLang(b.dataset.lang)
  // ── Поиск и карточки мест ──
  const all = city.places.map((p) => ({ en: p[0], th: p[1], x: p[2] / 10, z: p[3] / 10, rank: p[4], wiki: p[5], ru: PLACE[p[0]] || p[6] || '' })).filter((p) => !/^(Mueang |Kingdom of )?Chiang ?[Mm]ai$|Festival$/.test(p.en)).concat(city.sights.filter((s) => s[0] === 'city_gate' && !city.places.some((p) => p[0] === s[1])).map((s) => ({ en: s[1], th: GATE[s[1]] || '', ru: PLACE[s[1]] || '', x: s[2] / 10, z: s[3] / 10, rank: 1.5 }))), shops = city.signs.map((s, no) => ({ en: s[0], th: '', x: s[1] / 10, z: s[2] / 10, rank: -1, a: s[3] / 100, no }))
  // 4Seas — не просто вывеска: у него есть факты, поэтому он среди мест
  { const i = shops.findIndex((p) => p.en === '4seas Nimman'); if (i >= 0) all.push({ ...shops.splice(i, 1)[0], rank: 1.4 }) }
  for (const [n, x, z] of SPOTS.slice(0, -1)) { const near = all.filter((p) => !p.top && p.rank >= 1.5 && Math.hypot(p.x - x, p.z - z) < 90 && !/^(Mueang )?Chiang Mai/.test(p.en)).sort((a, b) => b.rank - a.rank || Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0]; if (near) { near.top = true; near.spot = n; near.alt = [n.en, n.th, n.ru].join(' '); near.th ||= n.th; near.ru ||= n.ru } else all.push({ ...n, x, z, rank: 3, top: true, spot: n }) }
  const found = $('#found'), q = $('#q'); let list = []; const others = (p) => [p.en, p.th].filter((v) => v && v !== nameOf(p)).join(' · ')
  const pick = (p) => { sheet(''); found.hidden = true; q.blur(); stopTour(); if (p.a !== undefined) { let d = 13; while (d > 3 && hit(p.x + Math.sin(p.a) * d, p.z + Math.cos(p.a) * d, 3)) d -= 1; go([p.x + Math.sin(p.a) * d, 4.6, p.z + Math.cos(p.a) * d], [p.x, 3.4, p.z]) } else { const s = SPOTS.find((q2) => q2 !== SPOTS.at(-1) && Math.hypot(q2[1] - p.x, q2[2] - p.z) < 60); s ? go(s[3], [s[1], s[4], s[2]]) : go([p.x + 78, 44, p.z + 62], [p.x, 7, p.z]) } card(p) }
  q.addEventListener('input', () => { const s = q.value.trim().toLowerCase(); if (s.length < 2) { list = []; return (found.hidden = true) } const f = (l) => l.filter((p) => [p.en, p.th, p.ru, p.alt].some((v) => v?.toLowerCase().includes(s))); list = [...f(all).sort((a, b) => b.rank - a.rank), ...f(shops)].slice(0, 8); found.replaceChildren(...(list.length ? list.map((p) => { const b = document.createElement('button'); b.type = 'button'; b.append(nameOf(p)); const more = others(p); if (more) { const i = document.createElement('small'); i.textContent = more; b.append(i) } b.onclick = () => pick(p); return b }) : [Object.assign(document.createElement('p'), { textContent: t('none') })])); found.hidden = false }); $('#find').onsubmit = (e) => { e.preventDefault(); if (list[0]) pick(list[0]) }
  let cardId = 0, shown = null, told3 = null, facts3 = null
  const retold = () => (told3 ||= fetch('cards.json').then((v) => (v.ok ? v.json() : Promise.reject(Error(v.status)))).catch(() => { told3 = null; return {} }))
  let kinds3 = null; const kinds = () => (kinds3 ||= fetch('kinds.txt').then((v) => (v.ok ? v.text() : Promise.reject(Error(v.status)))).catch(() => { kinds3 = null; return '' }))
  const facts = () => (facts3 ||= fetch('facts.json').then((v) => (v.ok ? v.json() : Promise.reject(Error(v.status)))).catch(() => { facts3 = null; return {} }))
  // Начало статьи до конца предложения. В тайском предложения делит пробел
  const brief = (s) => { if (s.length <= 340) return s; const c = s.slice(0, 340), i = Math.max(...[...c.matchAll(/[.!?](?=\s+[\p{Lu}\p{Lo}])/gu)].map((m) => m.index + 1), 0); return i > 90 ? c.slice(0, i) : c.slice(0, Math.max(c.lastIndexOf(' '), 1)).replace(/[,;:(\s]+$/, '') + '…' }
  async function card(p) {
    lamps.close(); if (!p.story) guide.end()
    const el = $('#card'), id = ++cardId; el.hidden = false; shown = p; el.querySelector('h2').textContent = nameOf(p); el.querySelector('.th').textContent = others(p); const tx = el.querySelector('p'), a = el.querySelector('a'), im = el.querySelector('img'), own = el.querySelector('small'); tx.lang = cur(); tx.textContent = ''; if (p.story) tx.textContent = p.story[LANGS.indexOf(cur())]; if (p.no !== undefined) kinds().then((s) => { if (id === cardId) tx.textContent = kindName(s[p.no], LANGS.indexOf(cur())) }); a.hidden = im.hidden = own.hidden = true; im.onload = null; im.removeAttribute('src')
    // Факты лежат у нас (web/facts.json), поэтому читаются и без Википедии
    const li = el.querySelector('ul'), more = el.querySelector('h3'); li.replaceChildren(); li.hidden = more.hidden = true; el.scrollTop = 0
    if (!p.story) (p.facts ? Promise.resolve({ [p.en]: p.facts }) : facts()).then((d) => { const l = d[p.en]; if (id !== cardId || !l) return; li.lang = cur(); li.replaceChildren(...l.map((v) => Object.assign(document.createElement('li'), { textContent: v[LANGS.indexOf(cur())] }))); li.hidden = more.hidden = false })
    if (!p.wiki) return
    // Нет статьи на выбранном языке — показываем свой пересказ (web/cards.json), фото и ссылка остаются от статьи
    const said = p.story ? p.story[LANGS.indexOf(cur())] : p.wiki[LANGS.indexOf(cur())] ? '' : (await retold())[p.en]?.[LANGS.indexOf(cur())] || ''; if (id !== cardId) return
    if (said) { tx.lang = cur(); tx.textContent = said; own.hidden = !!p.story }
    const w = [cur(), 'en', 'th', 'ru'].find((l) => p.wiki[LANGS.indexOf(l)]); if (!w) return; const title = p.wiki[LANGS.indexOf(w)]; if (!said) tx.lang = w
    try { const q2 = await fetch(`https://${w}.wikipedia.org/api/rest_v1/page/summary/` + encodeURIComponent(title)); if (!q2.ok) throw Error(q2.status); const j = await q2.json(); if (id !== cardId) return; if (!said) tx.textContent = brief(j.extract || ''); a.href = j.content_urls?.desktop?.page || '#'; a.hidden = !j.content_urls; if (j.thumbnail) { im.onload = () => { if (id === cardId) im.hidden = false }; im.alt = nameOf(p); im.src = j.thumbnail.source } } catch { if (id === cardId && !said) { tx.lang = cur(); tx.textContent = t('offline') } }
  }
  // ── Ссылка на место: где стоим, куда смотрим, время, погода и открытая карточка. Языка в ссылке нет: у каждого свой ──
  const link = () => { const c = cam.position, u = new URL(location.pathname, location.href), s = u.searchParams; const e = ctl.busy() ? euTmp.setFromQuaternion(cam.quaternion, 'YXZ') : { x: ctl.pitch, y: ctl.yaw }; if (!guide.on || !ctl.busy()) s.set('at', [c.x, c.y, c.z].map((v) => v.toFixed(1)).concat(e.y.toFixed(3), e.x.toFixed(3)).join(',')); if (ctl.mode === 'walk') s.set('mode', 'walk'); s.set('hour', String(+hour.toFixed(2))); if (sky_.name !== 'clear') s.set('weather', sky_.name); if (ny.on) s.set('newyear', '1'); guide.link(s); lamps.link(s); if (shown && !shown.facts && !shown.story) s.set('place', shown.en); return u.href.replace(/%2C/g, ',') }
  $('#share').onclick = async () => {
    stopTour(); const url = link(); history.replaceState(null, '', url)
    if (matchMedia('(pointer: coarse)').matches && navigator.share) { try { return await navigator.share({ title: t('title'), url }) } catch (e) { if (e.name === 'AbortError') return } }
    let done = false; try { await navigator.clipboard.writeText(url); done = true } catch { const e = document.createElement('textarea'); e.value = url; e.style.cssText = 'position:fixed;opacity:0'; document.body.append(e); e.select(); try { done = document.execCommand('copy') } catch { /* покажем ссылку сами */ } e.remove() }
    done ? toast(t('copied'), 2200) : prompt(t('copyit'), url)
  }
  const openLink = () => { const q = lamps.fromLink(qs), walk = fromUrl(), show = () => { if (!qs.get('at')) ctl.look(...lamps.view(q.g)); lamps.begin(q) }; if (q) walk ? walk.then(show) : show() } // экскурсия догружается и открывает свою карточку: панель — после неё
  const fromUrl = () => {
    const go2 = guide.fromLink(qs); if (go2) { const a = (qs.get('at') || '').split(',').map(Number), own = a.length === 5 && a.every(Number.isFinite); if (own) ctl.put(a.slice(0, 3), a[3], a[4], qs.get('mode') === 'walk' ? 'walk' : 'fly'); return guide.begin(...go2, own ? 'stay' : 'set').catch(guide.oops) }
    const at5 = (qs.get('at') || '').split(',').map(Number), s = tales.spots.find((v) => v.id === qs.get('find')), full = at5.length === 5 && at5.every(Number.isFinite), near = (v) => (full ? Math.hypot(v.x - at5[0], v.z - at5[2]) : 0)
    // Одинаковых названий много: берём ближайшее к точке ссылки, а рядом с ней место с описанием важнее магазина
    const name = qs.get('place'), by = (l) => l.filter((v) => v.en === name).sort((a, b) => near(a) - near(b))[0], p = [by(all), by(shops)].filter(Boolean).sort((a, b) => Math.max(260, near(a)) - Math.max(260, near(b)))[0]
    if (full) ctl.put(at5.slice(0, 3), at5[3], at5[4], qs.get('mode') === 'walk' ? 'walk' : 'fly')
    else if (s) ctl.look(tales.view(s), [s.x, 1.2, s.z])
    else if (p) return pick(p)
    else return
    if (p) card(p)
  }
  const hideCard = () => { $('#card').hidden = true; cardId++; shown = null; guide.end() }; $('#card button').onclick = () => { if (guide.on && ctl.busy()) ctl.cancel(); hideCard() }
  onLang(() => { if (shown) card(shown); if (!found.hidden) q.dispatchEvent(new Event('input')) })
  // ── Карта ──
  const euTmp = new T.Euler()
  const plan = cityMap(city, { raw: mapRaw, tiersPromise, places: all, shops, cars: cars.cars, flow: cars.streets, signals: () => lamps.spots(), player: () => ({ x: cam.position.x, z: cam.position.z, y: cam.position.y, yaw: ctl.tour || ctl.busy() ? euTmp.setFromQuaternion(cam.quaternion, 'YXZ').y : ctl.yaw }), walks: () => guide.lines(), blank: () => guide.choosing, pick: (p) => { if (p.walk) return guide.tap(p); if (p.sig !== undefined) { openMap(false, true); return lamps.open(p.sig, 'go') } openMap(false); pick(p) }, go: (x, z) => { openMap(false); if (ctl.mode === 'walk') ctl.land(x, z, undefined, 99); else { const y = Math.max(45, Math.min(180, cam.position.y)), dx = -Math.sin(ctl.yaw), dz = -Math.cos(ctl.yaw); go([x - dx * y, y, z - dz * y], [x, 0, z]) } } })
  const guide = walks({ scene, ctl, level, all, card, hideCard, openMap, map: () => plan, toast, sheet, stopOther: () => { stopTour(); found.hidden = true } })
  const lamps = lights({ cam, canvas, ctl, cars, city, stop: (await rPromise).cross.stop, hit, go, toast, onOpen: () => { if (!guide.on) hideCard(); sheet(''); found.hidden = true }, busy: () => plan.open || !!document.querySelector('dialog[open]') })
  let wasLocked = false
  // free: после карты мышь остаётся свободной, чтобы нажимать кнопки экскурсии
  function openMap(v, free = false) { if (v === plan.open) return; if (v) { wasLocked = ctl.locked; ctl.paused = true; ctl.stopTour(); ctl.unlock(); ctl.finger.drop() } plan.show(v); cls.toggle('mapped', v); if (!v) { guide.closed(); if (free) wasLocked = false; ctl.paused = false; canvas.focus({ preventScroll: true }); need = 2; if (wasLocked) ctl.lock() } }
  for (const e of document.querySelectorAll('#top,#dock,#card,#sig,#marks')) { e.addEventListener('click', (v) => { if (v.detail && v.target.closest('button') && !$('#src').open && !$('#log').open && !plan.open) canvas.focus({ preventScroll: true }) }); e.addEventListener('pointerup', (v) => v.target.type === 'range' && e.id !== 'sig' && setTimeout(() => canvas.focus({ preventScroll: true }))) }
  $('#mini').onclick = () => openMap(true); $('#map header button:not(#flow)').onclick = () => openMap(false)
  addEventListener('keydown', (e) => { if ($('#src').open || $('#log').open || $('#board').open || e.ctrlKey || e.altKey || e.metaKey) return; const typed = document.activeElement?.tagName === 'INPUT' && document.activeElement.type === 'search'; const f = document.activeElement, game = plan.open || ctl.locked || !f || f === document.body || f === canvas; if (e.code === 'Tab' && !e.shiftKey && game && !guide.choosing) { e.preventDefault(); if (!e.repeat) openMap(!plan.open); return } if (typed) return; if (e.code === 'KeyL' && !e.repeat && !plan.open) return lamps.key(); if (e.code === 'Escape' && !plan.open && lamps.on !== null) return lamps.close(); if (e.code === 'KeyM' && !e.repeat) openMap(!plan.open); else if (e.code === 'Escape' && plan.open) { wasLocked = false; openMap(false) } else if (/^(Digit[123]|KeyN)$/.test(e.code) && !plan.open) { const [h, n] = { 1: [11, 'day'], 2: [17.35, 'sunset'], 3: [20, 'evening'], N: [1, 'night'] }[e.code.at(-1)]; pickHour(h, true); toast(t(n)) } else if (e.code === 'Digit4' && !plan.open && !e.repeat) { const n = WEATHER[(WEATHER.indexOf(sky_.name) + 1) % WEATHER.length]; setWeather(n); toast(t(n)) } })
  // Подписи главных мест (не пересчитываем DOM, если камера не двигалась)
  const marks = all.filter((p) => p.rank >= 1.5 && !/^(Mueang )?Chiang Mai( Province| City)?$|Food Stalls|Market$|Festival/.test(p.en)).map((p) => { const b = document.createElement('button'); b.className = 'mark'; const set = () => (b.textContent = nameOf(p)); set(); onLang(set); b.onclick = () => pick(p); b.style.display = 'none'; $('#marks').append(b); return { p, b, on: false, tx: '' } }), v3 = new T.Vector3()
  const nearM = marks.map((m) => [0, m]), busyM = []
  let lpx = 1e9, lpy = 0, lpz = 0, lqx = 0, lqy = 0, lqz = 0, lmode = '', lshown = null
  const labels = () => {
    const cp = cam.position, cq = cam.quaternion
    if (Math.abs(cp.x - lpx) < 0.05 && Math.abs(cp.y - lpy) < 0.05 && Math.abs(cp.z - lpz) < 0.05 && Math.abs(cq.x - lqx) < 1e-4 && Math.abs(cq.y - lqy) < 1e-4 && Math.abs(cq.z - lqz) < 1e-4 && lmode === ctl.mode && lshown === (shown || lamps.on)) return
    lpx = cp.x; lpy = cp.y; lpz = cp.z; lqx = cq.x; lqy = cq.y; lqz = cq.z; lmode = ctl.mode; lshown = shown || lamps.on
    const w = innerWidth, h = innerHeight, lim = Math.min(1900, 260 + cp.y * 22), fly = ctl.mode === 'fly'
    for (let i = 0; i < nearM.length; i++) { const m = nearM[i][1]; nearM[i][0] = Math.hypot(m.p.x - cp.x, m.p.z - cp.z, cp.y) / (m.p.rank === 2 ? 1 : 1.2) }
    nearM.sort((a, b) => a[0] - b[0]); busyM.length = 0; let n = 0
    for (let i = 0; i < nearM.length; i++) {
      const d = nearM[i][0], m = nearM[i][1]; let ok = false
      if (fly && d < lim && d > 25 && n < 11) {
        v3.set(m.p.x, 24, m.p.z).project(cam); const x = ((v3.x + 1) * 0.5) * w, y = ((1 - v3.y) * 0.5) * h
        if (v3.z < 1 && x > 60 && x < w - 60 && y > 80 && y < h - 150 && !(x > w - 320 && y < 380) && !((shown || lamps.on !== null) && x < 400 && y < 560)) {
          let clash = false; for (let j = 0; j < busyM.length; j += 2) if (Math.abs(busyM[j] - x) < 130 && Math.abs(busyM[j + 1] - y) < 30) { clash = true; break }
          if (!clash) { ok = true; n++; busyM.push(x, y); const tr = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; if (tr !== m.tx) { m.tx = tr; m.b.style.transform = tr } }
        }
      }
      if (ok !== m.on) { m.on = ok; m.b.style.display = ok ? '' : 'none' }
    }
  }
  canvas.addEventListener('webglcontextrestored', () => location.reload())
  // ── Кадр ──
  const size = () => { const w = shooting ? 1600 : Math.max(1, innerWidth), h = shooting ? 900 : Math.max(1, innerHeight), k = shooting ? 1 : Math.min(devicePixelRatio, gear.scale); r.setPixelRatio(k); r.setSize(w, h, !shooting); cam.aspect = w / h; cam.updateProjectionMatrix(); post.resize(Math.round(w * k), Math.round(h * k)) }
  let slow = 0.016; const gear = pace(Math.min(1.5, devicePixelRatio || 1)); addEventListener('resize', size); size()
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ground0 = new T.Vector3(), lastS = new T.Vector3(1e9, 0, 0), prevEye = new T.Vector3(1e9, 0, 0); let lastR = 0
  let shade = null, glass = null, lake = null
  function frame(dt, t) {
    U.time.value = t
    if (!scanLoaded && !scanPromise && Math.hypot(cam.position.x - 219.8, cam.position.z + 607.7) < 1350) loadScan()
    const stepMove = prevEye.distanceTo(cam.position); prevEye.copy(cam.position)
    // Обновляем пирамиду видимости ДО трафика, чтобы машины отсекались по актуальной камере
    focus(cam.position, 1, need > 0, cam)
    cars.update(Math.min(dt, 0.1), t, cam.position)
    lots.update(cam.position); turf.update(cam.position); port.update(Math.min(dt, 0.1), hour, cam.position); roar.update(port.flights.list, cam, dt, tales.sound.on); ny.update(Math.min(dt, 0.1), cam, tales.sound.on)
    st.updateWires(cam.position, need > 0)
    tales.update(Math.min(dt, 0.1), t, cam.position, cam.getWorldDirection(v3), hour, calm)
    folk.update(tales.hush ? 0 : Math.min(dt, 0.1), cam.position)
    sg.update(cam.position, shooting)
    pins.update(cam.position); shops7.update(Math.min(dt, 0.1), cam.position, t)
    detail.update(cam.position, shooting || need > 0)
    // Резьбу храмов не строим в момент быстрого перелёта (экономит 30-40 мс рывки), но выгружаем и строим сразу при замедлении или на высоте
    if (shooting || stepMove < 12 || cam.position.y > 400) holy.update(cam.position, shooting)
    if (sky_.update(dt, cam.position, cam.getWorldDirection(v3))) { air.set(hour); r.shadowMap.needsUpdate = true }
    // Тени: не перерисовываем 4096x4096 карту вхолостую на высоте без движущихся теней; при движении сдвигаем с запасом 25%
    const d = cam.getWorldDirection(v3), up = Math.max(1.7, cam.position.y), g = d.y < -0.03 ? Math.min(up / -d.y, 900) : 900
    ground0.copy(cam.position).addScaledVector(d, Math.min(g, 60 + up * 4) * 0.8)
    const rad = 90 + Math.min(g, 60 + up * 4) * 0.95, step = Math.pow(1.35, Math.round(Math.log(rad) / Math.log(1.35)))
    const hasDyn = up < 130 && (cars.nearCount() > 0 || folk.visibleCount() > 0 || port.near(cam.position, 700))
    const hz = hasDyn ? (up < 50 ? 6 : 3) : 0
    if (need > 0 || lastS.distanceTo(ground0) > step * 0.22 || lastR !== step || (hz > 0 && Math.floor(t * hz) !== Math.floor((t - dt) * hz))) {
      air.follow(ground0, step); lastS.copy(ground0); lastR = step; r.shadowMap.needsUpdate = true
    }
    st.pools.visible = U.night.value > 0.02
    const o = post.uniforms; o.expo.value = air.expo; o.cut.value = 1.15 - 0.35 * U.night.value; o.warm.value = Math.max(air.dusk, U.night.value * 0.7)
    post.aim(cam, scene.fog.density, U.night.value); shade?.sync(cam.position.y < 120); glass?.draw(r, cam, need > 0 || shooting)
    r.setRenderTarget(post.raw); r.clear(); r.render(scene, cam); post.finish()
    if (need > 0) need--
  }
  const ray = new T.Raycaster(), ndc = new T.Vector2()
  ctl.finger = touch({ canvas, pad, el: $('#pad'), knob: $('#pad i'), up: $('#up'), down: $('#down'), start: () => { ctl.cancel(); cls.add('once') }, tap: (x, y) => lamps.tap(x, y), aim: (x, y) => { ray.setFromCamera(ndc.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), cam); ctl.jump(ray.ray.direction) } }); $('#gait').onclick = () => $('#walk').click()
  // Подписи мест не мешают вести пальцем: сдвинул — это взгляд или ход, коснулся — открыл место
  { let m0 = null, slid = false; const mk = $('#marks'); mk.addEventListener('pointerdown', (e) => { slid = false; m0 = null; if (e.pointerType === 'mouse') return; m0 = [e.pointerId, e.clientX, e.clientY]; ctl.press(e) }); addEventListener('pointermove', (e) => { if (m0?.[0] === e.pointerId && Math.hypot(e.clientX - m0[1], e.clientY - m0[2]) > 10) slid = true }); mk.addEventListener('click', (e) => { if (slid && e.detail) { e.stopPropagation(); e.preventDefault() } slid = false }, true) }
  ctl.look([1010, 105, 330], [430, 0, -40]); setHour(hour); setLook(qs.get('look') !== 'old'); if (qs.get('newyear') === '1') setParty(true, !!(qs.get('at') || guide.fromLink(qs))); if (WEATHER.includes(qs.get('weather'))) setWeather(qs.get('weather'), true)
  openLink()
  // Выставляем начальную видимость и порционно компилируем только шейдеры первого кадра; остальное и VBO — фоном после body.ready
  focus(cam.position, 1, true, cam)
  cars.update(0.016, 0, cam.position)
  shade = contacts(scene); lake = scene.getObjectByName('lake'); glass = mirror(scene, city.water, () => [lake, turf.mesh, st.pools, ...shade.list.map((q) => q[0])])
  const warmer = createWarmer(r, scene, cam, post.raw)
  if (!shooting) await warmer.warmVisible()
  bar(0.97, ''); await yieldFrame(); frame(0.016, 0); bar(1, ''); document.body.classList.add('ready'); if (!shooting) visits(cur())
  // Одетые прохожие: только когда город уже открыт. Не пришли — остаются простые фигуры
  const dressed = () => { if (navigator.connection?.saveData || !post.uniforms.look.value) return; import('./folk.js').then((m) => m.folk(scene, matchMedia('(pointer: coarse)').matches ? 10 : 24)).then(async (w) => {
    // Шейдеры собираем заранее, модель при этом скрыта: иначе ближайший кадр ждал бы сборку
    const q = w.list[0].im, was = r.getRenderTarget(); r.setRenderTarget(post.raw); const a = r.compileAsync(q, cam, scene); q.material = q.customDepthMaterial; const d = r.compileAsync(q, cam, scene); q.material = w.mat; r.setRenderTarget(was); await Promise.all([a, d])
    for (const { im } of w.list) shade.add(im); folk.dress(w) }).catch((e) => console.warn('прохожие остались простыми:', e.message)) }
  if (!shooting) (window.requestIdleCallback || ((f) => setTimeout(f, 1500)))(dressed, { timeout: 6000 })
  if (shooting) { await loadScan(); return shots() }
  let last = performance.now(), T0 = last, tick = 0, place = '', mpx = 1e9, mpz = 0, myaw = 0
  const loop = (now) => {
    requestAnimationFrame(loop); const gap = now - last, dt = Math.min(0.1, gap / 1000); last = now; if (gap > 1000 || document.hidden || plan.open) T0 += gap // вкладку скрыли или открыли карту: время сцены стоит, а не прыгает
    if (document.hidden) return; if (plan.open) { slow = 0; roar.update([], cam, 0.05, false); ny.quiet(); shops7.bell.quiet(); return }
    ctl.move(dt); guide.update(cam.position.x, cam.position.z); frame(dt, (now - T0) / 1000); labels(); lamps.update(now)
    if (dt < 0.032) warmer.stepIdle()
    const movedMini = Math.abs(cam.position.x - mpx) > 0.4 || Math.abs(cam.position.z - mpz) > 0.4 || Math.abs(ctl.yaw - myaw) > 0.01
    if (++tick % (movedMini ? 3 : 10) === 0) { mpx = cam.position.x; mpz = cam.position.z; myaw = ctl.yaw; plan.drawMini() }
    if (tick % 20 === 0) { if (shown && !shown.story && !ctl.busy() && Math.hypot(shown.x - cam.position.x, shown.z - cam.position.z) > 260) hideCard(); const n = cam.position.y < 260 ? streetAt(cam.position.x, cam.position.z) : ''; if (n !== place) $('#where').textContent = place = n }
    slow = slow * 0.97 + dt * 0.03
    if (now - T0 > 4000) {
      const u = post.uniforms, a = gear.step(slow, now, { mirror: glass.on && glass.near < 170, look: u.look.value, nooks: u.nooks.value })
      if (a === 'mirror') glass.on = false; else if (a === 'dark') nooks(0); else if (a === 'shade') nooks(1); else if (a === 'size') size()
      if (a) { slow = 0.016; thrift() }
    }
  }
  requestAnimationFrame(loop)
  Object.assign(window, { cm: { plan, target: T.WebGLRenderTarget, white: () => new T.MeshBasicMaterial({ side: T.DoubleSide, fog: false }), glass, shade, shops7, pins, guide, setLook, relief: (v) => { U.look.value = v; need = 3 }, nooks, look: () => ({ look: post.uniforms.look.value, nooks: post.uniforms.nooks.value, depth: post.raw.resolveDepthBuffer }), late: U.late, ny, setParty, st, port, roar, turf, detail, boards: sg.all, ray: () => new T.Raycaster(), tales, level, lots, tall, holy, folk, weather: sky_, setWeather, cars, cam, ctl, scene, r, setHour, go, hit, wall, onRoad, map: plan, lamps, openMap, city, all, setLang } })
  async function shots() {
    let t = 10; for (const s of qs.get('shots').split('|').filter((q2) => q2.includes(':'))) { const [n, v] = s.split(':'), a = v.split(',').map(Number); cam.fov = a[7] || 48; cam.updateProjectionMatrix(); setHour(a[6], true); cam.position.set(a[0], a[1], a[2]); cam.lookAt(a[3], a[4], a[5]); sl.visible = !!a[8]; sl.material.uniforms.on.value = a[8] ? 1 : 0; if (a[8]) t = 95; setWeather(WEATHER[a[9] || 0], true); await new Promise((q2) => setTimeout(q2, 60)); for (let i = 0; i < 1500 && (i < 4 || !cars.settled); i++) { cars.update(0.01, (t += 0.01), cam.position); await new Promise((q2) => setTimeout(q2, 10)) } need = 4; const t0 = performance.now(); for (let i = 0; i < 12; i++) { if (a[10] && i === 11) sky_.strike(cam.position, cam.getWorldDirection(v3)); frame(0.05, (t += 0.05)) } const gx = r.getContext(), px = new Uint8Array(4); gx.readPixels(0, 0, 1, 1, gx.RGBA, gx.UNSIGNED_BYTE, px); const ms = (performance.now() - t0) / 12; r.info.autoReset = false; r.info.reset(); frame(0.05, (t += 0.05)); const { calls, triangles } = r.info.render; r.info.autoReset = true; const b = await new Promise((q2) => canvas.toBlob(q2, 'image/jpeg', 0.93)); await fetch('/shot/' + n + '.jpg', { method: 'POST', body: b }); await say(`${n}: ${ms.toFixed(1)} мс/кадр, вызовов ${calls}, треугольников ${(triangles / 1e6).toFixed(2)} млн`) }
    if (qs.has('perf')) { const groups = {}; scene.traverse((o) => { if (o.isMesh || o.isLineSegments) { const k = o.name.replace(/\d$/, '') || (o.isInstancedMesh ? 'inst' : o.material.customProgramCacheKey?.().slice(0, 9) || 'mesh'); (groups[k] ||= []).push(o) } }); const gx = r.getContext(), px = new Uint8Array(4), time = (sh) => { let t0; for (let i = 0; i < 13; i++) { if (i === 3) { gx.readPixels(0, 0, 1, 1, gx.RGBA, gx.UNSIGNED_BYTE, px); t0 = performance.now() } need = 0; r.shadowMap.needsUpdate = sh; U.time.value += 0.01; r.setRenderTarget(post.raw); r.clear(); r.render(scene, cam); post.finish() } gx.readPixels(0, 0, 1, 1, gx.RGBA, gx.UNSIGNED_BYTE, px); return ((performance.now() - t0) / 10).toFixed(1) }; await say('PERF с тенями ' + time(true) + ', без обновления теней ' + time(false)); for (const [k, l] of Object.entries(groups)) { const on = l.filter((o) => o.visible); on.forEach((o) => (o.visible = false)); const v = time(false); on.forEach((o) => (o.visible = true)); await say('  без ' + k + ' ' + v) } }
    await say('done')
  }
}
start().catch(async (e) => { $('#what').textContent = t('fail') + e.message; await say('ОШИБКА ' + e.stack); if (shooting) say('done') })
