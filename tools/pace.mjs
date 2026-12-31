// Ступени качества без браузера: node tools/pace.mjs
import { pace } from '../src/pace.js'
let bad = 0; const ok = (n, v) => { if (!v) bad++; console.log(v ? 'ДА ' : 'НЕТ', n) }
const run = (cap, look = 1) => { const s = pace(cap), w = { look, nooks: 1, now: 0, log: [] }; w.s = s; w.go = (slow, sec) => { for (let i = 0; i < sec; i++) { w.now += 1000; const a = s.step(slow, w.now, { mirror: false, look, nooks: w.nooks }); if (a === 'dark') w.nooks = 0; if (a === 'shade') { w.nooks = 1; if (s.scale < Math.min(1, cap)) w.wrong = 1 } if (a) w.log.push(a === 'size' ? s.scale : a) } return w }; return w }
{ const w = run(1.5); w.go(0.05, 10); ok('телефон вниз: ' + w.log.join(' → '), w.log.join() === '1.25,1,dark,0.75'); w.log = []; w.go(0.01, 120); ok('и обратно: ' + w.log.join(' → '), w.log.join() === '1,shade,1.25,1.5' && !w.wrong) }
{ const w = run(1.5); for (let i = 0; i < 12; i++) w.go(0.05, 10).go(0.01, 60); const n = w.log.length; w.go(0.01, 300); w.go(0.05, 20); w.log = []; for (let i = 0; i < 5; i++) w.go(0.01, 60).go(0.05, 10); ok(`не мигает вечно: всего переключений ${n}, дальше ${w.log.length}`, !w.log.length && n < 45 && !w.wrong) }
{ const w = run(1); w.go(0.05, 10); ok('обычный экран: ' + w.log.join(' → '), w.log.join() === 'dark,0.75') }
{ const w = run(1.5, 0); w.go(0.05, 10).go(0.01, 90); ok('прежний вид тень не трогает: ' + w.log.join(' → '), !w.log.includes('dark') && !w.log.includes('shade') && w.s.scale === 1.5) }
{ const w = run(1); w.nooks = 0; w.go(0.01, 60); ok('выключенная вручную тень сама не включается', !w.log.length) }
console.log(bad ? `не прошло: ${bad}` : 'всё сошлось'); process.exit(bad ? 1 : 0)
