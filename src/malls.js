// Maya, Central Festival и башня One Nimman. Контур и высота — из данных, облик — по фото с Wikimedia Commons.
import * as T from 'three'
import { Buf, area, patch, NOISE, merge, brick, painted, pi } from './util.js'
import { pairs } from './city.js'
export const TOWER = [-2012, -1293]
const RINKHAM = [-2036, -1462], FAHAM = [3297, -1715]
// Скругляем углы контура, затем ставим точки через равный шаг; наружная нормаль — в каждой точке
const round = (r, n) => { for (let k = 0; k < n; k++) r = r.flatMap((a, i) => { const b = r[(i + 1) % r.length]; return [[a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]] }); return r }
function walk(r, step) {
  if (area(r) < 0) r = r.slice().reverse(); const o = []; let u = 0
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step)); for (let j = 0; j < n; j++) o.push({ x: a[0] + ((b[0] - a[0]) * j) / n, z: a[1] + ((b[1] - a[1]) * j) / n, u: u + (l * j) / n }); u += l }
  o.push({ ...o[0], u }); const m = o.length - 1; o.forEach((p, i) => { const a = o[(i - 1 + m) % m], b = o[(i + 1) % m], l = Math.hypot(b.x - a.x, b.z - a.z) || 1; p.nx = (b.z - a.z) / l; p.nz = -(b.x - a.x) / l }); o.L = u; return o
}
const strip = (buf, w, rows, off, y) => { let prev = null; for (const p of w) { const id = []; for (let j = 0; j <= rows; j++) { const o = off(p, j / rows), h = y(p, j / rows); id.push(buf.vert({ position: [p.x + p.nx * o, h, p.z + p.nz * o], normal: [p.nx, 0, p.nz], face: [p.u, h, p.f ?? 1] })) } if (prev) for (let j = 0; j < rows; j++) { buf.tri(prev[j], prev[j + 1], id[j]); buf.tri(id[j], prev[j + 1], id[j + 1]) } prev = id } }
const mk = () => new Buf({ position: 3, normal: 3, face: 3 })
const skin = (key, code, glow, rough = 0.5) => patch(new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: rough, metalness: 0.1 }), key, { vert: 'attribute vec3 face;varying vec3 vF;\n', vertex: { begin_vertex: '#include <begin_vertex>\n vF=face;' }, frag: 'varying vec3 vF;\n' + NOISE + 'vec3 lit;\n', fragment: { color_fragment: `{float u=vF.x,y=vF.y,far=smoothstep(150.,900.,length(vViewPosition));lit=vec3(0.);${code}}`, emissivemap_fragment: ` totalEmissiveRadiance+=lit*${glow};` } })
// Витрины: стойки, тёплый свет ночью
const GLASS = 'vec2 g=vec2(u/2.4,y/3.8);vec2 f=fract(g);float bar=max(step(f.x,.05),step(f.y,.07));vec3 in_=mix(vec3(.05,.075,.085),vec3(.16,.15,.12),hs(floor(g))*.7);diffuseColor.rgb=mix(in_,vec3(.62,.64,.65),bar*(1.-far*.6));lit=vec3(1.,.74,.42)*(1.-bar)*(.35+.65*hs(floor(g)+3.));'
const text = (s, w, h, bg, fg, font = 600) => { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = Math.round((1024 * h) / w); const c = cv.getContext('2d'); if (bg) { c.fillStyle = bg; c.fillRect(0, 0, cv.width, cv.height) } c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; let f = cv.height * 0.72; c.font = `${font} ${f}px "Segoe UI","Noto Sans",sans-serif`; f = Math.min(f, (f * 940) / c.measureText(s).width); c.font = `${font} ${f}px "Segoe UI","Noto Sans",sans-serif`; c.fillText(s, 512, cv.height * 0.53); const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return patch(new T.MeshStandardMaterial({ map: t, transparent: !bg, alphaTest: bg ? 0 : 0.3, roughness: 0.6, side: T.DoubleSide }), 'mallsign', { fragment: { emissivemap_fragment: ' totalEmissiveRadiance+=diffuseColor.rgb*(.12+night*1.5);' } }) }
export function malls(scene, city) {
  const parts = [], sign = (m, x, y, z, nx, nz, w, h) => { const s = new T.Mesh(new T.PlaneGeometry(w, h), m); s.position.set(x, y, z); s.rotation.y = Math.atan2(nx, nz); scene.add(s) }, put = (b, m) => { const s = new T.Mesh(b.geometry(), m); s.castShadow = s.receiveShadow = true; s.name = 'mall'; scene.add(s) }
  const cap = (r, y, c) => { const g = new T.ShapeGeometry(new T.Shape(r.map(([x, z]) => new T.Vector2(x, -z)))).rotateX(-pi / 2).translate(0, y, 0), s = new T.Mesh(g, new T.MeshStandardMaterial({ color: c, roughness: 0.95, side: T.DoubleSide })); s.receiveShadow = s.castShadow = true; scene.add(s) }
  const nearest = (w, [x, z]) => w.reduce((b, p) => (Math.hypot(p.x - x, p.z - z) < Math.hypot(b.x - x, b.z - z) ? p : b))
  for (const [kind, hd, pd] of city.malls) {
    const r = pairs(pd), H = hd / 10
    if (kind === 'maya') {
      const R = round(r, 3), w = walk(R, 2.2), L = w.L, e = nearest(w, RINKHAM), wrap = (d) => ((((d + L / 2) % L) + L) % L) - L / 2, glass = mk(), shell = mk(), band = mk()
      // Решётка висит над витринами, а сбоку от входа спускается языком до земли
      const lo = (p) => { const d = wrap(p.u - e.u), wave = 12.5 + 2.2 * Math.sin((d / L) * pi * 6), t = Math.max(0, 1 - Math.abs(d + 52) / 17), s = t * t * (3 - 2 * t); return wave * (1 - s) + 0.2 }, hi = (p) => H - 3.5 + 3 * Math.cos((wrap(p.u - e.u) / L) * pi * 4)
      strip(glass, w, 1, () => -2.6, (p, t) => t * 15); strip(shell, w, 14, (p, t) => -0.4 + 2.6 * Math.sin((0.12 + t * 0.8) * pi), (p, t) => lo(p) + (hi(p) - lo(p)) * t)
      strip(band, w, 3, (p, t) => [-2.6, 1.6, 1.7, -0.4][Math.round(t * 3)], (p, t) => [lo(p) - 0.2, lo(p) - 0.9, lo(p) - 0.1, lo(p) + 0.1][Math.round(t * 3)]); strip(band, w, 3, (p, t) => [-2.7, -1.4, -1.4, -2.7][Math.round(t * 3)], (p, t) => 6.2 + [0, 0, 0.9, 0.9][Math.round(t * 3)])
      put(glass, skin('mayaG', GLASS, 'night*1.3', 0.12)); put(band, skin('mayaB', 'diffuseColor.rgb=vec3(.74,.75,.76);', '0.'))
      put(shell, skin('mayaS', `vec2 q=vec2(u,y)/1.9;float s3=1.1547;vec3 k=vec3(q.y*s3,q.x-q.y*.57735,q.x+q.y*.57735);vec3 d=abs(fract(k)-.5);float aw=fwidth(q.y)*1.2+.001,m=max(d.x,max(d.y,d.z)),l=smoothstep(.40-aw,.40+aw,m);l=mix(l,.62,far);vec2 id=floor(vec2(k.y,k.z));float open=.55+.45*ns(vec2(u,y)*.05);diffuseColor.rgb=mix(vec3(.045,.055,.065)*open,vec3(.50,.53,.56)*(.85+.25*hs(id)),l);float on=step(.72,hs(id+floor(ns(vec2(u,y)*.04+time*.08)*5.)));lit=vec3(1.,.10,.09)*on*(1.-l)*1.4+vec3(.35,.05,.05)*l*.35;`, 'night', 0.38))
      cap(R, H - 5, 0x9a968e); const c = R.reduce((s, p) => [s[0] + p[0] / R.length, s[1] + p[1] / R.length], [0, 0]); parts.push(brick(c[0] - 12, H - 1.5, c[1] - 12, 46, 7, 30, 0xd9d6cf, { ry: 0.52 }), { geo: new T.CylinderGeometry(7, 7, 9, 24), x: c[0] + 24, y: H - 0.8, z: c[1] + 14, c: 0x3a2f2b })
      const at = (d) => w.reduce((b, p) => (Math.abs(wrap(p.u - e.u - d)) < Math.abs(wrap(b.u - e.u - d)) ? p : b)); let p = at(-3); sign(text('MAYA', 15, 3.6, null, '#ffffff', 600), p.x + p.nx * 2.4, 9.2, p.z + p.nz * 2.4, p.nx, p.nz, 15, 3.6)
      p = at(-27); parts.push(brick(p.x + p.nx * 2.9, 25, p.z + p.nz * 2.9, 17.6, 10.6, 0.5, 0x14161a, { ry: Math.atan2(p.nx, p.nz) })); sign(text('CHIANG MAI', 17, 10, '#8c2f22', '#ffe9c9'), p.x + p.nx * 3.25, 25, p.z + p.nz * 3.25, p.nx, p.nz, 17, 10)
    } else {
      const w = walk(r, 3), e = nearest(w, FAHAM), front = mk(); for (const p of w) { const dx = FAHAM[0] - p.x, dz = FAHAM[1] - p.z, l = Math.hypot(dx, dz); p.f = Math.max(0, Math.min(1, ((p.nx * dx + p.nz * dz) / l - 0.1) * 4)) * Math.max(0, Math.min(1, (330 - l) / 60)) }
      strip(front, w, 1, () => 0, (p, t) => t * (H + 1.4))
      put(front, skin('central', `if(y<5.4){${GLASS}}else{float a=y+2.3*sin(u*.045)+1.1*sin(u*.1+1.7),i=floor(a/2.9),f=fract(a/2.9),r=hs(vec2(i,3.));vec3 c=r<.35?vec3(.20,.33,.36):r<.7?vec3(.36,.46,.47):vec3(.13,.22,.30);c*=.8+.35*f;float b=11.+4.5*sin(u*.021+.6)+1.5*sin(u*.06),h=2.6+1.4*sin(u*.03+2.);float red=step(abs(y-b),h);c=mix(c,mix(vec3(.62,.045,.025),vec3(.30,.05,.035),step(b,y)),red);float edge=(1.-smoothstep(.0,.13,f));c=mix(c,vec3(.8,.55,.22),edge*.8);c*=1.-.12*step(fract(u/1.6),.03)*(1.-far);
 vec3 pl=vec3(.62,.58,.51)*(1.-.12*step(fract(u/4.),.02)-.1*step(fract(y/4.),.02));diffuseColor.rgb=mix(pl,c,step(.5,vF.z));lit=step(.5,vF.z)*(edge*vec3(1.,.62,.2)*1.5+c*.35);}`, 'night', 0.42))
      cap(r, H, 0xa9a59c); const ry = Math.atan2(e.nx, e.nz), tx = e.nz, tz = -e.nx, C = [0xd8262c, 0xffffff, 0x1b1b1b, 0x7a3fa0, 0x1f8f5a, 0xf2c230, 0x2563b0, 0xf4f1ea, 0xb01c30, 0x111d4a, 0xe8e2d2, 0x2aa6a0]
      // Табло с яркими плитками: чьи именно вывески там висят, не пишем
      for (let i = 0; i < 12; i++) { const s = ((i >> 1) - 2.5) * 4.3, y = H - 4.6 - (i % 2) * 3.3; parts.push(brick(e.x + e.nx * 0.4 + tx * s, y, e.z + e.nz * 0.4 + tz * s, 3.9, 2.9, 0.5, C[i], { ry })) }
      sign(text('Central Chiang Mai', 30, 3.4, null, '#ffffff', 700), e.x + e.nx * 0.5, 7.6, e.z + e.nz * 0.5, e.nx, e.nz, 30, 3.4); parts.push(brick(e.x + e.nx * 2.6, 5.6, e.z + e.nz * 2.6, 38, 0.35, 5.6, 0xd9c08a, { ry })); for (const s of [-17, -8.5, 8.5, 17]) parts.push(brick(e.x + e.nx * 4.8 + tx * s, 2.8, e.z + e.nz * 4.8 + tz * s, 0.35, 5.6, 0.35, 0x8b8f92, { ry }))
    }
  }
  // Часовая башня One Nimman: кирпич, белая звонница, медный шпиль. Точного места в данных нет, поставлена у площади
  const [x, z] = TOWER, BR = 0xa8553a, ST = 0xece4d2, a = 0.08
  parts.push(brick(x, 12, z, 5.4, 24, 5.4, BR, { ry: a }), brick(x, 0.8, z, 5.9, 1.6, 5.9, ST, { ry: a }), brick(x, 24.3, z, 6.4, 0.7, 6.4, ST, { ry: a }), brick(x, 29.9, z, 6.2, 0.6, 6.2, ST, { ry: a }), brick(x, 27, z, 3.2, 5, 3.2, 0x8a5a44, { ry: a }), brick(x, 30.9, z, 4.4, 1.6, 4.4, ST, { ry: a }), { geo: new T.ConeGeometry(2.9, 8.5, 8), x, y: 35.9, z, c: 0x4f9484 }, { geo: new T.SphereGeometry(0.3, 8, 6), x, y: 40.3, z, c: 0xd9ab3a })
  for (const i of [-2.5, -0.85, 0.85, 2.5]) for (const s of [-1, 1]) for (const v of [[i, 2.5 * s], [2.5 * s, i]]) parts.push(brick(x + v[0] * Math.cos(a) + v[1] * Math.sin(a), 27.1, z - v[0] * Math.sin(a) + v[1] * Math.cos(a), 0.42, 5, 0.42, ST, { ry: a }))
  for (let k = 0; k < 4; k++) { const t = a + (k * pi) / 2, n = [Math.sin(t), Math.cos(t)], P = (o, u, v) => ({ x: x + n[0] * o + n[1] * u, y: 19.6 + v, z: z + n[1] * o - n[0] * u }); parts.push({ geo: new T.CylinderGeometry(1.75, 1.75, 0.2, 28).rotateX(pi / 2), ...P(2.75, 0, 0), ry: t, c: ST }, { geo: new T.CylinderGeometry(1.5, 1.5, 0.24, 28).rotateX(pi / 2), ...P(2.78, 0, 0), ry: t, c: 0xfaf6ea }); for (let h = 0; h < 12; h++) parts.push(brick(...Object.values(P(2.92, Math.sin((h * pi) / 6) * 1.28, Math.cos((h * pi) / 6) * 1.28)), 0.1, 0.24, 0.04, 0x22201d, { ry: t, rz: (-h * pi) / 6 })); parts.push(brick(...Object.values(P(2.93, 0.35, 0.22)), 0.14, 0.95, 0.04, 0x22201d, { ry: t, rz: -1 }), brick(...Object.values(P(2.94, 0.1, 0.55)), 0.1, 1.25, 0.04, 0x22201d, { ry: t, rz: -0.18 })) }
  const m = new T.Mesh(merge(parts), painted('mall', { flood: 0.35, decay: 26, roughness: 0.75 })); m.castShadow = m.receiveShadow = true; m.name = 'mall'; scene.add(m)
}
