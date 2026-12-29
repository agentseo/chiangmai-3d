// Звук самолётов: гул и свист считаются на ходу из шума и волн, записей нет. Звук идёт до слушателя со скоростью 340 м/с, поэтому запаздывает и сам меняет тон на пролёте
const SPEED = 340, VOICES = 3
export function engines() {
  let ac = null, out, noise, voices = [], awake = false, quiet = 0, wanted = true
  // Браузер разрешает звук только внутри нажатия, поэтому заводим его прямо здесь; тишину потом выключит update()
  const wake = () => { awake = true; if (!wanted) return; if (!ac) make(); if (ac.state === 'suspended' && !document.hidden) ac.resume() }; for (const e of ['pointerdown', 'keydown']) addEventListener(e, wake)
  // Свёрнутая вкладка кадров не рисует, и сам update() звук не остановит
  addEventListener('visibilitychange', () => { if (document.hidden && ac?.state === 'running') ac.suspend() })
  const make = () => {
    ac = new AudioContext(); out = ac.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 5; const master = ac.createGain(); master.gain.value = 0.8; out.connect(master); master.connect(ac.destination)
    noise = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = b * 0.985 + w * 0.015; d[i] = b * 5 + w * 0.22 }
    const g = (v = 0) => { const n = ac.createGain(); n.gain.value = v; return n }, f = (type, hz, q = 0.7) => { const n = ac.createBiquadFilter(); n.type = type; n.frequency.value = hz; n.Q.value = q; return n }
    for (let i = 0; i < VOICES; i++) {
      // Источник: рёв струи, низкий гул, свист вентилятора; у винтового — удары лопастей. Потом задержка по расстоянию, глухота воздуха и громкость
      const src = ac.createBufferSource(); src.buffer = noise; src.loop = true; src.loopStart = i * 0.7; const roar = f('lowpass', 900), rg = g(), rum = f('lowpass', 110), ug = g(), fan = ac.createOscillator(), fg = g(), blade = ac.createOscillator(), bg = g(), hush = f('lowpass', 600), lag = ac.createDelay(24), dull = f('lowpass', 8000), vol = g(), pan = ac.createStereoPanner()
      fan.type = 'triangle'; blade.type = 'sawtooth'; blade.frequency.value = 102; src.connect(roar); roar.connect(rg); src.connect(rum); rum.connect(ug); fan.connect(fg); blade.connect(hush); hush.connect(bg); for (const n of [rg, ug, fg, bg]) n.connect(lag); lag.connect(dull); dull.connect(vol); vol.connect(pan); pan.connect(out); src.start(0, i * 0.7); fan.start(); blade.start()
      voices.push({ id: -1, d: 0, roar, rg, ug, fan, fg, blade, bg, lag, dull, vol, pan, bump: -1 })
    }
  }
  // Визг колёс при касании
  const screech = (v, at) => { for (const k of [0, 0.16]) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; b.type = 'bandpass'; b.frequency.value = 1500 + k * 1200; b.Q.value = 5; g.gain.setValueAtTime(0.0001, at + k); g.gain.linearRampToValueAtTime(1.6, at + k + 0.03); g.gain.exponentialRampToValueAtTime(0.001, at + k + 0.5); s.connect(b); b.connect(g); g.connect(v.lag); s.start(at + k, 0.5, 0.6) } }
  const loud = (o, d) => (0.06 + o.power) * (o.y > 5 || o.v > 40 ? 1.25 : 1) / (1 + (d / 170) ** 1.55)
  return {
    get level() { return ac?.state === 'running' ? voices.map((v) => v.vol.gain.value) : [] }, get state() { return ac?.state || 'none' }, get heard() { return voices.map((v) => v.id) },
    update(list, cam, dt, on) {
      wanted = on
      const e = cam.matrixWorld.elements, p = cam.position, all = on && !document.hidden ? list.map((o) => { const d = Math.hypot(o.x - p.x, o.y + 3 - p.y, o.z - p.z); return { o, d, g: loud(o, d) } }).filter((q) => q.g > 0.004).sort((a, b) => b.g - a.g).slice(0, VOICES) : []
      if (!all.length) { quiet += dt; if (ac?.state === 'running') { for (const v of voices) v.vol.gain.setTargetAtTime(0, ac.currentTime, 0.2); if (quiet > 1.5) ac.suspend() } return }
      if (!awake) return; quiet = 0; if (!ac) make(); if (ac.state !== 'running') { ac.resume(); return }
      const now = ac.currentTime, set = (a, v, k = 0.12) => a.setTargetAtTime(v, now, k)
      for (const v of voices) if (v.id >= 0 && !all.some((q) => q.o.id === v.id)) { set(v.vol.gain, 0, 0.15); v.id = -1; v.free = now + 0.6 }
      for (const { o, d, g } of all) {
        let v = voices.find((q) => q.id === o.id), fresh = false; if (!v) { v = voices.find((q) => q.id < 0 && now >= (q.free || 0)); if (!v) continue; v.id = o.id; v.bump = o.bump; fresh = true }
        // Камера перескочила далеко: задержку меняем сразу и в тишине, иначе звук взвоет
        const jump = fresh || Math.abs(d - v.d) > Math.max(12, 160 * dt + 4) * 2; v.d = d; if (jump) { set(v.vol.gain, 0, 0.012); v.lag.delayTime.cancelScheduledValues(now); v.lag.delayTime.setValueAtTime(d / SPEED, now + 0.07); v.mute = now + 0.12 } else if (now >= (v.mute || 0)) set(v.lag.delayTime, d / SPEED, 0.04)
        const P = o.power, prop = o.kind === 'prop'; set(v.roar.frequency, 260 + 1500 * P); set(v.rg.gain, prop ? 0.3 * P : 0.15 + 0.85 * P); set(v.ug.gain, 0.4 + 2.2 * P); set(v.fan.frequency, prop ? 900 : 1150 + 1500 * P); set(v.fg.gain, prop ? 0.004 : 0.05 * (1 - 0.55 * P)); set(v.blade.frequency, 88 + 24 * P); set(v.bg.gain, prop ? 0.2 + 0.5 * P : 0)
        set(v.dull.frequency, 350 + 9500 * Math.exp(-d / 420)); if (now >= (v.mute || 0)) set(v.vol.gain, Math.min(1.1, g * 1.5), 0.1); const side = ((o.x - p.x) * e[0] + (o.y - p.y) * e[1] + (o.z - p.z) * e[2]) / Math.max(d, 1); set(v.pan.pan, side * 0.8 * Math.min(1, d / 30))
        if (o.bump !== undefined && o.bump !== v.bump) { v.bump = o.bump; screech(v, now) }
      }
    }
  }
}
