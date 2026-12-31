// Поток модели движения. Главный поток раз за разом присылает время сцены, мы досчитываем чуть вперёд него и отдаём положения машин.
// Своих часов нет: скрытая вкладка или пауза просто перестаёт спрашивать
import { build } from './engine.js'
import { DT, STRIDE } from './sim.js'
const AHEAD = 0.2, LATE = 5, pool = []
let S = null, H = null
const send = () => { if (!pool.length) return; const o = pool.pop(); S.place(o); postMessage({ t: S.st.t, cars: o }, [o.buffer]) }
// Час переставили: машины только что расставлены наугад, пробок ещё нет. Досчитываем до двух минут их жизни, но не дольше двух с половиной секунд настоящих
const settle = (t) => { H.clear(); S.skip(t - 120); const t0 = performance.now(); for (let i = 0; i < 120 / DT && performance.now() - t0 < 2500; i++) S.step(DT), H.note(); S.skip(t) }
onmessage = ({ data: d }) => {
  if (d.city) {
    S = build(d.city, d.count, d.want, d.t, d.warm); H = S.H; S = S.S; for (let i = 0; i < 4; i++) pool.push(new Float32Array(d.count * STRIDE))
    return postMessage({ ready: true })
  }
  if (d.cars) pool.push(d.cars)
  if (d.streets) { if (S) postMessage({ levels: H.levels(), lines: d.streets > 1 ? H.lines() : null }); return }
  if (!S || d.t === undefined) return
  if (d.want !== undefined) { S.crowd(d.want, d.now); if (d.now) settle(d.t) }
  S.st.eye = d.eye; if (d.t - S.st.t > LATE) S.skip(d.t) // отстали надолго (вкладка спала): не догоняем, а переставляем часы
  do S.step(DT), H.note(); while (S.st.t < d.t + AHEAD); send()
}
