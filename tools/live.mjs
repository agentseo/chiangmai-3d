// Проверка опубликованного сайта в настоящем Edge: node tools/live.mjs https://адрес [снимок.jpg]
import './guard.cjs'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
import { noLock } from './nolock.mjs'
const url = process.argv[2], shot = process.argv[3], dbg = 9470, wait = (ms) => new Promise((q) => setTimeout(q, ms))
const ok = (n, v) => { if (!v) process.exitCode = 1; console.log(v ? 'ДА ' : 'НЕТ', n) }
const edge = spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--no-first-run', '--disable-extensions', '--mute-audio', `--remote-debugging-port=${dbg}`, `--user-data-dir=${process.env.CM_TEMP}\\cm3d-live-${process.pid}`, 'about:blank'], { stdio: 'ignore' })
let b
try {
  for (let i = 0; i < 20 && !b; i++) { await wait(500); b = await chromium.connectOverCDP(`http://localhost:${dbg}`).catch(() => null) }
  if (!b) throw Error('нет связи с браузером')
  const p = await noLock(await b.contexts()[0].newPage()), errs = [], bad = []
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 200))); p.on('pageerror', (e) => errs.push(e.message)); p.on('response', (r) => r.status() >= 400 && bad.push(r.status() + ' ' + r.url()))
  await p.setViewportSize({ width: 1440, height: 820 })
  for (const lang of ['ru', 'en', 'th']) {
    const t = Date.now(); await p.goto(`${url}/?lang=${lang}`, { timeout: 45000 }); await p.waitForSelector('body.ready', { timeout: 45000 })
    ok(`${lang}: город загрузился за ${((Date.now() - t) / 1000).toFixed(1)} с, lang=${await p.evaluate(() => document.documentElement.lang)}`, (await p.evaluate(() => document.documentElement.lang)) === lang)
    if (lang === 'ru') { await wait(5000); ok('мини-карта нарисована', await p.evaluate(() => { const c = document.querySelector('#mini canvas'); return c.getContext('2d').getImageData(c.width >> 2, c.height >> 1, 1, 1).data[3] > 0 })); if (shot) await p.screenshot({ path: shot, type: 'jpeg', quality: 88 }) }
  }
  const n = await p.evaluate(() => new Promise((q) => { let k = 0; const t = performance.now(), f = () => { k++; performance.now() - t < 4000 ? requestAnimationFrame(f) : q(k / 4) }; f() }))
  ok(`кадров в секунду: ${n.toFixed(0)}`, n > 30)
  ok('нет ошибок страницы ' + errs.join(' | '), !errs.length); ok('нет ответов 4xx/5xx ' + bad.join(' | '), !bad.length)
} catch (e) { ok(e.message, false) }
finally { if (b) { const c = await b.newBrowserCDPSession().catch(() => null); await c?.send('Browser.close').catch(() => {}) } edge.kill(); process.exit() }
