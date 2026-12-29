// Названия мест и статьи Википедии на трёх языках: raw/wikidata.json -> raw/wikinames.json
import fs from 'node:fs'
// Уже скачанное не просим снова, запросы идут по одному: на пачку сразу Wikidata отвечает 429
const F = 'raw/wikinames.json', out = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F)) : {}, parts = []
const ids = [...new Set(JSON.parse(fs.readFileSync('raw/wikidata.json')).results.bindings.map((b) => b.i.value.split('/').pop()))].filter((id) => !out[id])
for (let i = 0; i < ids.length; i += 50) parts.push(ids.slice(i, i + 50))
for (const l of parts) {
  const r = await fetch('https://www.wikidata.org/w/api.php?' + new URLSearchParams({ action: 'wbgetentities', format: 'json', ids: l.join('|'), props: 'labels|sitelinks', languages: 'en|th|ru', sitefilter: 'enwiki|thwiki|ruwiki' }), { headers: { 'user-agent': 'city-research/1.0' } }); if (!r.ok) throw Error('Wikidata ' + r.status)
  const j = await r.json(); if (j.error) throw Error(j.error.info)
  for (const [id, e] of Object.entries(j.entities)) out[id] = { l: ['en', 'th', 'ru'].map((k) => e.labels?.[k]?.value || ''), w: ['en', 'th', 'ru'].map((k) => e.sitelinks?.[k + 'wiki']?.title || '') }
}
fs.writeFileSync(F, JSON.stringify(out)); const v = Object.values(out), n = (f) => ['en', 'th', 'ru'].map((_, i) => v.filter((e) => e[f][i]).length).join('/')
console.log(`мест ${v.length}; названия en/th/ru: ${n('l')}; статьи en/th/ru: ${n('w')}`)
