const rand = (max) => {
  const a = new Uint32Array(1)
  crypto.getRandomValues(a)
  return a[0] % max
}
const pick = (arr) => arr[rand(arr.length)]

export default {
  'qr-code': async ({ v, lib }) => {
    const QRCode = await lib('qrcode')
    const url = await QRCode.toDataURL(v.input || 'https://www.eggermath.com', {
      width: Math.min(2048, Math.max(64, parseInt(v.size) || 320)),
      margin: 2,
      errorCorrectionLevel: v.level || 'M',
      color: { dark: '#0f172a', light: '#ffffff' },
    })
    return { image: url }
  },

  'password-generator': async ({ v }) => {
    const sets = []
    if (v.upper) sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    if (v.lower) sets.push('abcdefghijklmnopqrstuvwxyz')
    if (v.digits) sets.push('0123456789')
    if (v.symbols) sets.push('!@#$%^&*()-_=+[]{};:,.<>?')
    if (!sets.length) throw new Error('Select at least one character set')
    const all = sets.join('')
    const len = Math.min(128, Math.max(4, parseInt(v.length) || 16))
    const n = Math.min(20, Math.max(1, parseInt(v.count) || 3))
    const out = []
    for (let k = 0; k < n; k++) {
      let pw = sets.map(s => pick([...s])).join('')
      while (pw.length < len) pw += pick([...all])
      out.push([...pw].sort(() => Math.random() - 0.5).join(''))
    }
    return { text: out.join('\n') }
  },

  'random-number': async ({ v }) => {
    const min = Math.ceil(parseFloat(v.min) || 0), max = Math.floor(parseFloat(v.max) || 100)
    if (max < min) throw new Error('Maximum must be greater than minimum')
    const n = Math.min(1000, Math.max(1, parseInt(v.count) || 1))
    const range = max - min + 1
    if (v.unique && n > range) throw new Error('Not enough unique numbers in that range')
    const seen = new Set(), out = []
    while (out.length < n) {
      const x = min + rand(range)
      if (v.unique) { if (seen.has(x)) continue; seen.add(x) }
      out.push(x)
    }
    return { text: out.join(', ') }
  },

  'dice-roller': async ({ v }) => {
    const sides = parseInt(v.sides) || 6
    const n = Math.min(20, Math.max(1, parseInt(v.count) || 1))
    const rolls = Array.from({ length: n }, () => 1 + rand(sides))
    return { text: `🎲 ${rolls.join(' + ')}${n > 1 ? ` = ${rolls.reduce((a, b) => a + b, 0)}` : ''}` }
  },

  'coin-flip': async ({ v }) => {
    const n = Math.min(1000, Math.max(1, parseInt(v.count) || 1))
    let heads = 0
    for (let i = 0; i < n; i++) if (rand(2) === 0) heads++
    if (n === 1) return { text: heads ? '🪙 Heads' : '🪙 Tails' }
    return { text: `Heads: ${heads}\nTails: ${n - heads}` }
  },

  'name-picker': async ({ v }) => {
    const names = (v.input || '').split('\n').map(s => s.trim()).filter(Boolean)
    if (!names.length) throw new Error('Add at least one name')
    const n = Math.min(parseInt(v.count) || 1, v.unique ? names.length : 100)
    const winners = []
    const pool = [...names]
    for (let i = 0; i < n; i++) {
      const idx = rand(pool.length)
      winners.push(pool[idx])
      if (v.unique) pool.splice(idx, 1)
    }
    return { text: `🏆 ${winners.join('\n🏆 ')}` }
  },

  'barcode': async ({ v, lib }) => {
    const JsBarcode = (await lib('barcode')).default
    const canvas = document.createElement('canvas')
    try { JsBarcode(canvas, v.value || '123456789012', { format: v.format || 'CODE128', width: 2, height: 100, margin: 10, displayValue: true }) }
    catch (e) { throw new Error('Invalid value for ' + v.format + ': ' + e.message) }
    return { image: canvas.toDataURL('image/png') }
  },

  'random-string': async ({ v }) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789' + (v.symbols ? '!@#$%^&*()-_=+' : '')
    const len = Math.min(256, Math.max(1, parseInt(v.length) || 24))
    const n = Math.min(100, Math.max(1, parseInt(v.count) || 5))
    return { text: Array.from({ length: n }, () => Array.from({ length: len }, () => chars[rand(chars.length)]).join('')).join('\n') }
  },
}
