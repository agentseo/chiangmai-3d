// Музыка у баров: играется на ходу из простых волн, без чужих записей. Громче вблизи, издалека глухо
const f = (n) => 440 * 2 ** ((n - 69) / 12), SONG = {
  vinyl: { bpm: 84, swing: 0.16, kick: [0, 7, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], bass: [[33, 0, 6, 10], [29, 0, 6, 10], [31, 0, 6, 10], [28, 0, 7, 11]], pad: [[57, 60, 64, 67], [57, 60, 65, 69], [55, 59, 62, 66], [56, 59, 62, 64]] },
  jazz: { bpm: 128, swing: 0.3, kick: [], snare: [], hat: [0, 4, 6, 8, 12, 14], walk: [[38, 41, 45, 43], [43, 47, 50, 49], [36, 40, 43, 45], [45, 43, 41, 40]], solo: [62, 65, 67, 69, 72, 74, 77] },
  club: { bpm: 124, swing: 0, kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], bass: [[33, 2, 6, 10, 14], [33, 2, 6, 10, 14], [36, 2, 6, 10, 14], [31, 2, 6, 10, 14]], pad: [[69, 72, 76], [69, 72, 76], [67, 72, 76], [67, 71, 74]] } }
export function tunes() {
  let ac = null, out, low, noise, name = null, step = 0, at = 0, on = true, awake = false; try { on = localStorage.getItem('sound') !== '0' } catch { /* без памяти браузера звук включён */ }
  const wake = () => { awake = true; if (ac?.state === 'suspended' && on) ac.resume() }; for (const e of ['pointerdown', 'keydown']) addEventListener(e, wake)
  const make = () => { ac = new AudioContext(); low = ac.createBiquadFilter(); low.type = 'lowpass'; out = ac.createGain(); out.gain.value = 0; low.connect(out); out.connect(ac.destination); noise = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
  const tone = (type, freq, t, len, vol, to) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len * 0.6); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + len); o.connect(g); g.connect(low); o.start(t); o.stop(t + len + 0.02) }
  const hiss = (t, len, vol, hz) => { const s = ac.createBufferSource(), g = ac.createGain(), h = ac.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = hz; s.buffer = noise; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len); s.connect(h); h.connect(g); g.connect(low); s.start(t, Math.random() * 0.2, len + 0.02) }
  const play = (s, n, t) => { const i = n % 16, bar = (n >> 4) % 4, beat = 60 / s.bpm; if (s.kick.includes(i)) tone('sine', 120, t, 0.28, 0.5, 42); if (s.snare.includes(i)) hiss(t, 0.16, 0.16, 1400); if (s.hat.includes(i)) hiss(t, name === 'jazz' ? 0.22 : 0.05, 0.05, 7000)
    if (s.bass?.[bar].indexOf(i, 1) > 0) tone('triangle', f(s.bass[bar][0]), t, 0.34, 0.34); if (s.walk && i % 4 === 0) tone('triangle', f(s.walk[bar][i / 4]), t, beat * 0.9, 0.36); if (s.pad && (i === 0 || (name === 'club' && i % 8 === 3))) for (const p of s.pad[bar]) tone('sine', f(p), t, name === 'club' ? 0.3 : beat * 3.4, 0.05); if (s.solo && i % 2 === 0 && Math.random() < 0.42) tone('sawtooth', f(s.solo[(Math.random() * 7) | 0]), t, 0.12 + Math.random() * 0.4, 0.05); if (name === 'vinyl' && Math.random() < 0.3) hiss(t + Math.random() * 0.1, 0.01, 0.05, 3000) }
  return { get on() { return on }, get playing() { return ac && out.gain.value > 0.01 ? name : null },
    toggle() { on = !on; try { localStorage.setItem('sound', on ? '1' : '0') } catch { /* см. выше */ } if (ac) on ? ac.resume() : ac.suspend(); return on },
    update(tune, d) {
      const vol = on && tune && d < 60 ? 0.55 * (1 - d / 60) ** 2 : 0; if (!ac) { if (!vol || !awake) return; make() } if (ac.state !== 'running') { if (vol && awake) ac.resume(); return }
      const now = ac.currentTime; out.gain.setTargetAtTime(document.hidden ? 0 : vol, now, 0.15); low.frequency.setTargetAtTime(500 + 9000 * Math.max(0, 1 - d / 28), now, 0.2); if (!vol) { if (out.gain.value < 0.002) { name = null; ac.suspend() } return }
      if (name !== tune) (name = tune), (step = 0), (at = now + 0.05); if (at < now) at = now + 0.02; const s = SONG[name], q = 60 / s.bpm / 4; while (at < now + 0.18) { play(s, step, at + (step % 4 === 2 ? s.swing * q : 0)); at += q; step++ }
    } }
}
