import * as T from 'three'
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { U, focus, inside } from './util.js'
import { facadeArray, photoArray, wallMaterial, roofMaterial } from './facades.js'
import { buildings, ground, water, roads, pairs, Chunks } from './city.js'
import { temples, solids } from './temples.js'
import { sky, mountains, trees } from './nature.js'
import { traffic, street, people, signs, lanterns } from './life.js'
import { pipeline } from './post.js'
import { controls } from './controls.js'
import { cityMap } from './map.js'
import { t, cur, LANGS, nameOf, street as streetName, onLang, setLang, apply, PLACE, GATE } from './i18n.js'
apply()
const $ = (s) => document.querySelector(s), qs = new URLSearchParams(location.search), shooting = qs.has('shots')
const say = (m) => { console.log(m); if (shooting) return fetch('/shot/log', { method: 'POST', body: String(m) }) }
addEventListener('error', (e) => say('ОШИБКА ' + e.message + ' ' + e.filename + ':' + e.lineno)); addEventListener('unhandledrejection', (e) => say('ОШИБКА ' + (e.reason?.stack || e.reason)))
if (shooting) for (const k of ['error', 'warn']) { const old = console[k]; let n = 0; console[k] = (...a) => { old(...a); if (n++ < 6) say(k + ': ' + a.join(' ').replace(/[\s\S]*?(ERROR:)/, '$1').slice(0, 900)) } }
const bar = (k, t) => { $('#bar i').style.width = Math.round(k * 100) + '%'; if (t) $('#what').textContent = t }
const at = (lon, lat) => [(lon - 98.987) * 111320 * Math.cos((18.7883 * Math.PI) / 180), -(lat - 18.7883) * 110650]
// Точки, куда можно перелететь: [название, x, z, откуда смотреть, высота взгляда]
const SPOTS = [
  [{ en: 'Tha Phae Gate', th: 'ประตูท่าแพ', ru: 'Тха Пхэ' }, 657, 59, [691, 4, 94], 3], [{ en: 'Chedi Luang', th: 'เจดีย์หลวง', ru: 'Чеди Луанг' }, -45, 149, [88, 46, 58], 24], [{ en: 'Three Kings', th: 'สามกษัตริย์', ru: 'Три короля' }, 37, -213, [37, 6, -178], 3], [{ en: 'Wat Phra Singh', th: 'วัดพระสิงห์', ru: 'Ват Пхра Синг' }, ...at(98.98142, 18.7886), [0, 0, 0], 8], [{ en: 'Si Phum Corner', th: 'แจ่งศรีภูมิ', ru: 'Угол Си Пхум' }, 650, -770, [735, 26, -850], 0], [{ en: 'Wat Chiang Man', th: 'วัดเชียงมั่น', ru: 'Ват Чианг Ман' }, 219.8, -607.7, [199, 9, -578], 6],
  [{ en: 'Wat Suan Dok', th: 'วัดสวนดอก', ru: 'Ват Суан Док' }, ...at(98.96765, 18.78822), [0, 0, 0], 12], [{ en: 'Maya and Rin Kham', th: 'เมญ่า รินคำ', ru: 'Maya и Rin Kham' }, ...at(98.96733, 18.80203), [0, 0, 0], 8], [{ en: 'Whole city', th: 'ทั้งเมือง', ru: 'Весь город' }, 0, 0, [1450, 620, 900], 0],
]
for (const s of SPOTS) if (!s[3].some(Boolean)) s[3] = [s[1] + 85, 38, s[2] + 55]
async function start() {
  const canvas = $('canvas'), r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: shooting })
  r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(58, 1, 0.5, 16000), post = pipeline(r)
  bar(0.03, t('l1'))
  const img = (n) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error('нет файла ' + n)); i.src = n })
  const names = ['tile_dark', 'tile_clay', 'metal', 'concrete', 'asphalt', 'paving', 'grass', 'ground', 'brick', 'planks', 'plaster'], load = Object.fromEntries(names.map((n) => [n, img(`tex/${n}.jpg`)]))
  const [city, hdr, sat, tree, palm] = await Promise.all([fetch('city.bin').then((q) => new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).json()), new HDRLoader().loadAsync('tex/sky.hdr'), img('ground.jpg'), img('tex/tree.webp'), img('tex/palm.webp')])
  const I = {}; for (const n of names) I[n] = await load[n]
  const map = (i, rep = true) => { const t = new T.Texture(i); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; else t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.needsUpdate = true; return t }
  const tex = Object.fromEntries(names.map((n) => [n, map(I[n])])); tex.sat = map(sat, false); tex.sat.flipY = false; tex.tree = map(tree, false); tex.palm = map(palm, false)
  bar(0.1, t('l2')); const air = sky(r, scene, hdr), hills = mountains(scene, city)
  ground(scene, city, tex); water(scene, city, tex); const info = roads(scene, city, tex)
  bar(0.16, t('l3')); const wallM = wallMaterial(facadeArray({ plaster: I.plaster, planks: I.planks })), roofM = roofMaterial(photoArray([I.tile_dark, I.tile_clay, I.metal, I.concrete])), chunks = new Chunks()
  await buildings(scene, city.buildings, wallM, roofM, (k) => bar(0.16 + 0.6 * k), chunks)
  bar(0.78, t('l4')); await new Promise((q) => setTimeout(q)); temples(scene, city, chunks, tex); chunks.flush(scene, wallM, roofM)
  // Сетка домов: чтобы не ходить сквозь стены и не ставить столбы внутрь
  const grid = new Map(), put = (g, r2) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const p of r2) { a = Math.min(a, p[0]); b = Math.max(b, p[0]); c = Math.min(c, p[1]); d = Math.max(d, p[1]) } const o = { r: r2, h: g }; for (let i = Math.floor(a / 40); i <= Math.floor(b / 40); i++) for (let j = Math.floor(c / 40); j <= Math.floor(d / 40); j++) { const k = i * 4096 + j; grid.get(k)?.push(o) || grid.set(k, [o]) } }
  for (const b of city.buildings) put(b[0] / 10, pairs(b[5])); const obb = (x, z, w, d, a) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x + (i * w * Math.cos(a) - j * d * Math.sin(a)) / 2, z + (i * w * Math.sin(a) + j * d * Math.cos(a)) / 2])
  for (const [h, ring] of solids(city)) put(h, ring); put(20, obb(219.8, -607.7, 13, 13, 0)); put(7, obb(37.1, -213.5, 12, 9, 0))
  const hit = (x, z, y = 1) => { for (const o of grid.get(Math.floor(x / 40) * 4096 + Math.floor(z / 40)) || []) if (y < o.h && inside(x, z, o.r)) return o; return null }, moat = city.water.filter((w) => w[0] === 2).map((w) => pairs(w[1])), blocked = (x, z) => !!hit(x, z)
  // Сетка улиц: по ней переходим ров и убираем фонари с проезжей части
  const lanes = new Map(); for (const [k, w, , id, pd] of city.roads) { const p = pairs(pd); for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20) || 1, s = [...a, ...b, w / 20, k, id]; for (let j = 0; j <= n; j++) { const q = Math.floor((a[0] + ((b[0] - a[0]) * j) / n) / 40) * 4096 + Math.floor((a[1] + ((b[1] - a[1]) * j) / n) / 40), l = lanes.get(q) || lanes.set(q, []).get(q); if (l.at(-1) !== s) l.push(s) } } }
  const onRoad = (x, z, m = 0) => { const i = Math.floor(x / 40), j = Math.floor(z / 40); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const [ax, az, bx, bz, w] of lanes.get((i + a) * 4096 + j + b) || []) { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < w + m) return true } return false }
  // Название ближайшей улицы для подписи под мини-картой
  const streetAt = (x, z) => { const i = Math.floor(x / 40), j = Math.floor(z / 40); let best = 28, n = -1; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const [ax, az, bx, bz, , , id] of lanes.get((i + a) * 4096 + j + b) || []) { if (id < 0) continue; const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(x - ax - dx * t, z - az - dz * t); if (d < best) (best = d), (n = id) } return n < 0 ? '' : streetName(city.names[n]) }
  const wall = (x, z) => blocked(x, z) || (moat.some((m) => inside(x, z, m)) && !onRoad(x, z, 2.5))
  bar(0.85, t('l5')); await new Promise((q) => setTimeout(q)); const green = trees(scene, city.trees, tex), st = street(scene, city, blocked, onRoad)
  bar(0.92, t('l6')); await new Promise((q) => setTimeout(q)); const cars = traffic(scene, city, info), folk = people(scene, city, blocked), sg = signs(scene, city.signs), sl = lanterns(scene)
  // Настоящий скан чеди Ват Чианг Ман (Sketchfab / Objaverse, CC BY 4.0)
  const gl = new GLTFLoader(); gl.setMeshoptDecoder(MeshoptDecoder)
  const scan = gl.loadAsync('models/chiangman.glb').then((g) => { const b = new T.Box3().setFromObject(g.scene), top = new T.Vector3(0, -1e9, 0), v = new T.Vector3(); g.scene.traverse((o) => { if (o.isMesh) for (let i = 0; i < o.geometry.attributes.position.count; i++) { v.fromBufferAttribute(o.geometry.attributes.position, i).applyMatrix4(o.matrixWorld); if (v.y > top.y) top.copy(v) } })
    // Шпиль ставим в центр контура с карты, всё вокруг чеди срезаем
    const [px, pz, R] = [219.8, -607.7, 7.6], cut = [[1, 0, R - px], [-1, 0, R + px], [0, 1, R - pz], [0, -1, R + pz]].map(([x, z, d]) => new T.Plane(new T.Vector3(x, 0, z), d)); r.localClippingEnabled = true; g.scene.position.set(px - top.x, -b.min.y - 0.6, pz - top.z); g.scene.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; for (const m of [].concat(o.material)) { m.metalness = 0; m.roughness = Math.max(0.8, m.roughness); m.side = T.DoubleSide; m.clippingPlanes = cut; m.clipShadows = true } } }); scene.add(g.scene); need = 3; say('скан Ват Чианг Ман на месте') }).catch((e) => say('скан не загрузился: ' + e.message))
  console.log({ ...green, ...st.count, вывески: sg.count })
  // ── Камера ──
  let need = 3, hour = Math.max(5.5, Math.min(23.5, parseFloat(qs.get('hour')) || 17.35)), hintT = 0, toastT = 0
  const pad = { x: 0, y: 0 }, cls = document.body.classList, press = (id, v) => $(id).setAttribute('aria-pressed', v)
  const toast = (t) => { $('#toast').textContent = t; cls.add('toast'); clearTimeout(toastT); toastT = setTimeout(() => cls.remove('toast'), 1100) }, hint = () => { cls.add('hint'); clearTimeout(hintT); hintT = setTimeout(() => cls.remove('hint'), 9000) }
  const TOUR = [[[1080, 60, 160], [657, 5, 59], 9], [[720, 8, 60], [560, 14, 60], 9], [[120, 46, 60], [-45, 24, 149], 10], [[-130, 60, 290], [-45, 20, 149], 9], [[80, 14, -160], [37, 4, -213], 8], [[820, 60, -930], [560, 0, -640], 10], [[-300, 210, -380], [-1500, 0, -900], 11], [[-1960, 70, -1330], [-2070, 6, -1520], 10], [[900, 520, 1100], [-600, 0, -300], 12]]
  const ctl = controls({ cam, canvas, pad, wall, hit, box: city.box, tourPath: TOUR, on: {
    mode: (m) => { document.body.dataset.mode = m; press('#walk', m === 'walk'); hint() }, lock: (v) => { cls.toggle('locked', v); if (v) { cls.remove('nolock'); cls.add('once'); hint(); $('#found').hidden = true } }, nolock: () => { cls.add('nolock'); toast(t('drag')) }, tour: (v) => press('#tour', v), speed: (v) => toast(t('speed') + ' ×' + v.toFixed(1)) } })
  const go = ctl.go, stopTour = ctl.stopTour
  // ── Время суток ──
  const setHour = (h) => { hour = h; air.set(h); r.shadowMap.needsUpdate = true; need = 3; const m = Math.round(h * 60), t = `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; $('#clock').textContent = t; $('#time').value = h; $('#time').setAttribute('aria-valuetext', t) }
  $('#time').addEventListener('input', (e) => setHour(+e.target.value)); for (const b of document.querySelectorAll('[data-hour]')) b.onclick = () => setHour(+b.dataset.hour)
  canvas.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && cls.add('once'))
  $('#walk').onclick = () => { ctl.setMode(ctl.mode === 'fly' ? 'walk' : 'fly'); ctl.lock() }; $('#tour').onclick = () => (ctl.tour ? stopTour() : ctl.startTour())
  $('#lant').onclick = () => { sl.visible = !sl.visible; sl.material.uniforms.on.value = sl.visible ? 1 : 0; $('#lant').setAttribute('aria-pressed', sl.visible) }
  $('#names').onclick = () => { const v = document.body.classList.toggle('noname'); $('#names').setAttribute('aria-pressed', !v) }
  $('#about').onclick = () => $('#src').showModal(); $('#src button').onclick = () => $('#src').close()
  $('#spots').append(...SPOTS.map(([n, x, z, p, y]) => { const b = document.createElement('button'); const set = () => (b.textContent = nameOf(n)); set(); onLang(set); b.onclick = () => { stopTour(); go(p, [x, y, z]); const at = all.find((v) => v.spot === n); at ? card(at) : hideCard() }; return b })); for (const b of document.querySelectorAll('[data-lang]')) b.onclick = () => setLang(b.dataset.lang)
  // ── Поиск и карточки мест ──
  const all = city.places.map((p) => ({ en: p[0], th: p[1], x: p[2] / 10, z: p[3] / 10, rank: p[4], wiki: p[5], ru: PLACE[p[0]] || p[6] || '' })).filter((p) => !/^(Mueang |Kingdom of )?Chiang ?[Mm]ai$|Festival$/.test(p.en)).concat(city.sights.filter((s) => s[0] === 'city_gate' && !city.places.some((p) => p[0] === s[1])).map((s) => ({ en: s[1], th: GATE[s[1]] || '', ru: PLACE[s[1]] || '', x: s[2] / 10, z: s[3] / 10, rank: 1.5 }))), shops = city.signs.map((s) => ({ en: s[0], th: '', x: s[1] / 10, z: s[2] / 10, rank: -1, a: s[3] / 100 }))
  // Каждая точка из панели есть и в поиске: привязываем её к месту из данных или добавляем
  for (const [n, x, z] of SPOTS.slice(0, -1)) { const near = all.filter((p) => !p.top && p.rank >= 1.5 && Math.hypot(p.x - x, p.z - z) < 90 && !/^(Mueang )?Chiang Mai/.test(p.en)).sort((a, b) => b.rank - a.rank || Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0]; if (near) { near.top = true; near.spot = n; near.alt = [n.en, n.th, n.ru].join(' '); near.th ||= n.th; near.ru ||= n.ru } else all.push({ ...n, x, z, rank: 3, top: true, spot: n }) }
  const found = $('#found'), q = $('#q'); let list = []; const others = (p) => [p.en, p.th].filter((v) => v && v !== nameOf(p)).join(' · ')
  const pick = (p) => { found.hidden = true; q.blur(); stopTour(); if (p.a !== undefined) { let d = 13; while (d > 3 && hit(p.x + Math.sin(p.a) * d, p.z + Math.cos(p.a) * d, 3)) d -= 1; go([p.x + Math.sin(p.a) * d, 4.6, p.z + Math.cos(p.a) * d], [p.x, 3.4, p.z]) } else { const s = SPOTS.find((q2) => q2 !== SPOTS.at(-1) && Math.hypot(q2[1] - p.x, q2[2] - p.z) < 60); s ? go(s[3], [s[1], s[4], s[2]]) : go([p.x + 78, 44, p.z + 62], [p.x, 7, p.z]) } card(p) }
  q.addEventListener('input', () => { const s = q.value.trim().toLowerCase(); if (s.length < 2) { list = []; return (found.hidden = true) } const f = (l) => l.filter((p) => [p.en, p.th, p.ru, p.alt].some((v) => v?.toLowerCase().includes(s))); list = [...f(all).sort((a, b) => b.rank - a.rank), ...f(shops)].slice(0, 8); found.replaceChildren(...(list.length ? list.map((p) => { const b = document.createElement('button'); b.type = 'button'; b.append(nameOf(p)); const more = others(p); if (more) { const i = document.createElement('small'); i.textContent = more; b.append(i) } b.onclick = () => pick(p); return b }) : [Object.assign(document.createElement('p'), { textContent: t('none') })])); found.hidden = false }); $('#find').onsubmit = (e) => { e.preventDefault(); if (list[0]) pick(list[0]) }
  let cardId = 0, shown = null
  async function card(p) {
    const el = $('#card'), id = ++cardId; el.hidden = false; shown = p; el.querySelector('h2').textContent = nameOf(p); el.querySelector('.th').textContent = others(p); const tx = el.querySelector('p'), a = el.querySelector('a'), im = el.querySelector('img'); tx.textContent = ''; a.hidden = im.hidden = true; im.onload = null; im.removeAttribute('src')
    if (!p.wiki) return; const w = [cur(), 'en', 'th', 'ru'].find((l) => p.wiki[LANGS.indexOf(l)]); if (!w) return; const title = p.wiki[LANGS.indexOf(w)]; tx.lang = w
    try { const q2 = await fetch(`https://${w}.wikipedia.org/api/rest_v1/page/summary/` + encodeURIComponent(title)); if (!q2.ok) throw Error(q2.status); const j = await q2.json(); if (id !== cardId) return; tx.textContent = (j.extract || '').slice(0, 320); a.href = j.content_urls?.desktop?.page || '#'; a.hidden = !j.content_urls; if (j.thumbnail) { im.onload = () => { if (id === cardId) im.hidden = false }; im.alt = nameOf(p); im.src = j.thumbnail.source } } catch { if (id === cardId) { tx.lang = cur(); tx.textContent = t('offline') } }
  }
  const hideCard = () => { $('#card').hidden = true; cardId++; shown = null }; $('#card button').onclick = hideCard
  onLang(() => { if (shown) card(shown); if (!found.hidden) q.dispatchEvent(new Event('input')) })
  // ── Карта ──
  const plan = cityMap(city, { places: all, shops, cars: cars.cars, player: () => ({ x: cam.position.x, z: cam.position.z, y: cam.position.y, yaw: ctl.tour || ctl.busy() ? new T.Euler().setFromQuaternion(cam.quaternion, 'YXZ').y : ctl.yaw }), pick: (p) => { openMap(false); pick(p) }, go: (x, z) => { openMap(false); if (ctl.mode === 'walk') ctl.land(x, z); else { const y = Math.max(45, Math.min(180, cam.position.y)), dx = -Math.sin(ctl.yaw), dz = -Math.cos(ctl.yaw); go([x - dx * y, y, z - dz * y], [x, 0, z]) } } })
  let wasLocked = false
  function openMap(v) { if (v === plan.open) return; if (v) { wasLocked = ctl.locked; ctl.paused = true; ctl.stopTour(); ctl.unlock(); pad.x = pad.y = 0; pad.id = null } plan.show(v); cls.toggle('mapped', v); if (!v) { ctl.paused = false; canvas.focus({ preventScroll: true }); need = 2; if (wasLocked) ctl.lock() } }
  // После щелчка мышью по кнопке клавиши снова принадлежат игре; с клавиатуры фокус остаётся на месте
  for (const e of document.querySelectorAll('#top,#dock,#card,#marks')) { e.addEventListener('click', (v) => { if (v.detail && v.target.closest('button') && !$('#src').open) canvas.focus({ preventScroll: true }) }); e.addEventListener('pointerup', (v) => v.target.type === 'range' && setTimeout(() => canvas.focus({ preventScroll: true }))) }
  $('#mini').onclick = () => openMap(true); $('#map button').onclick = () => openMap(false)
  addEventListener('keydown', (e) => { if ($('#src').open || e.ctrlKey || e.altKey || e.metaKey) return; const typed = document.activeElement?.tagName === 'INPUT' && document.activeElement.type === 'search'; const f = document.activeElement, game = plan.open || ctl.locked || !f || f === document.body || f === canvas; if (e.code === 'Tab' && !e.shiftKey && game) { e.preventDefault(); if (!e.repeat) openMap(!plan.open); return } if (typed) return; if (e.code === 'KeyM' && !e.repeat) openMap(!plan.open); else if (e.code === 'Escape' && plan.open) { wasLocked = false; openMap(false) } else if (/^Digit[123]$/.test(e.code) && !plan.open) { const [h, n] = { 1: [11, 'day'], 2: [17.35, 'sunset'], 3: [20, 'evening'] }[e.code[5]]; setHour(h); toast(t(n)) } })
  // Подписи главных мест
  const marks = all.filter((p) => p.rank >= 1.5 && !/^(Mueang )?Chiang Mai( Province| City)?$|Food Stalls|Market$|Festival/.test(p.en)).map((p) => { const b = document.createElement('button'); b.className = 'mark'; const set = () => (b.textContent = nameOf(p)); set(); onLang(set); b.onclick = () => pick(p); b.style.display = 'none'; $('#marks').append(b); return { p, b, on: false } }), v3 = new T.Vector3()
  const labels = () => { const w = innerWidth, h = innerHeight, busy = [], near = marks.map((m) => [Math.hypot(m.p.x - cam.position.x, m.p.z - cam.position.z, cam.position.y) / (m.p.rank === 2 ? 1 : 1.2), m]).sort((a, b) => a[0] - b[0]); let n = 0
    for (const [d, m] of near) { let ok = false; if (d < Math.min(1900, 260 + cam.position.y * 22) && d > 25 && n < 11 && ctl.mode === 'fly') { v3.set(m.p.x, 24, m.p.z).project(cam); const x = ((v3.x + 1) / 2) * w, y = ((1 - v3.y) / 2) * h; if (v3.z < 1 && x > 60 && x < w - 60 && y > 80 && y < h - 150 && !(x > w - 320 && y < 380) && !(shown && x < 400 && y < 560) && !busy.some((q2) => Math.abs(q2[0] - x) < 130 && Math.abs(q2[1] - y) < 30)) { ok = true; n++; busy.push([x, y]); m.b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)` } } if (ok !== m.on) { m.on = ok; m.b.style.display = ok ? '' : 'none' } } }
  // ── Кадр ──
  const size = () => { const w = shooting ? 1600 : Math.max(1, innerWidth), h = shooting ? 900 : Math.max(1, innerHeight), k = shooting ? 1 : Math.min(devicePixelRatio, scale); r.setPixelRatio(k); r.setSize(w, h, !shooting); cam.aspect = w / h; cam.updateProjectionMatrix(); post.resize(Math.round(w * k), Math.round(h * k)) }
  let scale = 1.5, slow = 0; addEventListener('resize', size); size()
  const ground0 = new T.Vector3(), lastS = new T.Vector3(1e9, 0, 0); let lastR = 0
  function frame(dt, t) {
    U.time.value = t; cars.update(Math.min(dt, 0.1), t, cam.position); folk.update(Math.min(dt, 0.1), cam.position); sg.update(cam.position); focus(cam.position, 1, need > 0)
    // Тени — вокруг того места, куда смотрим
    const d = cam.getWorldDirection(v3), g = d.y < -0.03 ? Math.min(cam.position.y / -d.y, 900) : 900; ground0.copy(cam.position).addScaledVector(d, Math.min(g, 60 + cam.position.y * 4) * 0.8); const rad = 90 + Math.min(g, 60 + cam.position.y * 4) * 0.95, step = Math.pow(1.35, Math.round(Math.log(rad) / Math.log(1.35)))
    if (need > 0 || lastS.distanceTo(ground0) > step * 0.08 || lastR !== step || Math.floor(t * 12) !== Math.floor((t - dt) * 12)) { air.follow(ground0, step); lastS.copy(ground0); lastR = step; r.shadowMap.needsUpdate = true }
    st.pools.visible = U.night.value > 0.02; const o = post.uniforms; o.expo.value = air.expo; o.cut.value = 1.15 - 0.35 * U.night.value; o.warm.value = Math.max(air.dusk, U.night.value * 0.7)
    r.setRenderTarget(post.raw); r.clear(); r.render(scene, cam); post.finish(); if (need > 0) need--
  }
  // Джойстик для телефона
  const pe = $('#pad'); pe.addEventListener('pointerdown', (e) => { ctl.cancel(); pad.id = e.pointerId; pe.setPointerCapture(e.pointerId); e.preventDefault() }); pe.addEventListener('pointermove', (e) => { if (pad.id !== e.pointerId || !pe.hasPointerCapture(e.pointerId)) return; const b = pe.getBoundingClientRect(); pad.x = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / 40)); pad.y = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height / 2) / 40)) }); for (const k of ['pointerup', 'pointercancel']) pe.addEventListener(k, (e) => { if (e.pointerId === pad.id) pad.x = pad.y = 0 })
  ctl.look([1010, 105, 330], [430, 0, -40]); setHour(hour); bar(1, ''); document.body.classList.add('ready')
  if (shooting) { await scan; return shots() }
  let last = performance.now(), T0 = last, tick = 0, place = ''; const loop = (now) => { requestAnimationFrame(loop); const dt = Math.min(0.1, (now - last) / 1000); last = now; if (document.hidden) return; if (plan.open) { slow = 0; return } ctl.move(dt); frame(dt, (now - T0) / 1000); labels(); if (++tick % 2) plan.drawMini(); if (tick % 20 === 0) { if (shown && !ctl.busy() && Math.hypot(shown.x - cam.position.x, shown.z - cam.position.z) > 260) hideCard(); const n = cam.position.y < 260 ? streetAt(cam.position.x, cam.position.z) : ''; if (n !== place) $('#where').textContent = place = n } slow = slow * 0.97 + dt * 0.03; if (slow > 0.036 && scale > 0.75 && now - T0 > 6000) { scale -= 0.25; slow = 0.02; size() } }; requestAnimationFrame(loop)
  Object.assign(window, { cm: { cam, ctl, scene, r, setHour, go, hit, wall, onRoad, map: plan, openMap, city, all, setLang } })
  // Контрольные кадры: ?shots=имя:x,y,z,tx,ty,tz,час[,w]|…
  async function shots() {
    let t = 10; for (const s of qs.get('shots').split('|').filter((q2) => q2.includes(':'))) { const [n, v] = s.split(':'), a = v.split(',').map(Number); cam.fov = a[7] || 48; cam.updateProjectionMatrix(); setHour(a[6]); cam.position.set(a[0], a[1], a[2]); cam.lookAt(a[3], a[4], a[5]); sl.visible = !!a[8]; sl.material.uniforms.on.value = a[8] ? 1 : 0; if (a[8]) t = 95; await new Promise((q2) => setTimeout(q2, 60)); need = 4; const t0 = performance.now(); for (let i = 0; i < 12; i++) { frame(0.05, (t += 0.05)) } const gx = r.getContext(), px = new Uint8Array(4); gx.readPixels(0, 0, 1, 1, gx.RGBA, gx.UNSIGNED_BYTE, px); const ms = (performance.now() - t0) / 12; r.info.autoReset = false; r.info.reset(); frame(0.05, (t += 0.05)); const { calls, triangles } = r.info.render; r.info.autoReset = true; const b = await new Promise((q2) => canvas.toBlob(q2, 'image/jpeg', 0.93)); await fetch('/shot/' + n + '.jpg', { method: 'POST', body: b }); await say(`${n}: ${ms.toFixed(1)} мс/кадр, вызовов ${calls}, треугольников ${(triangles / 1e6).toFixed(2)} млн`) }
    if (qs.has('perf')) { const groups = {}; scene.traverse((o) => { if (o.isMesh || o.isLineSegments) { const k = o.name.replace(/\d$/, '') || (o.isInstancedMesh ? 'inst' : o.material.customProgramCacheKey?.().slice(0, 9) || 'mesh'); (groups[k] ||= []).push(o) } }); const gx = r.getContext(), px = new Uint8Array(4), time = (sh) => { let t0; for (let i = 0; i < 13; i++) { if (i === 3) { gx.readPixels(0, 0, 1, 1, gx.RGBA, gx.UNSIGNED_BYTE, px); t0 = performance.now() } need = 0; r.shadowMap.needsUpdate = sh; U.time.value += 0.01; r.setRenderTarget(post.raw); r.clear(); r.render(scene, cam); post.finish() } gx.readPixels(0, 0, 1, 1, gx.RGBA, gx.UNSIGNED_BYTE, px); return ((performance.now() - t0) / 10).toFixed(1) }; await say('PERF с тенями ' + time(true) + ', без обновления теней ' + time(false)); for (const [k, l] of Object.entries(groups)) { const on = l.filter((o) => o.visible); on.forEach((o) => (o.visible = false)); const v = time(false); on.forEach((o) => (o.visible = true)); await say('  без ' + k + ' ' + v) } }
    await say('done')
  }
}
start().catch(async (e) => { $('#what').textContent = t('fail') + e.message; await say('ОШИБКА ' + e.stack); if (shooting) say('done') })
