import * as T from 'three'
import { M } from './mirror.js'
import { quad, Buf, freeze, thin, swapLod, dice, area, patch, NOISE, PUDDLE, U, inside, lod, mat4, merge, brick, RELIEF } from './util.js'
import { L } from './facades.js'
import { hipRoof } from './roofs.js'
const CH = 800, BAY = 4, FLOOR = 3.3
const lin = (hex) => { const c = new T.Color(hex); return [c.r, c.g, c.b] }
export const pairs = (a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i] / 10, a[i + 1] / 10]); return r }
function pack(g) {
  if (!g) return null
  const n = g.attributes.normal, c = g.attributes.color, m = n.count, N = new Int8Array(m * 4), C = new Uint8Array(m * 4)
  for (let i = 0; i < m; i++) { N[i * 4] = n.array[i * 3] * 127; N[i * 4 + 1] = n.array[i * 3 + 1] * 127; N[i * 4 + 2] = n.array[i * 3 + 2] * 127; for (let k = 0; k < 3; k++) C[i * 4 + k] = Math.min(255, c.array[i * 3 + k] * 255 + 0.5); C[i * 4 + 3] = 255 }
  g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setAttribute('color', new T.BufferAttribute(C, 4, true)); return g
}
export class Chunks {
  // Все крыши храмов вместе — всего ~8 тыс. треугольников: кладём в 1 сетку вместо 35 вызовов отрисовки
  constructor() { this.one = { wall: new Buf({ position: 3, normal: 3, color: 3, cell: 4 }), roof: new Buf({ position: 3, normal: 3, color: 3, cell: 3 }) } }
  at() { return this.one }
  flush(scene, wallM, roofM) { for (const [k, mt] of [['wall', wallM], ['roof', roofM]]) { const g = pack(this.one[k].geometry()); this.one[k] = null; if (!g) continue; const m = new T.Mesh(g, mt); m.name = k; m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(thin(freeze(m), 320)) } }
}
export function face(buf, p, color, layer, scale = 2.4, origin = p[0], along = null) {
  let nx = 0, ny = 0, nz = 0
  for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]) }
  const l = Math.hypot(nx, ny, nz); if (l < 1e-5) return
  let n = [nx / l, ny / l, nz / l], q = p; if (n[1] < 0) (n = n.map((v) => -v)), (q = p.slice().reverse())
  let ux = 1, uz = 0; if (along) [ux, uz] = along; else { const h = Math.hypot(n[0], n[2]); if (h > 0.02) (ux = -n[2] / h), (uz = n[0] / h) }
  const vx = n[1] * uz, vy = n[2] * ux - n[0] * uz, vz = -n[1] * ux
  const id = q.map((v) => { const dx = v[0] - origin[0], dy = v[1] - origin[1], dz = v[2] - origin[2]; return buf.vert({ position: v, normal: n, color, cell: [(dx * ux + dz * uz) / scale, Math.abs(dx * vx + dy * vy + dz * vz) / scale, layer] }) })
  if (q.length < 5) for (let i = 2; i < id.length; i++) buf.tri(id[0], id[i - 1], id[i])
  else { const flat = q.map((v) => new T.Vector2(v[0] * ux + v[2] * uz, v[0] * vx + v[1] * vy + v[2] * vz)); for (const [a, b, c] of T.ShapeUtils.triangulateShape(flat, [])) buf.tri(id[a], id[b], id[c]) }
}

// Сборка BufferGeometry из готовых типизированных массивов воркера без лишнего копирования
function packedGeo(d) {
  if (!d) return null
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(d.pos, 3))
  g.setAttribute('normal', new T.BufferAttribute(d.nor, 4, true))
  g.setAttribute('color', new T.BufferAttribute(d.clr, 4, true))
  g.setAttribute('cell', new T.BufferAttribute(d.cell, d.cs))
  g.setIndex(new T.BufferAttribute(d.index, 1))
  if (d.core) g.userData.core = d.core
  g.computeBoundingSphere()
  return g
}

