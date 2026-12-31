// Сторож тестовых браузеров. Подключается первой строкой: import './guard.cjs' (или require).
// На каждый запуск msedge.exe с профилем cm3d-… ставит процесс в Windows. Он ждёт, пока закроется наш канал (node завершился как угодно, хоть SIGKILL)
// или пройдёт CM_LIFE секунд (по умолчанию 600), и закрывает только msedge.exe с этим профилем. Обычный Edge не трогает.
const cp = require('node:child_process'), M = require('node:module')
const LIFE = +process.env.CM_LIFE || 600, spawn = cp.spawn, PS = '/mnt/c/Windows/System32/WindowsPowerShell/v1.0/powershell.exe'
process.env.CM_CHILD = '1' // сервер tools/serve.mjs, запущенный отсюда, выйдет вместе с нами
// Новый профиль Edge сам входит в учётную запись Windows и тянет её расширения; их вкладки выходят вперёд, и страница проверки остаётся без кадров
const CLEAN = ['--disable-extensions', '--disable-sync', '--disable-features=msImplicitSignin']
const guard = (dir) => {
  const tag = dir.split(/[\\/]/).pop(); if (!/^cm3d-[\w-]+$/.test(tag)) throw Error('профиль тестового браузера должен начинаться с cm3d-: ' + tag)
  const code = `$s=[Console]::OpenStandardInput(); $t=$s.BeginRead((New-Object byte[] 1),0,1,$null,$null); $null=$t.AsyncWaitHandle.WaitOne(${LIFE * 1000}); $dir='${dir.replace(/'/g, "''")}'
for($i=0;$i -lt 10;$i++){ $p=@(Get-CimInstance Win32_Process -Filter "name='msedge.exe'" | ? { $_.CommandLine -match '${tag}(?![\\w-])' }); if(!$p.Count -and $i -gt 2){break}; $p | % { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }; Start-Sleep -Milliseconds 500 }
if(Test-Path -LiteralPath $dir){ Remove-Item -LiteralPath $dir -Recurse -Force -ErrorAction SilentlyContinue }`
  const c = spawn('/init', [PS, '-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(code, 'utf16le').toString('base64')], { stdio: ['pipe', 'ignore', 'ignore'], detached: true })
  const born = Date.now(); c.on('exit', (code) => { console.error(Date.now() - born < LIFE * 900 ? `прогон остановлен: сторож браузера ${tag} завершился раньше срока, код ${code}` : `прогон остановлен: браузер ${tag} работал дольше ${LIFE} с (CM_LIFE)`); process.exit(1) }) // раньше нас сторож выходит только по времени
  c.on('error', (e) => console.error('сторож браузера не запустился:', e.message)); c.stdin.on('error', () => {}); c.unref(); c.stdin.unref?.()
}
cp.spawn = (c, a, ...r) => { if (/msedge\.exe$/.test(c)) { const d = (a || []).find((q) => q.startsWith('--user-data-dir=')); if (!d) throw Error('тестовому браузеру нужен свой --user-data-dir'); guard(d.slice(16)); a = [...CLEAN, ...a] } return spawn(c, a, ...r) }
M.syncBuiltinESMExports()
