// Ступени качества по скорости кадра. Вниз: отражение → чёткость до 1 → тень в углах → чёткость 0,75. Вверх в обратном порядке.
// Возврат, после которого снова стало медленно, считается неудачным; после трёх неудач ступень больше не возвращаем.
const SLOW = 0.034, FAST = 0.02, CALM = 10000
export function pace(cap) {
  const s = { cap, scale: cap, fails: 0, drops: 0, calm: 0, rose: false }, one = Math.min(1, cap)
  // slow — сглаженная длина кадра в секундах; mirror — отражение рядом и включено; look, nooks — новый вид и тень в углах сейчас
  s.step = (slow, now, { mirror, look, nooks }) => {
    if (slow > SLOW) {
      if (mirror) { s.calm = now; return 'mirror' }
      if (s.scale <= 1 && look && nooks) { s.drops++; s.calm = now; return 'dark' }
      if (s.scale > 0.75) { s.scale = Math.max(0.75, s.scale - 0.25); if (s.rose) s.fails++; s.rose = false; s.calm = now; return 'size' }
    } else if (slow < FAST && now - s.calm > CALM) {
      const up = s.scale < cap && s.fails < 3, shade = look && !nooks && s.drops > 0 && s.drops < 3 && s.scale >= one
      if (shade) { s.calm = now; return 'shade' }
      if (up) { s.scale = Math.min(cap, s.scale + 0.25); s.rose = true; s.calm = now; return 'size' }
    }
    return ''
  }
  return s
}