// Контуры соседних домов местами заходят друг на друга: бак одного дома не должен стоять в надстройке другого
export function apart(tankMats, nTank, boxMats, nBox) {
  const C = 20, g = new Map(), key = (x, z) => Math.floor(x / C) * 4096 + Math.floor(z / C); for (let i = 0; i < nBox; i++) { const o = i * 16, k = key(boxMats[o + 12], boxMats[o + 14]); (g.get(k) || g.set(k, []).get(k)).push(o) }
  let n = 0; for (let i = 0; i < nTank; i++) { const q = i * 16, x = tankMats[q + 12], y = tankMats[q + 13], z = tankMats[q + 14]; let bad = false; for (let a = -1; a < 2 && !bad; a++) for (let b = -1; b < 2 && !bad; b++) for (const o of g.get(key(x + a * C, z + b * C)) || []) { const w = Math.hypot(boxMats[o], boxMats[o + 2]), d = Math.hypot(boxMats[o + 8], boxMats[o + 10]), dx = x - boxMats[o + 12], dz = z - boxMats[o + 14], u = Math.max(0, Math.abs(dx * boxMats[o] + dz * boxMats[o + 2]) / w - w / 2), v = Math.max(0, Math.abs(dx * boxMats[o + 8] + dz * boxMats[o + 10]) / d - d / 2); if (u * u + v * v < 0.49 && y < boxMats[o + 13] + 2.6 && boxMats[o + 13] < y + 2.5) { bad = true; break } } if (!bad) { tankMats.copyWithin(n * 16, q, q + 16); n++ } }
  return n
}
export function mountBuildings(scene, workerResults, wallM, roofM) {
  let nTank = 0, nBox = 0
  for (const r of workerResults) { nTank += r.tankM.length >> 4; nBox += r.boxC.length }
  const tankMats = new Float32Array(nTank * 16), boxMats = new Float32Array(nBox * 16), boxCols = new Uint32Array(nBox)
  let ti = 0, bi = 0
  for (const r of workerResults) {
    tankMats.set(r.tankM, ti * 16); ti += r.tankM.length >> 4
    boxMats.set(r.boxM, bi * 16); boxCols.set(r.boxC, bi); bi += r.boxC.length
    for (const ch of r.chunks) {
      for (const [k, kf, mt] of [['wall', 'wallFar', wallM], ['roof', 'roofFar', roofM]]) {
        const gNear = packedGeo(ch[k]), gFar = packedGeo(ch[kf])
        if (!gNear) continue
        const mNear = new T.Mesh(gNear, mt)
        mNear.castShadow = mNear.receiveShadow = true; mNear.matrixAutoUpdate = false; mNear.name = k
        scene.add(thin(freeze(mNear), 300))
        if (gFar) {
          const mFar = new T.Mesh(gFar, mt)
          mFar.castShadow = mFar.receiveShadow = true; mFar.matrixAutoUpdate = false; mFar.visible = false; mFar.name = k
          scene.add(freeze(mFar))
          swapLod(mNear, mFar, 400)
        }
      }
    }
  }
  nTank = apart(tankMats, nTank, boxMats, nBox)
  const steel = new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.75, roughness: 0.35 })
  const tankNear = merge([{ geo: new T.CylinderGeometry(0.55, 0.55, 1.5, 10), y: 1.45, c: 0xc8ccd0 }, { geo: new T.ConeGeometry(0.56, 0.25, 10), y: 2.32, c: 0xb8bcc0 }, brick(0, 0.35, 0, 0.9, 0.7, 0.9, 0x6b7078)])
  const tankFar = merge([{ geo: new T.CylinderGeometry(0.55, 0.55, 1.5, 6), y: 1.45, c: 0xc8ccd0 }, brick(0, 0.35, 0, 0.9, 0.7, 0.9, 0x6b7078)])
  lod(scene, 'tank', steel, { mats: tankMats.subarray(0, nTank * 16) }, [[140, tankNear], [420, tankFar]], { shadow: 1 })
  lod(scene, 'hut', new T.MeshStandardMaterial({ roughness: 0.95 }), { mats: boxMats, colors: boxCols }, [[2200, new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)]], { shadow: 1 })
}

