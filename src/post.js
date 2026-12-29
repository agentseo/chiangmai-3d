import * as T from 'three'
// Свечение и цветокоррекция. Схема из прежнего проекта автора (optics.js): один полноэкранный треугольник, без лишних обходов сцены.
export function pipeline(r) {
  const tgt = (o) => new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false, ...o })
  const raw = tgt({ depthBuffer: true, samples: 4 }), a = tgt(), b = tgt(), wide = tgt(), tmp = tgt()
  const scene = new T.Scene(); scene.matrixWorldAutoUpdate = false
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); cam.matrixAutoUpdate = false
  // Один большой треугольник вместо двух: нет шва по диагонали и лишнего перекрытия пикселей
  const tri = new T.BufferGeometry()
  tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
  tri.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2))
  const quad = new T.Mesh(tri); quad.frustumCulled = false; quad.matrixAutoUpdate = false; scene.add(quad)
  const uniforms = { src: { value: null }, texel: { value: new T.Vector2() }, base: { value: raw.texture }, halo: { value: a.texture }, wide: { value: wide.texture }, size: { value: new T.Vector2() }, expo: { value: 1 }, cut: { value: 1 }, warm: { value: 0 } }
  const sh = (f) => new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;uniform sampler2D src;uniform vec2 texel;' + f })
  const bright = sh('uniform float cut;void main(){vec3 c=min(texture2D(src,v).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(cut,cut*2.2,l),1.);}')
  const blur = sh('void main(){vec3 c=texture2D(src,v).rgb*.227;for(int i=-1;i<=1;i+=2){vec2 d=float(i)*texel;c+=.316*texture2D(src,v+d*1.385).rgb+.0705*texture2D(src,v+d*3.231).rgb;}gl_FragColor=vec4(c,1.);}')
  const compose = sh(`uniform sampler2D base,halo,wide;uniform vec2 size;uniform float expo,warm;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){float r=length((v-.5)*size/size.y);vec3 c=texture2D(base,v).rgb+texture2D(halo,v).rgb*.35+texture2D(wide,v).rgb*.4;
 vec3 col=pow(aces(c*expo),vec3(1./2.2));float l=dot(col,vec3(.3,.59,.11));
 col=mix(vec3(l),col,1.08);col*=mix(vec3(.96,.98,1.05),vec3(1.05,1.,.93),smoothstep(.15,.8,l)*warm+(1.-warm)*.5);
 col*=1.-.26*smoothstep(.45,1.25,r);float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(col+(g-.5)*.008,1.);}`)
  const pass = (m, i, o, x = 0, y = 0) => { uniforms.src.value = i.texture; uniforms.texel.value.set(x / i.width, y / i.height); quad.material = m; r.setRenderTarget(o); r.render(scene, cam) }
  return {
    uniforms, raw,
    resize(w, h) { uniforms.size.value.set(w, h); for (const [t, k] of [[raw, 1], [a, 3], [b, 3], [wide, 9], [tmp, 9]]) t.setSize(Math.ceil(w / k), Math.ceil(h / k)) },
    finish() {
      const shOn = r.shadowMap.enabled; r.shadowMap.enabled = false
      pass(bright, raw, a); pass(blur, a, b, 1); pass(blur, b, a, 0, 1); pass(blur, a, tmp, 3); pass(blur, tmp, wide, 0, 1); pass(compose, raw, null)
      r.shadowMap.enabled = shOn
    },
  }
}
