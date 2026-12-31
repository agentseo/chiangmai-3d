// Счётчик посещений: сколько зашли, откуда по нашей ссылке, сколько пробыли. Без cookie, имён и адресов: хранятся только суммы по дням.
// Адрес посетителя нужен на час, в виде хеша, чтобы счётчик нельзя было накрутить
import { createHmac } from 'node:crypto'
import { net, upstash } from './board.mjs'
const FROM = ['ru', 'hack', 'seas'], LANG = ['ru', 'en', 'th'], KEEP = 400 * 86400, LIMIT = 240, PEOPLE = 40, SEC = 40 * 3600 // на один адрес в час: за ним может сидеть целый хакатон
export const dayOf = (t) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10) // сутки по Чиангмаю
const reply = (status, body, cache = 'no-store') => new Response(body ? JSON.stringify(body) : null, { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache, 'x-content-type-options': 'nosniff' } })
export async function count(req, db, salt, now = Date.now()) {
  try {
    // Ответ живёт в кэше полминуты, а адрес с хвостом «?…» его не обходит: иначе чужой цикл съел бы лимит базы вместе с доской
    if (req.method === 'GET') { if (new URL(req.url).search) return reply(400); const days = [...Array(30)].map((_, i) => dayOf(now - i * 864e5)), l = await db(days.map((d) => ['HGETALL', 'st:' + d])); return reply(200, { days: days.map((day, i) => { const o = { day }, a = l[i] || []; for (let j = 0; j < a.length; j += 2) o[a[j]] = +a[j + 1]; return o }).filter((o) => o.open || o.sec) }, 'public, max-age=0, s-maxage=30') }
    if (req.method !== 'POST') return reply(405)
    const from = req.headers.get('origin'), host = req.headers.get('host'); let own = false; try { own = !!host && new URL(from).host === host } catch { own = !from && req.headers.get('sec-fetch-site') === 'same-origin' } if (!own) return reply(403)
    if (/headless|bot|crawl|spider|preview/i.test(req.headers.get('user-agent') || '')) return reply(204)
    const raw = await req.text(); if (raw.length > 300) return reply(413); let q; try { q = JSON.parse(raw) } catch { return reply(400) } if (!q || typeof q !== 'object') return reply(400)
    const add = {}, sec = Math.floor(+q.sec); if (q.open === 1) { add.open = 1; if (q.day === 1) add.people = 1; if (q.fresh === 1) add.fresh = 1; if (q.phone === 1) add.phone = 1; if (LANG.includes(q.lang)) add['lang:' + q.lang] = 1; if (q.from) add['from:' + (FROM.includes(q.from) ? q.from : 'other')] = 1 }
    if (sec > 0) add.sec = Math.min(sec, 7200); if (q.min1 === 1) add.min1 = 1; if (q.min5 === 1) add.min5 = 1; if (!Object.keys(add).length) return reply(400)
    const who = 'sl:' + createHmac('sha256', salt).update(net(req.headers.get('x-real-ip') || 'local')).digest('hex').slice(0, 24), [n] = await db([['INCR', who], ['EXPIRE', who, 3600, 'NX']]); if (n > LIMIT) return reply(429)
    const cap = async (k, f, top) => { if (!add[f]) return true; const [m] = await db([['INCRBY', who + k, add[f]], ['EXPIRE', who + k, 3600, 'NX']]); return m <= top }
    if (!await cap(':p', 'people', PEOPLE)) { delete add.people; delete add.fresh } if (!await cap(':s', 'sec', SEC)) delete add.sec; if (!add.people) delete add.fresh; if (!Object.keys(add).length) return reply(429)
    const key = 'st:' + dayOf(now); await db([...Object.entries(add).map(([f, v]) => ['HINCRBY', key, f, v]), ['EXPIRE', key, KEEP]]); return reply(204)
  } catch (e) { console.error('stat', e?.message); return reply(503) }
}
const serve = (req) => count(req, upstash, process.env.KV_REST_API_TOKEN || '')
export { serve as GET, serve as POST }
