// Перекрёстки со светофором для панели и карты: где стоят, как называются, откуда ведёт каждый подъезд.
// stop — подъезды из junctions.js (ключ «узел|следующая точка», в дециметрах). dir — сторона света, откуда едут: 0 север, дальше по часовой через 45°.
// single — перекрёсток из одного узла: только там разрешён мигающий жёлтый
export function crossings(stop, roads, names) {
  const G = [], arms = new Map(); for (const [key, q] of stop) if (q.phase?.group >= 0) arms.set(key, { ...q.phase, key })
  for (const [k, , , id, p] of roads) if (k <= 5) for (let i = 0; i + 3 < p.length; i += 2) {
    const a = p[i] + ',' + p[i + 1], b = p[i + 2] + ',' + p[i + 3]; for (const key of [a + '|' + b, b + '|' + a]) { const m = arms.get(key); if (m) (m.k = k), (m.name = id >= 0 && names[id] ? names[id] : null) }
  }
  for (const m of arms.values()) { const [a, b] = m.key.split('|').map((v) => v.split(',').map((n) => n / 10)), g = (G[m.group] ||= { g: m.group, at: [], phases: [] }); g.at.push(a); (g.phases[m.i] ||= []).push({ node: m.key.split('|')[0], P: { i: m.i, group: m.group, cycle: m.cycle, shift: m.shift, at: m.at, len: m.len }, name: m.name || null, k: m.k ?? 9, dx: b[0] - a[0], dz: b[1] - a[1], l: Math.hypot(b[0] - a[0], b[1] - a[1]) || 1 }) }
  return G.map((q) => {
    const x = q.at.reduce((s, v) => s + v[0], 0) / q.at.length, z = q.at.reduce((s, v) => s + v[1], 0) / q.at.length
    const phases = q.phases.map((l) => { const dx = l.reduce((s, a) => s + a.dx / a.l, 0), dz = l.reduce((s, a) => s + a.dz / a.l, 0), best = l.slice().sort((a, b) => !!b.name - !!a.name || a.k - b.k)[0]; return { name: best.name, k: best.k, dir: ((Math.round(Math.atan2(dx, -dz) / (Math.PI / 4)) % 8) + 8) % 8 } })
    // Имя перекрёстка — две самые крупные улицы с разными названиями
    const seen = new Map(); for (const l of q.phases) for (const a of l) if (a.name) { const n = a.name.join('|'), was = seen.get(n); if (!was || a.k < was.k) seen.set(n, a) }
    return { g: q.g, x, z, phases, P: q.phases.map((l) => l[0].P), single: new Set(q.phases.flat().map((a) => a.node)).size === 1, names: [...seen.values()].sort((a, b) => a.k - b.k).slice(0, 2).map((a) => a.name) }
  })
}
