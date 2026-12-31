// Одетые прохожие. node tools/folk.mjs data — сетки и шаг, без браузера; node tools/folk.mjs page [адрес] — в браузере; снимки в shots/folk-*.jpg
import './guard.cjs'
import fs from 'node:fs'
import { DataUtils } from 'three'
import { unpack, folkSize, FAR } from '../src/folk.js'
const [part = 'data', U = 'http://localhost:8790'] = process.argv.slice(2); let bad = 0
const ok = (c, t) => { console.log(c ? 'ДА ' : 'НЕТ', t); if (!c) bad++ }, end = () => { console.log(bad ? 'не сошлось: ' + bad : 'всё сошлось'); process.exit(bad ? 1 : 0) }, wait = (ms) => new Promise((q) => setTimeout(q, ms))
if (part === 'data') {
  const b = fs.readFileSync('web/people.bin'), H = unpack(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), kb = (b.length + fs.statSync('web/tex/people.webp').size) / 1024
  ok(kb < 1200, `вес ${kb.toFixed(0)} КБ, не больше 1200`); ok(H.models.length === 8, 'моделей 8')
  for (const m of H.models) {
    const B = H.bones, P = Float32Array.from(m.pose, (v) => DataUtils.fromHalfFloat(v)), n = m.verts, at = (f, v) => { const o = [0, 0, 0], p = [m.pos[v * 3] / 1e4, m.pos[v * 3 + 1] / 1e4, m.pos[v * 3 + 2] / 1e4], w = m.wt[v] / 255; for (const [b, k] of [[m.bone[v * 2], w], [m.bone[v * 2 + 1], 1 - w]]) for (let r = 0; r < 3; r++) { const i = (f * B + b) * 12 + r * 4; o[r] += k * (P[i] * p[0] + P[i + 1] * p[1] + P[i + 2] * p[2] + P[i + 3]) } return o }
    const F = Array.from({ length: H.frames }, (_, f) => Array.from({ length: n }, (_, v) => at(f, v)))
    const lows = F.map((q) => Math.min(...q.map((p) => p[1]))), floor = [...lows].sort((a, b) => a - b)[12], high = Math.max(...F.flat().map((p) => p[1]))
    // Скольжение: пока точка подошвы у самой земли, она должна стоять на месте, а не ехать вместе с телом
    let slip = 0, stand = 0; for (let v = 0; v < n; v++) if (m.pos[v * 3 + 1] < 100) for (let f = 0; f < H.frames; f++) { let z0 = null, lo = 0, hi = 0; for (let k = 0; k < H.frames; k++) { const p = F[(f + k) % H.frames][v]; if (p[1] > floor + 0.004) break; stand = Math.max(stand, k + 1); const z = p[2] + (k * m.stride) / H.frames; z0 ??= z; lo = Math.min(lo, z - z0); hi = Math.max(hi, z - z0) } slip = Math.max(slip, hi - lo) }
    const err = [m.tris <= 2500 && m.index.length === m.tris * 3 && Math.max(...m.index) < n, Math.max(...m.bone) < B, high > 1.45 && high < 1.95 && Math.abs(high - m.tall) < 0.02, [0.9, 1.05].every((h) => { const s = folkSize(m.tall, h) * high; return s >= 1.45 && s <= 1.95 }), lows.every((y) => Math.abs(y) < 0.03), stand >= 8 && slip < 0.06]
    ok(err.every(Boolean), `${m.name}: треугольников ${m.tris}, рост ${high.toFixed(2)}, подошвы ${(Math.min(...lows) * 100).toFixed(1)}…${(Math.max(...lows) * 100).toFixed(1)} см, скольжение ${(slip * 100).toFixed(1)} см за ${stand} кадров опоры`)
  }
  end()
}
const { chromium } = await import('playwright-core'), { spawn } = await import('node:child_process'), D = 9700 + Math.floor(Math.random() * 250)
spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--no-first-run', '--mute-audio', '--disable-gpu-vsync', '--disable-frame-rate-limit', `--remote-debugging-port=${D}`, `--user-data-dir=${process.env.CM_TEMP || 'C:\\Windows\\Temp'}\\cm3d-folk-${process.pid}`, 'about:blank'], { stdio: 'ignore' })
let b; for (let i = 0; i < 40 && !b; i++) { await wait(400); b = await chromium.connectOverCDP('http://localhost:' + D, { timeout: 4000 }).catch(() => null) }
const open = async (qs, block) => { const c = await b.newContext({ viewport: { width: 1280, height: 720 } }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && errs.push(m.text())); if (block) await p.route('**/people.bin', (r) => r.abort()); await p.goto(`${U}/?lang=ru&hour=10&${qs}`); await p.waitForSelector('body.ready', { timeout: 40000 }); await p.addStyleTag({ content: '.ui,.panel,#mini,#marks,#toast{visibility:hidden!important}' }); return { c, p, errs } }
const HOME = () => { cm.ctl.look([690, 3, 60], [660, 1, 40]) }, sum = () => { const w = cm.folk.wear, by = (n) => { let k = 0; cm.scene.traverse((o) => { if (o.name === n && o.visible) k += o.count }); return k }; return { worn: w ? w.count : -1, near: by('people'), far: by('people2'), seen: cm.folk.visibleCount(), plain: cm.folk.plain } }
{
  const { c, p, errs } = await open('')
  await p.waitForFunction(() => cm.folk.wear, null, { timeout: 15000 }); await p.evaluate(HOME); await wait(2500)
  const s = await p.evaluate(sum); ok(s.worn > 0 && s.worn <= 24 && s.seen === s.worn + s.near + s.far, `рядом одетых ${s.worn}, простых вблизи ${s.near}, дальше ${s.far}`)
  const d = await p.evaluate(() => { const e = cm.cam.position, L = cm.folk.list.filter((q) => q.x !== undefined && q.sc), r = (q) => Math.hypot(q.x - e.x, q.z - e.z, e.y - 1); return [Math.max(0, ...L.filter((q) => q.on).map(r)), L.filter((q) => !q.on && r(q) < 38).length] })
  ok(d[0] < FAR + 6 && (d[1] === 0 || s.worn === 24), `самый дальний одетый в ${d[0].toFixed(0)} м, простых ближе 38 м: ${d[1]}`)
  const sh = await p.evaluate(() => { let k = 0; cm.scene.traverse((o) => { if (o.name === 'contact' && o.visible && cm.folk.wear.list.some((q) => q.im.instanceMatrix === o.instanceMatrix)) k += o.count }); return k }); ok(sh === (await p.evaluate(() => cm.folk.wear.count)) || Math.abs(sh - s.worn) < 3, `пятно под ногами у каждого: ${sh}`)
  // Скорость: одетые и простые по очереди в одном месте
  const f = await p.evaluate(async () => { const w = cm.folk.wear, cap = w.cap, R = [[], []], done = w.done; /* добираем до полного состава прямо перед камерой */ w.done = () => { if (w.cap) for (let i = w.count; i < cap; i++) w.add({ m: i % 8, ph: i / cap, h: 1 }, 676 + (i % 6) * 1.3, 0, 44 + Math.floor(i / 6) * 1.6, i); done() }; for (let i = 0; i < 40; i++) { const k = [0, 1, 1, 0][i % 4]; w.cap = k ? cap : 0; await new Promise((q) => setTimeout(q, 120)); let n = 0; const t = performance.now(); while (performance.now() - t < 500) { await new Promise(requestAnimationFrame); n++ } R[k].push((n * 1000) / (performance.now() - t)) } w.cap = cap; w.done = done; const med = (a) => [...a].sort((x, y) => x - y)[a.length >> 1]; return [med(R[0]), med(R[1]), med(R[1].map((v, i) => v / R[0][i]))] })
  ok(f[2] >= 0.9, `кадров в секунду: без одетых ${f[0].toFixed(0)}, все 24 перед камерой ${f[1].toFixed(0)}, доля по 20 парам ${f[2].toFixed(2)}`)
  // Снимки к ближайшему прохожему: день, дождь с зонтами, ночь
  const face = () => { const e = cm.cam.position, q = cm.folk.list.filter((q) => q.on).sort((a, b) => a.d - b.d)[0]; if (!q) return false; const fx = Math.sin(q.yaw), fz = Math.cos(q.yaw); cm.ctl.look([q.x + fx * 4.2 + fz * 1.2, q.y + 1.6, q.z + fz * 4.2 - fx * 1.2], [q.x + fx * 0.8, q.y + 1.05, q.z + fz * 0.8]); return true }
  for (const [n, h, w] of [['day', 10], ['rain', 10, 'rain'], ['night', 20, 'clear']]) { await p.evaluate(([h, w]) => { cm.setHour(h); if (w) cm.setWeather(w, true) }, [h, w]); await wait(w ? 2500 : 300); await p.evaluate(face); await wait(700); await p.evaluate(face); await wait(250); await p.screenshot({ path: `shots/folk-${n}.jpg`, type: 'jpeg', quality: 90 }); const g = await p.evaluate(() => { const L = cm.folk.list.filter((c) => c.on), m = cm.folk.umbrella; return [cm.folk.wear.hold, m.visible, L.length, L.filter((c) => { const a = m.instanceMatrix.array, i = c.ui * 16; return Math.hypot(a[i + 12] - c.x, a[i + 14] - c.z) < 0.01 && Math.abs(a[i + 5] - cm.folk.wear.umb(c)) < 1e-4 }).length] }); ok(w === 'rain' ? g[0] === 1 && g[1] && g[2] > 0 && g[3] === g[2] : g[0] === 0 && !g[1], `${n}: рука с зонтом ${g[0]}, одетых ${g[2]}${w === 'rain' ? ', зонтов по росту ' + g[3] : ''}`) }
  await p.evaluate(() => cm.setLook(0)); await p.waitForFunction(() => cm.folk.plain, null, { timeout: 5000 }).catch(() => {}); await wait(300); const o = await p.evaluate(sum); ok(o.plain && o.worn === 0 && o.near > 0, `прежний вид: одетых ${o.worn}, простых вблизи ${o.near}`)
  ok(!errs.length, 'ошибок нет ' + errs.slice(0, 2).join(' | ').slice(0, 300)); await c.close()
}
{
  const { c, p } = await open('look=old'); let top = -1; for (let i = 0; i < 12; i++) { top = Math.max(top, (await p.evaluate(sum)).worn); await wait(500) } ok(top <= 0, `?look=old с первых секунд: одетых ${Math.max(0, top)}`); await c.close()
}
{
  const { c, p, errs } = await open('', true); await p.evaluate(HOME); await wait(5000); const s = await p.evaluate(sum)
  ok(s.worn === -1 && s.near > 0, `без people.bin: простых фигур вблизи ${s.near}`); const e = errs.filter((x) => !/ERR_FAILED/.test(x)); ok(!e.length, 'и без ошибок страницы ' + e.join(' | ').slice(0, 300)); await c.close()
}
end()
