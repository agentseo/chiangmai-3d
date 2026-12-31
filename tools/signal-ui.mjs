// Панель светофора в настоящем Edge. node tools/signal-ui.mjs <desk|modes|phone> [адрес]
import './guard.cjs'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { noLock } from './nolock.mjs'
const PARTS = ['desk', 'modes', 'phone'], part = process.argv[2] || 'desk', U = process.argv[3] || 'http://localhost:8790', wait = (ms) => new Promise((q) => setTimeout(q, ms)), D = 9700 + PARTS.indexOf(part) * 90 + process.pid % 90; let b, bad = 0
const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ДА ' : 'НЕТ', n) }
const edge = spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--no-first-run', '--mute-audio', `--remote-debugging-port=${D}`, `--user-data-dir=${process.env.CM_TEMP}\\cm3d-sg-${process.pid}`, 'about:blank'], { stdio: 'ignore' })
for (let i = 0; i < 30 && !b; i++) { await wait(500); b = await chromium.connectOverCDP('http://localhost:' + D, { timeout: 4000 }).catch(() => null) }
const errs = [], open = async (o, q) => { const p = await noLock(await (await b.newContext(o)).newPage()); p.setDefaultTimeout(8000); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200))); await p.goto(`${U}/?${q}`); await p.waitForSelector('body.ready', { timeout: 60000 }); await p.waitForFunction(() => cm.cars.ready, null, { timeout: 30000 }); return p }
const until = async (p, f, a, ms = 12000) => { for (let i = 0; i < ms / 200; i++) { if (await p.evaluate(f, a)) return true; await wait(200) } return false }
const state = (p) => p.evaluate(() => ({ on: cm.lamps.on, shut: document.querySelector('#sig').hidden, lock: !!document.pointerLockElement, name: document.querySelector('#sig h2').textContent, rows: [...document.querySelectorAll('#sig li')].map((v) => v.innerText.replace(/\s+/g, ' ')), map: cm.map.open, rate: cm.cars.rate, r: cm.cars.report() }))
// Встать лицом к голове светофора в dist метрах и вернуть её точку на экране
const face = (p, dist = 26) => p.evaluate((dist) => {
  const { cam, cars, ctl, lamps } = cm, T = cam.position.constructor
  for (const h of cars.heads) { if (h.sig.group < 0) continue; for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; ctl.look([h.x + Math.sin(a) * dist, 7, h.z + Math.cos(a) * dist], [h.x, 4.4, h.z]); cam.updateMatrixWorld(); const g = lamps.pick(innerWidth / 2, innerHeight / 2); if (g === h.sig.group) { const v = new T(h.x, 4.4, h.z).project(cam); return { g, x: ((v.x + 1) * innerWidth) / 2, y: ((1 - v.y) * innerHeight) / 2 } } } }
}, dist)
const p0 = async () => (await import('../src/walks-list.js')).WALKS[0].id
const mode = (p, k) => p.click(`#sig [data-k="${k}"]`)
try {
  if (part === 'desk') {
    const p = await open({ viewport: { width: 1440, height: 820 } }, 'lang=ru&hour=18')
    let h = await face(p), s; await wait(500); await p.mouse.move(h.x, h.y); await wait(500); ok('наведение: подсказка', await p.evaluate(() => getComputedStyle(document.querySelector('#lamp')).display === 'block'))
    await p.mouse.click(h.x, h.y); await wait(500); s = await state(p); ok('щелчок по светофору открывает панель и не захватывает мышь: ' + s.name, s.on === h.g && !s.shut && !s.lock)
    ok('подъезды с цветом, секундами и очередью', await until(p, () => [...document.querySelectorAll('#sig li')].every((v) => /красный|жёлтый|зелёный/.test(v.innerText) && /очереди: \d/.test(v.innerText)))); s = await state(p); console.log('   ', s.rows.join(' | '))
    await p.screenshot({ path: 'shots/sig-desk.jpg', type: 'jpeg', quality: 90 })
    await p.click('#sig .x'); await wait(200); ok('крестик закрывает', (await state(p)).shut)
    await p.mouse.click(720, 60 + 200); await wait(400); s = await state(p); ok('щелчок мимо захватывает мышь', s.lock && s.shut)
    h = await face(p); await wait(300); await p.mouse.down(); await p.mouse.up(); await wait(400); s = await state(p); ok('мышь захвачена: щелчок в прицел открывает и отпускает мышь', s.on === h.g && !s.lock)
    await p.keyboard.press('Escape'); await wait(200); ok('Esc закрывает', (await state(p)).shut)
    await p.keyboard.press('l'); await wait(400); ok('L открывает ближайший', !(await state(p)).shut); await p.keyboard.press('l'); await wait(200); ok('L закрывает', (await state(p)).shut)
    // Дом между камерой и светофором
    ok('сквозь дом не выбирается', await p.evaluate(() => { const { cam, cars, ctl, lamps } = cm; let n = 0, thru = 0; for (const h of cars.heads) { if (h.sig.group < 0) continue; for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, x = h.x + Math.sin(a) * 50, z = h.z + Math.cos(a) * 50; let wall = false; for (let d = 2; d < 49; d++) if (cm.hit(x + (h.x - x) * d / 50, z + (h.z - z) * d / 50, 4.4, 0.01)) wall = true; if (!wall) continue; ctl.look([x, 4.4, z], [h.x, 4.4, h.z]); cam.updateMatrixWorld(); const other = cars.heads.some((w) => { if (w === h || w.sig.group !== h.sig.group) return false; const u = Math.atan2(w.x - x, w.z - z) - Math.atan2(h.x - x, h.z - z); return Math.abs(Math.atan2(Math.sin(u), Math.cos(u))) < 0.12 }); if (other) continue; n++; if (lamps.pick(innerWidth / 2, innerHeight / 2) === h.sig.group) thru++ } } console.log('стен', n, 'сквозь', thru); return n > 50 && thru === 0 }))
    ok('дальше 60 м не выбирается', !(await p.evaluate(() => { const h = cm.cars.heads.find((v) => v.sig.group >= 0); cm.ctl.look([h.x, 75, h.z + 5], [h.x, 4.4, h.z]); cm.cam.updateMatrixWorld(); return cm.lamps.pick(innerWidth / 2, innerHeight / 2) !== null })))
    ok('пешеходный не выбирается', await p.evaluate(() => { const h = cm.cars.heads.filter((v) => v.sig.group < 0 && !cm.cars.heads.some((w) => w.sig.group >= 0 && Math.hypot(w.x - v.x, w.z - v.z) < 70))[0]; cm.ctl.look([h.x, 8, h.z + 12], [h.x, 4.4, h.z]); cm.cam.updateMatrixWorld(); return !!h && cm.lamps.pick(innerWidth / 2, innerHeight / 2) === null }))
    await p.close()
  } else if (part === 'modes') {
    const p = await open({ viewport: { width: 1440, height: 820 } }, 'lang=ru&hour=18'); let s
    // Режимы на перекрёстке из одного узла и на большом
    const [one, big] = await p.evaluate(() => [cm.lamps.list.find((q) => q.single && q.phases.length > 2).g, cm.lamps.list.find((q) => !q.single).g])
    await p.evaluate((g) => cm.lamps.open(g, 'go'), big); await wait(2800); ok('на большом перекрёстке мигающий выключен и сказано почему', await p.evaluate(() => document.querySelector('#sig [data-k=flash]').disabled && document.querySelector('#signo').textContent.length > 20)); ok('страница и модель одинаково решают, где он разрешён', await until(p, () => { const r = cm.cars.report(); return r && r.g === cm.lamps.on && r.single === false }))
    await p.evaluate((g) => cm.lamps.open(g, 'go'), one); await wait(2800); ok('камера у перекрёстка', await p.evaluate(() => { const q = cm.lamps.list[cm.lamps.on]; return Math.hypot(q.x - cm.cam.position.x, q.z - cm.cam.position.z) < 80 }))
    await mode(p, 'manual'); ok('вручную: поток принял режим', await until(p, () => cm.cars.report()?.mode === 'manual')); ok('ползунков столько же, сколько ступеней', await p.evaluate(() => document.querySelectorAll('#sig input').length === cm.cars.report().stages.length))
    const v0 = await p.evaluate(() => { const r = document.querySelector('#sig input'); r.focus(); return +r.value }); for (let i = 0; i < 5; i++) await p.keyboard.press('ArrowRight'); ok('ползунок слушается клавиш, секунды дошли до потока', await until(p, (v) => cm.cars.report().sec[0] === v && document.querySelector('#sig .secs span').textContent.startsWith(v), v0 + 5))
    await mode(p, 'h1'); ok('держать зелёный: ступень дождалась и стоит', await until(p, () => { const r = cm.cars.report(); return r.hold === 1 && r.stage === 1 && r.light[r.stages[1][0]] === 2 }, null, 60000)); await p.screenshot({ path: 'shots/sig-hold.jpg', type: 'jpeg', quality: 90 })
    ok('лампы в сцене те же', await until(p, () => { const g = cm.lamps.on, r = cm.cars.report(), H = cm.cars.heads; let m; cm.scene.traverse((o) => { if (o.isInstancedMesh && o.geometry.type === 'SphereGeometry' && o.count === H.length) m = o }); const mine = H.map((v, i) => [v, i]).filter(([v]) => v.sig.group === g); return !!m && mine.length > 1 && mine.every(([v, i]) => (m.instanceColor.array[i * 3 + 1] > 2.5) === r.stages[1].includes(v.sig.i)) }))
    ok('держим другую сторону: «сейчас» считается заново', await until(p, () => { const r = cm.cars.report(); return r.share < 0.5 && !r.ready }, null, 3000))
    { const r = await p.$eval('#sig input', (e) => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2] }); await p.mouse.click(...r); await wait(300); ok('после мыши ползунок слушается клавиш', await p.evaluate(() => document.activeElement === document.querySelector('#sig input'))) }
    await mode(p, 'x4'); const c0 = await p.evaluate(() => [cm.cars.clock, performance.now()]); await wait(5000); const k = await p.evaluate((c) => ((cm.cars.clock - c[0]) * 1000) / (performance.now() - c[1]), c0); ok(`×4: движение идёт в ${k.toFixed(1)} раза быстрее`, k > 2); await mode(p, 'x1')
    await mode(p, 'queue'); ok('по очереди: принято', await until(p, () => cm.cars.report()?.mode === 'queue')); await mode(p, 'flash'); ok('мигающий: все фазы', await until(p, () => cm.cars.report()?.light.every((v) => v === 3), null, 30000)); await p.screenshot({ path: 'shots/sig-flash.jpg', type: 'jpeg', quality: 90 })
    const url = await p.evaluate(() => { cm.lamps.open(cm.lamps.on); const u = new URLSearchParams(); cm.lamps.link(u); return u.toString() }); ok('ссылка: ' + url, /sig=/.test(url) && /sm=flash/.test(url))
    await mode(p, 'undo'); await mode(p, 'x4'); ok('вернулось к часам', await until(p, () => { const r = cm.cars.report(); return r.mode === 'clock' && !r.back }, null, 60000)); ok('после закрытия снова ×1', await p.evaluate(() => { cm.lamps.close(); return cm.cars.rate === 1 }))
    // Карта
    await p.keyboard.press('Tab'); await wait(600); const at = await p.evaluate(() => { const q = cm.lamps.list[3]; Object.assign(cm.map.view, { x: q.x, z: q.z, s: 1 }); cm.map.touch(); return q.g }); await wait(400); await p.screenshot({ path: 'shots/sig-map.jpg', type: 'jpeg', quality: 90 }); const sz = await p.evaluate(() => [innerWidth / 2, innerHeight / 2]); await p.mouse.click(...sz); await wait(600); s = await state(p); ok('значок на карте: карта закрылась, панель открыта', !s.map && s.on === at && !s.lock)
    { await p.evaluate(() => { const g = cm.lamps.on; cm.lamps.close(); document.querySelector('#card').hidden = false; cm.lamps.open(g) }); ok('карточка места закрывается, а не прячется под панелью', await p.evaluate(() => document.querySelector('#card').hidden)) }
    await wait(6000); ok('долетели, панель не закрылась', await p.evaluate(() => { const q = cm.lamps.list[cm.lamps.on]; return q && Math.hypot(q.x - cm.cam.position.x, q.z - cm.cam.position.z) < 90 }))
    await p.evaluate(() => cm.ctl.look([3000, 60, 3000], [3000, 0, 2900])); await wait(500); ok('улетел дальше 400 м — закрылась', (await state(p)).shut); await p.close()
    // Ссылки: верная, с мусором, чужая
    const q = await open({ viewport: { width: 1440, height: 820 } }, 'lang=en&hour=18&' + url.replace(/sm=flash/, 'sm=manual') + '&st=5,500,abc&sh=2'); ok('ссылка открывает панель в режиме', await until(q, () => cm.cars.report()?.mode === 'manual')); const r = (await state(q)).r; ok(`чужие секунды отброшены или ограничены: ${r.sec}`, r.sec[0] === 7 && r.sec[1] === 90 && r.sec.slice(2).every((v) => v >= 7 && v <= 90 && v !== 500) && r.hold === 1); await q.close()
    { const id = await p0(), e = await open({ viewport: { width: 1440, height: 820 } }, `hour=18&walk=${id}&stop=2&` + url); ok('экскурсия и светофор в одной ссылке: открыто и то и другое', await until(e, () => cm.guide.on && cm.lamps.on !== null && cm.lamps.own.size === 1)); await wait(2500); ok('панель не закрылась, после неё карточка экскурсии', await e.evaluate(() => { if (cm.lamps.on === null) return false; cm.lamps.close(); const c = document.querySelector('#card'); return !c.hidden && getComputedStyle(c).visibility === 'visible' })); await e.close() }
    for (const w of ['sig=9999,9999&sm=manual', 'sig=abc&sm=flash', 'sig=,&sm=manual', 'sig=&sh=7']) { const e = await open({ viewport: { width: 1440, height: 820 } }, 'hour=18&' + w); ok('негодная ссылка не мешает: ' + w, (await state(e)).shut); await e.close() }
  } else {
    for (const [w, h0] of [[390, 780], [360, 700]]) for (const lang of ['ru', 'en', 'th']) {
      const p = await open({ viewport: { width: w, height: h0 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, `lang=${lang}&hour=18`), n = `${w} ${lang}: `
      if (lang === 'ru') { const h = await face(p); await wait(400); await p.touchscreen.tap(h.x, h.y); await wait(500); ok(n + 'касание открывает панель', (await state(p)).on === h.g); await p.click('#sig .x'); await wait(200); await p.touchscreen.tap(w * 0.75, h0 * 0.3); await wait(400); ok(n + 'касание мимо ничего не открывает', (await state(p)).shut) }
      const g = await p.evaluate(() => cm.lamps.list.slice().sort((a, b) => b.phases.length - a.phases.length)[0].g), one = await p.evaluate(() => cm.lamps.list.find((q) => q.single && cm.lamps.list && q.phases.length > 3).g)
      for (const k of [g, one]) { await p.evaluate((k) => cm.lamps.open(k, 'go'), k); await wait(600); await mode(p, 'manual'); await wait(500); const z = await p.evaluate(() => { const e = document.querySelector('#sig'), r = e.getBoundingClientRect(), x = e.querySelector('.x'); e.scrollTop = 9999; const c = x.getBoundingClientRect(), over = document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2) === x, wide = e.scrollWidth > e.clientWidth + 1, small = [...e.querySelectorAll('button,input')].filter((v) => v.getBoundingClientRect().height < 39.5).length; e.scrollTop = 0; return { part: r.height / innerHeight, over, wide, small, in: r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight } }); ok(`${n}высота ${(z.part * 100).toFixed(0)} %, крестик виден, ничего не вылезает`, z.part <= 0.555 && z.over && !z.wide && !z.small && z.in) }
      await wait(1500); await p.screenshot({ path: `shots/sig-${w}-${lang}.jpg`, type: 'jpeg', quality: 85 }); await p.close()
    }
  }
  ok('ошибок на странице нет', !errs.length); if (errs.length) console.log([...new Set(errs)].slice(0, 5))
} catch (e) { bad++; console.log('НЕТ', e.message.slice(0, 400)) }
await b?.close().catch(() => {}); edge.kill(); process.exit(bad ? 1 : 0)
