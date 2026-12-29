import * as T from 'three'
import { patch, NOISE, lod, mat4, dice, U } from './util.js'
// ── Небо: солнце там, где оно бывает в Чиангмае в этот час в конце декабря ──
export function sunAt(hour, decl = -23.2) {
  const f = (18.79 * Math.PI) / 180, d = (decl * Math.PI) / 180, H = ((hour - 0.44 - 12) * 15 * Math.PI) / 180
  const e = -Math.cos(d) * Math.sin(H), n = Math.cos(f) * Math.sin(d) - Math.sin(f) * Math.cos(d) * Math.cos(H), u = Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H)
  return new T.Vector3(e, u, -n).normalize()
}
export function sky(renderer, scene, hdr) {
  // Где солнце на снимке неба
  let best = 0, hu = 0; { const { data, width: w, height: h } = hdr.image, f = data instanceof Uint16Array ? T.DataUtils.fromHalfFloat : (v) => v; for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) { const v = f(data[(y * w + x) * 4]); if (v > best) (best = v), (hu = (x + 0.5) / w) } }
  hdr.wrapS = T.RepeatWrapping; hdr.minFilter = hdr.magFilter = T.LinearFilter
  const u = { hdr: { value: hdr }, sun: { value: new T.Vector3() }, hu: { value: hu }, time: U.time, zen: { value: new T.Color() }, hor: { value: new T.Color() }, wh: { value: 0 }, nt: { value: 0 }, disc: { value: 1 }, env: { value: 0 } }
  const dome = new T.Mesh(new T.SphereGeometry(1, 48, 24), new T.ShaderMaterial({
    uniforms: u, side: T.BackSide, depthWrite: false, depthTest: false, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}',
    fragmentShader: `uniform sampler2D hdr;uniform vec3 sun,zen,hor;uniform float hu,wh,nt,disc,time,env;varying vec3 d;${NOISE}
 float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.07+3.1;a*=.5;}return s;}
 void main(){vec3 n=normalize(d);float y=max(n.y,0.);float s=max(dot(n,sun),0.);
 vec3 c=mix(hor,zen,pow(y,.42));c+=vec3(1.,.72,.42)*(pow(s,8.)*.10+pow(s,90.)*.35)*(1.-nt);
 float cl=smoothstep(.5,.78,fb(n.xz/(n.y+.16)*1.25+time*.0015))*smoothstep(.02,.2,n.y);c=mix(c,mix(hor*1.1,vec3(1.)*(1.-nt)+vec3(.02,.025,.04),.7),cl*.62*(1.-wh)*(1.-nt*.6));
 float az=atan(n.z,n.x)-atan(sun.z,sun.x);vec2 uv=vec2(hu+az/6.2831853,.5+asin(clamp(n.y,-.02,1.))/3.14159265);
 vec3 h=min(textureLod(hdr,uv,0.).rgb,vec3(mix(2.6,6.,env)));c=mix(c,h*.62*mix(vec3(1.1,.93,.8),vec3(1.1,.98,.78),env),wh);
 if(nt>.01&&n.y>0.){vec3 q=n*190.;vec2 g=vec2(atan(n.z,n.x)*70.,n.y*95.),i=floor(g);float r=hs(i);vec2 f=fract(g)-.5-(vec2(hs(i+3.),hs(i+7.))-.5)*.7;c+=nt*vec3(.9,.95,1.)*step(.965,r)*smoothstep(.09,.0,length(f))*(.4+3.*fract(r*77.))*smoothstep(.02,.35,n.y)*(1.-cl);}
 c+=disc*(1.-wh)*vec3(1.,.9,.7)*smoothstep(.99955,.9998,s)*18.*(1.-nt);
 gl_FragColor=vec4(c,1.);}` }))
  dome.frustumCulled = false; dome.renderOrder = -100; scene.add(dome)
  const sun = new T.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.35; Object.assign(sun.shadow.camera, { near: 10, far: 2600 }); scene.add(sun, sun.target)
  scene.fog = new T.FogExp2(0xffffff, 0.0001)
  const pm = new T.PMREMGenerator(renderer), es = new T.Scene(); let rt = null, sm = T.MathUtils.smoothstep
  const C = (a) => new T.Color(...a), mix = (stops, x) => { let i = 0; while (i < stops.length - 2 && x > stops[i + 1][0]) i++; const [a, p] = stops[i], [b, q] = stops[i + 1]; return C(p).lerp(C(q), T.MathUtils.clamp((x - a) / (b - a), 0, 1)) }
  const state = { night: 0, dir: new T.Vector3() }
  state.set = (hour) => {
    const s = sunAt(hour), y = s.y, nt = 1 - sm(y, -0.16, 0.035); state.night = nt; U.night.value = 1 - sm(y, -0.09, 0.075)
    u.sun.value.copy(s); u.nt.value = nt; u.wh.value = sm(y, -0.13, -0.01) * (1 - sm(y, 0.2, 0.42))
    u.zen.value.copy(mix([[-0.25, [0.004, 0.007, 0.02]], [-0.08, [0.03, 0.05, 0.14]], [0.05, [0.12, 0.22, 0.45]], [0.4, [0.1, 0.27, 0.62]]], y)); u.hor.value.copy(mix([[-0.25, [0.03, 0.024, 0.03]], [-0.08, [0.2, 0.11, 0.1]], [0.05, [0.95, 0.55, 0.32]], [0.4, [0.62, 0.74, 0.86]]], y))
    const day = sm(y, -0.03, 0.2)
    if (y > -0.05) { state.dir.copy(s); state.dir.y = Math.max(0.075, s.y); state.dir.normalize(); sun.color.copy(mix([[-0.05, [1, 0.35, 0.14]], [0.08, [1, 0.56, 0.28]], [0.3, [1, 0.84, 0.64]], [0.7, [1, 0.95, 0.86]]], y)); sun.intensity = 0.0 + 4.2 * sm(y, -0.045, 0.16) + 0.02 } else { state.dir.set(-0.45, 0.75, 0.4).normalize(); sun.color.set(0x8fa8e0); sun.intensity = 0.3 * sm(-y, 0.05, 0.16) }
    scene.fog.color.copy(u.hor.value).multiplyScalar(0.55 + 0.35 * day).lerp(C([0.5, 0.33, 0.26]), u.wh.value * 0.35)
    es.add(dome); u.disc.value = 0; u.env.value = 1; const old = rt; rt = pm.fromScene(es, 0, 0.1, 200, { size: 128 }); u.disc.value = 1; u.env.value = 0; scene.add(dome); old?.dispose(); scene.environment = rt.texture; scene.environmentIntensity = 0.62 + 0.4 * nt
    state.expo = T.MathUtils.lerp(0.84 - 0.22 * u.wh.value, 1.25, U.night.value); state.dusk = u.wh.value; state.y = y
  }
  state.follow = (c, r) => { const k = Math.max(110, Math.min(900, r)), q = (2 * k) / 4096, sc = sun.shadow.camera; sc.left = sc.bottom = -k; sc.right = sc.top = k; sc.updateProjectionMatrix(); const x = Math.round(c.x / (q * 24)) * q * 24, z = Math.round(c.z / (q * 24)) * q * 24; sun.target.position.set(x, 0, z); sun.position.copy(state.dir).multiplyScalar(1300).add(sun.target.position) }
  return state
}
// ── Дойсутхеп и хребет: настоящий рельеф ──
export function mountains(scene, city) {
  const [nx, nz, x0, z0, x1, z1, h] = city.dem, [bx0, bz0, bx1, bz1] = city.box, pos = [], idx = []
  const out = (x, z) => Math.hypot(Math.max(bx0 - x, 0, x - bx1), Math.max(bz0 - z, 0, z - bz1))
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + ((x1 - x0) * i) / nx, z = z0 + ((z1 - z0) * j) / nz, d = out(x, z); pos.push(x, d <= 0 ? -14 : Math.max(-1, h[j * (nx + 1) + i] * Math.min(1, d / 1100)) - 1.2, z) }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; idx.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals()
  const m = patch(new T.MeshStandardMaterial({ roughness: 1 }), 'hills', { vert: 'varying vec3 vW;', vertex: { begin_vertex: '#include <begin_vertex>\n vW=position;' }, frag: 'varying vec3 vW;\n' + NOISE, fragment: { color_fragment: `float f=smoothstep(12.,70.,vW.y),n=ns(vW.xz*.02)*.5+ns(vW.xz*.09)*.5;vec3 fo=mix(vec3(.03,.065,.022),vec3(.075,.105,.035),n),ci=mix(vec3(.2,.17,.13),vec3(.09,.12,.05),step(.5,ns(vW.xz*.012)*.6+n*.4));diffuseColor.rgb=mix(ci,fo,f);`, emissivemap_fragment: '{vec2 q=vW.xz/38.;float r=hs(floor(q));totalEmissiveRadiance+=night*(1.-smoothstep(12.,60.,vW.y))*step(.72,r)*smoothstep(.2,.04,length(fract(q)-.5))*vec3(1.,.66,.34)*1.6;}' } })
  const s = new T.Mesh(g, m); s.renderOrder = -12; scene.add(s)
  // Ват Дойсутхеп светится на горе
  const X = (98.92167 - 98.987) * 111320 * Math.cos(0.32792), Z = -(18.80492 - 18.7883) * 110650, i = Math.round(((X - x0) / (x1 - x0)) * nx), j = Math.round(((Z - z0) / (z1 - z0)) * nz), y = h[j * (nx + 1) + i]
  const p = new T.Mesh(new T.ConeGeometry(12, 34, 8), new T.MeshStandardMaterial({ color: 0xe0a83c, emissive: 0xffb040, emissiveIntensity: 1.2, metalness: 0.4, roughness: 0.4 })); p.position.set(X, y + 14, Z); scene.add(p)
  return { doi: p.position }
}
// ── Деревья: место и рост с карты крон, облик — со сканов дерева и пальмы ──
function cards(n, w, y0, h, top) {
  const pos = [], nor = [], uv = [], idx = [], pl = []
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI, c = Math.cos(a), s = Math.sin(a), b = pos.length / 3, u0 = (k % 2) * 0.5; for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { pos.push(x * w * c, y0 + y * h, x * w * s); nor.push(x * c * 0.55, 0.55 + y * 0.5, x * s * 0.55); pl.push(-s, 0, c); uv.push(u0 + (x * 0.5 + 0.5) * 0.498 + 0.001, y * 0.998) } idx.push(b, b + 1, b + 2, b, b + 2, b + 3) }
  if (top) for (const [y, r] of top) { const b = pos.length / 3; for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(x * w * r, y, z * w * r); nor.push(x * 0.3, 1, z * 0.3); pl.push(0, 1, 0); uv.push((x * 0.4 + 0.5) * 0.5, 0.67 + z * 0.24) } idx.push(b, b + 2, b + 1, b, b + 3, b + 2) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('plane', new T.Float32BufferAttribute(pl, 3)); g.setIndex(idx); return g
}
export function trees(scene, list, tex) {
  const mat = (map, key) => { const m = patch(new T.MeshStandardMaterial({ map, alphaTest: 0.42, color: 0xffffff, side: T.DoubleSide, roughness: 1, alphaToCoverage: true, envMapIntensity: 1.15 }), key, { vert: 'attribute vec3 plane;varying float vEdge,vShade;\n', frag: 'varying float vEdge,vShade;\n', vertex: { begin_vertex: `#include <begin_vertex>
 {vec3 pn=normalize(mat3(instanceMatrix)*plane);vec3 cw=(instanceMatrix*vec4(0.,.5,0.,1.)).xyz-(isOrthographic?vec3(0.):cameraPosition);vEdge=isOrthographic?1.:abs(dot(pn,normalize(cw)));if(plane.y>.5&&!isOrthographic)vEdge=max(0.,vEdge-.32);vShade=mix(.5,1.12,smoothstep(.35,.95,position.y));}
 {float ph=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;transformed.x+=sin(time*1.1+ph)*.014*position.y;transformed.z+=cos(time*.9+ph)*.01*position.y;}` }, fragment: { alphatest_fragment: 'diffuseColor.a*=smoothstep(.12,.42,vEdge);diffuseColor.rgb*=vShade;\n#include <alphatest_fragment>', normal_fragment_begin: 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;', emissivemap_fragment: 'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.3)*night*.10;' } }); return m }
    const T1 = [], P1 = [], c = new T.Color()
  for (let i = 0; i < list.length; i += 3) {
    const x = list[i] / 10, z = list[i + 1] / 10, h = list[i + 2] / 10, r = dice(i + 1), a = r() * 6.28
    if (r() < 0.1 && h > 5) { c.setHSL(0.24, 0.1, 0.7 + r() * 0.25); P1.push([mat4(x, 0, z, a, h * 0.95), c.getHex()]); continue }
    const w = h * (h > 13 ? 1.15 : 0.95) * (0.85 + r() * 0.35); c.setHSL(0.18 + r() * 0.1, 0.18 + r() * 0.24, 0.66 + r() * 0.28); T1.push([mat4(x, -0.05, z, a, w, h, w), c.getHex()])
  }
  const k = 1, tw = 0.5
  const tm = mat(tex.tree, 'tree'), pm = mat(tex.palm, 'palm')
  lod(scene, 'tree', tm, T1, [[170, cards(5, tw, 0, k, [[0.55, 0.9], [0.72, 0.8], [0.86, 0.5]])], [700, cards(3, tw, 0, k, [[0.66, 0.8]])], [6500, cards(2, tw, 0, k)]], { shadow: 2, receive: false })
  lod(scene, 'palm', pm, P1, [[250, cards(4, 0.5, 0, 1)], [5000, cards(2, 0.5, 0, 1)]], { shadow: 1, receive: false })
  return { trees: T1.length, palms: P1.length }
}
