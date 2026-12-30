// Этап 2В в браузере: падает ли частота кадров, когда рядом в потоке считаются все машины города. node tools/probe-ui.mjs [машин] [ускорение]
import './guard.cjs'
import { chromium } from 'playwright-core'
import { spawn } from 'node:child_process'
import { buildSync } from 'esbuild'
const N = +process.argv[2] || 12000, X = +process.argv[3] || 4, port = 8951, dbg = 9951, dir = (process.env.CM_TEMP || '') + '\\cm3d-probe-' + process.pid, wait = (ms) => new Promise((q) => setTimeout(q, ms)), ok = (n, v) => { if (!v) process.exitCode = 1; console.log(v ? 'ДА ' : 'НЕТ', n) }
const code = buildSync({ entryPoints: ['src/traffic/worker.js'], bundle: true, minify: true, format: 'iife', write: false }).outputFiles[0].text
const srv = spawn('node', ['tools/serve.mjs', 'web', port], { stdio: 'ignore' }), edge = spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--no-first-run', '--mute-audio', '--disable-gpu-vsync', '--disable-frame-rate-limit', `--remote-debugging-port=${dbg}`, `--user-data-dir=${dir}`, 'about:blank'], { stdio: 'ignore' })
let b; try {
  for (let i = 0; i < 24 && !b; i++) { await wait(500); b = await chromium.connectOverCDP(`http://localhost:${dbg}`).catch(() => null) }
  const p = await b.contexts()[0].newPage(); await p.setViewportSize({ width: 1440, height: 820 }); await p.goto(`http://localhost:${port}/?lang=ru`); await p.waitForSelector('body.ready', { timeout: 60000 }); await wait(2500)
  await p.evaluate(async ([code, N, X, url]) => {
    const w = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))), P = (window.probe = { w, got: 0, ms: 0, near: 0, main: 0 }), mats = new Float32Array(N * 16)
    // Работа главного потока: отобрать машины рядом и разложить их места по матрицам, как это делает рисование
    await new Promise((q, no) => { w.onerror = (e) => no(Error(e.message)); w.onmessage = ({ data }) => { if (data.ready) return q(); const t = performance.now(), o = data.cars, c = cm.cam.position; let n = 0; for (let i = 0; i < o.length; i += 4) { const dx = o[i] - c.x, dz = o[i + 2] - c.z; if (dx * dx + dz * dz > 193600 || o[i + 1] < -99) continue; const s = Math.sin(o[i + 3]), k = Math.cos(o[i + 3]), a = n++ * 16; mats[a] = k; mats[a + 2] = -s; mats[a + 5] = 1; mats[a + 8] = s; mats[a + 10] = k; mats[a + 12] = o[i]; mats[a + 13] = o[i + 1]; mats[a + 14] = o[i + 2]; mats[a + 15] = 1 } P.near = n; P.got++; P.ms = data.ms; P.main += performance.now() - t; w.postMessage({ cars: o }, [o.buffer]) }; w.postMessage({ url, count: N, warm: 120 }) }); w.postMessage({ speed: 0 }); P.x = X
  }, [code, N, X, `http://localhost:${port}/city.bin`])
  // Один и тот же проезд камеры, по очереди с расчётом и без него
  const run = (on) => p.evaluate(async (on) => { const P = window.probe; P.w.postMessage({ speed: on ? P.x : 0 }); await new Promise((q) => setTimeout(q, 400)); const got = P.got, main = P.main; let n = 0; const t0 = performance.now(); while (performance.now() - t0 < 5000) { const k = (performance.now() - t0) / 5000; cm.ctl.put([700 - 900 * k, 14, 150 + 60 * Math.sin(k * 6)], 1.2 + k, -0.15, 'fly'); await new Promise(requestAnimationFrame); n++ } return { fps: n / 5, rate: (P.got - got) / 5, ms: P.ms, near: P.near, main: (P.main - main) / Math.max(1, P.got - got) } }, on)
  await run(false); const A = [], B = []; for (let i = 0; i < 3; i++) { for (const on of i & 1 ? [true, false] : [false, true]) { const r = await run(on); (on ? B : A).push(r); console.log(on ? '   с расчётом ' : '   без расчёта', r.fps.toFixed(1), 'к/с', on ? `· шаг ${r.ms.toFixed(2)} мс, положений ${r.rate.toFixed(0)}/с, рядом ${r.near}, главный поток ${r.main.toFixed(2)} мс` : '') } }
  const f = (l) => l.reduce((s, q) => s + q.fps, 0) / l.length, drop = (1 - f(B) / f(A)) * 100; ok(`положения приходят чаще 30 раз в секунду`, B.every((q) => q.rate > 30)); ok(`частота кадров: ${f(A).toFixed(0)} → ${f(B).toFixed(0)}, потеря ${drop.toFixed(1)} % (предел 5)`, drop <= 5)
} catch (e) { ok('сбой: ' + e.message, false) } finally { await b?.close().catch(() => {}); edge.kill(); srv.kill(); process.exit() }
