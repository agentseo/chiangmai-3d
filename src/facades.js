import * as T from 'three'
import { dice, patch, NOISE, RELIEF } from './util.js'
// Один слой = один пролёт (4 м) на один этаж. rgb — рисунок, alpha: 255 — крашеная стена
// (берёт цвет дома), 128 — свои цвета, 0 — стекло (отражает небо и светится ночью).
export const L = { shutter: 0, shopglass: 1, open: 2, balcony: 3, louvre: 4, house: 5, teak: 6, small: 7, condo: 8, condoAC: 9, hotel: 10, curtain: 11, mall: 12, plain: 13, temple: 14, school: 15, parking: 16, houseDoor: 17, brick: 18, arch: 19 }
const N = 256
export function facadeArray(photos) {
  const layers = Object.keys(L).length, data = new Uint8Array(N * N * 4 * layers)
  const cv = document.createElement('canvas'); cv.width = cv.height = N
  const c = cv.getContext('2d', { willReadFrequently: true })
  const mk = document.createElement('canvas'); mk.width = mk.height = N
  const k = mk.getContext('2d', { willReadFrequently: true })
  const r = dice(99)
  // Рисуем сразу в картинку и в маску материала.
  const wall = (x, y, w, h, f = '#dcdcdc') => { c.fillStyle = f; c.fillRect(x, y, w, h); k.fillStyle = '#fff'; k.fillRect(x, y, w, h) }
  const own = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); k.fillStyle = '#808080'; k.fillRect(x, y, w, h) }
  const glass = (x, y, w, h, f = '#2a3a44') => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, f); g.addColorStop(1, '#141c22'); c.fillStyle = g; c.fillRect(x, y, w, h); k.fillStyle = '#000'; k.fillRect(x, y, w, h) }
  const shade = (x, y, w, h, a) => { c.fillStyle = `rgba(0,0,0,${a})`; c.fillRect(x, y, w, h) }
  const light = (x, y, w, h, a) => { c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(x, y, w, h) }
  const photo = (img, x, y, w, h, tint, a = 0.55) => { if (!img) return; c.save(); c.globalAlpha = a; c.globalCompositeOperation = tint ? 'multiply' : 'source-over'; c.drawImage(img, 0, 0, img.width, img.height, x, y, w, h); c.restore() }
  const base = (f = '#e2e0dc') => {
    wall(0, 0, N, N, f); photo(photos.plaster, 0, 0, N, N, true, 0.5)
    // Потёки от муссона под карнизом и у земли
    for (let i = 0; i < 16; i++) shade(r() * N, 0, 1 + r() * 5, 18 + r() * 70, 0.03 + r() * 0.05)
    shade(0, 0, N, 7, 0.22); light(0, 7, N, 3, 0.18)
  }
  const frame = (x, y, w, h, f, b = 5) => { own(x - b, y - b, w + 2 * b, h + 2 * b, f); shade(x - b, y + h + b, w + 2 * b, 5, 0.35) }
  const win = (x, y, w, h, n = 2, f = '#e9e6df') => { frame(x, y, w, h, f); glass(x, y, w, h); for (let i = 1; i < n; i++) own(x + (w * i) / n - 2, y, 4, h, f); shade(x, y, w, 9, 0.5) }
  const louvre = (x, y, w, h, f) => { own(x, y, w, h, f); for (let j = y + 4; j < y + h - 3; j += 7) { shade(x + 4, j, w - 8, 3, 0.4); light(x + 4, j + 3, w - 8, 1, 0.16) } shade(x + w - 2, y, 2, h, 0.4) }
  const ac = (x, y) => { shade(x + 3, y + 30, 46, 6, 0.35); own(x, y, 46, 30, '#d8d8d2'); c.strokeStyle = '#8b8b86'; c.lineWidth = 2; for (let q = 3; q < 13; q += 3) { c.beginPath(); c.arc(x + 17, y + 15, q, 0, 7); c.stroke() } own(x + 40, y + 30, 3, 40, '#bdbab2') }
  const rail = (y, h, f, step = 9) => { shade(0, y + h, N, 10, 0.35); own(0, y, N, 6, f); own(0, y + h - 5, N, 5, f); for (let x = 2; x < N; x += step) own(x, y, 3, h, f) }
  const draw = {
    shutter() { base('#d2cfc8'); own(14, 58, 228, 198, '#8f969b'); for (let y = 60; y < 256; y += 8) { shade(14, y, 228, 3, 0.28); light(14, y + 4, 228, 1, 0.25) } own(14, 46, 228, 14, '#5d6266'); own(118, 200, 20, 6, '#2a2c2e') },
    shopglass() { base(); own(0, 30, N, 34, '#b9483a'); light(0, 30, N, 4, 0.3); shade(0, 60, N, 8, 0.45); own(8, 68, 240, 188, '#c8c6c0'); glass(14, 74, 108, 178, '#5a5140'); glass(134, 74, 108, 178, '#5a5140'); for (let i = 0; i < 26; i++) { c.fillStyle = ['#caa04e', '#d76b4a', '#7fb0a0', '#efe2bd', '#a84a5a'][(r() * 5) | 0]; const x = 18 + r() * 92 + (r() < 0.5 ? 120 : 0); c.fillRect(x, 130 + ((r() * 4) | 0) * 30, 6 + r() * 14, 10 + r() * 14) } },
    open() { base(); glass(10, 44, 236, 212, '#6b4a2a'); for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(255,${170 + r() * 60},${90 + r() * 60},.5)`; c.beginPath(); c.arc(24 + r() * 208, 78 + r() * 20, 5, 0, 7); c.fill() } for (let i = 0; i < 7; i++) { c.fillStyle = ['#3d2a1c', '#7b4a28', '#a3472f'][(r() * 3) | 0]; c.fillRect(16 + i * 33, 190 + r() * 20, 24, 50) } own(0, 34, N, 14, '#7a5a3a'); shade(0, 48, N, 10, 0.5); own(4, 44, 8, 212, '#cbbfae'); own(244, 44, 8, 212, '#cbbfae') },
    balcony() { base(); shade(8, 30, 240, 190, 0.28); win(34, 48, 84, 172, 2, '#7b4f33'); win(142, 48, 80, 172, 2, '#7b4f33'); rail(158, 74, '#efece4'); own(0, 230, N, 26, '#cfcac0'); shade(0, 230, N, 5, 0.3) },
    louvre() { base(); for (const x of [22, 98, 174]) { frame(x, 64, 60, 122, '#f0ede6', 5); louvre(x, 64, 29, 122, '#5f7d72'); louvre(x + 31, 64, 29, 122, '#5f7d72') } own(12, 194, 232, 10, '#e8e4da'); shade(12, 204, 232, 8, 0.3) },
    house() { base(); win(54, 62, 148, 108, 3); own(40, 46, 176, 9, '#8a5238'); shade(40, 55, 176, 10, 0.35); ac(6, 184) },
    houseDoor() { base(); win(20, 70, 90, 92, 2); own(142, 54, 88, 202, '#6d4226'); shade(184, 54, 4, 202, 0.5); for (let y = 66; y < 250; y += 46) { shade(150, y, 30, 36, 0.22); shade(192, y, 30, 36, 0.22) } own(130, 40, 112, 10, '#8a5238') },
    teak() { own(0, 0, N, N, '#5b3a24'); photo(photos.planks, 0, 0, N, N, false, 0.85); k.fillStyle = '#808080'; k.fillRect(0, 0, N, N); shade(0, 0, N, N, 0.22); for (let y = 0; y < N; y += 21) shade(0, y, N, 2, 0.4); for (const x of [40, 142]) { frame(x, 68, 74, 112, '#4a2c1a', 6); louvre(x, 68, 36, 112, '#7a4e30'); louvre(x + 38, 68, 36, 112, '#7a4e30') } own(0, 0, N, 10, '#3d2617') },
    small() { base(); win(96, 74, 62, 62, 2) },
    condo() { base('#e9e7e2'); shade(6, 16, 244, 206, 0.35); glass(16, 34, 224, 190, '#46606e'); for (const x of [16, 88, 162, 236]) own(x, 34, 5, 190, '#cfd3d3'); glass(4, 168, 248, 56, '#7fa0a8'); own(4, 164, 248, 5, '#d8dcdc'); wall(0, 224, N, 32, '#f0eee9'); shade(0, 224, N, 3, 0.35) },
    condoAC() { base('#e9e7e2'); win(20, 60, 126, 150, 2, '#bcc3c4'); shade(164, 40, 84, 190, 0.4); ac(182, 64); ac(182, 128); for (let y = 46; y < 226; y += 12) own(164, y, 84, 3, '#c9c9c4'); wall(0, 232, N, 24, '#f0eee9') },
    hotel() { base('#efe9dd'); win(26, 54, 88, 134, 2, '#6b4a34'); win(142, 54, 88, 134, 2, '#6b4a34'); own(16, 192, 108, 10, '#e4d8c0'); own(132, 192, 108, 10, '#e4d8c0'); wall(0, 238, N, 18, '#d8cdb8') },
    curtain() { own(0, 0, N, N, '#8fa3ac'); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) glass(i * 64 + 3, j * 128 + 4, 58, j ? 86 : 120, j ? '#33505e' : '#4d7585'); own(0, 218, N, 38, '#6f838c') },
    mall() { own(0, 0, N, N, '#d9d6cf'); for (let i = 0; i < 4; i++) { shade(i * 64, 0, 3, N, 0.35); light(i * 64 + 3, 0, 2, N, 0.4) } shade(0, 126, N, 3, 0.35); shade(0, 250, N, 6, 0.4) },
    plain() { base() },
    temple() { base('#f7f3ea'); own(78, 44, 100, 164, '#a8762a'); own(88, 54, 80, 150, '#7a1f1c'); c.strokeStyle = '#e3b341'; c.lineWidth = 4; c.strokeRect(92, 58, 72, 142); shade(126, 58, 4, 142, 0.5); for (let y = 74; y < 196; y += 24) { c.fillStyle = '#e8bd4c'; c.beginPath(); c.arc(109, y, 6, 0, 7); c.arc(147, y, 6, 0, 7); c.fill() } c.fillStyle = '#c8942f'; c.beginPath(); c.moveTo(70, 46); c.lineTo(128, 4); c.lineTo(186, 46); c.fill(); own(0, 238, N, 18, '#b98a35') },
    school() { base('#efe6cf'); win(8, 70, 240, 96, 6, '#e8e4da'); own(0, 58, N, 8, '#c9bfa6'); wall(0, 178, N, 78, '#e3d6b4') },
    parking() { own(0, 0, N, N, '#a9a69f'); shade(0, 40, N, 130, 0.78); own(0, 168, N, 60, '#b9b6ae'); own(0, 0, 18, N, '#9d9a93') },
    // One Nimman: кирпич, белёные наличники, аркада внизу
    brick() { own(0, 0, N, N, '#b0624a'); photo(photos.brick, 0, 0, N, N, false, 0.75); k.fillStyle = '#808080'; k.fillRect(0, 0, N, N); for (const x of [34, 146]) { frame(x, 62, 76, 128, '#e9e0cc', 7); louvre(x, 62, 37, 128, '#4c5a4e'); louvre(x + 39, 62, 37, 128, '#4c5a4e'); own(x - 12, 196, 100, 10, '#e9e0cc') } own(0, 0, N, 12, '#e4dac4'); shade(0, 12, N, 6, 0.35) },
    arch() { own(0, 0, N, N, '#b0624a'); photo(photos.brick, 0, 0, N, N, false, 0.75); k.fillStyle = '#808080'; k.fillRect(0, 0, N, N); const arc = (q, r2, f) => { q.fillStyle = f; q.beginPath(); q.arc(128, 128, r2, Math.PI, 0); q.lineTo(128 + r2, N); q.lineTo(128 - r2, N); q.fill() }; arc(c, 100, '#e4dac4'); arc(c, 84, '#5c4a35'); arc(k, 84, '#000'); own(124, 46, 8, 210, '#3a2a1c'); own(44, 128, 168, 7, '#3a2a1c'); for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(255,200,120,${0.2 + r() * 0.4})`; c.beginPath(); c.arc(56 + r() * 144, 100 + r() * 60, 5, 0, 7); c.fill() } },
  }
  for (const [name, z] of Object.entries(L)) {
    c.setTransform(1, 0, 0, 1, 0, 0); draw[name]()
    const a = c.getImageData(0, 0, N, N).data, m = k.getImageData(0, 0, N, N).data
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const s = (y * N + x) * 4, d = (z * N * N + (N - 1 - y) * N + x) * 4; data[d] = a[s]; data[d + 1] = a[s + 1]; data[d + 2] = a[s + 2]; data[d + 3] = m[s] }
  }
  const t = new T.DataArrayTexture(data, N, N, layers)
  Object.assign(t, { format: T.RGBAFormat, colorSpace: T.SRGBColorSpace, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, anisotropy: 8, needsUpdate: true })
  t.onUpdate = () => { t.image.data = null }
  return t
}
// Крыши: фото черепицы, профлиста и бетона (ambientCG, CC0) одним массивом.
export function photoArray(images, size = 512) {
  const data = new Uint8Array(size * size * 4 * images.length), cv = document.createElement('canvas'); cv.width = cv.height = size
  const c = cv.getContext('2d', { willReadFrequently: true })
  images.forEach((im, z) => { c.drawImage(im, 0, 0, size, size); data.set(c.getImageData(0, 0, size, size).data, z * size * size * 4) })
  const t = new T.DataArrayTexture(data, size, size, images.length)
  Object.assign(t, { format: T.RGBAFormat, colorSpace: T.SRGBColorSpace, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, anisotropy: 8, needsUpdate: true })
  t.onUpdate = () => { t.image.data = null }
  return t
}
// Рельеф: полоса из n квадратов друг под другом → массив без цветового пространства
export function stripArray(im, n) {
  const w = im.width, cv = document.createElement('canvas'); cv.width = w; cv.height = w * n
  const c = cv.getContext('2d', { willReadFrequently: true }); c.drawImage(im, 0, 0)
  const t = new T.DataArrayTexture(new Uint8Array(c.getImageData(0, 0, w, w * n).data.buffer), w, w, n)
  Object.assign(t, { format: T.RGBAFormat, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, anisotropy: 8, needsUpdate: true })
  t.onUpdate = () => { t.image.data = null }
  return t
}
// Комната за стеклом: луч взгляда продолжаем до задней стены, пола, потолка или боковой стены. Геометрии у неё нет
const ROOM = `vec3 room(vec2 cell,float kind,float seed){
 bool shop=kind>.5,cafe=kind>1.5;
 vec3 V=normalize(vWp-cameraPosition),N=normalize(vNw),t=vec3(-N.z,0.,N.x),rd=vec3(dot(V,t),V.y,max(.02,-dot(V,N)));
 vec2 f=fract(cell),id=floor(cell);vec3 ro=vec3(f.x*4.,f.y*3.3,0.),B=vec3(4.,3.3,shop?4.6:3.2);
 rd.xy+=vec2(1e-4);vec3 q=(step(vec3(0.),rd)*B-ro)/rd;float d=min(q.x,min(q.y,q.z));vec3 h=ro+rd*d;
 float r1=hs(id*1.7+seed),r2=hs(id*2.3+seed+9.);vec3 w=mix(vec3(.62,.55,.44),mix(vec3(.4,.52,.5),vec3(.66,.62,.58),r2),r1),c;
 if(d==q.y)c=rd.y<0.?vec3(.3,.24,.19)*(.8+.4*step(.5,fract(h.x*1.25))*step(.5,fract(h.z*1.25))):vec3(.72)+.9*step(abs(h.x-2.),.55)*step(abs(h.z-1.6),.12);
 else{c=w;vec2 s=d==q.z?h.xy:h.zy;
  if(shop){vec2 g=vec2(s.x/.24,s.y/.46),i=floor(g),e=fract(g);float on=step(.4,s.y)*step(s.y,2.3);vec3 k=vec3(hs(i+seed),hs(i+seed+3.),hs(i+seed+7.));k=.22+.6*mix(vec3(dot(k,vec3(.33))),k,.55);if(cafe)on=0.;c=mix(c,mix(vec3(.2,.14,.1),k*k,step(.12,e.x)*step(e.y,.35+.4*hs(i+1.))),on);
   if(cafe){c=w;if(d==q.z){c=mix(c,vec3(.24,.15,.09),step(s.y,1.1));c=mix(c,vec3(.55,.42,.28),step(abs(s.y-1.12),.04));float mb=step(abs(s.x-2.),1.3)*step(abs(s.y-2.15),.38);c=mix(c,vec3(.05,.06,.06)+.5*step(.72,hs(floor(s*vec2(14.,16.))))*step(.5,fract(s.y*8.)),mb);}else c=mix(c,vec3(.42,.3,.2),step(s.y,1.));}}
  else if(d==q.z){float x=abs(s.x-1.1-1.6*r2);c=mix(c,vec3(.16,.1,.07),step(x,.45)*step(s.y,2.05));c=mix(c,vec3(.5,.35,.2)*(.5+r1),step(abs(s.x-3.1+1.4*r2),.42)*step(abs(s.y-1.6),.3));}}
 // Столы и стулья в кафе: силуэты на двух плоскостях в глубине зала
 if(cafe)for(int j=1;j>=0;j--){float z=1.3+1.5*float(j),k=z/rd.z;if(k<d){vec3 u=ro+rd*k;float x=abs(fract(u.x/2.+.25*float(j))-.5)*2.,m=max(step(x,.5)*step(abs(u.y-.74),.035),max(step(x,.04)*step(u.y,.74),max(step(abs(x-.72),.17)*step(abs(u.y-.45),.03),step(abs(x-.87),.025)*step(u.y,.9))));if(m>.5){c=hs(vec2(seed,4.))<.5?vec3(.5,.13,.09):vec3(.34,.21,.12);h.z=z;}}}
 // Шторы у части окон
 float cu=shop?0.:step(.62,r2);if(cu>.5){float sd=min(f.x,1.-f.x)*4.;c=mix(c,mix(vec3(.7,.62,.5),vec3(.45,.55,.6),r1)*(.75+.25*sin(ro.x*34.)),step(sd,1.15));}
 return c*(.2+.3*exp(-h.z*.45));}
`
export function wallMaterial(tex) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: T.FrontSide })
  return patch(m, 'wall', {
    uniforms: { fac: { value: tex } },
    vert: 'attribute vec4 cell;varying vec4 vCell;varying vec3 vWp;varying vec3 vNw;\n',
    vertex: { begin_vertex: '#include <begin_vertex>\n vCell=cell;vWp=position;vNw=normal;' },
    frag: RELIEF + `uniform sampler2DArray fac;varying vec4 vCell;varying vec3 vWp;varying vec3 vNw;vec4 fx;float lit,rm;\n` + NOISE + ROOM,
    fragment: {
      color_fragment: `float seed=vCell.w,lay=floor(vCell.z+.5),grd=floor(lay/32.);lay-=grd*32.;
 vec2 cl=floor(vCell.xy);float up=step(1.,cl.y);
 float layer=mix(grd,lay,up);
 fx=textureGrad(fac,vec3(vCell.xy,layer),dFdx(vCell.xy),dFdy(vCell.xy));
 float g=1.-smoothstep(.1,.45,fx.a),p=smoothstep(.55,.95,fx.a);
 rm=abs(layer-11.)<.5?0.:g*(1.-smoothstep(45.,85.,distance(cameraPosition,vWp)));
 if(rm>.01)fx.rgb=mix(fx.rgb,room(vCell.xy,layer>1.5&&layer<2.5||layer>18.5?2.:layer>.5&&layer<1.5?1.:0.,seed),rm*.88);
 diffuseColor.rgb=mix(fx.rgb,fx.rgb*vColor.rgb*1.12,p);
 float h=hs(cl+seed*17.3);float shop=(1.-up)*step(.45+.4*late,hs(vec2(seed,3.)));
 lit=g*max(step(1.-.34*night*(1.-.72*late),h),shop)*night;fx.a=g;`,
      roughnessmap_fragment: '#include <roughnessmap_fragment>\n roughnessFactor=mix(.92,.12,fx.a);diffuseColor.rgb*=1.-.14*wet;',
      // Штукатурка в метрах, а не в клетках фасада; стекло остаётся гладким
      normal_fragment_maps: `#include <normal_fragment_maps>
 {vec3 tw=vec3(vNw.z,0.,-vNw.x);vec2 q=vec2(dot(vWp,tw),-vWp.y)/2.4,dx=dFdx(q),dy=dFdy(q);float k=look*(1.-fx.a)*(1.-smoothstep(40.,90.,distance(cameraPosition,vWp)));
 if(k>.01){vec3 s=slope(q,5.,dx,dy);normal=normalize(normal+(viewMatrix*vec4(tw*s.x+vec3(0.,s.y,0.),0.)).xyz*k*.8);}}`,
      metalnessmap_fragment: '#include <metalnessmap_fragment>\n metalnessFactor=fx.a*.35;',
      emissivemap_fragment: `#include <emissivemap_fragment>
 {float t=hs(floor(vCell.xy)*3.1+seed);vec3 w=mix(vec3(1.,.62,.28),mix(vec3(1.,.86,.62),vec3(.72,.88,1.),step(.86,t)),step(.45,t));
 totalEmissiveRadiance+=w*lit*(.55+.9*fract(t*7.))*mix(vec3(.35+fx.g*2.2),fx.rgb*2.4,rm);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.6,.3)*night*.3*exp(-vCell.y*.75);}`,
    },
  })
}
export function roofMaterial(tex) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: T.DoubleSide })
  return patch(m, 'roof', {
    uniforms: { rf: { value: tex } },
    vert: 'attribute vec3 cell;varying vec3 vCell;varying vec3 vW;\n',
    vertex: { begin_vertex: '#include <begin_vertex>\n vCell=cell;vW=position;' },
    frag: RELIEF + 'uniform sampler2DArray rf;varying vec3 vCell;varying vec3 vW;\n' + NOISE,
    fragment: {
      color_fragment: `float l=floor(vCell.z+.5);vec3 t=textureGrad(rf,vec3(vCell.xy,l),dFdx(vCell.xy),dFdy(vCell.xy)).rgb;
 float lum=dot(t,vec3(.3,.59,.11));float mean=l<.5?.027:l<1.5?.193:l<2.5?.36:.49;
 float grime=ns(vW.xz*.35)*.6+ns(vW.xz*1.9)*.4;
 diffuseColor.rgb=vColor.rgb*clamp(lum/mean,.4,1.65)*(.72+.42*grime);`,
      roughnessmap_fragment: `#include <roughnessmap_fragment>
 vec3 sl=vec3(0.);float rk=look*step(l,2.5)*(1.-smoothstep(250.,600.,distance(cameraPosition,vW)));vec2 rx=dFdx(vCell.xy),ry=dFdy(vCell.xy);if(rk>.01)sl=slope(vCell.xy,l+2.,rx,ry);
 roughnessFactor=(l>1.5&&l<2.5?.5:mix(.88,sl.z+.2,rk))*(1.-.55*wet);diffuseColor.rgb*=1.-.28*wet;`,
      // Оси рисунка на скате — из производных: крыши повёрнуты как угодно
      normal_fragment_maps: `#include <normal_fragment_maps>
 vec3 ex=dFdx(-vViewPosition),ey=dFdy(-vViewPosition);if(rk>.01){vec3 a=cross(ey,normal),b=cross(normal,ex),tu=a*rx.x+b*ry.x,tv=a*rx.y+b*ry.y;float m=max(dot(tu,tu),dot(tv,tv));if(m>0.)normal=normalize(normal+(tu*sl.x-tv*sl.y)*inversesqrt(m)*faceDirection*rk);}`,
    },
  })
}
