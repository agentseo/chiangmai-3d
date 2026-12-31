import * as T from 'three'
import { patch, NOISE, lod, writeMat4, dice, U } from './util.js'
// ── Небо: солнце там, где оно бывает в Чиангмае в этот час в конце декабря ──
export function sunAt(hour, decl = -23.2) {
  const f = (18.79 * Math.PI) / 180, d = (decl * Math.PI) / 180, H = ((hour - 0.44 - 12) * 15 * Math.PI) / 180
  const e = -Math.cos(d) * Math.sin(H), n = Math.cos(f) * Math.sin(d) - Math.sin(f) * Math.cos(d) * Math.cos(H), u = Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H)
  return new T.Vector3(e, u, -n).normalize()
}
export function sky(renderer, scene, hdr, hu = 0.609619) {
  hdr.wrapS = T.RepeatWrapping; hdr.wrapT = T.ClampToEdgeWrapping; hdr.minFilter = hdr.magFilter = T.LinearFilter
  const u = { hdr: { value: hdr }, sun: { value: new T.Vector3() }, hu: { value: hu }, time: U.time, zen: { value: new T.Color() }, hor: { value: new T.Color() }, wh: { value: 0 }, nt: { value: 0 }, disc: { value: 1 }, env: { value: 0 }, ov: { value: 0 }, gray: { value: new T.Color() }, mist: { value: new T.Vector2(0, 1) }, fcol: { value: new T.Color() }, fl: { value: 0 } }
  const dome = new T.Mesh(new T.SphereGeometry(1, 36, 20), new T.ShaderMaterial({
    uniforms: u, side: T.BackSide, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}',
    fragmentShader: `uniform sampler2D hdr;uniform vec3 sun,zen,hor,gray,fcol;uniform vec2 mist;uniform float hu,wh,nt,disc,time,env,ov,fl;varying vec3 d;${NOISE}
 float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.07+3.1;a*=.5;}return s;}
 void main(){vec3 n=normalize(d);float y=max(n.y,0.);float s=max(dot(n,sun),0.);
 vec3 c=mix(hor,zen,pow(y,.42));c+=vec3(1.,.72,.42)*(pow(s,8.)*.10+pow(s,90.)*.35)*(1.-nt);
 float cl=smoothstep(.5,.78,fb(n.xz/(n.y+.16)*1.25+time*.0015))*smoothstep(.02,.2,n.y);c=mix(c,mix(hor*1.1,vec3(1.)*(1.-nt)+vec3(.02,.025,.04),.7),cl*.62*(1.-wh)*(1.-nt*.6));
 float az=atan(n.z,n.x)-atan(sun.z,sun.x);float vy=.5+asin(clamp(n.y,-.02,1.))/3.14159265;
 vec2 uv=vec2(hu+az/6.2831853,clamp(1.-(1.-vy)*(1024./532.),.002,.998));
 vec3 h=min(textureLod(hdr,uv,0.).rgb*6.,vec3(mix(2.6,6.,env)));c=mix(c,h*.62*mix(vec3(1.1,.93,.8),vec3(1.1,.98,.78),env),wh);
 if(nt>.01&&n.y>0.){vec2 g=vec2(atan(n.z,n.x)*70.,n.y*95.),i=floor(g);float r=hs(i);vec2 f=fract(g)-.5-(vec2(hs(i+3.),hs(i+7.))-.5)*.7;c+=nt*vec3(.9,.95,1.)*step(.965,r)*(1.-smoothstep(.0,.09,length(f)))*(.4+3.*fract(r*77.))*smoothstep(.02,.35,n.y)*(1.-cl);}
 c+=disc*(1.-wh)*(1.-ov)*(1.-mist.x*.92)*vec3(1.,.9,.7)*smoothstep(.99955,.9998,s)*18.*(1.-nt);
 if(ov>.01){vec2 q=n.xz/(n.y+.22);float a=fb(q*.9+time*.006),b=fb(q*2.3-time*.009+a*1.5);vec3 g=gray*(.62+.62*a*.8+.35*b)*(1.+.25*(1.-y))+fl*vec3(.5,.55,.75)*(.35+b);c=mix(c,g,ov*smoothstep(-.02,.04,ov*1.02-(1.-smoothstep(.25,.6,a+ov*.6))*(1.-ov)));}
 c=mix(c,fcol,mist.x*exp(-y*mist.y));
 gl_FragColor=vec4(c,1.);}` }))
  dome.frustumCulled = false; dome.renderOrder = -100; scene.add(dome)
  const sun = new T.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.35; Object.assign(sun.shadow.camera, { near: 10, far: 2600 }); scene.add(sun, sun.target)
  // Свет, отскочивший от освещённой земли на стены и под навесы
  const back = new T.HemisphereLight(0x000000, 0xffffff, 0); scene.add(back)
  scene.fog = new T.FogExp2(0xffffff, 0.0001)
  const pm = new T.PMREMGenerator(renderer), es = new T.Scene(); let rt = null, sm = T.MathUtils.smoothstep
  const C = (a) => new T.Color(...a), mix = (stops, x) => { let i = 0; while (i < stops.length - 2 && x > stops[i + 1][0]) i++; const [a, p] = stops[i], [b, q] = stops[i + 1]; return C(p).lerp(C(q), T.MathUtils.clamp((x - a) / (b - a), 0, 1)) }
  const state = { night: 0, day: 1, dir: new T.Vector3(), w: { cloud: 0, dark: 0, fog: 0.0001, smoke: 0 } }; let amb = 1
  state.set = (hour) => {
    { const h = (hour + 12) % 24; U.late.value = state.party ? 0 : sm(h, 10, 12) * (1 - sm(h, 16, 17.5)) }
    const s = sunAt(hour), y = s.y, nt = 1 - sm(y, -0.16, 0.035), w = state.w; state.night = nt; U.night.value = Math.max(1 - sm(y, -0.09, 0.075), sm(w.dark, 0.25, 0.8) * 0.4)
    u.sun.value.copy(s); u.nt.value = nt; u.wh.value = sm(y, -0.13, -0.01) * (1 - sm(y, 0.2, 0.42)) * (1 - w.cloud * 0.9) * (1 - w.smoke * 0.75)
    u.zen.value.copy(mix([[-0.25, [0.004, 0.007, 0.02]], [-0.08, [0.03, 0.05, 0.14]], [0.05, [0.12, 0.22, 0.45]], [0.4, [0.1, 0.27, 0.62]]], y)); u.hor.value.copy(mix([[-0.25, [0.03, 0.024, 0.03]], [-0.08, [0.2, 0.11, 0.1]], [0.05, [0.95, 0.55, 0.32]], [0.4, [0.62, 0.74, 0.86]]], y))
    const day = sm(y, -0.03, 0.2)
    if (y > -0.05) { state.dir.copy(s); state.dir.y = Math.max(0.075, s.y); state.dir.normalize(); sun.color.copy(mix([[-0.05, [1, 0.35, 0.14]], [0.08, [1, 0.56, 0.28]], [0.3, [1, 0.84, 0.64]], [0.7, [1, 0.95, 0.86]]], y)); sun.intensity = 0.0 + 4.2 * sm(y, -0.045, 0.16) + 0.02 } else { state.dir.set(-0.45, 0.75, 0.4).normalize(); sun.color.set(0x8fa8e0); sun.intensity = 0.3 * sm(-y, 0.05, 0.16) }
    const lum = 0.035 + 0.62 * sm(y, -0.12, 0.3); state.day = sm(y, -0.12, 0.3); u.ov.value = w.cloud; u.gray.value.setRGB(0.95, 1, 1.06).multiplyScalar(lum * (1 - w.dark * 0.78)); sun.intensity *= (1 - 0.94 * Math.min(1, w.cloud)) * (1 - 0.5 * w.smoke); sun.color.lerp(C([1, 0.62, 0.34]), w.smoke * 0.6)
    scene.fog.color.copy(u.hor.value).multiplyScalar(0.55 + 0.35 * day).lerp(C([0.5, 0.33, 0.26]), u.wh.value * 0.35).lerp(u.gray.value, Math.min(1, w.cloud)).lerp(C([0.60, 0.47, 0.32]).multiplyScalar(0.06 + 0.94 * state.day), w.smoke * 0.85); scene.fog.density = w.fog; u.fcol.value.copy(scene.fog.color); u.mist.value.set(Math.max(sm(w.fog, 0.0002, 0.004), w.smoke * 0.93), w.smoke > 0.3 ? 1.6 : T.MathUtils.lerp(9, 0.55, sm(w.fog, 0.0005, 0.006)))
    es.add(dome); u.disc.value = 0; u.env.value = 1; const old = rt; rt = pm.fromScene(es, 0, 0.1, 200, { size: 128 }); u.disc.value = 1; u.env.value = 0; scene.add(dome); old?.dispose(); scene.environment = rt.texture; back.groundColor.copy(sun.color).multiply(C([1, 0.92, 0.8])); back.intensity = state.look ? sun.intensity * (0.06 + 0.24 * Math.max(0, y)) : 0; amb = scene.environmentIntensity = (state.look ? 0.92 : 1) * (0.62 + 0.4 * nt) * (1 + 0.45 * w.cloud * (1 - w.dark))
    state.expo = (1 - 0.14 * w.dark) * T.MathUtils.lerp(0.84 - 0.22 * u.wh.value, 1.25, U.night.value); state.dusk = u.wh.value; state.y = y
  }
  let lit = 0; state.flash = (f) => { if (f === lit) return; lit = f; u.fl.value = f * 1.1; scene.environmentIntensity = amb * (1 + f * 1.5) }
  state.follow = (c, r) => { const k = Math.max(110, Math.min(900, r)), q = (2 * k) / 4096, sc = sun.shadow.camera; sc.left = sc.bottom = -k; sc.right = sc.top = k; sc.updateProjectionMatrix(); const x = Math.round(c.x / (q * 24)) * q * 24, z = Math.round(c.z / (q * 24)) * q * 24; sun.target.position.set(x, 0, z); sun.position.copy(state.dir).multiplyScalar(1300).add(sun.target.position) }
  return state
}
// ── Дойсутхеп и хребет: пропускаем невидимые клетки под плоским городом ──
export function mountains(scene, city) {
  const [nx, nz, x0, z0, x1, z1, h] = city.dem, [bx0, bz0, bx1, bz1] = city.box
  const n1 = nx + 1, pos = new Float32Array(n1 * (nz + 1) * 3), insideCity = new Uint8Array(n1 * (nz + 1))
  const out = (x, z) => Math.hypot(Math.max(bx0 - x, 0, x - bx1), Math.max(bz0 - z, 0, z - bz1))
  let p = 0
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = x0 + ((x1 - x0) * i) / nx, z = z0 + ((z1 - z0) * j) / nz, d = out(x, z), k = j * n1 + i
    insideCity[k] = d <= 0 ? 1 : 0
    pos[p++] = x; pos[p++] = d <= 0 ? -14 : Math.max(-1, h[k] * Math.min(1, d / 1100)) - 1.2; pos[p++] = z
  }
  const idx = []
  // Адаптивная сетка: на плоской долине (перепад <= 4 м) объединяем блоки 3x3 в один квад, на горах полная детальность
  const STEP = 3
  for (let j = 0; j < nz; j += STEP) for (let i = 0; i < nx; i += STEP) {
    const je = Math.min(nz, j + STEP), ie = Math.min(nx, i + STEP)
    let allIn = true, lo = 1e9, hi = -1e9
    for (let y = j; y <= je; y++) for (let x = i; x <= ie; x++) {
      const k = y * n1 + x
      if (!insideCity[k]) allIn = false
      const py = pos[k * 3 + 1]
      if (py < lo) lo = py; if (py > hi) hi = py
    }
    if (allIn) continue
    if (ie - i === STEP && je - j === STEP && hi - lo < 4) {
      const a = j * n1 + i, b = j * n1 + ie, c = je * n1 + i, d = je * n1 + ie
      idx.push(a, c, b, b, c, d)
    } else {
      for (let y = j; y < je; y++) for (let x = i; x < ie; x++) {
        const a = y * n1 + x, b = a + 1, c = a + n1, d = c + 1
        if (insideCity[a] && insideCity[b] && insideCity[c] && insideCity[d]) continue
        idx.push(a, c, b, b, c, d)
      }
    }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals()
  const m = patch(new T.MeshStandardMaterial({ roughness: 1 }), 'hills', { vert: 'varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vW=position;' }, frag: 'varying vec3 vW;\n' + NOISE, fragment: { color_fragment: `float f=smoothstep(12.,70.,vW.y),n=ns(vW.xz*.02)*.5+ns(vW.xz*.09)*.5;vec3 fo=mix(vec3(.03,.065,.022),vec3(.075,.105,.035),n),ci=mix(vec3(.2,.17,.13),vec3(.09,.12,.05),step(.5,ns(vW.xz*.012)*.6+n*.4));diffuseColor.rgb=mix(ci,fo,f);`, emissivemap_fragment: '{vec2 q=vW.xz/38.;float r=hs(floor(q));totalEmissiveRadiance+=night*(1.-smoothstep(12.,60.,vW.y))*step(.72,r)*(1.-smoothstep(.04,.2,length(fract(q)-.5)))*vec3(1.,.66,.34)*1.6;}' } })
  const s = new T.Mesh(g, m); s.name = 'hills'; s.renderOrder = -12; s.matrixAutoUpdate = false; scene.add(s)
  const X = (98.92167 - 98.987) * 111320 * Math.cos(0.32792), Z = -(18.80492 - 18.7883) * 110650, i = Math.round(((X - x0) / (x1 - x0)) * nx), j = Math.round(((Z - z0) / (z1 - z0)) * nz), y = h[j * n1 + i]
  const cone = new T.Mesh(new T.ConeGeometry(12, 34, 8), new T.MeshStandardMaterial({ color: 0xe0a83c, emissive: 0xffb040, emissiveIntensity: 1.2, metalness: 0.4, roughness: 0.4 })); cone.position.set(X, y + 14, Z); cone.updateMatrix(); cone.matrixAutoUpdate = false; scene.add(cone)
  return { doi: cone.position }
}
// ── Деревья: место и рост с карты крон, общий шейдер для деревьев и пальм, плоские буферы без GC ──
function cards(n, w, y0, h, top) {
  const pos = [], nor = [], uv = [], idx = [], pl = []
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI, c = Math.cos(a), s = Math.sin(a), b = pos.length / 3, u0 = (k % 2) * 0.5; for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { pos.push(x * w * c, y0 + y * h, x * w * s); nor.push(x * c * 0.55, 0.55 + y * 0.5, x * s * 0.55); pl.push(-s, 0, c); uv.push(u0 + (x * 0.5 + 0.5) * 0.498 + 0.001, y * 0.998) } idx.push(b, b + 1, b + 2, b, b + 2, b + 3) }
  if (top) for (const [y, r] of top) { const b = pos.length / 3; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(x * w * r, y, z * w * r); nor.push(x * 0.3, 1, z * 0.3); pl.push(0, 1, 0); uv.push((x * 0.4 + 0.5) * 0.5, 0.67 + z * 0.24) } idx.push(b, b + 2, b + 1, b, b + 3, b + 2) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('plane', new T.Float32BufferAttribute(pl, 3)); g.setIndex(idx); return g
}
export function trees(scene, list, tex) {
  const mat = (map) => patch(new T.MeshStandardMaterial({ map, alphaTest: 0.42, color: 0xffffff, side: T.DoubleSide, roughness: 1, alphaToCoverage: true, envMapIntensity: 1.15 }), 'foliage', { vert: 'attribute vec3 plane;varying float vEdge,vShade;\n', frag: 'varying float vEdge,vShade;\n', vertex: { begin_vertex: `#include <begin_vertex>
 {vec3 pn=normalize(mat3(instanceMatrix)*plane);vec3 cw=(instanceMatrix*vec4(0.,.5,0.,1.)).xyz-(isOrthographic?vec3(0.):cameraPosition);vEdge=isOrthographic?1.:abs(dot(pn,normalize(cw)));if(plane.y>.5&&!isOrthographic)vEdge=max(0.,vEdge-.32);vShade=mix(.5,1.12,smoothstep(.35,.95,position.y));}
 {float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;transformed.x+=sin(time*1.1+ph)*.014*position.y;transformed.z+=cos(time*.9+ph)*.01*position.y;}` }, fragment: { dithering_fragment: '#include <dithering_fragment>\n gl_FragColor.a*=1.+.5*look;' /* метка листвы для post.js: плоские картинки в углах не темнеют */, alphatest_fragment: 'diffuseColor.a*=smoothstep(.12,.42,vEdge);diffuseColor.rgb*=vShade;\n#include <alphatest_fragment>', normal_fragment_begin: 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;', emissivemap_fragment: 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.3)*night*.10;', /* без блика: нормали крон условные, и против низкого солнца скользящий блик стоял в листве светлым столбом */ lights_physical_fragment: '#include <lights_physical_fragment>\n material.specularColor=material.specularColorBlended=vec3(0.);material.specularF90=0.;' } })
  const nt = (list.length / 3) | 0, c = new T.Color()
  const tMats = new Float32Array(nt * 16), tCols = new Uint32Array(nt)
  const pMats = new Float32Array(((nt * 0.15) | 0 + 64) * 16), pCols = new Uint32Array(((nt * 0.15) | 0) + 64)
  let ti = 0, pi = 0
  for (let i = 0; i < list.length; i += 3) {
    const x = list[i] / 10, z = list[i + 1] / 10, h = list[i + 2] / 10, r = dice(i + 1), a = r() * 6.28
    if (r() < 0.1 && h > 5) {
      c.setHSL(0.24, 0.1, 0.7 + r() * 0.25)
      writeMat4(pMats, pi * 16, x, 0, z, a, h * 0.95); pCols[pi++] = c.getHex()
      continue
    }
    // Куст: крона шире роста и без ствола — ствол ушёл в землю
    const bush = h < 3.4, w = h * (bush ? 1.5 : h > 13 ? 1.15 : 0.95) * (0.85 + r() * 0.35); c.setHSL(0.18 + r() * 0.1, 0.18 + r() * 0.24, 0.66 + r() * 0.28)
    writeMat4(tMats, ti * 16, x, bush ? -h * 0.42 : -0.05, z, a, w, bush ? h * 1.42 : h, w); tCols[ti++] = c.getHex()
  }
  const tm = mat(tex.tree), pm = mat(tex.palm)
  lod(scene, 'tree', tm, { mats: tMats.subarray(0, ti * 16), colors: tCols.subarray(0, ti) }, [[170, cards(5, 0.5, 0, 1, [[0.55, 0.9], [0.72, 0.8], [0.86, 0.5]])], [700, cards(3, 0.5, 0, 1, [[0.66, 0.8]])], [6500, cards(2, 0.5, 0, 1)]], { shadow: 2, receive: false })
  lod(scene, 'palm', pm, { mats: pMats.subarray(0, pi * 16), colors: pCols.subarray(0, pi) }, [[250, cards(4, 0.5, 0, 1)], [5000, cards(2, 0.5, 0, 1)]], { shadow: 1, receive: false })
  return { trees: ti, palms: pi }
}
