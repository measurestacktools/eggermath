// Shared helpers for /tools engines (client-side only).

export const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

export const bytes = (n) => {
  if (!Number.isFinite(n)) return ''
  if (n < 1024) return n + ' B'
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB'
  return (n / 1048576).toFixed(2) + ' MB'
}

export const stat = (label, value) => `<div class="t-stat"><span class="t-stat-v">${esc(value)}</span><span class="t-stat-l">${esc(label)}</span></div>`

export const card = (title, body, tone = '') => `<div class="t-card ${tone}"><h4>${esc(title)}</h4>${body}</div>`

export const readAs = (file, mode = 'text') => new Promise((resolve, reject) => {
  const r = new FileReader()
  r.onerror = () => reject(r.error)
  r.onload = () => resolve(r.result)
  if (mode === 'text') r.readAsText(file)
  else if (mode === 'buffer') r.readAsArrayBuffer(file)
  else r.readAsDataURL(file)
})

export const loadImg = (src) => new Promise((resolve, reject) => {
  const img = new Image()
  img.onload = () => resolve(img)
  img.onerror = () => reject(new Error('Could not load image'))
  img.src = src
})

export const canvasBlob = (canvas, type = 'image/png', quality) => new Promise((resolve, reject) => {
  canvas.toBlob(b => b ? resolve(b) : reject(new Error('Could not encode image')), type, quality)
})

export const clamp = (n, a, b) => Math.min(b, Math.max(a, n))

export function lineDiff(a, b) {
  const A = String(a).split('\n'), B = String(b).split('\n')
  const n = A.length, m = B.length
  if (n * m > 4000000) {
    return [...A.map(s => ({ t: 'del', s })), ...B.map(s => ({ t: 'add', s }))]
  }
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1))
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
    dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  }
  const out = []
  let i = 0, j = 0
  while (i < n && j < m) {
    if (A[i] === B[j]) { out.push({ t: 'same', s: A[i] }); i++; j++ }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ t: 'del', s: A[i] }); i++ }
    else { out.push({ t: 'add', s: B[j] }); j++ }
  }
  while (i < n) out.push({ t: 'del', s: A[i++] })
  while (j < m) out.push({ t: 'add', s: B[j++] })
  return out
}

export function diffHtml(a, b) {
  const rows = lineDiff(a, b)
  let add = 0, del = 0
  const body = rows.map(r => {
    if (r.t === 'add') add++
    if (r.t === 'del') del++
    const cls = r.t === 'add' ? 'd-add' : r.t === 'del' ? 'd-del' : 'd-same'
    const sign = r.t === 'add' ? '+' : r.t === 'del' ? '-' : ' '
    return `<div class="d-line ${cls}"><span class="d-sign">${sign}</span>${esc(r.s) || '&nbsp;'}</div>`
  }).join('')
  return `<div class="d-wrap">${body}</div><p class="t-note">${add} added · ${del} removed</p>`
}

export function md5(input) {
  const bytesArr = new TextEncoder().encode(input)
  const len = bytesArr.length
  const bitLen = len * 8
  const padded = new Uint8Array((((len + 8) >> 6) + 1) * 64)
  padded.set(bytesArr)
  padded[len] = 0x80
  const view = new DataView(padded.buffer)
  view.setUint32(padded.length - 8, bitLen >>> 0, true)
  view.setUint32(padded.length - 4, Math.floor(bitLen / 0x100000000), true)
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476
  const S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21]
  const K = []
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0
  for (let off = 0; off < padded.length; off += 64) {
    const M = []
    for (let j = 0; j < 16; j++) M[j] = view.getUint32(off + j * 4, true)
    let A = a0, B = b0, C = c0, D = d0
    for (let i = 0; i < 64; i++) {
      let Fn, g
      if (i < 16) { Fn = (B & C) | (~B & D); g = i }
      else if (i < 32) { Fn = (D & B) | (~D & C); g = (5 * i + 1) % 16 }
      else if (i < 48) { Fn = B ^ C ^ D; g = (3 * i + 5) % 16 }
      else { Fn = C ^ (B | ~D); g = (7 * i) % 16 }
      Fn = (Fn + A + K[i] + M[g]) >>> 0
      A = D; D = C; C = B
      B = (B + ((Fn << S[i]) | (Fn >>> (32 - S[i])))) >>> 0
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0
  }
  const out = new DataView(new ArrayBuffer(16))
  out.setUint32(0, a0, true); out.setUint32(4, b0, true); out.setUint32(8, c0, true); out.setUint32(12, d0, true)
  return [...new Uint8Array(out.buffer)].map(b => b.toString(16).padStart(2, '0')).join('')
}

export const hexToRgb = (hex) => {
  const h = String(hex).replace('#', '')
  const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h.padEnd(6, '0').slice(0, 6)
  const n = parseInt(full, 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

export const rgbToHex = (r, g, b) => '#' + [r, g, b].map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('')

export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0)
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h /= 6
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
}

export function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360; s = clamp(s, 0, 100) / 100; l = clamp(l, 0, 100) / 100
  const hue = (p, q, t) => {
    if (t < 0) t += 1; if (t > 1) t -= 1
    if (t < 1 / 6) return p + (q - p) * 6 * t
    if (t < 1 / 2) return q
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6
    return p
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s
  const p = 2 * l - q
  return rgbToHex(hue(p, q, h + 1 / 3) * 255, hue(p, q, h) * 255, hue(p, q, h - 1 / 3) * 255)
}
