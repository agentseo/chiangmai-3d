// Счётчик посещений в настоящем браузере. node tools/visits.mjs [адрес, по умолчанию свой сервер на 8792]
import './guard.cjs'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'
const own = !process.argv[2], U = process.argv[2] || 'http://localhost:8792', wait = (ms) => new Promise((q) => setTimeout(q, ms)), D = 9700 + process.pid % 90; let b, bad = 0
const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ДА ' : 'НЕТ', n) }
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36' // при запуске, а не на вкладке: иначе при уходе со страницы уходит имя headless и сервер его отбрасывает
const srv = own && spawn('node', ['tools/serve.mjs', 'web', '8792'], { stdio: 'ignore' })
const edge = spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--no-first-run', '--mute-audio', '--user-agent=' + ua, `--remote-debugging-port=${D}`, `--user-data-dir=${process.env.CM_TEMP}\\cm3d-vs-${process.pid}`, 'about:blank'], { stdio: 'ignore' })
for (let i = 0; i < 30 && !b; i++) { await wait(500); b = await chromium.connectOverCDP('http://localhost:' + D).catch(() => null) }
const errs = []
const c = await b.newContext({ viewport: { width: 960, height: 540 }}), p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message))
const today = async () => { const r = await (await fetch(U + '/api/stat')).json(); return JSON.stringify(r) }
const go = async (q) => { await p.goto(`${U}/?lang=en${q}`); await p.waitForSelector('body.ready', { timeout: 60000 }); await wait(1500) }
console.log('до:', await today()); await go('&from=hack'); const a = await today(); console.log('первый заход:', a)
await wait(3000); await go('&from=hack'); const z = await today(); console.log('второй заход:', z)
ok('заход записан', a !== '[]' && /hack/.test(a)); ok('второй заход и время изменили итог', a !== z)
{ const s = [...z.matchAll(/"sec":(\d+)/g)].reduce((n, m) => n + +m[1], 0), s0 = [...a.matchAll(/"sec":(\d+)/g)].reduce((n, m) => n + +m[1], 0); ok(`время первого захода дошло: ${s - s0} с`, s - s0 >= 3 && s - s0 < 15) }
ok('cookies нет', (await c.cookies()).length === 0)
await p.goto(U + '/stats.html'); await wait(1500); await p.screenshot({ path: 'shots/stats.png' }); console.log((await p.innerText('body')).slice(0, 700))
ok('ошибок нет: ' + errs.join(' | '), !errs.length); console.log(bad ? `не прошло: ${bad}` : 'всё сошлось'); await b.close().catch(() => 0); edge.kill(); srv && srv.kill(); process.exit(bad ? 1 : 0)
