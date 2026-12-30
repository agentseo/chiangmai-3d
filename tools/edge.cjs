// Для tools/gpu.sh: node tools/edge.cjs <аргументы Edge> — держит браузер со сторожем, пока жив запустивший
require('./guard.cjs')
const own = process.ppid
require('node:child_process').spawn('/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', process.argv.slice(2), { stdio: 'ignore' }).on('error', (e) => { console.error(e.message); process.exit(1) })
setInterval(() => process.ppid !== own && process.exit(), 1000)
