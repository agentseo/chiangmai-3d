// Контрольные кадры на видеокарте: node tools/shots.mjs [имя,имя…]
import './guard.cjs'
import { spawn, execFileSync } from 'node:child_process'
const S = {
  gate: '690,3,92,655,3,60,10', luang: '70,36,70,-45,24,149,17', moat: '735,30,-880,560,0,-600,17.4', city: '1450,560,950,-300,0,-200,17.2', man2: '188,16,-640,222,5,-607,10', night: '780,60,190,560,0,20,20', street: '668,2,-60,664,5,80,17,60', soi: '395,2,41,300,6,30,10,62', maya: '-1960,75,-1400,-2070,8,-1520,18.3', day: '-300,240,520,-500,0,-600,11', kings: '37,5,-185,37,4,-213,10', man: '199,9,-578,220,6.5,-608,15', lant: '900,30,300,500,140,-100,20,60,1', singh: '-440,45,40,-590,8,-30,16.8', gate2: '672,2.4,60,640,3.4,58,10', noon: '668,2,-60,664,5,80,12,60', signs: '600,2,55.5,500,5,47,18.3,60',
}
const pick = process.argv[2] ? process.argv[2].split(',') : Object.keys(S), port = 8792, extra = process.argv[3] ? '|' + process.argv[3] : ''
const srv = spawn('node', ['tools/serve.mjs', 'web', port, '--shots'], { stdio: 'ignore' })
try { await new Promise((q) => setTimeout(q, 700)); const u = pick.filter((n) => S[n]).map((n) => n + ':' + S[n]).join('|') + extra; process.stdout.write(execFileSync('bash', ['tools/gpu.sh', `http://localhost:${port}/?shots=${encodeURIComponent(u.replace(/^\|/, ''))}${process.env.PERF ? '&perf' : ''}`, '95'])) } finally { srv.kill() }
