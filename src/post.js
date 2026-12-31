import * as T from 'three'
// Свечение и цветокоррекция. Схема из прежнего проекта автора (optics.js): один полноэкранный треугольник, без лишних обходов сцены.
export function pipeline(r) {
  const tgt = (o) => new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false, ...o })
  const raw = tgt({ depthBuffer: true, samples: 4, depthTexture: new T.DepthTexture(1, 1, T.FloatType) }), shadeT = tgt({ type: T.UnsignedByteType, format: T.RedFormat, minFilter: T.NearestFilter, magFilter: T.NearestFilter }), a = tgt(), b = tgt(), wide = tgt(), tmp = tgt()
  const scene = new T.Scene(); scene.matrixWorldAutoUpdate = false
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); cam.matrixAutoUpdate = false
  // Один большой треугольник вместо двух: нет шва по диагонали и лишнего перекрытия пикселей
  const tri = new T.BufferGeometry()
  tri.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
  tri.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2))
  const quad = new T.Mesh(tri); quad.frustumCulled = false; quad.matrixAutoUpdate = false; scene.add(quad)
  const uniforms = { src: { value: null }, texel: { value: new T.Vector2() }, base: { value: raw.texture }, halo: { value: a.texture }, wide: { value: wide.texture }, size: { value: new T.Vector2() }, expo: { value: 1 }, cut: { value: 1 }, warm: { value: 0 }, depth: { value: raw.depthTexture }, ao: { value: shadeT.texture }, look: { value: 0 }, nooks: { value: 1 }, lens: { value: new T.Vector4() }, haze: { value: 0 }, unlit: { value: 0 } }
  const sh = (f) => new T.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;uniform sampler2D src;uniform vec2 texel;' + f })
  const bright = sh('uniform float cut;void main(){vec3 c=min(texture2D(src,v).rgb,vec3(12.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(cut,cut*2.2,l),1.);}')
  const blur = sh('void main(){vec3 c=texture2D(src,v).rgb*.227;for(int i=-1;i<=1;i+=2){vec2 d=float(i)*texel;c+=.316*texture2D(src,v+d*1.385).rgb+.0705*texture2D(src,v+d*3.231).rgb;}gl_FragColor=vec4(c,1.);}')
  // Тень в углах: сколько соседних точек глубины закрывает небо над этой. Приём и основа формулы — openburg (MIT, docs/licenses/openburg.txt).
  // У нас город смотрят и с земли, и с высоты, поэтому радиус растёт с расстоянием: от полуметра под навесом до нескольких метров у подножия домов
  const LENS = 'uniform sampler2D depth;uniform vec4 lens;float far(float d){return lens.x*lens.y/(lens.y-d*(lens.y-lens.x));}'
  // Адреса точек глубины — целые: проход вдвое мельче кадра, его точка попадает ровно на стык двух пикселей, и дробный адрес округлялся то туда, то сюда — на стенах стояли полосы
  const corner = sh(`${LENS}uniform float haze;
 vec3 px(ivec2 i){ivec2 s=textureSize(depth,0);i=clamp(i,ivec2(0),s-1);return vec3(((vec2(i)+.5)/vec2(s)*2.-1.)*lens.zw,1.)*far(texelFetch(depth,i,0).r);}
 vec3 at(vec2 u){return px(ivec2(floor(u*vec2(textureSize(depth,0)))));}
 void main(){ivec2 s0=textureSize(depth,0),i0=min(ivec2(gl_FragCoord.xy)*2,s0-1);vec3 p=px(i0);float d0=p.z;if(d0>1400.){gl_FragColor=vec4(1.);return;}
 vec2 w=(vec2(i0)+.5)/vec2(s0);vec3 r1=px(i0+ivec2(1,0))-p,l1=p-px(i0-ivec2(1,0)),u1=px(i0+ivec2(0,1))-p,b1=p-px(i0-ivec2(0,1));
 bvec2 lo=lessThan(i0,ivec2(2)),hi=greaterThan(i0,s0-3);vec3 dx=lo.x||!hi.x&&abs(r1.z)<abs(l1.z)?r1:l1,dy=lo.y||!hi.y&&abs(u1.z)<abs(b1.z)?u1:b1;vec3 N=normalize(cross(dy,dx));if(N.z>0.)N=-N;
 float R=.55+min(d0*.022,7.),s=0.,a0,j;{vec2 c=mod(gl_FragCoord.xy,4.);float n=mod(c.x*5.+c.y*4.+floor(c.y*.5)*3.,16.);a0=n*.3927;j=fract(n*.4375+.03);}
 for(int i=0;i<12;i++){float a=a0+float(i)*2.399,r=sqrt((float(i)+j)/12.)*R;vec2 uv=w+vec2(cos(a),sin(a))*r/d0/lens.zw*.5;if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))continue;vec3 q=at(uv)-p;float l=dot(q,q);s+=max(0.,dot(q,N)-.003*d0-.012*R)/(l+.05*R*R)*(1.-smoothstep(R*R*.8,R*R*1.9,l))*r;}
 float o=.32+.68*exp(-s*.62);gl_FragColor=vec4(mix(1.,o,exp(-d0*haze*2.)*(1.-smoothstep(900.,1400.,d0))));}`)
  const compose = sh(`${LENS}uniform sampler2D base,halo,wide,ao;uniform vec2 size;uniform float expo,warm,look,nooks,unlit;
 // Кривая AgX (Трой Соботка, приближение Бенджамина Ренша): яркое не выгорает в чистый цвет, тени остаются тенями
 vec3 agx(vec3 c){c=mat3(.842479062,.0423282423,.0423756550,.0784336,.878468636,.0784336,.0792237451,.0791661275,.879142974)*c;c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 a=c*c,b=a*a;c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232;
 float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.42));l=pow(max(l,0.),1.42);c=l+(c-l)*1.5;return clamp(mat3(1.196879005,-.0528968518,-.0529716355,-.0980208811,1.151903130,-.0980434501,-.0990297441,-.0989611768,1.151073673)*c,0.,1.);}
 // Сглаживание тени: соседа сравниваем с продолжением своей плоскости (глубина на ней линейна), иначе на стенах под углом усреднять было бы нечего
 float soft(vec4 t){vec3 c=t.rgb;ivec2 n=textureSize(depth,0),m=textureSize(ao,0)-1,i=min(ivec2(v*vec2(n)),n-1),o=(i+1)/2-1;vec2 e=1./vec2(n);float z=texelFetch(depth,i,0).r,d0=far(z),s=0.,w=0.;vec2 a=vec2(texture2D(depth,v+vec2(e.x,0.)).r,texture2D(depth,v+vec2(0.,e.y)).r)-z,b=z-vec2(texture2D(depth,v-vec2(e.x,0.)).r,texture2D(depth,v-vec2(0.,e.y)).r),g=mix(b,a,step(abs(a),abs(b)));for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){ivec2 j=clamp(o+ivec2(x,y),ivec2(0),m),u=min(j*2,n-1);float k=1./(1.+abs(far(texelFetch(depth,u,0).r)-far(min(z+dot(g,vec2(u-i)),.999999)))/(.02*d0+.05)*6.);s+=texelFetch(ao,j,0).r*k;w+=k;}return mix(s/w,1.,max(smoothstep(1.05,1.35,t.a),smoothstep(.7,2.6,max(c.r,max(c.g,c.b)))*max(unlit,.35)));}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){float r=length((v-.5)*size/size.y);vec4 c0=texture2D(base,v);vec3 c=c0.rgb;if(look*nooks>.5)c*=soft(c0);c+=texture2D(halo,v).rgb*.35+texture2D(wide,v).rgb*.4;
 vec3 col=pow(aces(c*expo),vec3(1./2.2));if(look>.5)col=mix(col,agx(c*expo*2.35),.45);float l=dot(col,vec3(.3,.59,.11));
 col=mix(vec3(l),col,1.08);col*=mix(vec3(.96,.98,1.05),vec3(1.05,1.,.93),smoothstep(.15,.8,l)*warm+(1.-warm)*.5);
 col*=1.-.26*smoothstep(.45,1.25,r);float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(look>1.5?vec3(soft(vec4(0.,0.,0.,c0.a))):col+(g-.5)*.008,1.);}`)
  const pass = (m, i, o, x = 0, y = 0) => { uniforms.src.value = i.texture; uniforms.texel.value.set(x / i.width, y / i.height); quad.material = m; r.setRenderTarget(o); r.render(scene, cam) }
  return {
    uniforms, raw,
    resize(w, h) { uniforms.size.value.set(w, h); for (const [t, k] of [[raw, 1], [a, 3], [b, 3], [wide, 9], [tmp, 9], [shadeT, 2]]) t.setSize(Math.ceil(w / k), Math.ceil(h / k)) },
    // Камера и дымка этого кадра; look: 0 — прежняя картинка, 1 — новая; nooks: 0 — без тени в углах, для медленных устройств
    aim(cam3, haze, night) { const h = Math.tan((cam3.fov * Math.PI) / 360); uniforms.lens.value.set(cam3.near, cam3.far, h * cam3.aspect, h); uniforms.haze.value = haze; uniforms.unlit.value = night },
    finish() {
      const shOn = r.shadowMap.enabled; r.shadowMap.enabled = false
      if (uniforms.look.value && uniforms.nooks.value) pass(corner, raw, shadeT)
      pass(bright, raw, a); pass(blur, a, b, 1); pass(blur, b, a, 0, 1); pass(blur, a, tmp, 3); pass(blur, tmp, wide, 0, 1); pass(compose, raw, null)
      r.shadowMap.enabled = shOn
    },
  }
}