// Оставляем совместимый экспорт buildings на случай прямого вызова
export async function buildings(scene, list, wallM, roofM, tick, chunks) { void [scene, list, wallM, roofM, tick, chunks] }

// ── Земля: готовая маска web/gmask.png 6144x4096 без 2D-холста в браузере ──
const tint = `vec3 sat(vec2 p){return texture2D(gsat,(p-gbox.xy)/(gbox.zw-gbox.xy)).rgb;}`
export function ground(scene, city, tex) {
  const [x0, z0, x1, z1] = city.box, W = x1 - x0, H = z1 - z0
  const mask = tex.gmask
  const m = patch(new T.MeshStandardMaterial({ roughness: 0.96 }), 'ground', {
    uniforms: { gsat: { value: tex.sat }, gmask: { value: mask }, ggrass: { value: tex.grass }, gdirt: { value: tex.ground }, gpave: { value: tex.paving }, gbox: { value: new T.Vector4(x0, z0, x1, z1) } },
    vert: 'varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vW=position;' },
    frag: 'uniform sampler2D gsat,gmask,ggrass,gdirt,gpave;uniform vec4 gbox;varying vec3 vW;\n' + NOISE + PUDDLE + tint,
    fragment: { roughnessmap_fragment: `#include <roughnessmap_fragment>
 float pd=wet<.01?0.:pud(vW.xz)*smoothstep(.55,1.,wet)*(1.-smoothstep(.15,.5,green));roughnessFactor=mix(roughnessFactor,.62,wet);roughnessFactor=mix(roughnessFactor,.05,pd);diffuseColor.rgb*=1.-.42*wet-.22*pd;`, normal_fragment_maps: `#include <normal_fragment_maps>
 if(wet>.3){float dn=distance(cameraPosition,vW);if(dn<45.){vec2 dr=drops(vW.xz,time)*rain*(.05+.16*pd)*(1.-dn/45.);normal=normalize(normal+(viewMatrix*vec4(dr.x,0.,dr.y,0.)).xyz);}}`, color_fragment: `vec2 p=vW.xz,uv=(p-gbox.xy)/(gbox.zw-gbox.xy);vec3 k=texture2D(gmask,uv).rgb;if(k.r>.5)discard;
 vec3 s=sat(p+vec2(ns(p*.05),ns(p*.05+7.))*14.-7.);float green=smoothstep(.02,.45,(s.g-.5*(s.r+s.b))/(.333*(s.r+s.g+s.b)+.004));green=max(green*.95,k.g);green*=.75+.25*smoothstep(.2,.6,ns(p*.11));
 float dist=distance(cameraPosition,vW),wash=smoothstep(30.,150.,dist);
 // Один и тот же рисунок в двух поворотах и масштабах, смешанный пятнами: ковра из одинаковых клеток не видно, а вдали остаётся ровный цвет
 vec2 pr=mat2(.79,-.61,.61,.79)*p;float mixn=smoothstep(.3,.7,ns(p*.17+9.));
 vec3 ga=mix(texture2D(ggrass,p/3.1).rgb,texture2D(ggrass,pr/4.7).rgb,mixn),da=mix(texture2D(gdirt,p/4.3).rgb,texture2D(gdirt,pr/6.1).rgb,mixn);
 vec3 gr=mix(ga,textureLod(ggrass,p/3.1,9.).rgb,wash*.85),di=mix(da,textureLod(gdirt,p/4.3,9.).rgb,wash*.85),pv=mix(texture2D(gpave,p/3.).rgb,textureLod(gpave,p/3.,9.).rgb,smoothstep(80.,300.,dist)*.7);
 vec3 far=s*1.35+.015;float d=smoothstep(120.,900.,dist);
 vec3 g=gr*mix(vec3(.62,.72,.4),vec3(.9,.86,.5),ns(p*.02))*.95,el=vec3(dot(di,vec3(.333))),e=el*mix(vec3(1.12,.94,.68),vec3(1.34,1.12,.82),ns(p*.045+3.));
 // Светлая серая земля на снимке — бетон и щебень; рисунок грунта сам по себе желтит, поэтому цвет задаём отдельно
 float hardk=smoothstep(.07,.2,(s.r+s.g+s.b)/3.)*(1.-smoothstep(.05,.13,s.r-s.b));e=mix(e,el*vec3(1.16,1.11,1.03),hardk*.85);
 // Проплешины в траве и трава на голой земле: кромка рваная
 green=clamp(green+(ns(p*.31)-.5)*.35*(1.-abs(green*2.-1.))+(ns(p*1.3)-.5)*.25*(1.-abs(green*2.-1.)),0.,1.);

 // Трава сухого сезона: не изумруд, а оливковая, местами выгоревшая
 g=mix(g,vec3(dot(g,vec3(.3,.6,.1)))*vec3(1.02,1.,.7),.24);g=mix(g,vec3(dot(g,vec3(.3,.6,.1)))*vec3(1.3,1.12,.72),smoothstep(.45,.8,ns(p*.028+21.))*.6);
 e=mix(e,pv*vec3(1.05,.98,.88),k.b*.85);vec3 near=mix(e,g,green);near*=.72+.5*ns(p*.35)*.5+.14;
 diffuseColor.rgb=mix(near,mix(near,far,.55),d);` },
  })
  const g = new T.PlaneGeometry(W, H, 16, 16).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), mesh = new T.Mesh(g, m); mesh.receiveShadow = true; mesh.renderOrder = -9; mesh.matrixAutoUpdate = false; scene.add(freeze(mesh))
  return mask
}
// ── Вода: общий шейдер для рек/рва и бассейнов (uPool) ──
// Шум волн. Видеокарта считает (i+1)*k и i*k+k с разным округлением, и на больших координатах у общего ns() соседние клетки не сходятся: по отражению шли прямые полосы. mod() возвращает числа к малым
const WAVE = 'float hw(vec2 p){return hs(mod(p,289.));}float nw(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hw(i),hw(i+vec2(1,0)),f.x),mix(hw(i+vec2(0,1)),hw(i+1.),f.x),f.y);}\n'
export function water(scene, city, tex) {
  const surf = new Buf({ position: 3, normal: 3 }), pool = new Buf({ position: 3, normal: 3 }), wall = new Buf({ position: 3, normal: 3, uv: 2 }), curb = new Buf({ position: 3, normal: 3, uv: 2 })
  for (const w of city.water) {
    const rings = w.slice(1).map(pairs), blue = w[0] === 1, sf = blue ? pool : surf, y = blue ? 0.06 : w[0] === 3 ? -3.2 : -1.25, all = rings.flat()
    const tri = T.ShapeUtils.triangulateShape(rings[0].map((p) => new T.Vector2(...p)), rings.slice(1).map((r) => r.map((p) => new T.Vector2(...p)))), id = all.map(([x, z]) => sf.vert({ position: [x, y, z], normal: [0, 1, 0] }))
    for (const [a, b, c] of tri) sf.tri(id[a], id[c], id[b])
    rings.forEach((r, ri) => { const s = area(r) > 0 ? 1 : -1, dir = ri ? -s : s; let u = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-3, n = [((b[1] - a[1]) / l) * dir, 0, (-(b[0] - a[0]) / l) * dir]
      if (!blue) { const q = [[a, 0.02, u], [b, 0.02, u + l], [b, y - 0.7, u + l], [a, y - 0.7, u]].map(([p, yy, uu]) => wall.vert({ position: [p[0], yy, p[1]], normal: [-n[0], 0, -n[2]], uv: [uu / 2.2, yy / 2.2] })); quad(wall, q, [[a[0], 0.02, a[1]], [b[0], 0.02, b[1]], [b[0], y - 0.7, b[1]]], [-n[0], 0, -n[2]]) }
      if (w[0] !== 2 && w[0] !== 1) { u += l; continue }
      const o = w[0] === 2 ? 0.7 : 0.6, h = w[0] === 2 ? 0.28 : 0.14, A = [a[0] + n[0] * o, a[1] + n[2] * o], B = [b[0] + n[0] * o, b[1] + n[2] * o]
      for (const [ps, nn] of [[[[a, h], [b, h], [B, h], [A, h]], [0, 1, 0]], [[[A, 0], [B, 0], [B, h], [A, h]], n], [[[a, -0.1], [b, -0.1], [b, h], [a, h]], n.map((v) => -v)]]) { const t = ps.map(([p, yy], k) => curb.vert({ position: [p[0], yy, p[1]], normal: nn, uv: [(u + (k === 1 || k === 2 ? l : 0)) / 2, k > 1 ? 0.35 : 0] })); quad(curb, t, ps.map(([p, yy]) => [p[0], yy, p[1]]), nn) }
      u += l } })
  }
  const wet = (isPool, color, metalness, envMapIntensity) => patch(new T.MeshStandardMaterial({ color, roughness: 0.06, metalness, envMapIntensity }), 'water', {
    uniforms: { uPool: { value: isPool ? 1 : 0 }, ...(isPool ? { mir: { value: null }, mvp: { value: new T.Matrix4() }, mirOn: { value: 0 }, mirY: { value: 0 } } : M) }, // у бассейна отражения нет: он виден в самом отражении
    vert: 'varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vW=position;' }, frag: 'uniform float uPool,mirOn,mirY;uniform sampler2D mir;uniform mat4 mvp;varying vec3 vW;vec3 wv;\n' + NOISE + PUDDLE + WAVE,
    fragment: { roughnessmap_fragment: '#include <roughnessmap_fragment>', normal_fragment_maps: `{vec2 p=vW.xz;float d=distance(cameraPosition,vW),k=.075/(1.+d*.006);vec2 e=vec2(.12,0.);
#define WV(q) (nw((q)*1.3+time*vec2(.5,.3))+.6*nw((q)*3.1-time*vec2(.4,.7))+1.4*nw((q)*.22+time*.12))
 vec3 wn=normalize(vec3((WV(p)-WV(p+e.xy))*k/.12,1.,(WV(p)-WV(p+e.yx))*k/.12));if(rain>.02&&d<70.){vec2 dr=drops(p,time)*rain*.28*(1.-d/70.);wn=normalize(wn+vec3(dr.x,0.,dr.y));}wv=wn;normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}`,
      // Отражение: чем острее угол, тем сильнее; рябь сдвигает картинку, вдали слабее
      opaque_fragment: `if(uPool<.5&&mirOn>0.&&abs(vW.y-mirY)<.3){vec4 q=mvp*vec4(vW,1.);float d=distance(cameraPosition,vW),nv=max(dot(normalize(cameraPosition-vW),wv),0.);vec2 uv=q.xy/q.w*.5+.5+wv.xz*vec2(.35,.9)/(1.+d*.03);
 vec3 rc=min(texture2D(mir,clamp(uv,.002,.998)).rgb,vec3(6.));float F=.08+.8*pow(max(1.-nv,0.),2.6);outgoingLight=mix(outgoingLight,totalDiffuse*(1.-F)+reflectedLight.directSpecular+rc*F,mirOn*(1.-smoothstep(280.,410.,d)));}
#include <opaque_fragment>`,
      color_fragment: `if(uPool<.5){diffuseColor.rgb*=.8+.5*ns(vW.xz*.05);}else{vec2 q=vW.xz;float c=1.-abs(ns(q*1.5+time*vec2(.22,.16))-ns(q*1.7-time*vec2(.18,.24)))*3.;vec2 g=abs(fract(q*2.)-.5);diffuseColor.rgb*=.82+.3*pow(max(c,0.),4.)-.07*smoothstep(.45,.49,max(g.x,g.y))*(1.-smoothstep(10.,40.,distance(cameraPosition,vW)));}` },
  }), mw = wet(false, 0x1d3a34, 0.15, 1.3), mp = wet(true, 0x35b9cc, 0, 0.7)
  const add = (b, m, o) => { const g = b.geometry(); if (!g) return; const s = new T.Mesh(g, m); s.receiveShadow = true; s.renderOrder = o; s.matrixAutoUpdate = false; scene.add(freeze(s)); return s }
  const lake = add(surf, mw, -11); if (lake) lake.name = 'lake'; add(pool, mp, 0); add(wall, new T.MeshStandardMaterial({ map: tex.brick, color: 0xc0a898, side: T.DoubleSide, roughness: 1 }), -10); add(curb, new T.MeshStandardMaterial({ map: tex.concrete, color: 0xe8e0d2, side: T.DoubleSide, roughness: 1 }), 0)
}
// ── Дороги: монтирование готовых чанков из воркера ──
export const big = (k) => k <= 3
export function mountRoads(scene, res, tex) {
  const paved = (key, map, tint, off) => patch(new T.MeshStandardMaterial({ roughness: 0.93, polygonOffset: true, polygonOffsetFactor: off, polygonOffsetUnits: off * 6 }), key, {
    uniforms: { rmap: { value: map } }, vert: 'attribute vec4 road;attribute vec3 kind;varying vec4 vR;varying vec3 vK;varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vR=road;vK=kind;vW=position;' }, frag: 'uniform sampler2D rmap;varying vec4 vR;varying vec3 vK;varying vec3 vW;\n' + RELIEF + NOISE + PUDDLE,
    fragment: { roughnessmap_fragment: `#include <roughnessmap_fragment>
 float pd=wet<.01?0.:smoothstep(-4.6,-3.,vW.y)*pud(vW.xz)*smoothstep(.35,1.,wet);roughnessFactor=mix(roughnessFactor,.4,wet);roughnessFactor=mix(roughnessFactor,.05,pd);diffuseColor.rgb*=1.-.42*wet-.22*pd;`, normal_fragment_maps: `#include <normal_fragment_maps>
 {float ds=distance(cameraPosition,vW),k=look*(1.-smoothstep(50.,120.,ds))*(1.-pd);vec2 q=vec2(vW.x,-vW.z)/${key === 'asph' ? '5.' : '2.6'},dx=dFdx(q),dy=dFdy(q);if(k>.01){vec3 s=slope(q,${key === 'asph' ? '0.' : '1.'},dx,dy);normal=normalize(normal+(viewMatrix*vec4(s.x,0.,s.y,0.)).xyz*k);}}
 if(wet>.3){float dn=distance(cameraPosition,vW);if(dn<45.){vec2 dr=drops(vW.xz,time)*rain*(.05+.16*pd)*(1.-dn/45.);normal=normalize(normal+(viewMatrix*vec4(dr.x,0.,dr.y,0.)).xyz);}}`, color_fragment: `vec2 p=vW.xz;float far=smoothstep(60.,500.,distance(cameraPosition,vW));vec3 t=texture2D(rmap,p/${key === 'asph' ? '5.' : '2.6'}).rgb;t=mix(t,vec3(dot(t,vec3(.33))),.5);
 float wear=ns(p*.6)*.5+ns(p*.09)*.5;diffuseColor.rgb=${tint};
 ${key === 'asph' ? `float hw=vR.w,u=vR.x,v=vR.y,e=vR.z-v,aa=fwidth(u)*.8+.002;float ln=0.;vec3 lc=vec3(.78);
 if(hw<50.&&vK.x>.5){float eb=floor(vK.y/16.+.001),nk=vK.y-eb*16.,sa=floor(vK.z+.5),ma=floor(sa/128.),mb=floor(eb/128.),ea=(sa-ma*128.)*.5,ez=(eb-mb*128.)*.5;
  // ea, ez — края перекрёстков с двух концов; за ними переход, стоп-линия и дальше обычная разметка
  float la=ea+(ma>2.5?1.5:ma>.5?5.5:0.),lb=ez+(mb>2.5?1.5:mb>.5?5.5:0.),on=(sa<.5?1.:smoothstep(la,la+.4,v))*(eb<.5?1.:smoothstep(lb,lb+.4,e));
  #define LN(c,w) (1.-smoothstep(w,w+aa*1.5,abs(u-(c))))
  // cu — разделительная сдвинута, если полос в стороны не поровну
  float dash=step(fract(v/9.),.36),nl=floor(nk+.01),lw=2.*hw/nl,lane=(1.-smoothstep(.06,.06+aa*1.5,abs(mod(u+hw+lw*.5,lw)-lw*.5)))*step(abs(u),hw-lw*.5);
  float cu=vK.x<1.5?floor((vK.x-1.)*10.+.5)*lw*.5:0.;
  if(vK.x<1.5&&nl>1.5){float dbl=max(LN(cu-.13,.05),LN(cu+.13,.05));ln=max(ln,dbl*on);lc=vec3(.86,.6,.12);if(nl>2.5){float q=lane*step(lw*.75,abs(u-cu))*dash*on;if(q>ln){ln=q;lc=vec3(.78);}}}
  else if(nl>1.5)ln=max(ln,lane*dash*on);
  float ds=ma>.5?v-ea:-1.,de=mb>.5?e-ez:-1.;
  if(max(ds,de)>0.){float zb=max(step(ma,2.5)*step(1.,ds)*step(ds,4.),step(mb,2.5)*step(1.,de)*step(de,4.))*step(.5,fract(u/1.1))*step(abs(u),hw-.4);
   // Стоп-линия — только для тех, кто въезжает: движение левостороннее
   float two=step(vK.x,1.5),at=ma>2.5?1.:5.,bt=mb>2.5?1.:5.,st=max((1.-step(1.5,ma)*step(ma,2.5))*step(at,ds)*step(ds,at+.45)*max(1.-two,step(u,cu-.2)),(1.-step(1.5,mb)*step(mb,2.5))*step(bt,de)*step(de,bt+.45)*max(1.-two,step(cu+.2,u)))*step(abs(u),hw-.3);if(max(zb,st)>ln){ln=max(zb,st);lc=vec3(.8);}}
  float ks=smoothstep(hw-.45,hw-.4,abs(u))*on*(1.-far*far);if(abs(fract(nk)-.5)<.25&&ks>ln){ln=ks*.85;lc=mix(vec3(.75),vec3(.55,.09,.07),step(.5,fract(v/2.)));}
 }
 diffuseColor.rgb=mix(diffuseColor.rgb,lc*(.75+.3*wear),ln*(.55+.35*wear)*(1.-far*.4));` : ''}` },
  })
  const pv = paved('walk', tex.paving, 't*(vK.x>.5?vec3(.92,.86,.78):vec3(.7,.66,.6))*(.75+.4*wear)', -1)
  const as = paved('asph', tex.asphalt, 't*(vR.w>4.?.62:.85)*(.7+.5*wear)', -5)
  const add = (list, m, o, name) => {
    for (const d of list) {
      const g = new T.BufferGeometry()
      const nor = new Int8Array(d.n * 4); for (let i = 1; i < nor.length; i += 4) nor[i] = 127
      g.setAttribute('position', new T.BufferAttribute(d.pos, 3))
      g.setAttribute('normal', new T.BufferAttribute(nor, 4, true))
      g.setAttribute('road', new T.BufferAttribute(d.road, 4))
      g.setAttribute('kind', new T.BufferAttribute(d.kind, 3))
      g.setIndex(new T.BufferAttribute(d.index, 1))
      if (d.core) g.userData.core = d.core
      g.computeBoundingSphere()
      const s = new T.Mesh(g, m); s.name = name; s.receiveShadow = true; s.renderOrder = o; s.matrixAutoUpdate = false
      scene.add(thin(freeze(s), 500))
    }
  }
  add(res.walk, pv, -8, 'walk'); add(res.asph, as, -5, 'asph')
  return { arms: new Map(res.arms), cross: { stop: new Map(res.cross.stop), poles: res.cross.poles } }
}
