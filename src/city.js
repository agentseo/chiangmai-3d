import * as T from 'three'
import { Buf, dice, area, patch, NOISE, U, inside, lod, mat4, merge, brick } from './util.js'
import { L } from './facades.js'
import { hipRoof } from './roofs.js'
const CH = 400, BAY = 4, FLOOR = 3.3
const lin = (hex) => { const c = new T.Color(hex); return [c.r, c.g, c.b] }
export const pairs = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i] / 10, a[i + 1] / 10]); return r }
// Сжатие: нормаль и цвет в байтах вместо float — вдвое меньше видеопамяти на 34 тысячи домов.
function pack(g) {
  if (!g) return null
  const n = g.attributes.normal, c = g.attributes.color, m = n.count, N = new Int8Array(m * 4), C = new Uint8Array(m * 4)
  for (let i = 0; i < m; i++) { N[i * 4] = n.array[i * 3] * 127; N[i * 4 + 1] = n.array[i * 3 + 1] * 127; N[i * 4 + 2] = n.array[i * 3 + 2] * 127; for (let k = 0; k < 3; k++) C[i * 4 + k] = Math.min(255, c.array[i * 3 + k] * 255 + 0.5); C[i * 4 + 3] = 255 }
  g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setAttribute('color', new T.BufferAttribute(C, 4, true)); return g
}
export class Chunks {
  constructor() { this.m = new Map() }
  at(x, z) { const k = Math.floor(x / CH) + ':' + Math.floor(z / CH); if (!this.m.has(k)) this.m.set(k, { wall: new Buf({ position: 3, normal: 3, color: 3, cell: 4 }), roof: new Buf({ position: 3, normal: 3, color: 3, cell: 3 }) }); return this.m.get(k) }
  flush(scene, wallM, roofM) { for (const c of this.m.values()) for (const [k, mt] of [['wall', wallM], ['roof', roofM]]) { const g = pack(c[k].geometry()); c[k] = null; if (!g) continue; const m = new T.Mesh(g, mt); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m) } this.m.clear() }
}
// Грань крыши: точки по кругу, черепица ложится вдоль свеса и вверх по скату.
export function face(buf, p, color, layer, scale = 2.4, origin = p[0], along = null) {
  let nx = 0, ny = 0, nz = 0
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]) }
  const l = Math.hypot(nx, ny, nz); if (l < 1e-5) return
  let n = [nx / l, ny / l, nz / l], q = p; if (n[1] < 0) (n = n.map((v) => -v)), (q = p.slice().reverse())
  let ux = 1, uz = 0; if (along) [ux, uz] = along; else { const h = Math.hypot(n[0], n[2]); if (h > 0.02) (ux = -n[2] / h), (uz = n[0] / h) }
  const vx = n[1] * uz, vy = n[2] * ux - n[0] * uz, vz = -n[1] * ux // n × u
  const id = q.map((v) => { const dx = v[0] - origin[0], dy = v[1] - origin[1], dz = v[2] - origin[2]; return buf.vert({ position: v, normal: n, color, cell: [(dx * ux + dz * uz) / scale, Math.abs(dx * vx + dy * vy + dz * vz) / scale, layer] }) })
  if (q.length < 5) for (let i = 2; i < id.length; i++) buf.tri(id[0], id[i - 1], id[i])
  else { const flat = q.map((v) => new T.Vector2(v[0] * ux + v[2] * uz, v[0] * vx + v[1] * vy + v[2] * vz)); for (const [a, b, c] of T.ShapeUtils.triangulateShape(flat, [])) buf.tri(id[a], id[b], id[c]) }
}
function flat(buf, ring, y, color, layer) {
  const id = ring.map(([x, z]) => buf.vert({ position: [x, y, z], normal: [0, 1, 0], color, cell: [x / 4, z / 4, layer] }))
  for (const [a, b, c] of T.ShapeUtils.triangulateShape(ring.map((p) => new T.Vector2(...p)), [])) buf.tri(id[a], id[c], id[b])
}
const grow = (r, d) => r.map((b, i) => { const a = r.at(i - 1), c = r[(i + 1) % r.length], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), n1 = [(b[1] - a[1]) / l1, -(b[0] - a[0]) / l1], n2 = [(c[1] - b[1]) / l2, -(c[0] - b[0]) / l2], k = d / Math.max(0.45, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [b[0] + (n1[0] + n2[0]) * k, b[1] + (n1[1] + n2[1]) * k] })
export async function buildings(scene, list, wallM, roofM, tick, chunks) {
  const stuff = { tank: [], box: [] }, t0 = performance.now(); let bad = 0, last = t0
  for (let bi = 0; bi < list.length; bi++) {
    const [hd, lays, rt, rc, wc, ringD] = list[bi], ring = pairs(ringD), rnd = dice(bi + 1), pitched = rt > 3, mat = rt & 3
    let h = hd / 10; const [x0, z0] = ring[0], ch = chunks.at(x0, z0), A = area(ring), wallC = lin(wc), roofC = lin(rc)
    let faces = null, eave = h, rise = 0
    if (pitched) {
      const slope = mat === 2 ? 0.2 + rnd() * 0.12 : 0.42 + rnd() * 0.24, over = Math.min(0.75, 0.25 + Math.sqrt(A) * 0.04), out = grow(ring, over)
      const rect = ring.length === 4 && A > 12
      if (rect && rnd() < (mat === 2 ? 0.85 : 0.5)) {
        // Двускатная: конёк вдоль длинной стороны, щипцы закрыты стеной.
        const d01 = Math.hypot(ring[1][0] - ring[0][0], ring[1][1] - ring[0][1]), d12 = Math.hypot(ring[2][0] - ring[1][0], ring[2][1] - ring[1][1]), o = d01 >= d12 ? 0 : 1, a = (i) => out[(i + o) % 4], b = (i) => ring[(i + o) % 4], mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
        rise = (Math.min(d01, d12) / 2) * slope; eave = Math.max(2.5, h - rise * 0.6); const ov = over * slope, top = eave + rise, m1 = mid(a(1), a(2)), m0 = mid(a(3), a(0)), g1 = mid(b(1), b(2)), g0 = mid(b(3), b(0))
        const P = (p, y) => [p[0], y, p[1]]
        faces = [[P(a(0), eave - ov), P(a(1), eave - ov), P(m1, top), P(m0, top)], [P(a(2), eave - ov), P(a(3), eave - ov), P(m0, top), P(m1, top)]]
        for (const [p, q, g] of [[b(1), b(2), g1], [b(3), b(0), g0]]) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / l, 0, -(q[0] - p[0]) / l], id = [[p, eave, 0], [q, eave, l / BAY], [g, top - 0.02, l / BAY / 2]].map(([v, y, u]) => ch.wall.vert({ position: [v[0], y, v[1]], normal: n, color: wallC, cell: [u, 1 + (y - eave) / FLOOR, L.plain * 33, 1] })); ch.wall.tri(id[0], id[2], id[1]) }
      } else {
        const inr = (2 * A) / ring.reduce((s, p, i) => s + Math.hypot(p[0] - ring[(i + 1) % ring.length][0], p[1] - ring[(i + 1) % ring.length][1]), 0), r = ring.length < 26 ? hipRoof([out]) : null
        if (r && r.faces?.length) { rise = Math.max(inr * 0.5, ...r.faces.flatMap((f) => f.poly.map((q) => q[2]))) * slope; eave = Math.max(2.5, h - rise * 0.55); const y = eave - over * slope; faces = r.faces.map((f) => f.poly.map(([x, z, t]) => [x, y + t * slope, z])) } else bad++
      }
    }
    // Стены: целое число пролётов и этажей
    const n = Math.max(1, Math.round(eave / FLOOR)), top = faces ? eave : eave + (A > 60 ? 0.55 : 0.15), seed = (bi % 997) + 1, lay = lays & 31, gr = lays >> 5, code = lay + gr * 32, blank = L.plain * 33
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) continue
      const nm = [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l], u = Math.max(1, Math.round(l / BAY)), k = l < 2 ? blank : code, v1 = n + (top - eave) / FLOOR
      const id = [[a, 0, 0, 0], [b, 0, u, 0], [b, eave, u, n], [a, eave, 0, n]].map(([p, y, uu, v]) => ch.wall.vert({ position: [p[0], y, p[1]], normal: nm, color: wallC, cell: [uu, Math.min(v, n - 0.002), k, seed + i] }))
      ch.wall.tri(id[0], id[2], id[1]); ch.wall.tri(id[0], id[3], id[2])
      if (!faces) { const id2 = [[a, eave, 0], [b, eave, u], [b, top, u], [a, top, 0]].map(([p, y, uu]) => ch.wall.vert({ position: [p[0], y, p[1]], normal: nm, color: wallC.map((q) => q * 0.96), cell: [uu, y === eave ? 1.85 : 1.98, blank, seed] })); ch.wall.tri(id2[0], id2[2], id2[1]); ch.wall.tri(id2[0], id2[3], id2[2]) }
    }
    if (faces) for (const f of faces) face(ch.roof, f, roofC, mat)
    else {
      flat(ch.roof, ring, eave, roofC, mat)
      // Баки и надстройки на плоских крышах — сами дома настоящие, эта мелочь придумана.
      if (A > 50) { const c = ring.reduce((s, p) => [s[0] + p[0] / ring.length, s[1] + p[1] / ring.length], [0, 0]), e = ring[(rnd() * ring.length) | 0], x = c[0] * 0.6 + e[0] * 0.4, z = c[1] * 0.6 + e[1] * 0.4, yaw = Math.atan2(ring[1][0] - ring[0][0], ring[1][1] - ring[0][1]); if (rnd() < 0.55) { const m = 1 + ((rnd() * 3) | 0); for (let q = 0; q < m; q++) if (inside(x + q * 1.5, z, ring)) stuff.tank.push([mat4(x + q * 1.5, eave, z, yaw, 1)]) }; if (A > 130 && h > 9) stuff.box.push([mat4(c[0], eave, c[1], yaw, 3 + rnd() * 2, 2.6, 3 + rnd() * 3), new T.Color(wc).getHex()]) }
    }
    if (performance.now() - last > 30) { tick(bi / list.length); await new Promise((q) => setTimeout(q)); last = performance.now() }
  }
  console.log('дома', Math.round(performance.now() - t0), 'мс; крыша не сошлась:', bad)
  const steel = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.75, roughness: 0.35 }), tank = merge([{ geo: new T.CylinderGeometry(0.55, 0.55, 1.5, 12), y: 1.45, c: 0xc8ccd0 }, { geo: new T.ConeGeometry(0.56, 0.25, 12), y: 2.32, c: 0xb8bcc0 }, brick(0, 0.35, 0, 0.9, 0.7, 0.9, 0x6b7078)])
  lod(scene, 'tank', steel, stuff.tank, [[420, tank]], { shadow: 1 })
  lod(scene, 'hut', new T.MeshStandardMaterial({ roughness: 0.95 }), stuff.box, [[2200, new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)]], { shadow: 1 })
}
// ── Земля ──
const tint = `vec3 sat(vec2 p){return texture2D(gsat,(p-gbox.xy)/(gbox.zw-gbox.xy)).rgb;}`
export function ground(scene, city, tex) {
  const [x0, z0, x1, z1] = city.box, W = x1 - x0, H = z1 - z0, N = 4096, cv = document.createElement('canvas'); cv.width = cv.height = N
  const c = cv.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, N, N); c.setTransform(N / W, 0, 0, N / H, (-x0 * N) / W, (-z0 * N) / H); c.globalCompositeOperation = 'lighter'
  const path = (...rs) => { c.beginPath(); for (const r of rs) { r.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath() } }
  c.fillStyle = '#00f'; for (const y of city.yards) { path(pairs(y)); c.fill() }
  c.fillStyle = '#0f0'; for (const [, r] of city.greens) { path(pairs(r)); c.fill() }
  c.strokeStyle = '#0f0'; c.lineWidth = 11; for (const w of city.water) if (w[0] === 2) { path(pairs(w[1])); c.stroke() }
  c.globalCompositeOperation = 'source-over'; c.fillStyle = '#f00'; for (const w of city.water) { path(...w.slice(1).map(pairs)); c.fill('evenodd') }
  const mask = new T.CanvasTexture(cv); Object.assign(mask, { flipY: false, colorSpace: T.NoColorSpace, anisotropy: 8, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter })
  const m = patch(new T.MeshStandardMaterial({ roughness: 0.96 }), 'ground', {
    uniforms: { gsat: { value: tex.sat }, gmask: { value: mask }, ggrass: { value: tex.grass }, gdirt: { value: tex.ground }, gpave: { value: tex.paving }, gbox: { value: new T.Vector4(x0, z0, x1, z1) } },
    vert: 'varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vW=position;' },
    frag: 'uniform sampler2D gsat,gmask,ggrass,gdirt,gpave;uniform vec4 gbox;varying vec3 vW;\n' + NOISE + tint,
    fragment: { color_fragment: `vec2 p=vW.xz,uv=(p-gbox.xy)/(gbox.zw-gbox.xy);vec3 k=texture2D(gmask,uv).rgb;if(k.r>.5)discard;
 vec3 s=sat(p+vec2(ns(p*.05),ns(p*.05+7.))*14.-7.);float green=smoothstep(-.012,.05,s.g-.5*(s.r+s.b)*1.0);green=max(green*.95,k.g);green*=.75+.25*smoothstep(.2,.6,ns(p*.11));
 vec3 gr=texture2D(ggrass,p/3.1).rgb*.6+texture2D(ggrass,p/17.).rgb*.4,di=texture2D(gdirt,p/4.3).rgb,pv=texture2D(gpave,p/3.).rgb;
 vec3 far=s*1.35+.015;float d=smoothstep(120.,900.,distance(cameraPosition,vW));
 vec3 g=gr*mix(vec3(.62,.72,.4),vec3(.9,.86,.5),ns(p*.02))*1.1,e=mix(di*.95,pv*vec3(.82,.79,.74),smoothstep(.35,.7,ns(p*.04+3.)));
 e=mix(e,pv*vec3(1.05,.98,.88),k.b*.85);vec3 near=mix(e,g,green);near*=.72+.5*ns(p*.35)*.5+.14;
 diffuseColor.rgb=mix(near,mix(near,far,.55),d);` },
  })
  const g = new T.PlaneGeometry(W, H, 24, 24).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), mesh = new T.Mesh(g, m); mesh.receiveShadow = true; mesh.renderOrder = -9; scene.add(mesh)
  return mask
}
// ── Вода: ров, пруды, реки; у рва кирпичные стенки и бортик ──
export function water(scene, city, tex) {
  const surf = new Buf({ position: 3, normal: 3 }), wall = new Buf({ position: 3, normal: 3, uv: 2 }), curb = new Buf({ position: 3, normal: 3, uv: 2 })
  for (const w of city.water) {
    const rings = w.slice(1).map(pairs), y = w[0] === 1 ? -0.15 : -1.25, all = rings.flat()
    const tri = T.ShapeUtils.triangulateShape(rings[0].map((p) => new T.Vector2(...p)), rings.slice(1).map((r) => r.map((p) => new T.Vector2(...p)))), id = all.map(([x, z]) => surf.vert({ position: [x, y, z], normal: [0, 1, 0] }))
    for (const [a, b, c] of tri) surf.tri(id[a], id[c], id[b])
    rings.forEach((r, ri) => { const s = area(r) > 0 ? 1 : -1, dir = ri ? -s : s; let u = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-3, n = [((b[1] - a[1]) / l) * dir, 0, (-(b[0] - a[0]) / l) * dir]
      const q = [[a, 0.02, u], [b, 0.02, u + l], [b, y - 0.7, u + l], [a, y - 0.7, u]].map(([p, yy, uu]) => wall.vert({ position: [p[0], yy, p[1]], normal: [-n[0], 0, -n[2]], uv: [uu / 2.2, yy / 2.2] })); wall.tri(q[0], q[1], q[2]); wall.tri(q[0], q[2], q[3])
      if (w[0] !== 2 && w[0] !== 1) { u += l; continue }
      const o = w[0] === 2 ? 0.7 : 0.35, h = w[0] === 2 ? 0.28 : 0.08, A = [a[0] + n[0] * o, a[1] + n[2] * o], B = [b[0] + n[0] * o, b[1] + n[2] * o]
      for (const [ps, nn] of [[[[a, h], [b, h], [B, h], [A, h]], [0, 1, 0]], [[[A, 0], [B, 0], [B, h], [A, h]], n], [[[a, -0.1], [b, -0.1], [b, h], [a, h]], n.map((v) => -v)]]) { const t = ps.map(([p, yy], k) => curb.vert({ position: [p[0], yy, p[1]], normal: nn, uv: [(u + (k === 1 || k === 2 ? l : 0)) / 2, k > 1 ? 0.35 : 0] })); curb.tri(t[0], t[1], t[2]); curb.tri(t[0], t[2], t[3]) }
      u += l } })
  }
  const mw = patch(new T.MeshStandardMaterial({ color: 0x1d3a34, roughness: 0.06, metalness: 0.15, envMapIntensity: 1.3 }), 'water', {
    vert: 'varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vW=position;' }, frag: 'varying vec3 vW;\n' + NOISE,
    fragment: { normal_fragment_maps: `{vec2 p=vW.xz;float d=distance(cameraPosition,vW),k=.075/(1.+d*.006);vec2 e=vec2(.12,0.);
#define WV(q) (ns((q)*1.3+time*vec2(.5,.3))+.6*ns((q)*3.1-time*vec2(.4,.7))+1.4*ns((q)*.22+time*.12))
 vec3 wn=normalize(vec3((WV(p)-WV(p+e.xy))*k/.12,1.,(WV(p)-WV(p+e.yx))*k/.12));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`,
      color_fragment: ' diffuseColor.rgb*=.8+.5*ns(vW.xz*.05);' },
  })
  const add = (b, m, o) => { const g = b.geometry(); if (!g) return; const s = new T.Mesh(g, m); s.receiveShadow = true; s.renderOrder = o; scene.add(s) }
  add(surf, mw, -11); add(wall, new T.MeshStandardMaterial({ map: tex.brick, color: 0xc0a898, side: T.DoubleSide, roughness: 1 }), -10); add(curb, new T.MeshStandardMaterial({ map: tex.concrete, color: 0xe8e0d2, side: T.DoubleSide, roughness: 1 }), 0)
}
// ── Дороги ──
export const big = (k) => k <= 3
export function roads(scene, city, tex) {
  // Перекрёстки: точки, где сходятся три и больше рукава проезжих улиц.
  const arms = new Map(), K = (x, z) => x + ',' + z
  for (const [k, , , , p] of city.roads) if (k <= 6) for (let i = 0; i < p.length; i += 2) arms.set(K(p[i], p[i + 1]), (arms.get(K(p[i], p[i + 1])) || 0) + (i === 0 || i === p.length - 2 ? 1 : 2))
  const mainAt = new Set(); for (const [k, , , , p] of city.roads) if (k <= 3) for (let i = 0; i < p.length; i += 2) mainAt.add(K(p[i], p[i + 1]))
  const signal = new Set(); for (let i = 0; i < city.furn.traffic_signals.length; i += 2) signal.add(Math.round(city.furn.traffic_signals[i] / 250) + ':' + Math.round(city.furn.traffic_signals[i + 1] / 250))
  const mk = () => new Buf({ position: 3, normal: 3, road: 4, kind: 3 }), side = mk(), foot = mk(), small = mk(), main = mk(), rail = []
  const ribbon = (buf, pts, hw, y, kind) => {
    let len = 0; const ls = [0]; for (let i = 1; i < pts.length; i++) ls.push((len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])))
    if (len < 0.2) return; let prev = null
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[Math.min(pts.length - 1, i + 1)]; let n1 = [b[1] - a[1], a[0] - b[0]], n2 = [c[1] - b[1], b[0] - c[0]]; const l1 = Math.hypot(...n1), l2 = Math.hypot(...n2); if (l1 < 1e-4) n1 = n2; if (l2 < 1e-4) n2 = n1
      const u = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l] }, p = u(n1), q = u(n2), k = hw / Math.max(0.5, (1 + p[0] * q[0] + p[1] * q[1]) / 1), ox = (p[0] + q[0]) * k, oz = (p[1] + q[1]) * k
      const id = [-1, 1].map((s) => buf.vert({ position: [b[0] + ox * s, y, b[1] + oz * s], normal: [0, 1, 0], road: [s * hw, ls[i], len, hw], kind }))
      if (prev) { buf.tri(prev[0], id[0], prev[1]); buf.tri(id[0], id[1], prev[1]) } prev = id
    }
  }
  const disc = (buf, [x, z], r, y) => { const c = buf.vert({ position: [x, y, z], normal: [0, 1, 0], road: [0, 0, 0, 99], kind: [0, 0, 0] }); let p = null, first; for (let i = 0; i <= 14; i++) { const a = (i / 14) * 2 * Math.PI, v = i === 14 ? first : buf.vert({ position: [x + Math.cos(a) * r, y, z + Math.sin(a) * r], normal: [0, 1, 0], road: [0, 0, 0, 99], kind: [0, 0, 0] }); if (!i) first = v; if (p !== null) buf.tri(c, v, p); p = v } }
  for (const [k, wd, bridge, , pd, one] of city.roads) {
    const p = pairs(pd), hw = wd / 20
    if (k > 6 && k !== 13) { ribbon(foot, p, hw, 0.03, [k === 7 ? 1 : 0, 0, 0]); disc(foot, p[0], hw, 0.03); disc(foot, p.at(-1), hw, 0.03); if (!bridge) continue }
    else {
      if (big(k)) { ribbon(side, p, hw + (k === 3 ? 1.6 : 2.4), 0.03, [1, 0, 0]); for (const e of [p[0], p.at(-1)]) disc(side, e, hw + (k === 3 ? 1.6 : 2.4), 0.03) }
      const buf = big(k) ? main : small, y = big(k) ? 0.07 : 0.05
      // Делим на отрезки между перекрёстками, чтобы разметка не лезла на них.
      let run = [p[0]]; const cut = (i) => { const q = K(pd[i * 2], pd[i * 2 + 1]); return big(k) ? (arms.get(q) || 0) > 2 && mainAt.has(q) : false }
      for (let i = 1; i < p.length; i++) { run.push(p[i]); if (i === p.length - 1 || cut(i)) { const sig = (q) => signal.has(Math.round(q[0] / 25) + ':' + Math.round(q[1] / 25)) ? 1 : 0; ribbon(buf, run, hw, y, [big(k) ? (one ? 2 : 1) : 0, k === 0 || k === 1 ? 2 : k === 2 ? 2 : 1, sig(run[0]) + 2 * sig(run.at(-1))]); disc(buf, run[0], hw, y); disc(buf, run.at(-1), hw, y); run = [p[i]] } }
    }
    if (bridge) rail.push([p, hw + (big(k) ? 2.4 : 0.3)])
  }
  const paved = (key, map, tint, off) => patch(new T.MeshStandardMaterial({ roughness: 0.93, polygonOffset: true, polygonOffsetFactor: off, polygonOffsetUnits: off * 6 }), key, {
    uniforms: { rmap: { value: map } }, vert: 'attribute vec4 road;attribute vec3 kind;varying vec4 vR;varying vec3 vK;varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vR=road;vK=kind;vW=position;' }, frag: 'uniform sampler2D rmap;varying vec4 vR;varying vec3 vK;varying vec3 vW;\n' + NOISE,
    fragment: { color_fragment: `vec2 p=vW.xz;float far=smoothstep(60.,500.,distance(cameraPosition,vW));vec3 t=texture2D(rmap,p/${key === 'asph' ? '5.' : '2.6'}).rgb;t=mix(t,vec3(dot(t,vec3(.33))),.5);
 float wear=ns(p*.6)*.5+ns(p*.09)*.5;diffuseColor.rgb=${tint};
 ${key === 'asph' ? `float hw=vR.w,u=vR.x,v=vR.y,e=vR.z-v,aa=fwidth(u)*.8+.002;float ln=0.;vec3 lc=vec3(.78);
 if(hw<50.&&vK.x>.5){float ed=min(v,e),on=smoothstep(7.,8.,ed);
  #define LN(c,w) (1.-smoothstep(w,w+aa*1.5,abs(u-(c))))
  float dash=step(fract(v/9.),.36);
  if(vK.x<1.5){float dbl=max(LN(-.13,.05),LN(.13,.05));ln=max(ln,dbl*on);lc=vec3(.86,.6,.12);if(vK.y>1.5){float q=max(LN(hw*.5,.06),LN(-hw*.5,.06))*dash*on;if(q>ln){ln=q;lc=vec3(.78);}}}
  else {float q=vK.y>1.5?max(LN(hw*.33,.06),LN(-hw*.33,.06)):LN(0.,.06);ln=max(ln,q*dash*on);}
  float ds=mod(vK.z,2.)>.5?v:999.,de=vK.z>1.5?e:999.,s=min(ds,de);
  if(s<900.){float zb=step(3.2,s)*step(s,6.)*step(.5,fract(u/1.1))*step(abs(u),hw-.4);float st=step(7.,s)*step(s,7.45)*step(abs(u),hw-.3);if(max(zb,st)>ln){ln=max(zb,st);lc=vec3(.8);}}
  float ks=smoothstep(hw-.45,hw-.4,abs(u))*on;if(vK.y>1.5&&ks>ln){ln=ks*.85;lc=mix(vec3(.75),vec3(.55,.09,.07),step(.5,fract(v/2.)));}
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,lc*(.75+.3*wear),ln*(.55+.35*wear)*(1.-far*.4));` : ''}` },
  })
  const add = (b, m, o) => { const g = b.geometry(); if (!g) return; const s = new T.Mesh(g, m); s.receiveShadow = true; s.renderOrder = o; scene.add(s) }
  m0: { const pv = paved('walk', tex.paving, 't*(vK.x>.5?vec3(.92,.86,.78):vec3(.7,.66,.6))*(.75+.4*wear)', -1), as = paved('asph', tex.asphalt, 't*(vR.w>4.?.62:.85)*(.7+.5*wear)', -3), a2 = paved('asph', tex.asphalt, 't*(vR.w>4.?.62:.85)*(.7+.5*wear)', -5); add(side, pv, -8); add(foot, pv, -7); add(small, as, -6); add(main, a2, -5) }
  // Мосты: плита и перила
  const parts = []; for (const [p, hw] of rail) for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = Math.atan2(b[0] - a[0], b[1] - a[1]), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2, nx = Math.cos(ry), nz = -Math.sin(ry); parts.push(brick(x, -0.42, z, hw * 2, 0.86, l, 0xb9b0a2, { ry })); for (const s of [-1, 1]) { parts.push(brick(x + nx * hw * s, 0.55, z + nz * hw * s, 0.22, 0.9, l, 0xe9e2d4, { ry }), brick(x + nx * hw * s, 1.04, z + nz * hw * s, 0.34, 0.12, l + 0.1, 0xf4efe4, { ry })) } }
  if (parts.length) { const s = new T.Mesh(merge(parts), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })); s.castShadow = s.receiveShadow = true; scene.add(s) }
  return { arms, signal }
}
