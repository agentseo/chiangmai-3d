// Управление пальцами: левая половина экрана — джойстик под пальцем, правая — взгляд, справа внизу кнопки высоты и «Пешком / Полёт».
// Двойное касание — перелёт в эту точку. pad.x, pad.y — от −1 до 1, pad.run — палец ушёл за край круга, pad.lift — вверх или вниз
const R = 42, DEAD = 0.14, RUN = 1.3
export function touch({ canvas, pad, el, knob, up, down, start, aim, tap = () => false }) {
  let x0 = 0, y0 = 0, last = null, held = null; const thumbs = matchMedia('(pointer: coarse)')
  const free = () => { pad.lift = 0; held = null }, stop = () => { drop(); free() }
  const drop = () => { pad.id = null; pad.x = pad.y = 0; pad.run = false; el.style.translate = knob.style.translate = ''; el.classList.remove('on', 'run') }
  const grab = (e) => {
    start(); pad.id = e.pointerId; const b = el.getBoundingClientRect(), r = b.width / 2 + 6, cx = b.left + b.width / 2, cy = b.top + b.height / 2
    // Круг встаёт под палец, но не вылезает за экран
    x0 = Math.max(r, Math.min(innerWidth - r, e.clientX)); y0 = Math.max(r, Math.min(innerHeight - r, e.clientY)); el.style.translate = `${x0 - cx}px ${y0 - cy}px`; el.classList.add('on'); move(e)
  }
  const move = (e) => {
    if (e.pointerId !== pad.id) return; const x = (e.clientX - x0) / R, y = (e.clientY - y0) / R, d = Math.hypot(x, y), k = d < DEAD ? 0 : Math.min(1, d) / d
    pad.x = x * k; pad.y = y * k; pad.run = d > RUN; el.classList.toggle('run', pad.run); const q = Math.min(1, d) / (d || 1) * R; knob.style.translate = `${x * q}px ${y * q}px`
  }
  // Ноутбук с сенсорным экраном: круга и кнопок там нет, поэтому палец везде только смотрит.
  // Второй палец при занятом джойстике всегда смотрит, где бы ни коснулся
  const mine = (e) => thumbs.matches && e.pointerType !== 'mouse' && pad.id == null && e.clientX < innerWidth / 2
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); if (pad.id == null) grab(e) })
  addEventListener('pointermove', move); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { if (e.pointerId === pad.id) drop() })
  // Повернули экран, скрыли вкладку, открыли окно — всё отпускаем
  for (const k of ['blur', 'resize']) addEventListener(k, stop); document.addEventListener('visibilitychange', stop); const seen = new MutationObserver((l) => l.some((q) => q.target.open) && stop()); for (const d of document.querySelectorAll('dialog')) seen.observe(d, { attributes: true, attributeFilter: ['open'] })
  for (const [b, v] of [[up, 1], [down, -1]]) {
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); start(); pad.lift = v; held = e.pointerId; b.setPointerCapture(e.pointerId) }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(k, (e) => { if (held === e.pointerId) free() })
    b.addEventListener('keydown', (e) => { if (!/^(Enter|Space)$/.test(e.code)) return; e.preventDefault(); if (!e.repeat) { start(); pad.lift = v; held = 'key' } }); for (const k of ['keyup', 'blur']) b.addEventListener(k, () => { if (held === 'key') free() })
  }
  for (const b of [el, up, down]) b.addEventListener('contextmenu', (e) => e.preventDefault())
  // Два коротких касания рядом
  let down0 = null
  canvas.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') down0 = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp } })
  canvas.addEventListener('pointerup', (e) => {
    const d = down0; if (d?.id !== e.pointerId) return; down0 = null; if (e.timeStamp - d.t > 260 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return void (last = null); if (tap(e.clientX, e.clientY)) return void (last = null)
    if (last && d.t - last.t < 320 && Math.hypot(d.x - last.x, d.y - last.y) < 34) { last = null; aim(e.clientX, e.clientY) } else last = { x: e.clientX, y: e.clientY, t: e.timeStamp }
  })
  return { mine, grab, drop: stop, free }
}
