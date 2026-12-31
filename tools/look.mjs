// Новая картинка: рельеф, тень в углах, ступень для медленных устройств. node tools/look.mjs [адрес]
import './guard.cjs'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
const U = process.argv[2] || 'http://localhost:8790', wait = (ms) => new Promise((q) => setTimeout(q, ms)), D = 9800 + process.pid % 90; let b, bad = 0
const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ДА ' : 'НЕТ', n) }
const edge = spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--no-first-run', '--mute-audio', `--remote-debugging-port=${D}`, `--user-data-dir=${process.env.CM_TEMP}\\cm3d-lk-${process.pid}`, 'about:blank'], { stdio: 'ignore' })
for (let i = 0; i < 30 && !b; i++) { await wait(500); b = await chromium.connectOverCDP('http://localhost:' + D).catch(() => null) }
const errs = [], open = async (q) => { const p = await (await b.newContext({ viewport: { width: 960, height: 540 } })).newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200))); await p.goto(`${U}/?lang=ru${q}`); await p.waitForSelector('body.ready', { timeout: 60000 }); await p.addStyleTag({ content: '.ui,.panel,#mini,#marks,#toast{visibility:hidden!important}' }); return p }
// Рельеф включаем отдельно от цвета: смена кривой сама меняет контраст.
// Средняя разница соседних точек в прямоугольнике — мелкий рисунок; mean — яркость
const read = async (p, [x, y, w, h]) => { const s = (await p.screenshot({ clip: { x, y, width: w, height: h } })).toString('base64'); return p.evaluate(async ([s, w, h]) => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const c = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d'); c.drawImage(im, 0, 0); const a = c.getImageData(0, 0, w, h).data, l = (i) => a[i * 4] * 0.3 + a[i * 4 + 1] * 0.59 + a[i * 4 + 2] * 0.11; let g = 0, m = 0; for (let j = 0; j < h; j++) for (let i = 1; i < w; i++) { g += Math.abs(l(j * w + i) - l(j * w + i - 1)); m += l(j * w + i) } return { fine: g / (h * (w - 1)), mean: m / (h * (w - 1)) } }, [s, w, h]) }
const [p, o] = await Promise.all([open(''), open('&look=old')])
const look = (q) => q.evaluate(() => cm.look())
ok('новая картинка включена у всех', (await look(p)).look === 1); ok('?look=old показывает прежнюю', (await look(o)).look === 0)
const see = async (a, t, h) => { await p.evaluate(([a, t, h]) => { cm.ctl.look(a, t); cm.setHour(h) }, [a, t, h]); await wait(2500) }
const pair = async (r) => { await p.evaluate(() => cm.relief(0)); await wait(400); const x = await read(p, r); await p.evaluate(() => cm.relief(1)); await wait(400); return [x, await read(p, r)] }
await see([372, 1.7, 30], [366, 1.5, 24], 10); const [r0, r1] = await pair([760, 250, 180, 100]); ok(`на черепице появился рельеф: ${r0.fine.toFixed(2)} → ${r1.fine.toFixed(2)}`, r1.fine > r0.fine * 1.15)
await see([668, 2, 20], [640, 4, 8], 10); const [w0, w1] = await pair([300, 180, 300, 120]); ok(`на кирпиче стены рельеф: ${w0.fine.toFixed(2)} → ${w1.fine.toFixed(2)}`, w1.fine > w0.fine * 1.05)
await see([374, 2, 36], [368, 1, 47], 10); await o.close(); await p.evaluate(() => cm.nooks(1)); await wait(400)
const all = [0, 0, 960, 540], lit = await look(p), on = (await read(p, all)).mean; await p.evaluate(() => cm.nooks(0)); await wait(400); const off = (await read(p, all)).mean; ok(`тень в углах притемняет кадр: ${on.toFixed(1)} с ней, ${off.toFixed(1)} без неё`, lit.nooks === 1 && lit.depth && on < off - 1 && on > off * 0.8)
{ const s = await look(p); ok('без тени в углах кадр не тратит время на глубину', s.nooks === 0 && s.depth === false) } await p.evaluate(() => { cm.setLook(1) }); ok('вид остаётся новым и без тени в углах', (await look(p)).look === 1 && (await look(p)).nooks === 0)
// Нагружаем каждый кадр: сама ли отключается тень и остаётся ли чёткость
await p.evaluate(() => { cm.nooks(1); const f = () => { const e = performance.now() + 60; while (performance.now() < e); window.heavy !== 0 && requestAnimationFrame(f) }; f() }); const t0 = Date.now(), cut = await p.waitForFunction(() => cm.look().nooks === 0, null, { timeout: 20000 }).then(() => 1, () => 0)
ok(`на медленной машине тень в углах отключилась сама за ${((Date.now() - t0) / 1000).toFixed(1)} с, точек столько же`, cut && (await p.evaluate(() => document.querySelector('canvas').width)) === 960)
await p.evaluate(() => { heavy = 0; cm.ctl.look([1010, 105, 330], [1010, 400, 0]) }); const t1 = Date.now(), back = await p.waitForFunction(() => cm.look().nooks === 1, null, { timeout: 25000 }).then(() => 1, () => 0); ok(`полегчало — тень вернулась через ${((Date.now() - t1) / 1000).toFixed(1)} с`, back)
ok('ошибок нет: ' + errs.length + ' ' + errs.slice(0, 2).join(' | '), !errs.length); console.log(bad ? `не прошло: ${bad}` : 'всё сошлось'); await b.close().catch(() => 0); edge.kill(); process.exit(bad ? 1 : 0)
