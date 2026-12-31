// Панель светофора: выбрать перекрёсток щелчком, касанием, клавишей L или на карте, сменить режим и секунды, увидеть очереди. Правила — docs/signal-control.md
import * as T from 'three'
import { t, cur, onLang, street } from './i18n.js'
import { crossings } from './traffic/crossings.js'
import { stagesOf, clampSec, LEAST, MOST, OPEN } from './traffic/control.js'
const REACH = 60, PX = 24, KEY = 250, LOSE = 400, MODES = ['clock', 'queue', 'manual', 'flash']
const el = (n, o = {}, ...l) => { const e = Object.assign(document.createElement(n), o); e.append(...l); return e }
export function lights({ cam, canvas, ctl, cars, city, stop, hit, go, toast, onOpen, busy }) {
  const list = crossings(stop, city.roads, city.names), heads = cars.heads.filter((h) => h.sig.group >= 0), box = document.querySelector('#sig'), body = box.querySelector('div'), title = box.querySelector('h2'), a = new T.Vector3(), b = new T.Vector3()
  // Что игрок задал сам: перекрёсток → { mode, sec, hold }. Остальные живут по часам
  const own = new Map(); let on = null, ui = null, tick = 0, mouse = null, aimed = null
  const plan = (g) => stagesOf(list[g].P), mode = () => own.get(on)?.mode || 'clock'
  // ── Выбор ──
  const clear = (x, y, z) => { const p = cam.position, d = Math.hypot(x - p.x, y - p.y, z - p.z), n = Math.ceil(d); for (let i = 1; i < n; i++) { const k = i / n; if (hit(p.x + (x - p.x) * k, p.z + (z - p.z) * k, p.y + (y - p.y) * k, 0.01)) return false } return true }
  const pick = (px, py) => {
    let best = null, d0 = 1e9; const p = cam.position, W = innerWidth, H = innerHeight
    for (const h of heads) {
      const far = Math.hypot(h.x - p.x, 4.4 - p.y, h.z - p.z); if (far > REACH) continue
      a.set(h.x, 3.5, h.z).project(cam); b.set(h.x, 5.3, h.z).project(cam); if (a.z > 1 || b.z > 1) continue
      const x0 = ((a.x + 1) * W) / 2, y0 = ((1 - a.y) * H) / 2, x1 = ((b.x + 1) * W) / 2, y1 = ((1 - b.y) * H) / 2, dx = x1 - x0, dy = y1 - y0, k = Math.max(0, Math.min(1, ((px - x0) * dx + (py - y0) * dy) / (dx * dx + dy * dy || 1)))
      const d = Math.hypot(x0 + dx * k - px, y0 + dy * k - py), wide = Math.max(PX, Math.hypot(dx, dy) * 0.25); if (d < wide && d < d0 && clear(h.x, 4.4, h.z)) (best = h.sig.group), (d0 = d)
    }
    return best
  }
  // Откуда смотреть: с той стороны, где уже стоим, если дома не заслоняют
  const view = (g) => {
    const { x, z } = list[g], p = cam.position, a0 = Math.atan2(p.x - x, p.z - z), low = matchMedia('(max-width:760px)').matches ? 16 : 0; let best = null
    for (let i = 0; i < 16 && !best; i++) { const q = a0 + ((i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI) / 8, at = [x + Math.sin(q) * 46, 30, z + Math.cos(q) * 46]; let free = true; for (let j = 0; j < 46 && free; j++) { const k = j / 46; free = !hit(at[0] + (x - at[0]) * k, at[2] + (z - at[2]) * k, 30 - 28 * k, 0.01) } if (free) best = [at, q] }
    const [at, q] = best || [[x + Math.sin(a0) * 46, 46, z + Math.cos(a0) * 46], a0]; return [at, [x + Math.sin(q) * low, 1, z + Math.cos(q) * low]]
  }
  const seen = (g) => { a.set(list[g].x, 2, list[g].z).project(cam); return a.z < 1 && Math.abs(a.x) < 0.9 && Math.abs(a.y) < 0.9 }
  // ── Слова ──
  const nameOf = (g) => list[g].names.map(street).join(' × ') || t('lt_cross')
  const from = (p) => t('lt_from').split('|')[p.dir], arm = (p) => (p.name ? street(p.name) + ', ' : '') + from(p), stage = (s) => s.on.map((i) => i + 1).join(' + ')
  const num = (v, k = 0) => (v == null ? '—' : v.toLocaleString(cur(), { minimumFractionDigits: k, maximumFractionDigits: k })), left = (v) => (v >= OPEN || !(v >= 0) ? '—' : Math.max(1, Math.ceil(v - 1e-3)) + ' ' + t('lt_s'))
  // ── Команды ──
  const send = () => { const c = own.get(on); if (!c) return; cars.signal(on, c.mode === 'manual' ? { mode: 'manual', sec: c.sec, hold: c.hold } : { mode: c.mode }) }
  const set = (m) => {
    if (m === mode()) return; const was = own.get(on), sec = was?.sec || plan(on).stages.map((s) => Math.round(s.len))
    own.set(on, { mode: m, sec, hold: -1 }); send(); if (m === 'clock') own.delete(on); build()
  }
  const speed = (v) => { cars.rate = v; if (ui) for (const k of ui.fast) k.setAttribute('aria-pressed', +k.dataset.x === v) }
  // ── Панель ──
  function build() {
    const q = list[on], m = mode(), c = own.get(on), S = plan(on).stages, focus = box.contains(document.activeElement) ? document.activeElement.dataset.k : null; title.textContent = nameOf(on); box.lang = cur()
    ui = { rows: q.phases.map((p, i) => { const word = el('b'), sec = el('i'), line = el('small'), dot = el('u'); return { word, sec, line, dot, li: el('li', {}, dot, el('span', {}, el('em', { textContent: i + 1 }), arm(p), line), el('div', {}, word, sec)) } }), cells: [], fast: [] }
    const modes = el('div', { className: 'modes' }); modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', t('lt_mode'))
    for (const k of MODES) { const x = el('button', { textContent: t('lt_' + k) }); x.dataset.k = k; x.setAttribute('aria-pressed', k === m); if (k === 'flash' && !q.single) { x.disabled = true; x.setAttribute('aria-describedby', 'signo') } x.onclick = () => set(k); modes.append(x) }
    const tb = el('table', {}, el('tr', {}, el('td'), el('th', { textContent: t('lt_before') }), el('th', { textContent: t('lt_now') }))); ui.note = el('p', { className: 'dim' })
    const out = [el('ul', {}, ...ui.rows.map((r) => r.li)), el('div', { className: 'was' }, tb, ui.note), modes]
    if (!q.single) out.push(el('p', { className: 'dim', id: 'signo', textContent: t('lt_noflash') }))
    if (m !== 'clock') out.push(el('p', { className: 'dim', textContent: t('lt_' + m + '_') }))
    if (m === 'manual') out.push(el('div', { className: 'secs' }, ...S.map((s, i) => {
      const r = el('input', { type: 'range', min: LEAST, max: MOST, step: 1 }), v = el('span'), keep = el('button', { textContent: t('lt_hold') }), who = s.on.map((j) => arm(q.phases[j])).join(' + ')
      r.value = c.sec[i]; r.dataset.k = 's' + i; keep.dataset.k = 'h' + i; r.setAttribute('aria-label', t('lt_green') + ': ' + who); keep.setAttribute('aria-label', t('lt_hold') + ': ' + who); keep.setAttribute('aria-pressed', c.hold === i)
      const say = () => { v.textContent = r.value + ' ' + t('lt_s'); r.setAttribute('aria-valuetext', v.textContent) }; say(); r.oninput = () => { c.sec[i] = +r.value; say(); send() }
      keep.onclick = () => { c.hold = c.hold === i ? -1 : i; box.querySelectorAll('.secs button').forEach((x, j) => x.setAttribute('aria-pressed', c.hold === j)); send() }
      return el('div', {}, el('b', { textContent: stage(s) }), r, v, keep)
    })))
    for (const k of ['queue', 'wait', 'flow']) { const x = el('td'), y = el('td'); ui.cells.push([k, x, y]); tb.append(el('tr', {}, el('th', { textContent: t('lt_' + k + 's') }), x, y)) }
    ui.real = el('span', { className: 'dim' })
    ui.fast = [1, 4].map((v) => { const x = el('button', { textContent: '×' + v }); x.dataset.k = 'x' + v; x.dataset.x = v; x.setAttribute('aria-pressed', cars.rate === v); x.setAttribute('aria-label', t('lt_speed') + ' ×' + v); x.onclick = () => speed(v); return x })
    out.push(el('div', { className: 'pace' }, el('span', { textContent: t('lt_speed') }), ...ui.fast, ui.real))
    if (m !== 'clock') { const x = el('button', { className: 'undo', textContent: t('lt_undo') }); x.dataset.k = 'undo'; x.onclick = () => set('clock'); out.push(x) }
    out.push(el('p', { className: 'dim', textContent: t('lt_model') }))
    body.replaceChildren(...out); if (focus) (body.querySelector(`[data-k="${focus}"]`) || box.querySelector('.x')).focus({ preventScroll: true }); paint()
  }
  const put = (e, v) => { if (e.textContent !== v) e.textContent = v }
  function paint() {
    const r = cars.report(), ok = r && r.g === on; ui.rows.forEach((w, i) => {
      const g = ok ? r.light[i] : -1; if (w.dot.dataset.c !== '' + g) w.dot.dataset.c = g; put(w.word, g < 0 ? '…' : t('lt_light').split('|')[g]); put(w.sec, g < 0 || g === 3 ? '' : left(r.left[i])); put(w.line, ok ? t('lt_line').replace('#', r.queue[i]) : '')
    })
    const A = ok ? r.before : null, B = ok && mode() !== 'clock' ? r.after : null; for (const [k, x, y] of ui.cells) { const n = k === 'queue' ? 1 : 0; put(x, num(A?.[k], n)); put(y, num(B?.[k], n)) }
    put(ui.note, !ok ? '' : r.back ? t('lt_back') : mode() === 'clock' ? (A ? '' : t('lt_first')) : (r.lost ? t('lt_lost_' + r.lost) + ' ' : '') + (r.ready ? '' : t('lt_wait').replace('#', Math.round(r.share * 100))))
    put(ui.real, cars.rate > 1 && cars.real < cars.rate * 0.92 ? t('lt_real').replace('#', num(cars.real, 1)) : '')
  }
  const open = (g, how = '') => {
    if (!list[g]) return; onOpen(); if (on !== g) { on = g; cars.watch(g) } box.hidden = false; box.scrollTop = 0; build(); ctl.unlock()
    if (how === 'go' || (how === 'key' && ctl.mode === 'fly' && !seen(g))) go(...view(g))
  }
  const close = () => { if (on === null) return; const inside = box.contains(document.activeElement); on = null; ui = null; box.hidden = true; cars.watch(-1); cars.rate = 1; if (inside) canvas.focus({ preventScroll: true }) }
  box.querySelector('.x').onclick = close; onLang(() => { if (on !== null) build() })
  const key = () => { if (on !== null) return close(); const p = cam.position; let best = null, d0 = KEY; for (const h of heads) { const d = Math.hypot(h.x - p.x, h.z - p.z); if (d < d0) (d0 = d), (best = h.sig.group) } best === null ? toast(t('lt_none')) : open(best, 'key') }
  // Щелчок ловим раньше захвата мыши: попал в светофор — открываем, мимо — всё как обычно
  addEventListener('pointerdown', (e) => { if (e.target !== canvas || e.pointerType !== 'mouse' || e.button !== 0 || busy()) return; const g = ctl.locked ? pick(innerWidth / 2, innerHeight / 2) : pick(e.clientX, e.clientY); if (g === null) return; e.stopImmediatePropagation(); e.preventDefault(); ctl.cancel(); open(g) }, true)
  addEventListener('pointermove', (e) => { mouse = e.pointerType === 'mouse' && e.target === canvas ? [e.clientX, e.clientY] : null })
  const tap = (x, y) => { const g = busy() ? null : pick(x, y); if (g === null) return false; open(g); return true }
  // ── Каждый кадр ──
  const update = (now) => {
    if (now - tick < 160) return; tick = now; if (on !== null) { const q = list[on]; if (!ctl.busy() && Math.hypot(q.x - cam.position.x, q.z - cam.position.z) > LOSE) close(); else paint() }
    const at = ctl.locked ? [innerWidth / 2, innerHeight / 2] : mouse, g = at && !busy() ? pick(...at) : null; if (g !== aimed) { aimed = g; document.body.classList.toggle('atlight', g !== null && g !== on); canvas.style.cursor = g === null ? '' : 'pointer' } else if (g !== null && g === on) document.body.classList.remove('atlight')
  }
  // ── Ссылка ──
  const link = (s) => { if (on === null) return; const q = list[on], c = own.get(on); s.set('sig', q.x.toFixed(0) + ',' + q.z.toFixed(0)); if (!c) return; s.set('sm', c.mode); if (c.mode === 'manual') { s.set('st', c.sec.join(',')); if (c.hold >= 0) s.set('sh', c.hold + 1) } }
  const fromLink = (qs) => {
    const p = (qs.get('sig') || '').split(',').map((v) => (v.trim() === '' ? NaN : Number(v))); if (p.length !== 2 || !p.every(Number.isFinite)) return null; const near = list.map((q) => [Math.hypot(q.x - p[0], q.z - p[1]), q.g]).sort((u, v) => u[0] - v[0])[0]; if (!near || near[0] > 15) return null
    const g = near[1], m = qs.get('sm'), S = plan(g).stages, raw = (qs.get('st') || '').split(',').map((v) => (v.trim() === '' ? NaN : Number(v))), h = Number(qs.get('sh')) - 1
    return { g, mode: ['manual', 'queue', 'flash'].includes(m) && (m !== 'flash' || list[g].single) ? m : null, sec: S.map((s, i) => clampSec(raw[i], Math.round(s.len))), hold: Number.isInteger(h) && h >= 0 && h < S.length ? h : -1 }
  }
  const begin = (q) => { if (q.mode) { own.set(q.g, { mode: q.mode, sec: q.sec, hold: q.mode === 'manual' ? q.hold : -1 }); cars.signal(q.g, { mode: q.mode, sec: q.sec, hold: q.mode === 'manual' ? q.hold : -1, link: true }) } open(q.g) }
  return { list, own, open, close, key, tap, pick, view, update, link, fromLink, begin, spots: () => list.map((q) => [q.x, q.z, q.g, own.has(q.g)]), get on() { return on } }
}
