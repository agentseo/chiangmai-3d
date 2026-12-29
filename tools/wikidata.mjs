// Места с координатами из Wikidata для новых полос района: дописывает raw/wikidata.json (первая проба уже там).
import fs from 'node:fs'
import { PARTS } from './area.mjs'
const f = 'raw/wikidata.json', j = JSON.parse(fs.readFileSync(f)), have = new Set(j.results.bindings.map((b) => b.i.value)); let add = 0
for (const [x0, z0, x1, z1] of [PARTS.e, PARTS.n, PARTS.s]) {
  const q = `SELECT ?i ?c ?iLabel ?thLabel ?enw WHERE { SERVICE wikibase:box { ?i wdt:P625 ?c. bd:serviceParam wikibase:cornerSouthWest "Point(${x0} ${z0})"^^geo:wktLiteral; wikibase:cornerNorthEast "Point(${x1} ${z1})"^^geo:wktLiteral. } OPTIONAL { ?i rdfs:label ?thLabel FILTER(lang(?thLabel)="th") } OPTIONAL { ?enw schema:about ?i; schema:isPartOf <https://en.wikipedia.org/> } SERVICE wikibase:label { bd:serviceParam wikibase:language "en,th". } }`
  const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { headers: { 'user-agent': 'city-research/1.0', accept: 'application/sparql-results+json' }, signal: AbortSignal.timeout(50000) }); if (!r.ok) throw Error('Wikidata ' + r.status)
  for (const b of (await r.json()).results.bindings) if (!have.has(b.i.value)) { have.add(b.i.value); j.results.bindings.push(b); add++ }
}
fs.writeFileSync(f, JSON.stringify(j)); console.log('добавлено', add, 'всего', j.results.bindings.length)
