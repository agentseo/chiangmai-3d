// Поток модели движения. Главный поток раз за разом присылает время сцены, мы досчитываем чуть вперёд него и отдаём положения машин.
// Своих часов нет: скрытая вкладка или пауза просто перестаёт спрашивать
import { build } from './engine.js'
import { DT, STRIDE } from './sim.js'
const AHEAD = 0.2, LATE = 5, pool = []
let S = null, H = null, C = null, crowd = 0, said = 0, watched = -1
const tell = () => { said = performance.now(); postMessage({ report: C.report() }) }
const send = () => { if (!pool.length) return; const o = pool.pop(); S.place(o); postMessage({ t: S.st.t, cars: o, lamps: C.lamps() }, [o.buffer]); if (watched >= 0 && performance.now() - said > 250) tell() }
// Час переставили: машины только что расставлены наугад, пробок ещё нет. Досчитываем до двух минут их жизни, но не дольше двух с половиной секунд настоящих
const settle = (t) => { H.clear(); C.clear(); S.skip(t - 120); const t0 = performance.now(); for (let i = 0; i < 120 / DT && performance.now() - t0 < 2500; i++) S.step(DT), H.note(); S.skip(t) }
onmessage = ({ data: d }) => {
  if (d.city) {
    S = build(d.city, d.count, d.want, d.t, d.warm); H = S.H; C = S.C; S = S.S; crowd = d.want; for (let i = 0; i < 4; i++) pool.push(new Float32Array(d.count * STRIDE))
    return postMessage({ ready: true })
  }
  if (d.cars) pool.push(d.cars)
  if (d.watch !== undefined) { watched = d.watch; C?.watch(watched); if (S && watched >= 0) tell(); return }
  if (d.signal !== undefined) { if (C?.set(d.signal, d.cmd) && watched >= 0) tell(); return }
  if (d.streets) { if (S) postMessage({ levels: H.levels(), lines: d.streets > 1 ? H.lines() : null }); return }
  if (!S || d.t === undefined) return
  if (d.want !== undefined) { S.crowd(d.want, d.now); if (d.now) settle(d.t); else if (d.want !== crowd) C.clear(); crowd = d.want }
  S.st.eye = d.eye; if (d.t - S.st.t > LATE) S.skip(d.t) // отстали надолго (вкладка спала): не догоняем, а переставляем часы
  do S.step(DT), H.note(); while (S.st.t < d.t + AHEAD * (d.rate || 1)); send()
}
