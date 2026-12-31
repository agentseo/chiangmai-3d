// Облёт целиком: не проходит ли камера сквозь дома, храмы и деревья и нет ли рывков. node tools/tour.mjs [адрес]
import './guard.cjs'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
const U = process.argv[2] || 'http://localhost:8790', wait = (ms) => new Promise((q) => setTimeout(q, ms)), D = 9900 + process.pid % 90; let b, bad = 0
const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ДА ' : 'НЕТ', n) }
const edge = spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--no-first-run', '--mute-audio', `--remote-debugging-port=${D}`, `--user-data-dir=${process.env.CM_TEMP}\\cm3d-tour-${process.pid}`, 'about:blank'], { stdio: 'ignore' })
for (let i = 0; i < 30 && !b; i++) { await wait(500); b = await chromium.connectOverCDP('http://localhost:' + D).catch(() => null) }
const p = await (await b.newContext({ viewport: { width: 640, height: 360 } })).newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message))
await p.goto(U + '/?lang=ru'); await p.waitForSelector('body.ready', { timeout: 60000 }); await wait(1500)
const got = await p.evaluate(async () => {
  const { cam, ctl, scene, r } = cm, V = cam.position.constructor, move = ctl.move, step = 0.1, out = [], raf = () => new Promise((q) => requestAnimationFrame(q)), a = cam.position.clone(), g = new V()
  // Что ближе 5 м: рисуем сцену белым с дальней границей 5 м в четыре стороны и считаем закрашенное
  const W = 48, eye = cam.clone(), Target = cm.target, rt = new Target(W, W), px = new Uint8Array(W * W * 4), white = cm.white(); eye.fov = 90; eye.aspect = 1; eye.near = 0.2; eye.far = 5; eye.updateProjectionMatrix()
  const close = () => { let n = 0; const o = [r.getRenderTarget(), scene.overrideMaterial, scene.background, r.shadowMap.enabled, r.autoClear]; scene.overrideMaterial = white; scene.background = null; r.shadowMap.enabled = false; r.autoClear = true; for (let k = 0; k < 4; k++) { eye.position.copy(cam.position); eye.rotation.set(0, (k * Math.PI) / 2, 0); eye.updateMatrixWorld(); r.setRenderTarget(rt); r.setClearColor(0, 0); r.clear(); r.render(scene, eye); r.readRenderTargetPixels(rt, 0, 0, W, W, px); for (let i = 0; i < px.length; i += 4) n += px[i] > 128 } r.setRenderTarget(o[0]); scene.overrideMaterial = o[1]; scene.background = o[2]; r.shadowMap.enabled = o[3]; r.autoClear = o[4]; return n }
  window.move0 = move; ctl.move = () => {}; cam.position.set(655, 4, 12); cam.updateMatrixWorld(); for (let i = 0; i < 10; i++) await raf(); let sees = 0; for (const z of [12, 16, 20, 24, 28]) { cam.position.set(655, 4, z); await raf(); sees = Math.max(sees, close()) }
  cam.position.set(1010, 105, 330); await raf(); const empty = close(); a.copy(cam.position)
  // Ведём облёт сами, ровными шагами: замер не зависит от скорости машины
  ctl.startTour(); const from = ctl.tourAt(), lap = () => { const q = ctl.tourAt(); return q[0] - from[0] > q[1] }; let v0 = null, g0 = null; const t0 = Date.now()
  for (let i = 0; i < 2600 && ctl.tour && !(i > 600 && lap()) && Date.now() - t0 < 60000; i++) {
    a.copy(cam.position); move(step); if (i % 4 === 0) await raf(); cam.updateMatrixWorld()
    const l = cam.position.distanceTo(a), o = { on: !ctl.busy(), t: +(i * step).toFixed(1), at: cam.position.toArray().map(Math.round), l }
    if (i % 4 === 0) o.close = close()
    let near = 0; for (let k = 0; k < 8; k++) if (cm.hit(cam.position.x + Math.cos(k * 0.785) * 5, cam.position.z + Math.sin(k * 0.785) * 5, cam.position.y - 1)) near = 1
    o.near = near; o.inside = !!cm.hit(cam.position.x, cam.position.z, cam.position.y); const v = (cam.position.y - a.y) / step; o.jerk = v0 === null ? 0 : Math.abs(v - v0); v0 = v
    cam.getWorldDirection(g); o.turn = g0 ? (g.angleTo(g0) * 57.3) / step : 0; g0 = g.clone(); out.push(o)
  } return { out, sees, empty, total: ctl.tourAt()[1] }
}), r = got.out
const hits = r.filter((q) => q.close > 60), jumps = r.filter((q) => q.jerk > 25), tele = r.slice(1).filter((q) => q.l > 25), first = r[0].l, say = (l, f) => l.filter((q, i) => !i || q.t - l[i - 1].t > 1).slice(0, 12).map(f).join('; ')
ok(`замер видит стену вплотную: ${got.sees} точек, в пустом небе ${got.empty}`, got.sees > 500 && !got.empty); console.log(`    шагов ${r.length}, конец на ${r.at(-1).t} с, высота от ${Math.min(...r.map((q) => q.at[1]))} до ${Math.max(...r.map((q) => q.at[1]))} м`)
ok(`старт с того места, где стоишь: первый шаг ${first.toFixed(0)} м`, first < 15); ok(`внутри домов: ${r.filter((q) => q.inside).length}`, !r.some((q) => q.inside)); ok(`ближе 5 м к дому: ${r.filter((q) => q.near).length}`, !r.some((q) => q.near))
ok(`ближе 5 м к чему-нибудь ещё: ${hits.length}. ${say(hits, (q) => `${q.t} с ${q.at} ${q.close}`)}`, !hits.length); ok(`рывков вверх-вниз: ${jumps.length}. ${say(jumps, (q) => `${q.t} с ${q.at} ${q.jerk.toFixed(0)} м/с`)}`, !jumps.length); ok('скачков по карте: ' + tele.length, !tele.length)
const fastest = (l) => l.reduce((m, q) => ((q.turn || 0) > (m.turn || 0) ? q : m), { turn: 0 }), way = r.findIndex((q) => q.on), f1 = fastest(r.slice(2, way)), f2 = fastest(r.slice(way + 1)); ok(`взгляд на подлёте не быстрее 90°/с: ${f1.turn.toFixed(0)}, на трассе не быстрее 45°/с: ${f2.turn.toFixed(0)} на ${f2.t} с`, way > 0 && f1.turn < 90 && f2.turn < 45)
ok(`круг пройден целиком: ${got.total.toFixed(0)} с`, r.at(-1).t >= got.total)
// Остановка на подлёте: карта и кнопка снимают и сам перелёт. Повторный старт, глядя назад: без подскока и рывка взгляда
const g = await p.evaluate(async () => {
  const { cam, ctl } = cm, V = cam.position.constructor, wait = (ms) => new Promise((q) => setTimeout(q, ms)), o = {}; ctl.cancel(); ctl.move = window.move0; ctl.look([3000, 60, 2000], [2900, 50, 1900]); ctl.startTour(); for (let i = 0; i < 10; i++) ctl.move(0.1)
  cm.openMap(true); cm.openMap(false); await wait(100); const a = cam.position.clone(); await wait(600); o.map = cam.position.distanceTo(a); o.busy = ctl.busy()
  ctl.startTour(); for (let i = 0; i < 600; i++) ctl.move(0.1); ctl.cancel(); const at = cam.position.clone(), d = cam.getWorldDirection(new V()); ctl.look(at.toArray(), at.clone().sub(d.multiplyScalar(50)).toArray()); ctl.startTour(); let g0 = cam.getWorldDirection(new V()), top = 0; for (let i = 0; i < 300; i++) { ctl.move(0.05); const q = cam.getWorldDirection(new V()); top = Math.max(top, (q.angleTo(g0) * 57.3) / 0.05); g0 = q }
  o.back = top; o.on = ctl.tour; ctl.cancel(); return o
}); ok(`карта на подлёте останавливает камеру: сдвиг ${g.map.toFixed(1)} м`, g.map < 0.5 && !g.busy); ok(`повторный старт, глядя назад: не быстрее 90°/с, вышло ${g.back.toFixed(0)}`, g.back < 90 && g.on)
ok('ошибок нет ' + errs.slice(0, 2), !errs.length); console.log(bad ? `не прошло: ${bad}` : 'всё сошлось'); await b.close().catch(() => 0); edge.kill(); process.exit(bad ? 1 : 0)
