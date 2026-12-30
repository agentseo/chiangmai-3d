// Фонтаны прямо из воды: высокая струя и веер из плавучей насадки. Вода — отдельные капли: вылетают, замедляются, падают.
// Весь полёт считает видеокарта из четырёх случайных чисел на каплю, процессору достаётся только место фонтана
import * as T from 'three'
import { lod, patch, NOISE } from './util.js'
const G = 9.8
// n — капель; high — высота, м; wide — где падают, м; rays — на сколько струй разбит веер
const KIND = { jet: { n: 1000, high: 9, wide: 0.95, rays: 0, foam: 2.6 }, fan: { n: 1500, high: 4.4, wide: 3.5, rays: 18, foam: 5.4 } }
const rnd = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0), s / 4294967296)
function drops({ n, high, wide, rays }) {
  const g = new T.BufferGeometry(), R = rnd(7), pos = new Float32Array(n * 12), fly = new Float32Array(n * 16), id = new Uint16Array(n * 6), up = new Float32Array(n * 12)
  for (let i = 0; i < n; i++) {
    // У веера три яруса: внешний низкий и широкий, внутренний выше и уже. У струи разброс маленький и гуще к середине
    const tier = i % 5, h = rays ? high * [0.86, 0.92, 0.86, 1, 1.12][tier] * (0.9 + 0.12 * R()) : high * (1 - 0.42 * R() ** 2), out = rays ? wide * [1, 0.94, 1, 0.62, 0.24][tier] * (0.93 + 0.1 * R()) : wide * R() ** 1.4
    const a = (rays ? (Math.floor(R() * rays) + (R() + R() - 1) * 0.2) / rays : R()) * Math.PI * 2, big = i % 11 === 0 ? -1 : 1 // каждая одиннадцатая — водяная пыль
    for (let k = 0; k < 4; k++) { pos.set([k & 1 ? 1 : -1, k & 2 ? 1 : -1, 0], (i * 4 + k) * 3); up[(i * 4 + k) * 3 + 1] = 1; fly.set([a, out, h * big, (i * 0.618034) % 1], (i * 4 + k) * 4) }
    id.set([0, 1, 2, 2, 1, 3].map((k) => i * 4 + k), i * 6)
  }
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(up, 3)); g.setAttribute('fly', new T.BufferAttribute(fly, 4)); g.setIndex(new T.BufferAttribute(id, 1))
  g.boundingSphere = new T.Sphere(new T.Vector3(0, high / 2, 0), Math.max(high * 0.7, wide * 1.6)); g.boundingBox = new T.Box3(new T.Vector3(-wide * 1.5, 0, -wide * 1.5), new T.Vector3(wide * 1.5, high * 1.2, wide * 1.5)); return g
}
export function fountains(scene, jet, fan) {
  const soft = { transparent: true, depthWrite: false, roughness: 0.55 }, glow = ' totalEmissiveRadiance+=vec3(.5,.62,.7)*night*.16;'
  // Капля — вытянутое вдоль полёта пятно лицом к камере: у насадки тонкое и плотное, к падению шире и прозрачнее
  const water = patch(new T.MeshStandardMaterial({ color: 0xf4f9fb, ...soft, side: T.DoubleSide }), 'drops', {
    vert: 'attribute vec4 fly;varying vec3 vD;\n', vertex: { begin_vertex: `float dust=step(fly.z,0.),hi=abs(fly.z),v0=sqrt(${(2 * G).toFixed(1)}*hi),T0=2.*v0/${G},life=fract(fly.w+time/T0),tt=life*T0;
 vec2 dir=vec2(cos(fly.x),sin(fly.x));float vr=fly.y/T0,sway=sin(time*.7+instanceMatrix[3].x)*.05*tt*tt;
 vec3 at=vec3(dir.x*vr*tt+sway,.1+v0*tt-${(G / 2).toFixed(1)}*tt*tt,dir.y*vr*tt),vel=vec3(dir.x*vr,v0-${G}*tt,dir.y*vr);
 vec3 toC=normalize(cameraPosition-instanceMatrix[3].xyz-at+vec3(1e-5)),along=normalize(vel+vec3(1e-4)),side=normalize(cross(along,toC)+vec3(1e-5));
 float wd=mix(.022+.05*life,.2+.32*life,dust),ln=mix(.1+.022*length(vel),.3+.3*life,dust);
 vec3 transformed=at+side*position.x*wd+along*position.y*ln;vD=vec3(position.xy,mix(.62-.3*life,.075,dust)*(1.-smoothstep(.93,1.,life)));` },
    frag: 'varying vec3 vD;\n', fragment: { color_fragment: 'float dd=max(0.,1.-dot(vD.xy,vD.xy));diffuseColor.a*=vD.z*dd*(.4+.6*dd);', emissivemap_fragment: glow } })
  // Пена и круги на воде там, куда падают капли
  const foam = (wide, size) => patch(new T.MeshStandardMaterial({ color: 0xf0f6f8, ...soft, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'foam' + size, {
    vert: 'varying vec2 vF;\n', vertex: { begin_vertex: '#include <begin_vertex>\n vF=position.xz;' }, frag: 'varying vec2 vF;\n' + NOISE,
    fragment: { color_fragment: `float r=length(vF),n=ns(vF*5.+time*vec2(.9,-.7))*.6+ns(vF*11.-time*vec2(1.6,1.1))*.4,dr=(r-${wide.toFixed(2)})/${(wide * 0.2 + 0.25).toFixed(2)},land=exp(-dr*dr),ring=max(0.,sin(r*7.-time*5.+ns(vF*1.5)*4.));
 diffuseColor.a*=clamp(land*smoothstep(.38,.78,n)*.85+ring*ring*.16*n*step(${wide.toFixed(2)},r),0.,1.)*(1.-smoothstep(${(size * 0.6).toFixed(2)},${size.toFixed(2)},r));`, emissivemap_fragment: glow } })
  for (const [name, list] of [['jet', jet], ['fan', fan]]) {
    const k = KIND[name]; lod(scene, name + 'foam', foam(k.wide * 0.85, k.foam), list, [[500, new T.CircleGeometry(k.foam, 24).rotateX(-Math.PI / 2).translate(0, 0.05, 0)]], { receive: false })
    lod(scene, name + 'water', water, list, [[700, drops(k)]], { receive: false })
  }
}
