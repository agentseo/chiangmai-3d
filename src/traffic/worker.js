// Поток модели движения. Главный поток раз за разом присылает время сцены, мы досчитываем чуть вперёд него и отдаём положения машин.
// Своих часов нет: скрытая вкладка или пауза просто перестаёт спрашивать
import { build } from './engine.js'
import { DT, STRIDE } from './sim.js'
const AHEAD = 0.2, LATE = 5, pool = []
let S = null
const send = () => { if (!pool.length) return; const o = pool.pop(); S.place(o); postMessage({ t: S.st.t, cars: o }, [o.buffer]) }
onmessage = ({ data: d }) => {
  if (d.city) {
    S = build(d.city, d.count, d.want, d.t, d.warm).S; for (let i = 0; i < 4; i++) pool.push(new Float32Array(d.count * STRIDE))
    return postMessage({ ready: true })
  }
  if (d.cars) pool.push(d.cars)
  if (!S || d.t === undefined) return
  if (d.want !== undefined) S.crowd(d.want, d.now)
  S.st.eye = d.eye; if (d.t - S.st.t > LATE) S.st.t = d.t // отстали надолго (вкладка спала): не догоняем, а переставляем часы
  do S.step(DT); while (S.st.t < d.t + AHEAD); send()
}
