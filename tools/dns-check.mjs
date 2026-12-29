// Видит ли токен Cloudflare зону lapinalex.ru и может ли менять её DNS. Только читает; значение токена не печатает. Запуск: larec run dns-check
const zone = 'lapinalex.ru', name = 'chiangmai.' + zone, token = process.env.CLOUDFLARE_API_TOKEN
if (!token) { console.log('токен: MISSING'); process.exit(1) }
const get = async (path) => { const r = await fetch('https://api.cloudflare.com/client/v4' + path, { headers: { Authorization: 'Bearer ' + token }, signal: AbortSignal.timeout(15000) }); const j = await r.json().catch(() => ({})); return { status: r.status, ok: !!j.success, list: j.result || [], err: (j.errors || []).map((e) => `${e.code} ${e.message}`).join('; ') } }
const z = await get('/zones?name=' + zone)
if (!z.ok) { console.log(`доступ: НЕТ (HTTP ${z.status}, ${z.err})`); process.exit(1) }
if (!z.list.length) { console.log(`токен рабочий, но зону ${zone} не видит`); process.exit(1) }
console.log(`зона ${zone}: видна, статус ${z.list[0].status}`)
const p = z.list[0].permissions || []; console.log('право менять DNS по ответу зоны:', p.includes('#dns_records:edit') ? 'есть' : 'не указано')
const d = await get(`/zones/${z.list[0].id}/dns_records?name=${name}`)
console.log(d.ok ? `чтение DNS: есть; записей ${name}: ${d.list.length}` : `чтение DNS: НЕТ (HTTP ${d.status}, ${d.err})`)
