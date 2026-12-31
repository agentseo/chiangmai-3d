// Доска записок у ворот Тхапхэ. Записка: имя, до 200 знаков, время. Видна сразу, хозяин удаляет по паролю.
// База — Redis (Upstash) в Vercel. Адрес посетителя не храним: только его хеш для ограничения частоты, и тот живёт час
import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto'
export const MAX = 200, NAME = 24, KEEP = 300, SHOW = 60, HOUR = 6, DAY = 300, GAP = 20
// Обычные слова .me, .top, .shop с большой буквы — это начало следующей фразы без пробела («Mai.Me and Anna»), а не адрес
const WORDS = /(?<!(^|[^\p{L}\d])t)\.(Me|Top|Shop|Site|App|Info|Link|Club|Co|Dev|Online|In|Io|Tv)(?=[ \n]+\p{L})/gu
const LINK = /https?:|www\.|\b(?=[a-z0-9-]*[a-z])[a-z0-9-]{2,}(\.| +\. +| *[([]dot[)\]] *)(com|net|org|ru|io|me|co|th|info|biz|xyz|top|shop|site|online|app|dev|link|club|vip|cc|tv|ly|gg|su|cn|рф)\b|[а-яё0-9-]{2,}\.рф|(^|\s)@[a-z0-9_]{3,}|\bt\.me\//iu
// Мат и оскорбления: корни на трёх языках. Список короткий, остальное хозяин удаляет сам
const BAD = [/(^|[^a-z])(f+u+c+k+|motherf|c+u+n+t+|n+i+g+g+(e+r+|a+)|f+a+g+(g+o+t+)?s?([^a-z]|$)|bitch|whore|retard|kys([^a-z]|$))/, /(^|[^а-я])((на|по|о|до|за)?ху[йяеию]|(за|вы|до|на|по|про|разъ?|съ?|у|о)?[её]б(а|у|е|и|л|н|ы|о[тн])|бля([дт]|[^а-я]|$)|(рас|с|от|за|в)?пизд|муд(ак|ил|оз)|пид[оа]?р|сук[аи]([^а-я]|$)|хохл(?!ом([аеуы]|ой|ою|ск))|жид([^а-я]|$)|чурк[аи])/, /(ควย|เหี้ย|เย็ด|หีแม่|สัส(?!ดี)|ไอ้สัตว์|อีดอก|อีกะหรี่|แม่ง(?![ัาิีึืุูเแโไใ]|อน))/]
const fold = (s) => s.toLowerCase().normalize('NFKC').replace(/ё/g, 'е')
const swap = (s) => s.replace(/[aeopcxykmtbh013]/g, (c) => ({ a: 'а', e: 'е', o: 'о', p: 'р', c: 'с', x: 'х', y: 'у', k: 'к', m: 'м', t: 'т', b: 'в', h: 'н', 0: 'о', 1: 'и', 3: 'з' })[c])
export const rude = (s) => { const a = fold(s), b = a.replace(/(?<=(^|[^\p{L}\p{M}])\p{L})[\s.\-_*]+(?=\p{L}([^\p{L}]|$))/gu, ''); return [a, b].some((t) => BAD[0].test(t) || BAD[2].test(t) || BAD[1].test(t) || (/[а-я]/.test(t) && BAD[1].test(swap(t)))) }
// Невидимые и управляющие знаки, развороты строки, башни из надстрочных знаков. Тайскому хватает двух подряд
export const tidy = (s, line) => String(s ?? '').normalize('NFC').replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, line ? ' ' : '\n').replace(/[\p{Co}\p{Cn}\u00ad\u200b\u200c\u200e\u200f\u202a-\u202e\u2060-\u206f\ufeff]/gu, '').replace(/(\p{M}{3})\p{M}+/gu, '$1').replace(/[^\S\n]+/g, ' ').replace(/ ?\n[\s]*/g, '\n').trim()
const len = (s) => [...s].length
// Годы — не телефон, но только если рядом нет других цифр: иначе 081-345-2025 прошёл бы
const YEARS = /(?<!\d[\s().+-]{0,2})(19|20|25)\d{2}([\s,/-]+(19|20|25)\d{2})*(?![\s().+-]{0,2}\d)/g
export function check(q) {
  if (!q || typeof q !== 'object' || typeof q.text !== 'string' || (q.name !== undefined && typeof q.name !== 'string')) return { error: 'bad' }
  const text = tidy(q.text), name = tidy(q.name, true)
  if (!/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(text)) return { error: 'empty' }
  if (len(text) > MAX || len(name) > NAME || text.split('\n').length > 6) return { error: 'long' }
  const all = fold(name + ' \n ' + text); if (LINK.test(fold((name + ' \n ' + text).replace(WORDS, '. ')))) return { error: 'link' }
  // Телефоны и номера карт: чужие личные данные и реклама
  if (/(?:\d[\s().+-]{0,2}){9,}/.test(all.replace(/\b(\d{4}([./-])\d{1,2}\2\d{1,2}|\d{1,2}([./-])\d{1,2}\3\d{2,4}|\d{1,2}:\d{2})\b/g, 'x').replace(YEARS, 'x'))) return { error: 'phone' }
  if (rude(name + ' \n ' + text) || rude(name)) return { error: 'rude' }
  return { text, name }
}
// У одного подключения IPv6 миллиарды адресов, поэтому считаем их по сети /64
export const net = (ip) => { const v4 = /^::ffff:([\d.]+)$/i.exec(ip); if (v4) return v4[1]; if (!ip.includes(':')) return ip; const [a, b] = ip.toLowerCase().split('::'), l = a ? a.split(':') : [], r = b ? b.split(':') : []; const all = b === undefined ? l : [...l, ...Array(Math.max(0, 8 - l.length - r.length)).fill('0'), ...r]; return all.slice(0, 4).map((q) => parseInt(q, 16).toString(16)).join(':') }
const same = (a, b) => { const h = (s) => createHash('sha256').update(s).digest(); return timingSafeEqual(h(a), h(b)) }
const reply = (status, body, cache = 'no-store') => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache, 'x-content-type-options': 'nosniff' } })
const read = (l) => (l || []).flatMap((s) => { try { return [JSON.parse(s)] } catch { return [] } })
// db(команды) -> ответы по порядку; env: { salt, key }
export async function handle(req, db, env) {
  try {
    if (req.method === 'GET') { const [l] = await db([['LRANGE', 'board', 0, SHOW - 1]]); return reply(200, { notes: read(l) }, 'public, max-age=0, s-maxage=2') }
    // Писать можно только со своей страницы
    const from = req.headers.get('origin'), host = req.headers.get('host'); let own = false; try { own = !!host && new URL(from).host === host } catch { /* без источника не принимаем */ } if (!own) return reply(403, { error: 'origin' })
    if (!/^application\/json/i.test(req.headers.get('content-type') || '')) return reply(415, { error: 'bad' })
    const raw = await req.text(); if (raw.length > 3000) return reply(413, { error: 'long' }); let q; try { q = JSON.parse(raw) } catch { return reply(400, { error: 'bad' }) }
    const who = createHmac('sha256', env.salt).update(net(req.headers.get('x-real-ip') || 'local')).digest('hex').slice(0, 24)
    if (req.method === 'DELETE') {
      if (!env.key) return reply(503, { error: 'nokey' })
      // Общий счёт растёт только от неверных паролей и не больше 20 с одного адреса: в одиночку хозяина не запереть
      const [tries, , sum] = await db([['INCR', 'bk:' + who], ['EXPIRE', 'bk:' + who, 3600, 'NX'], ['GET', 'bk:all']]); if (tries > 20 || +sum >= 2000) return reply(429, { error: 'often' })
      if (!same((req.headers.get('authorization') || '').replace(/^Bearer /, ''), 'k' + encodeURIComponent(env.key))) { await db([['INCR', 'bk:all'], ['EXPIRE', 'bk:all', 3600, 'NX']]); return reply(401, { error: 'key' }) }
      await db([['DEL', 'bk:' + who]]); if (!q.id) return reply(200, { ok: true })
      const [l] = await db([['LRANGE', 'board', 0, -1]]), hit = (l || []).find((s) => read([s])[0]?.id === q.id); if (hit) await db([['LREM', 'board', 0, hit]])
      return reply(hit ? 200 : 404, { ok: !!hit })
    }
    if (q?.trap) return reply(200, { ok: true }) // поле-ловушка: человек его не видит
    const v = check(q); if (v.error) return reply(400, { error: v.error })
    const [last] = await db([['LRANGE', 'board', 0, 49]]); if (read(last).some((n) => fold(n.text) === fold(v.text))) return reply(409, { error: 'twin' })
    const day = 'bd:' + new Date().toISOString().slice(0, 10)
    const [free] = await db([['SET', 'bg:' + who, 1, 'NX', 'EX', GAP]]); if (!free) return reply(429, { error: 'often' })
    const [h] = await db([['INCR', 'bh:' + who], ['EXPIRE', 'bh:' + who, 3600, 'NX']]); if (h > HOUR) return reply(429, { error: 'often' })
    // Общий счёт за сутки — только после личного: отказы не должны закрывать доску для всех
    const [d] = await db([['INCR', day], ['EXPIRE', day, 90000, 'NX']]); if (d > DAY) return reply(429, { error: 'full' })
    const note = { id: randomUUID(), name: v.name, text: v.text, at: Date.now() }; await db([['LPUSH', 'board', JSON.stringify(note)], ['LTRIM', 'board', 0, KEEP - 1]]); return reply(200, { note })
  } catch (e) { console.error('board', e?.message); return reply(503, { error: 'down' }) }
}
export const upstash = async (cmds) => {
  const url = process.env.KV_REST_API_URL, token = process.env.KV_REST_API_TOKEN; if (!url || !token) throw Error('нет базы')
  const r = await fetch(url + '/pipeline', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(cmds), signal: AbortSignal.timeout(5000) }); if (!r.ok) throw Error('база ответила ' + r.status)
  return (await r.json()).map((q) => { if (q.error) throw Error(q.error); return q.result })
}
const serve = (req) => handle(req, upstash, { salt: process.env.KV_REST_API_TOKEN || '', key: process.env.BOARD_KEY })
export { serve as GET, serve as POST, serve as DELETE }
