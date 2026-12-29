// Облик храмов по фотографиям из их статей в Википедии (tools/wiki.mjs кладёт фото в raw/refs/wiki).
// r — черепица, t — кромки крыши, k — чофа и завитки, w — стены, p — колонны, g — филёнки фронтона, b — фон фронтона, s — наги у лестницы,
// crown — корона на коньке, up — второй этаж у зала рядом с точкой, silver — серебряный зал рядом с точкой, rib — дощатые стены
// c — вид главного чеди, h — его высота в метрах, cs — вид остальных чеди
import { pairs } from './city.js'
import { inside } from './util.js'
const G = 0xc98d35, G2 = 0xdfab4c, W = 0xf2ece0, TEAK = 0x4a2a1a, RED = 0x7c1d1a, OCHRE = [0xb98a35, 0x9c7029], RUST = 0x8a4a30, CLAY = 0xa8542f, BROWN = 0x5c3a2c, DARK = 0x453630, GREY = 0xb9b4a8, GREEN = 0x3f7a52
export const LOOK = {
  'Wat Dok Ueang': { r: RUST, t: G, w: W }, 'Wat Santitham': { r: 0xb04a2c, t: 0xc8553a, w: W, c: 'liem', h: 30, far: 60 }, 'Wat Loi Khro': { r: CLAY, t: G, w: W },
  'Wat Chiang Yuen': { r: DARK, t: G, w: W, c: 'steps', tone: [W, G2, 12] }, 'Wat Chet Yot': { r: BROWN, t: G, w: W, c: 'spires', h: 19, cs: 'prasat' },
  'Wat Suan Dok': { r: 0x6a4a3a, t: 0x8a6a4a, k: G, w: W, p: 0x8a3a24, tall: 0.52, c: 'suan', h: 34, cs: 'white' }, 'Wat Hua Fai': { r: BROWN, t: G, w: W, p: G, s: W }, 'Wat Chiang Chom': { r: 0x4f3a32, t: 0xe0cfa8, k: G2, w: 0x9a3524, p: 0xb5442c, c: 'rings', tone: [0xa8743f, 0xc48f45], h: 18 },
  'Wat Nantharam': { r: RUST, t: G, c: 'burma', h: 22 }, 'Wat Phuak Pia': { r: 0xa5482e, t: 0xe6d3a4, k: 0xe6d3a4, w: W, g: [0xd9bd84, 0xc7a566], p: 0xe0c890, b: 0x9c2f24 }, 'Wat That Kham': { r: RUST, t: G, w: W, s: G, c: 'steps', tone: [0xc9c4b6, G2, 8, 1] },
  'Wat Muen Ngoen Kong': { r: RUST, t: G2, g: OCHRE, w: W, p: 0xb02a20 }, 'Wat Methang': { r: CLAY, t: 0xe9e2d2, w: W, g: [0xe9e2d2, 0xd6c9a6], b: 0xcfc6b4 }, 'Wat Phra Khru': { r: 0x7a4030, t: 0xf0e6cc, k: G2, w: W, g: OCHRE, s: W },
  'Wat Dok Kham': { r: RUST, t: G2, w: W, g: OCHRE }, 'Wat Lok Moli': { r: 0x4c443f, t: 0x7d7166, k: GREY, w: 0xe4dfd4, tall: 0.8, p: 0x5a4032, g: [0x6d5138, 0x584030], b: 0x3a2a20, s: GREY, c: 'prasat', h: 24 },
  'Wat Buppharam': { r: 0x4a3c35, t: G, k: G2, w: TEAK, rib: 1, g: OCHRE, s: W, c: 'steps', tone: [0xe6e0d2, G2, 16, 1] }, 'Wat Chedi Luang': { r: BROWN, t: G, k: G2, g: OCHRE, s: 0xc7a24a },
  'Wat Chiang Man': { r: 0x7a4a34, t: G, k: G2, g: OCHRE, b: 0x4a2a18, w: W, p: G }, 'Wat Phra Sing': { r: 0x70412f, t: G, k: G2, g: OCHRE, b: 0x4a2418, c: 'gold', cs: 'gold' }, 'Wat Ket Karam': { r: 0x94502f, t: 0xc99a4e, g: [0xc08a44, 0xa06c32], w: W, p: 0xb08040, s: 0x9a6a3a, c: 'half' },
  'Wat Chet Lin': { r: 0xa65f45, t: 0xcfc8ba, k: 0xd9d3c6, w: W, p: 0x3d2a1e, g: [0x5a4634, 0x46362a], b: 0x2e2119 }, 'Wat Duang Di': { r: 0x4a3830, t: 0xe2dccd, k: G, w: W, g: OCHRE, c: 'half', tone: [0xe9e4d8] }, 'Wat Panping': { r: 0xa84e30, t: 0xd6a94e, k: G2, w: W, p: 0xa82a20, g: OCHRE, s: W, c: 'gold' },
  'Wat Lamchang': { r: RUST, t: G2, k: G2, g: OCHRE, w: 0xe3d8bf, up: [389, -507], c: 'mound', h: 6 }, 'Wat Chaisi Phum': { r: 0xb0532e, t: G2, k: G2, g: [0xd9a03c, 0xc0852c], b: 0x8a4a1c, w: 0xeccf90, p: G, c: 'gold' }, 'Wat Chomphu': { r: 0x74422f, t: G, w: W, c: 'gold' },
  'Wat Muen Tum': { r: 0x5a4034, t: 0xcf9d46, k: G2, w: W, g: OCHRE, door: 0xb81c18, c: 'white' }, 'Wat Phan On': { r: 0xa8452a, t: 0xe0b45a, k: G2, w: 0xd9b26a, p: 0xc08a3a, g: OCHRE, b: 0x9c2f24, up: [439, 78], c: 'gold', h: 15, base: 8 }, 'Wat Samphao': { r: 0x7e3424, t: G2, k: G2, w: 0xe8d9b4, g: OCHRE, s: W },
  'Wat Umong Maha Therachan': { r: DARK, t: GREEN, k: G, w: W, g: [0x6d5a3a, 0x57472e], b: 0x2c241c, p: 0x3f3428, s: W, c: 'prasat' }, 'Wat Inthakin Sadue Muang': { r: 0x3e312b, t: G2, k: G2, w: 0x2c2019, p: G, g: OCHRE, b: 0x2c1c14, s: 0xd6d1c6, crown: 1, c: 'brickgold' }, 'Wat Saen Mueang Ma Luang': { r: 0x5a3c2c, t: G2, k: G2, w: W, p: G, g: [0xd09a3a, 0xb07c28], b: 0x7a4a18, s: G, crown: 1, c: 'half' },
  'Wat Mo Kham Tuang': { r: BROWN, t: 0x5f8a5a, k: 0x7fa06a, w: W, g: [0xb7ad8a, 0x9c916e], b: 0x4a4434, p: 0x8f8566, s: 0x6a8a60 }, 'Wat Khuan Khama': { r: 0x7a4632, t: G2, k: G2, w: W, g: [0x9a9a4a, 0x7c8a42], b: 0x5a6a34, p: G }, 'Wat Ratcha Monthian': { r: RUST, t: G2, k: G2, w: W, p: G, g: OCHRE, crown: 1 },
  'Wat Pha Bong': { r: 0xb8602f, t: 0xd8a24a, w: W, g: OCHRE }, 'Wat Si Koet': { r: RUST, t: G2, w: W, g: OCHRE }, 'Wat Muen Lan': { r: RUST, t: G, w: W, c: 'steps', tone: [0xd8cfba, G2, 8, 1] }, 'Wat Tung Yu': { r: 0x6a3a2a, t: G2, k: G2, w: 0xead9ac, p: G, g: OCHRE },
  'Wat Pa Phrao Nai': { r: 0xb06a48, t: 0xb08a58, k: G, w: W, g: [0x9c7444, 0x7e5c36] }, 'Wat Chai Prakiat': { r: 0x5c4434, t: 0x6fae5a, k: G2, w: W, g: OCHRE, b: 0x4a3018, s: 0xd9d2a8, c: 'white' }, 'Wat Yang Kuang': { r: BROWN, t: G, w: W, c: 'steps', tone: [W, G2, 8, 0, 5] },
  'Wat Pan Sao': { c: 'rings', tone: [0x6e4a38, 0x8a5c44], h: 17 }, 'Wat Prasat': { r: 0x3f3a37, t: 0x8c857b, k: 0x9a9388, w: 0xece8de, g: [0x5c5348, 0x484038], b: 0x2c2823, p: 0x4a3f35, s: 0x8c867a }, 'Wat Phuak Taem': { r: BROWN, t: G, w: W, c: 'bands' }, 'Wat Phuak Hong': { r: 0xb55f3c, t: 0x7f9f7a, k: 0x8fae88, w: W, g: OCHRE, c: 'rings', tone: [0x96563e, 0xb07052], h: 19 },
  'Wat Phan Tao': { r: 0x4b403a, t: 0x6a5648, k: G, w: 0x4a3428, rib: 1, p: 0x3d2a1e, g: [0x8a6630, 0x6d4f26], b: 0x2e1f16, s: 0x9a8c78, c: 'half' }, 'Wat Chang Taem': { r: 0x9a4a30, t: G2, k: G2, w: W, p: 0xb8574a, g: OCHRE, b: 0x9c4a34, s: 0xd9c9b4 }, 'Wat Sai Mun Myanmar': { c: 'burma', cs: 'burma' },
  'Wat Sai Mun Mueang': { r: 0x4c3a32, t: G2, k: G2, w: W, p: 0xd9a838, g: [0xd9a838, 0xb98826], b: 0x5a3a18, s: 0x3a6a9a, c: 'burma' }, 'Wat Up Khut': { r: 0x4e3a30, t: 0xd8ab50, k: 0xe6d6a6, w: W, p: 0xe9e2d2, g: OCHRE, door: 0xb02418, s: W, crown: 1, c: 'steps', tone: [W, W, 24] }, 'Wat Ku Tao': { r: 0x8a4028, t: G2, k: G2, w: W, g: OCHRE, c: 'gourd', h: 21 },
  'Wat Saen Fang': { r: 0x8a3a28, t: G2, k: G2, w: 0xb03424, p: G, g: OCHRE, c: 'fort', h: 24 }, 'Wat Si Suphan': { r: RUST, t: G, w: W, g: OCHRE, silver: [-370, 1095], c: 'gold', cs: 'gold' }, 'Wat Muang Mang': { r: 0xb0602f, t: G2, k: G2, w: W, p: G, g: OCHRE }, 'Wat Pa Pao': { r: 0xa03a28, t: 0xb8604a, w: 0xd8cfba, c: 'shan', h: 14 },
  'Wat Fon Soi': { r: 0x4e3628, t: 0xe6b84e, k: 0xe6b84e, w: W, p: G2, g: [0xe0ae44, 0xc49030], b: 0x7a5418, s: G2 }, 'Wat Chang Khong': { r: 0x5a3a2c, t: 0x7a5a44, w: 0xd9d2c2, g: [0x8a7a62, 0x6e604c] }, 'Wat Chetawan': { r: 0x8a4030, t: 0xb58a4a, k: 0xcaa050, w: 0xb08a48, p: 0x9a7638, g: [0xb08a42, 0x8f6c32], b: 0x5a4220 },
  'Wat Muen San': { r: 0xb04a34, t: 0xaeb2b4, k: 0xb9bdbf, w: 0x9da2a5, p: 0xa8adb0, g: [0xa4a9ac, 0x8a8f92], b: 0x6f7477, s: 0xa8adb0, door: 0x6f7477, c: 'half' }, 'Wat Dap Phai': { r: 0x8a5a38, t: 0xe8bc5a, k: 0xe8bc5a, w: W, p: 0xe3cf9c, g: [0xd8b25e, 0x8fa0a8], b: 0xc9a85a, s: 0xd09a3a, c: 'half' }, 'Wat Phan Waen': { r: RUST, t: G, w: W, c: 'steps', tone: [0xd5d6d2, 0xbfc1bd, 8, 0, 6] },
  'Wat Mahawan': { r: 0x8c3f2e, t: 0xd9d2c2, k: 0xe4ddcf, w: W, g: OCHRE, b: 0x5a3418, s: 0xd9cdb4, c: 'burmawhite' }, 'Wat Phra Chao Mengrai': { r: 0x4a3530, t: G2, k: G2, w: W, g: [0xe6dcc2, 0xd6bf86], b: 0xa02a22, door: 0x9c1f1c, s: W }, 'Chedi Kiew': { c: 'cone', h: 12 },
  'Wat Chai Mongkhon': { r: 0x6a3a2a, t: G2, k: G2, w: 0x3c4a5a, p: G, g: [0xc99a3a, 0x3f6a72], b: 0x24384a, s: 0xd9983a, c: 'burma' }, 'Wat Fa Ham': { r: 0x8a5a40, t: 0xd9c9a4, k: 0xe0d0a8, w: 0xe9e0cc, g: [0xe0d6c0, 0xcabd9e], b: 0xd9ceb6, door: 0xa8281c, c: 'half' },
}
const SILVER = { r: 0x9aa0a6, t: 0xc3c8cc, k: 0xd6dadd, w: 0xaab0b5, p: 0xb6bcc0, g: [0xc0c5c9, 0x9aa0a5], b: 0x868c91, s: 0xc9ced1, door: 0x7b8186, crown: 1 }
// Раздаём облик храмам и чеди: по контуру двора, а где его нет — тем, кто рядом с точкой
export function dress(city) {
  const yards = city.yards.map(pairs), d2 = (q, x, z) => Math.hypot(q[0] / 10 - x, q[1] / 10 - z), left = new Set(Object.keys(LOOK))
  for (const p of city.places) {
    const L = LOOK[p[0]]; if (!L || !left.delete(p[0])) continue; const x = p[2] / 10, z = p[3] / 10, y = yards.find((r) => inside(x, z, r)), on = (q) => (y ? inside(q[0] / 10, q[1] / 10, y) : d2(q, x, z) < 45)
    for (const t of city.temples) if (on(t) && !t[7]) t[7] = L.silver && d2(t, ...L.silver) < 6 ? SILVER : L.up && d2(t, ...L.up) < 6 ? { ...L, lift: 3.6 } : { ...L, lift: 0 }
    const own = city.chedis.filter((c) => (on(c) || d2(c, x, z) < (L.far || 45)) && !c[7]).sort((a, b) => b[2] - a[2]); own.forEach((c, i) => { if (/Chedi Luang/.test(c[5]) || !(i ? L.cs || L.c : L.c)) return; if (!i && L.base && c[2] < 70) c[2] = L.base * 10; c[7] = i && !L.cs ? { c: L.c, tone: L.tone } : { c: i ? L.cs : L.c, h: i ? 0 : L.h, tone: L.tone } })
    if (L.c && !own.length) left.add(p[0] + ' (чеди)')
  }
  return [...left]
}
