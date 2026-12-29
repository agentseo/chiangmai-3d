// Аэропорт: полоса, рулёжки, перрон, стоянки, телетрапы и терминалы — всё с карты OpenStreetMap.
// Ширины нет в метках: полоса 45 м (так в описании аэропорта), рулёжки 23 м — обычная ширина для самолётов этого класса.
export function airport(OSM, { X, Z, area, inside, clean }) {
  const xy = (g) => g.map((p) => [X(p.lon), Z(p.lat)]), dm = (v) => Math.round(v * 10), flat = (r) => r.flatMap((p) => [dm(p[0]), dm(p[1])]), kind = (k) => OSM.filter((e) => e.tags.aeroway === k && e.geometry?.length > 1)
  const field = OSM.find((e) => e.tags.aeroway === 'aerodrome'), outer = field?.members?.filter((m) => m.role === 'outer' && m.geometry).map((m) => xy(m.geometry)) || (field?.geometry ? [xy(field.geometry)] : [])
  // Граница приходит кусками: сшиваем по общим концам
  const near = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1.5; let ring = outer.shift() || []
  for (let n = outer.length; n > 0; n--) { const i = outer.findIndex((g) => near(g[0], ring.at(-1)) || near(g.at(-1), ring.at(-1))); if (i < 0) break; const g = outer.splice(i, 1)[0]; ring = ring.concat((near(g[0], ring.at(-1)) ? g : [...g].reverse()).slice(1)) }
  const runway = kind('runway').map((e) => [dm(+e.tags.width || 45), flat(xy(e.geometry))]), taxi = kind('taxiway').map((e) => [dm(+e.tags.width || 23), flat(xy(e.geometry))])
  const aprons = kind('apron').map((e) => flat(clean(xy(e.geometry), 0.2))), bridges = kind('jet_bridge').map((e) => flat(xy(e.geometry)))
  const lead = kind('parking_position').map((e) => xy(e.geometry)), term = kind('terminal').map((e) => ({ r: xy(e.geometry), roof: e.tags.building === 'roof', A: Math.abs(area(xy(e.geometry))) }))
  // Самолёт стоит носом к концу осевой линии стоянки, который ближе к терминалу; без линии — носом на восток, к вокзалу
  const T = term.filter((t) => !t.roof).sort((a, b) => b.A - a.A)[0]?.r || [], toT = (p) => Math.min(...T.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1])), 1e9)
  const stands = OSM.filter((e) => e.type === 'node' && /^Stand No/.test(e.tags.name || '')).map((e) => [X(e.lon), Z(e.lat), e.tags.name.replace('Stand No.', '')]), done = []
  const parks = stands.map(([x, z, n]) => {
    let best = null, bd = 28
    for (const l of lead) for (const [a, b] of [[l[0], l[1]], [l.at(-1), l.at(-2)]]) { const d = Math.hypot(a[0] - x, a[1] - z); if (d < bd && toT(a) < toT(b) + 1) { bd = d; best = [a, b] } }
    const nose = best ? best[0] : [x, z], a = best ? Math.atan2(best[0][0] - best[1][0], best[0][1] - best[1][1]) : Math.PI / 2
    return [dm(nose[0]), dm(nose[1]), Math.round(a * 1000), n]
  // Стоянки 1–19 на карте перекрываются: малые — между большими. Оставляем те, где самолёту хватает места
  }).filter((p) => { if (done.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 390)) return false; done.push(p); return true })
  return { ring: flat(ring), runway, taxi, aprons, bridges, lead: lead.map(flat), parks, term: term.map((t) => [t.roof ? 1 : 0, flat(clean(t.r, 0.2))]), on: (x, z) => ring.length > 3 && inside(x, z, ring) }
}
