import { noLock } from './nolock.mjs'
import { chromium } from 'playwright-core'; import { execSync } from 'node:child_process'
export async function open(w = 1280, h = 720) {
  const exe = execSync("find ~/.cache/ms-playwright -type f \\( -name headless_shell -o -name chrome-headless-shell \\) | sort | tail -1").toString().trim()
  const b = await chromium.launch({ executablePath: exe, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const p = await noLock(await b.newPage({ viewport: { width: w, height: h } }))
  p.on('console', (m) => { if (['error', 'warning', 'log'].includes(m.type())) console.log('[page]', m.text().slice(0, 600)) }); p.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 600)))
  return { b, p }
}
