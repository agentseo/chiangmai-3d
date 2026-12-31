// Экскурсии: выбор на карте, переход от точки к точке, рассказ, голос и светящаяся дорожка по улице
import * as T from 'three'
import { WALKS } from './walks-list.js'
import { t, cur, nameOf, onLang, LANGS } from './i18n.js'
const $ = (s) => document.querySelector(s), say3 = (l) => l[LANGS.indexOf(cur())], el = (tag, o = {}, ...kids) => { const e = Object.assign(document.createElement(tag), o); e.append(...kids); return e }
export const far = (m) => (m < 995 ? `${Math.round(m / 10) * 10} ${t('m')}` : `${(m / 1000).toFixed(1).replace('.', cur() === 'ru' ? ',' : '.')} ${t('km')}`)
const stopsN = (n) => (cur() !== 'ru' ? `${n} ${t('stops')}` : `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'точка' : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? 'точки' : 'точек'}`)

export function walks({ scene, ctl, level, all, card, hideCard, openMap, map, toast, sheet, stopOther }) {
  const box = $('#card'), list = $('#walks'), w = { on: null, i: 0, chosen: null, choosing: false }
  let data = null, stories = null, wait = null, dots = null
  // Пути и рассказы нужны только тому, кто открыл экскурсии. Не загрузились — попробуем снова при следующем нажатии
  const json = (n) => fetch(n).then((q) => (q.ok ? q.json() : Promise.reject(Error(n + ' ' + q.status))))
  const load = () => (wait ||= Promise.all([json('walks.json'), json('stories.json')]).then(([a, b]) => { data = a; stories = b; map().touch() }).catch((e) => { wait = null; throw e }))
  const route = (id) => WALKS.find((v) => v.id === id), pairs = (l) => { const r = []; for (let i = 0; i < l.length; i += 2) r.push([l[i] / 10, l[i + 1] / 10]); return r }
  const long = (l) => l.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0)
  const legs = {}, leg = (id, i) => ((legs[id] ||= data[id].legs.map((l) => { const p = pairs(l); return { p, m: long(p) } }))[i])
  // Кадр точки: откуда и куда смотреть
  const view = (id, i) => { const [x, z] = data[id].at[i], v = route(id).stops[i].view || [34, 22, 34, 6]; return [[x + v[0], v[1], z + v[2]], [x + (v[4] || 0), v[3], z + (v[5] || 0)]] }
  const place = (id, i) => { const n = route(id).stops[i].place; return { ...(all.find((p) => p.en === n) || { en: n, th: '', ru: '' }), x: data[id].at[i][0], z: data[id].at[i][1], walk: id, i, story: stories[n], no: undefined } }
  // ── Дорожка: огоньки над улицей каждые восемь метров ──
  const trail = (id) => {
    if (dots) { scene.remove(dots); dots.geometry.dispose(); dots.material.dispose(); dots.dispose(); dots = null } if (!id) return
    const at = []; data[id].legs.forEach((_, k) => { const p = leg(id, k).p; let left = 0; for (let i = 1; i < p.length; i++) { const dx = p[i][0] - p[i - 1][0], dz = p[i][1] - p[i - 1][1], l = Math.hypot(dx, dz); for (; left < l; left += 8) at.push([p[i - 1][0] + (dx * left) / l, p[i - 1][1] + (dz * left) / l]); left -= l } })
    dots = new T.InstancedMesh(new T.SphereGeometry(0.17, 8, 6), new T.MeshBasicMaterial({ color: route(id).color }), at.length); dots.name = 'excursion'
    const m = new T.Matrix4(); at.forEach(([x, z], i) => dots.setMatrixAt(i, m.makeTranslation(x, level.floor(x, z, 99) + 0.55, z))); dots.computeBoundingSphere(); scene.add(dots)
  }
  // ── Голос браузера. Нет голоса на этом языке — нет и кнопки ──
  const synth = window.speechSynthesis; let loud = false
  const voice = () => { const l = synth?.getVoices().filter((v) => v.lang.toLowerCase().startsWith(cur())) || []; return l.find((v) => /natural|online/i.test(v.name)) || l.find((v) => v.localService) || l[0] }
  let talk = false, said = 0; const hush = () => { if (talk) { talk = false; synth.cancel() } } // чужую речь (дверь магазина) не обрываем
  const speak = () => { hush(); if (!loud || !w.on) return; const v = voice(); if (!v) return; const s = say3(place(w.on, w.i).story), cut = cur() === 'th' ? s.match(/.{1,120}(?:\s|$)/gu) || [s] : s.match(/[^.!?]+[.!?]+["»”]?\s*|.+$/gu); talk = true; const id = ++said; for (const [i, c] of cut.entries()) { const u = new SpeechSynthesisUtterance(c.trim()); u.voice = v; u.lang = v.lang; if (i === cut.length - 1) u.onend = u.onerror = () => { if (id === said) talk = false }; synth.speak(u) } }
  const setLoud = (v) => { loud = v; $('#aloud').setAttribute('aria-pressed', v); v ? speak() : hush() }
  synth?.addEventListener?.('voiceschanged', () => foot()); document.addEventListener('visibilitychange', () => document.hidden && loud && setLoud(false)); addEventListener('pagehide', hush)
  // ── Низ карточки ──
  function foot() {
    box.classList.toggle('guide', !!w.on); document.body.classList.toggle('walking', !!w.on); if (!w.on) return
    const r = route(w.on), n = r.stops.length, last = w.i === n - 1
    $('#step').textContent = `${say3(r.name)} · ${w.i + 1}/${n}`; $('#step').style.color = r.color; $('#prev').disabled = !w.i; $('#prev').title = t('prev'); $('#prev').setAttribute('aria-label', t('prev'))
    $('#next span').replaceChildren(...(last ? [t('others')] : [el('i', { textContent: t('next') + ': ' }), nameOf(place(w.on, w.i + 1))])); $('#next small').textContent = last ? '' : far(leg(w.on, w.i).m)
    $('#aloud').hidden = !voice(); $('#fold').setAttribute('aria-expanded', !box.classList.contains('fold')); $('#fold').setAttribute('aria-label', t('fold'))
  }
  // how: ride — плавной дугой, go — напрямую, set — сразу в кадр, stay — камера на месте (пришёл пешком или открыл ссылку с камерой)
  const step = (i, how = 'ride') => {
    const id = w.on; w.i = i; sheet(''); card(place(id, i)); foot(); speak(); map().touch(); const [p, q] = view(id, i)
    if (how === 'stay') return
    if (how === 'set') return ctl.look(p, q)
    how === 'ride' ? ctl.ride(p, q) : ctl.go(p, q)
  }
  // Второе «Начать» до загрузки первого отменяет первое
  let turn = 0; const begin = async (id, i = 0, how = 'go') => { const no = ++turn; await load(); if (no !== turn) return; if (w.on) end(); stopOther(); w.on = id; w.i = i; box.classList.remove('fold'); trail(id); step(i, how) }
  const end = () => { turn++; if (!w.on) return; w.on = null; setLoud(false); trail(null); box.classList.remove('guide', 'fold'); document.body.classList.remove('walking'); map().touch(); hideCard() }
  // ── Выбор на карте ──
  const paint = () => {
    list.hidden = !w.choosing; $('#map h2').textContent = t(w.choosing ? 'walks' : 'map'); $('#map header span').hidden = $('#flow').hidden = w.choosing; if (!w.choosing || !data) return
    const held = list.contains(document.activeElement)
    $('#walks ul').replaceChildren(...WALKS.map((r) => {
      const on = r.id === w.chosen, b = el('button', { type: 'button' }, el('b', { textContent: say3(r.name) }), el('span', { textContent: say3(r.about) }), el('small', { textContent: `${stopsN(r.stops.length)} · ${far(data[r.id].m)}` }))
      b.setAttribute('aria-pressed', on); b.dataset.walk = r.id; b.onclick = () => choose(r.id); const li = el('li', { className: on ? 'on' : '' }, b); li.style.setProperty('--c', r.color)
      if (on) li.append(el('button', { type: 'button', className: 'go', textContent: t('begin'), onclick: () => { openMap(false, true); begin(r.id).catch(oops) } })); return li
    }))
    if (held) (list.querySelector('.go') || list.querySelector('button'))?.focus({ preventScroll: true })
  }
  const inset = () => { const m = $('#map').getBoundingClientRect(), b = list.getBoundingClientRect(); return b.width > m.width * 0.7 ? [30, 90, 30, m.height - b.top + 24] : [b.right + 34, 100, 40, 50] }
  const ends = (ids) => ids.flatMap((id) => data[id].legs.flatMap((_, k) => leg(id, k).p).concat(data[id].at))
  const choose = (id) => { w.chosen = id; paint(); map().frame(ends(id ? [id] : WALKS.map((r) => r.id)), inset()); list.querySelector('.on')?.scrollIntoView({ block: 'nearest' }) }
  const oops = (e) => { console.warn(e); toast(t('nowalks'), 2600) }
  const open = async () => { try { await load() } catch (e) { return oops(e) } sheet(''); w.choosing = true; openMap(true); choose(w.on) }
  const closed = () => { w.choosing = false; paint() }
  // Карта спрашивает, что рисовать: при выборе все линии, иначе только идущую экскурсию
  const lines = () => (!data ? [] : WALKS.filter((r) => (w.choosing ? true : r.id === w.on)).map((r) => ({ id: r.id, color: r.color, legs: data[r.id].legs, at: data[r.id].at, now: r.id === w.on ? w.i : -1, faint: w.choosing && !!w.chosen && r.id !== w.chosen, named: r.id === (w.choosing ? w.chosen : w.on), name: (i) => nameOf(place(r.id, i)) })))
  // Нажали на карте: при выборе это маршрут, в пути это точка
  const tap = ({ walk, i }) => { if (w.choosing) return choose(walk); openMap(false); step(i, 'go') }
  // Загружаем заранее, когда город уже показан: по медленной сети список открывался через секунду после нажатия
  setTimeout(() => load().catch(() => {}), 2500)
  $('#walkbtn').onclick = open; $('#prev').onclick = () => w.i && step(w.i - 1); $('#next').onclick = () => (w.i < route(w.on).stops.length - 1 ? step(w.i + 1) : open()); $('#there').onclick = () => step(w.i, 'go')
  $('#aloud').onclick = () => setLoud(!loud); $('#fold').onclick = () => { box.classList.toggle('fold'); foot() }
  addEventListener('keydown', (e) => { if (!w.on || e.repeat || e.ctrlKey || e.altKey || e.metaKey || map().open || document.querySelector('dialog[open]') || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && document.activeElement.type !== 'range') return; if (e.code === 'KeyG') $('#next').click(); else if (e.code === 'KeyB') $('#prev').click() })
  onLang(() => { paint(); if (w.on) { foot(); speak() } })
  // Идёшь сам: дошёл до следующей точки — вот и рассказ
  const update = (x, z) => { if (!w.on || ctl.mode !== 'walk' || ctl.busy()) return; const d = data[w.on].door[w.i + 1]; if (d && Math.hypot(d[0] - x, d[1] - z) < 25) { step(w.i + 1, 'stay'); toast(nameOf(place(w.on, w.i)), 2200) } }
  const link = (s) => { if (w.on) { s.set('walk', w.on); s.set('stop', w.i + 1) } }
  // Верны и маршрут, и номер — открываем; иначе ссылка работает как обычная
  const fromLink = (qs) => { const r = route(qs.get('walk')), n = qs.get('stop') === null ? 1 : Number(qs.get('stop')); return r && Number.isInteger(n) && n > 0 && n <= r.stops.length ? [r.id, n - 1] : null }
  return Object.assign(w, { open, closed, begin, step, end, lines, tap, update, link, fromLink, oops, view, load })
}
