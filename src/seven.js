// Двери 7-Eleven: подошёл — створки разъехались, динь-дон и приветствие. Звук считается на ходу, чужой записи здесь нет
import * as T from 'three'
import { merge, brick, lod, patch, painted, mat4, writeMat4, live, NOISE } from './util.js'
export const OPEN = 5, CLOSE = 7, WIDE = 3.1
const LEAF = 0.86, TOP = 2.3, NEAR = 130, CAP = 24, TALL = TOP + 0.42, LOW = 2.15
const SLIDE = [0]; for (let i = 1; i <= 12; i++) SLIDE.push(i / 2, -i / 2)
// Где стоит дверь: под вывеской, но целиком на своей стене. hit(x, z) — дом, road(x, z) — проезжая часть
export function placeDoors(boards, hit, road = () => false) {
  const list = [], skipped = []
  for (const s of boards) {
    if (!s.seven) continue
    if (list.some((d) => Math.hypot(d.x - s.x, d.z - s.z) < 9)) { skipped.push([s, 'вторая вывеска того же магазина']); continue }
    // Доска вывески отстоит от стены на 21 см
    const nx = Math.sin(s.yaw), nz = Math.cos(s.yaw), tx = nz, tz = -nx, wx = s.x - nx * 0.21, wz = s.z - nz * 0.21; let at = null, best = 0
    // Второй заход — без своей вывески: если дверь мешает только она, на её месте встаёт портал с полосами магазина
    for (const own of [true, false]) { if (at) break
    // Портал 2,72 м не лезет ни на вывески, ни под крышу: ищем место с полной высотой, иначе берём лучшее и делаем дверь пониже
    for (const q of SLIDE) {
      const p = (t, d) => [wx + tx * (q + t) + nx * d, wz + tz * (q + t) + nz * d], half = WIDE / 2
      if ([-half, -half / 2, 0, half / 2, half].every((t) => hit(...p(t, -0.25), 1.2) && !hit(...p(t, 0.45), 1.2) && !hit(...p(t, 1.6), 1.2) && !road(...p(t, 0.5)))) {
        let h = TALL; while (h > LOW && ![-half, 0, half].every((t) => hit(...p(t, -0.25), h + 0.05))) h -= 0.05
        for (const b of boards) if ((own || b !== s) && !b.gone && Math.abs(b.x - wx) < 14 && Math.abs(b.z - wz) < 14) { const dx = b.x - p(0, 0)[0], dz = b.z - p(0, 0)[1], along = Math.abs(dx * tx + dz * tz), c = Math.abs(Math.cos(b.yaw - s.yaw)); if (Math.abs(dx * nx + dz * nz) < 1 && along < half + (b.W / 2) * c + 0.05) h = Math.min(h, b.y - b.h / 2 - 0.03) }
        h = Math.min(1, h / TALL); if (h * TALL >= LOW && h > best + 0.02) { best = h; at = p(0, 0) } if (h > 0.98) break
      }
    }
      if (at && !own) s.gone = true
    }
    at ? list.push({ x: at[0], z: at[1], h: best, yaw: s.yaw, nx, nz, k: 0, want: 0, rang: -1e9 }) : skipped.push([s, 'нет ровной стены три метра'])
  }
  return { list, skipped }
}
// Магазин за дверью: луч взгляда продолжаем до полок, холодильников и пола. Геометрии у него нет
const SHOP = `vec3 ware(vec2 i){vec3 k=vec3(hs(i),hs(i+3.),hs(i+7.));return .16+.7*mix(vec3(dot(k,vec3(.33))),k,.62);}
vec3 shop(vec3 p,vec3 rd){
 vec3 lo=vec3(-3.4,0.,-6.),hi=vec3(3.4,2.75,0.);rd+=(step(0.,rd)*2.-1.)*1e-4;vec3 q=(mix(lo,hi,step(vec3(0.),rd))-p)/rd;float d=min(q.x,min(q.y,q.z));vec3 h=p+rd*d,c=vec3(.93);
 if(d==q.y){if(rd.y>0.)c=vec3(.86)+.9*step(abs(fract(h.x/2.2+.5)-.5),.06);else{vec2 e=abs(fract(h.xz/.6)-.5);c=vec3(.82,.83,.8)*(1.-.12*step(.485,max(e.x,e.y)));}}
 else if(d==q.z){float n=floor(h.x/.75),e=abs(fract(h.x/.75)-.5);c=vec3(.8,.9,.95);vec2 g=vec2(h.x/.11,h.y/.36),i=floor(g);if(h.y>.25&&h.y<2.05){vec3 k=ware(i);c=mix(vec3(.78,.88,.94),k,step(abs(fract(g.x)-.5),.36)*step(fract(g.y),.66));c=mix(c,vec3(.25,.28,.3),step(.47,e));}else if(h.y>2.05)c=mix(vec3(.05,.45,.25),vec3(.95,.5,.12),step(2.3,h.y));}
 else{vec2 g=vec2(h.z/.17,h.y/.4),i=floor(g);if(h.y>.2&&h.y<2.){vec3 k=ware(i+11.);c=mix(vec3(.9),k,step(fract(g.y),.68)*step(abs(fract(g.x)-.5),.42));}}
 // Стеллаж посередине слева, касса справа и продавец за ней
 for(int j=1;j>=0;j--){float z=-2.3-1.5*float(j),k=(z-p.z)/rd.z;if(k>0.&&k<d){vec3 u=p+rd*k;if(u.x>-2.6&&u.x<-.25&&u.y<1.45){d=k;vec2 g=vec2(u.x/.14,u.y/.34),i=floor(g)+float(j)*31.;vec3 w=ware(i+2.);c=mix(vec3(.88),w,step(fract(g.y),.7)*step(abs(fract(g.x)-.5),.43)*step(.14,u.y));}}}
 {float k=(-2.75-p.z)/rd.z;if(k>0.&&k<d){vec2 u=(p+rd*k).xy-vec2(1.35,0.);float head=length((u-vec2(0.,1.56))*vec2(1.,.85)),body=max(abs(u.x)-.23+.1*smoothstep(1.2,1.42,u.y),abs(u.y-.95)-.47);if(head<.12||body<0.){d=k;c=head<.12?(u.y>1.6||abs(u.x)>.1?vec3(.05,.04,.04):vec3(.74,.53,.4)):u.y>1.36&&abs(u.x)<.05?vec3(.74,.53,.4):abs(u.y-1.22)<.05?vec3(.9,.25,.12):abs(u.y-1.1)<.05?vec3(.95,.55,.15):vec3(.05,.42,.25);}}}
 {float k=(-2.2-p.z)/rd.z;if(k>0.&&k<d){vec3 u=p+rd*k;if(u.x>.55&&u.x<3.4&&u.y<1.02){d=k;c=u.y>.96?vec3(.95):u.y>.62&&u.y<.68?vec3(.92,.3,.12):u.y>.54&&u.y<.6?vec3(.95,.55,.15):vec3(.06,.46,.27);}}}
 return c*(1.06-.05*d);}
`
export function sevens(scene, { list, skipped }, sound) {
  const W = WIDE / 2, white = 0xf1f1ec, steel = 0xb9bec0
  // Портал: белая рама глубиной 46 см и полосы магазина над дверью
  lod(scene, 'seven', painted('seven', { paint: true, roughness: 0.55, flood: 0.6 }), list.map((d) => [mat4(d.x, 0, d.z, d.yaw, 1, d.h, 1)]), [[320, merge([
    brick(-W + 0.06, TOP / 2, 0.23, 0.12, TOP, 0.46, white), brick(W - 0.06, TOP / 2, 0.23, 0.12, TOP, 0.46, white), brick(0, TOP + 0.21, 0.23, WIDE, 0.42, 0.46, white),
    brick(0, TOP + 0.34, 0.465, WIDE, 0.1, 0.012, 0xf08a24), brick(0, TOP + 0.21, 0.465, WIDE, 0.1, 0.012, 0x0f8a4c), brick(0, TOP + 0.08, 0.465, WIDE, 0.1, 0.012, 0xd8322a),
    brick(-LEAF - 0.02, TOP / 2, 0.29, 0.05, TOP, 0.05, steel), brick(LEAF + 0.02, TOP / 2, 0.29, 0.05, TOP, 0.05, steel), brick(0, 0.02, 0.28, WIDE, 0.04, 0.56, 0x8d8a84), brick(0, TOP - 0.05, 0.34, WIDE - 0.24, 0.1, 0.1, steel)])]], { shadow: 1 })
  // Зал, боковые стёкла и створки — только у ближних магазинов
  const add = (g, m, n, name) => { const q = new T.InstancedMesh(g, m, n); q.name = name; q.frustumCulled = false; q.count = 0; scene.add(live(q)); return q }
  const hall = patch(new T.MeshStandardMaterial({ roughness: 1 }), 'sevenhall', {
    vert: 'varying vec3 vP,vC;\n', vertex: { begin_vertex: '#include <begin_vertex>\n vP=position;vec3 c1=instanceMatrix[1].xyz;vC=(cameraPosition-instanceMatrix[3].xyz)*mat3(instanceMatrix)/vec3(1.,dot(c1,c1),1.);' }, frag: 'varying vec3 vP,vC;\n' + NOISE + SHOP,
    fragment: { color_fragment: 'vec3 sh=shop(vec3(vP.xy,0.),normalize(vP-vC));diffuseColor.rgb=sh*.25;', emissivemap_fragment: ' totalEmissiveRadiance+=sh*sh*mix(.62,.8,night);' } })
  const glass = new T.MeshStandardMaterial({ color: 0xbfd8d6, transparent: true, opacity: 0.2, roughness: 0.08, metalness: 0.2, depthWrite: false })
  const room = add(new T.PlaneGeometry(WIDE - 0.24, TOP).translate(0, TOP / 2, 0.2), hall, CAP, 'sevenhall'), leaf = merge([brick(0, TOP / 2, 0, 1, TOP - 0.1, 0.02, 0xffffff)])
  const panes = add(leaf, glass, CAP * 4, 'sevenglass')
  // Рама створки и наклейка на уровне глаз: полосы, чтобы в стекло не входили лбом
  const frame = add(merge([brick(-LEAF / 2 + 0.025, TOP / 2, 0, 0.05, TOP - 0.1, 0.045, steel), brick(LEAF / 2 - 0.025, TOP / 2, 0, 0.05, TOP - 0.1, 0.045, steel), brick(0, 0.1, 0, LEAF, 0.1, 0.045, steel), brick(0, TOP - 0.13, 0, LEAF, 0.06, 0.045, steel), brick(0, 1.32, 0, LEAF - 0.1, 0.035, 0.026, 0xf08a24), brick(0, 1.28, 0, LEAF - 0.1, 0.035, 0.026, 0x0f8a4c), brick(0, 1.24, 0, LEAF - 0.1, 0.035, 0.026, 0xd8322a)]), painted('sevenleaf', { paint: true, roughness: 0.5 }), CAP * 2, 'sevenleaf')
  const bell = chime(sound), put = (m, d, t, z, sx = 1) => writeMat4(m.instanceMatrix.array, m.count++ * 16, d.x + d.nz * t + d.nx * z, 0, d.z - d.nx * t + d.nz * z, d.yaw, sx, d.h, 1)
  let ex = 1e9, ez = 0, high = true, near = []
  const draw = () => { for (const m of [room, panes, frame]) m.count = 0; for (const d of near) { const s = LEAF / 2 + d.k * (LEAF - 0.18); put(room, d, 0, 0); const side = W - 0.12 - LEAF; for (const e of [-1, 1]) { put(panes, d, e * (LEAF + side / 2), 0.29, side); put(panes, d, e * s, 0.36, LEAF - 0.06); put(frame, d, e * s, 0.36) } } for (const m of [room, panes, frame]) m.instanceMatrix.needsUpdate = true }
  return {
    list, skipped, bell, get near() { return near },
    update(dt, eye, now) {
      if (!sound()) bell.quiet(); const up = eye.y > 90; let dirty = false
      if (up !== high || Math.hypot(eye.x - ex, eye.z - ez) > 4) { high = up; ex = eye.x; ez = eye.z; near = up ? [] : list.map((d) => [Math.hypot(d.x - ex, d.z - ez), d]).filter((q) => q[0] < NEAR).sort((a, b) => a[0] - b[0]).slice(0, CAP).map((q) => q[1]); dirty = true }
      for (const d of near) {
        const dx = eye.x - d.x, dz = eye.z - d.z, far = Math.hypot(dx, dz), front = dx * d.nx + dz * d.nz > 0 && eye.y < 4
        if (!d.want && front && far < OPEN) { d.want = 1; if (now - d.rang > 6) { d.rang = now; bell.ring() } } else if (d.want && (!front || far > CLOSE)) d.want = 0
        if (d.k !== d.want) { d.k = d.want > d.k ? Math.min(1, d.k + dt / 0.75) : Math.max(0, d.k - dt / 1.1); dirty = true }
      }
      if (dirty) draw()
    },
  }
}
// Динь-дон и «Hello! สวัสดีค่ะ» голосом браузера. Экскурсию вслух не перебиваем
function chime(sound) {
  let ac = null, out = null, words = 0, mine = 0, awake = false, rings = 0; const synth = window.speechSynthesis
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { awake = true })
  const note = (f, t, vol) => { for (const [k, v, len] of [[1, 1, 1.1], [2, 0.32, 0.6], [3.01, 0.12, 0.3]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * k; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0005, t + len); o.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.05) } }
  const say = () => { if (!synth || synth.speaking || synth.pending) return; const all = synth.getVoices(), of = (l) => all.find((v) => v.lang.toLowerCase().startsWith(l) && /natural|online|female/i.test(v.name)) || all.find((v) => v.lang.toLowerCase().startsWith(l)); for (const [l, s] of [['en', 'Hello!'], ['th', 'สวัสดีค่ะ']]) { const v = of(l); if (!v) continue; const u = new SpeechSynthesisUtterance(s); u.voice = v; u.lang = v.lang; u.pitch = 1.25; u.volume = 0.8; mine++; u.onend = u.onerror = () => { mine = Math.max(0, mine - 1) }; synth.speak(u) } }
  // Звук выключили, открыли карту или ушли со вкладки: обрываем сразу, чужую речь не трогаем
  const quiet = () => { clearTimeout(words); if (mine) { mine = 0; synth.cancel() } if (out) { out.disconnect(); out = null; ac.suspend() } }
  document.addEventListener('visibilitychange', () => document.hidden && quiet())
  return { quiet, get live() { return !!out }, get rings() { return rings }, get state() { return ac?.state || 'none' },
    ring() { if (!sound() || !awake || document.hidden) return; ac ||= new AudioContext(); ac.resume(); if (!out) { out = ac.createGain(); out.connect(ac.destination) } rings++; const t = ac.currentTime + 0.03; note(1318.5, t, 0.16); note(1046.5, t + 0.42, 0.16); clearTimeout(words); words = setTimeout(() => sound() && !document.hidden && say(), 950); clearTimeout(ac.rest); ac.rest = setTimeout(() => ac.suspend(), 3000) } }
}
