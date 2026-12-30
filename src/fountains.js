// Фонтаны прямо из воды: высокая струя и веер из плавучей насадки. Поверхность одна, вода бежит по ней в шейдере
import * as T from 'three'
import { lod, patch, NOISE } from './util.js'
// Профиль из восьми точек: 0–3 вода летит вверх, 3–6 падает, 6–7 рябь вокруг
const shape = (p) => new T.LatheGeometry(p.map((q) => new T.Vector2(...q)), 28)
const JET = [[0.09, 0], [0.12, 4], [0.2, 7.4], [0.42, 8.8], [0.7, 7.6], [0.95, 4], [1.15, 0.06], [3.4, 0.05]], FAN = [[0.06, 0.15], [0.75, 2.3], [1.55, 3.9], [2.3, 4.3], [2.95, 3.4], [3.4, 1.6], [3.6, 0.06], [5.6, 0.05]]
export function fountains(scene, jet, fan) {
  const water = (rays) => patch(new T.MeshStandardMaterial({ color: 0xf2f8fa, transparent: true, roughness: 0.6, side: T.DoubleSide, depthWrite: false }), 'fountain' + rays, {
    vert: 'varying vec3 vF;\n', vertex: { begin_vertex: '#include <begin_vertex>\n vF=vec3(uv.x,uv.y*7.,instanceMatrix[3].x);' },
    frag: 'varying vec3 vF;\n' + NOISE,
    fragment: { color_fragment: `float a=vF.x*6.2832,k=vF.y;vec2 o=vec2(cos(a),sin(a));float n=ns(o*${rays ? '4.' : '2.'}+vec2(vF.z,k*3.-time*5.)),fine=ns(o*13.+vec2(vF.z+k*5.,-time*7.));
 float ray=${rays ? `pow(max(.5+.5*cos(a*${rays}.),0.),1.5)` : '1.'},up=1.-smoothstep(2.6,3.6,k),rim=smoothstep(5.9,6.1,k);
 float al=up*(.28+.62*ray)*(.55+.6*n)+(1.-up)*(1.-rim)*.42*smoothstep(.3,.8,fine)*(.5+.5*ray)*(1.-.35*smoothstep(4.,6.,k));
 al+=rim*(7.-k)*.4*smoothstep(.35,.75,ns(o*(k-6.)*9.+vec2(vF.z-time*1.3,time*.9)));
 diffuseColor.a*=clamp(al,0.,1.);`, emissivemap_fragment: ' totalEmissiveRadiance+=vec3(.5,.62,.7)*night*.16;' },
  })
  lod(scene, 'jetwater', water(0), jet, [[900, shape(JET)]], { receive: false }); lod(scene, 'fanwater', water(16), fan, [[900, shape(FAN)]], { receive: false })
}
