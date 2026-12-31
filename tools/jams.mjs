// Пробки на карте и кнопка «Час пик», компьютер и телефон. node tools/jams.mjs [адрес]
import './guard.cjs'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { noLock } from './nolock.mjs'
const U = process.argv[2] || 'http://localhost:8790', wait = (ms) => new Promise((q) => setTimeout(q, ms)), D = 9600 + process.pid % 90; let b, bad = 0
const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ДА ' : 'НЕТ', n) }
const edge = spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--no-first-run', '--mute-audio', `--remote-debugging-port=${D}`, `--user-data-dir=${process.env.CM_TEMP}\\cm3d-jm-${process.pid}`, 'about:blank'], { stdio: 'ignore' })
for (let i = 0; i < 30 && !b; i++) { await wait(500); b = await chromium.connectOverCDP('http://localhost:' + D, { timeout: 4000 }).catch(() => null) }
const errs = [], open = async (o, q) => { const p = await noLock(await (await b.newContext(o)).newPage()); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200))); await p.goto(`${U}/?${q}`); await p.waitForSelector('body.ready', { timeout: 60000 }); return p }
// Сколько точек карты каждого цвета линий: зелёный, жёлтый, красный
const hues = (p) => p.evaluate(() => { const c = document.querySelector('#map canvas'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, H = [[79, 184, 106], [242, 182, 50], [226, 64, 47]], n = [0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let h = 0; h < 3; h++) if (Math.abs(d[i] - H[h][0]) + Math.abs(d[i + 1] - H[h][1]) + Math.abs(d[i + 2] - H[h][2]) < 12) n[h]++; return n })
const far = (p) => p.evaluate(() => { cm.plan.view.s = 0.01; const c = document.querySelector('#map canvas'); c.dispatchEvent(new WheelEvent('wheel', { deltaY: 5000, bubbles: true, cancelable: true })) })
{
  const p = await open({ viewport: { width: 1280, height: 760 } }, 'lang=ru&hour=1'); await p.keyboard.press('Tab'); await wait(3000); await far(p); await wait(2500); const night = await hues(p); await p.keyboard.press('Tab'); await wait(300)
  await p.click('[data-hour="18"]'); ok('кнопка «Час пик» ставит 18:00', (await p.textContent('#clock')) === '18:00' && (await p.textContent('[data-hour="18"]')) === 'Час пик')
  await p.keyboard.press('Tab'); await wait(4500); await far(p); await wait(2500); const rush = await hues(p); ok(`ночью улицы зелёные: ${night}`, night[0] > 3000 && night[2] < night[0] * 0.1); ok(`в час пик красного больше: ${night[2]} → ${rush[2]}`, rush[2] > night[2] * 2 && rush[2] > 300)
  await p.click('#flow'); await wait(400); const off = await hues(p); ok(`кнопка на карте прячет раскраску, карта открыта: ${off}`, off[0] < rush[0] * 0.05 && (await p.isVisible('#map')) && (await p.getAttribute('#flow', 'aria-pressed')) === 'false')
  await p.click('#flow'); await wait(400); ok('и возвращает', (await hues(p))[0] > rush[0] * 0.5); await p.click('#map header button:not(#flow)'); await wait(300); ok('«Закрыть» закрывает карту', await p.isHidden('#map')); 
  // Час и сразу карта много раз подряд: машины не замирают
  { for (let n = 0; n < 12; n++) { await p.keyboard.press(n % 2 ? 'Digit1' : 'Digit3'); await wait(n * 7); await p.keyboard.press('Tab'); await wait(60 + n * 25); await p.keyboard.press('Tab'); await wait(150) } await wait(6000)
    const moved = await p.evaluate(async () => { const a = cm.cars.cars.map((c) => [c, c.x, c.z]); await new Promise((q) => setTimeout(q, 1500)); return a.filter(([c, x, z]) => Math.hypot(c.x - x, c.z - z) > 1).length / a.length }).catch((e) => e.message); ok(`час и карта 12 раз подряд: машины едут (${typeof moved === 'number' ? (moved * 100).toFixed(0) + ' %' : moved})`, moved > 0.3) }
  await p.click('#walkbtn'); await wait(600); ok('в выборе экскурсии кнопки пробок нет', (await p.isVisible('#walks')) && (await p.isHidden('#flow'))); await p.context().close()
}
for (const [lang, name] of [['th', 'ชั่วโมงเร่งด่วน'], ['en', 'Rush hour'], ['ru', 'Час пик']]) {
  const p = await open({ viewport: { width: 360, height: 700 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, 'lang=' + lang); await p.click('#mdock'); await wait(700)
  const fit = (s) => p.evaluate((s) => [...document.querySelectorAll(s)].every((e) => { const r = e.getBoundingClientRect(); return r.width > 20 && r.height >= 36 && r.left >= 0 && r.right <= innerWidth && e.scrollWidth <= e.clientWidth + 1 }), s)
  ok(`телефон, ${lang}: кнопки времени помещаются`, (await fit('#day [data-hour]')) && (await p.textContent('[data-hour="18"]')) === name); await p.tap('[data-hour="18"]'); await wait(300); const at = await p.textContent('#clock'); await p.click('#mdock'); await wait(500); await p.evaluate(() => document.querySelector('#mini').click()); await wait(3000)
  ok(`телефон, ${lang}: 18:00, шапка карты помещается, линии есть`, at === '18:00' && (await fit('#map header button')) && (await hues(p))[0] > 500); await p.context().close()
}
ok('ошибок нет: ' + errs.length + ' ' + errs.slice(0, 2).join(' | '), !errs.length); console.log(bad ? `не прошло: ${bad}` : 'всё сошлось'); await b.close().catch(() => 0); edge.kill(); process.exit(bad ? 1 : 0)
