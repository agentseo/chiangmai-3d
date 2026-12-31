// Счётчик посещений (web/api/stat.mjs): заход и сколько секунд страница была на виду. Ни cookie, ни номера посетителя:
// в браузере лежит только дата прошлого захода, чтобы не считать человека дважды за день
export function visits(lang) {
  const send = (o) => { try { navigator.sendBeacon('/api/stat', JSON.stringify(o)) } catch { /* счётчик не важнее города */ } }
  let was = null; const day = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); try { was = localStorage.getItem('cm-day'); localStorage.setItem('cm-day', day) } catch { /* хранилище закрыто */ }
  send({ open: 1, day: +(was !== day), fresh: +!was, phone: +matchMedia('(pointer: coarse)').matches, lang, from: new URLSearchParams(location.search).get('from') || undefined })
  let since = document.hidden ? 0 : performance.now(), sum = 0, sent = 0; const said = {}
  const flush = () => { if (since) sum += (performance.now() - since) / 1000; since = 0; const o = { sec: Math.floor(sum - sent) }; if (o.sec < 1) return; sent += o.sec; for (const [k, v] of [['min1', 60], ['min5', 300]]) if (sum >= v && !said[k]) o[k] = said[k] = 1; send(o) }
  // Отметки в 1 и 5 минут шлём сразу: телефон может закрыть вкладку без предупреждения
  setInterval(() => { const now = sum + (since ? (performance.now() - since) / 1000 : 0); if ((now >= 60 && !said.min1) || (now >= 300 && !said.min5)) { flush(); if (!document.hidden) since = performance.now() } }, 5000)
  document.addEventListener('visibilitychange', () => { document.hidden ? flush() : (since = performance.now()) }); addEventListener('pagehide', flush)
}
