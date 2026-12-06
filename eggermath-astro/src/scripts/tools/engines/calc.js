import { stat } from '../shared.js'

const FACTORS = {
  length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, yd: 0.9144, ft: 0.3048, in: 0.0254, nmi: 1852 },
  weight: { kg: 1, g: 0.001, mg: 1e-6, t: 1000, lb: 0.45359237, oz: 0.028349523, st: 6.35029318 },
  area: { m2: 1, km2: 1e6, cm2: 1e-4, ha: 1e4, acre: 4046.8564224, ft2: 0.09290304, in2: 0.00064516, mi2: 2589988.11 },
  volume: { l: 1, ml: 0.001, m3: 1000, gal: 3.785411784, qt: 0.946352946, pt: 0.473176473, cup: 0.2365882365, floz: 0.0295735296 },
  speed: { 'm/s': 1, 'km/h': 0.277777778, mph: 0.44704, knot: 0.514444444, 'ft/s': 0.3048 },
  data: { b: 1, kb: 1e3, mb: 1e6, gb: 1e9, tb: 1e12, kib: 1024, mib: 1048576, gib: 1073741824 },
}

const fmt = (n) => {
  if (!Number.isFinite(n)) return '0'
  if (Math.abs(n) >= 1e9 || (Math.abs(n) < 1e-6 && n !== 0)) return n.toExponential(6)
  return parseFloat(n.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 8 })
}

const num = (v) => { const n = parseFloat(v); if (!Number.isFinite(n)) throw new Error('Enter a valid number'); return n }

export default {
  'unit-converter': async ({ v }) => {
    const val = num(v.value)
    const type = v.type
    const from = (v.from || '').trim().toLowerCase(), to = (v.to || '').trim().toLowerCase()
    if (type === 'temperature') {
      const toC = from === 'c' ? val : from === 'f' ? (val - 32) * 5 / 9 : val - 273.15
      const out = to === 'c' ? toC : to === 'f' ? toC * 9 / 5 + 32 : toC + 273.15
      return { text: `${val} ${from.toUpperCase()} = ${fmt(out)} ${to.toUpperCase()}` }
    }
    const map = FACTORS[type]
    if (!map) throw new Error('Unknown category')
    const a = map[from], b = map[to]
    if (!a || !b) throw new Error(`Use units from the same category. Available: ${Object.keys(map).join(', ')}`)
    return { text: `${val} ${from} = ${fmt(val * a / b)} ${to}` }
  },

  'currency-converter': async ({ v }) => {
    const amount = num(v.amount)
    const from = (v.from || 'USD').toUpperCase(), to = (v.to || 'EUR').toUpperCase()
    const r = await fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`)
    if (!r.ok) throw new Error('Exchange rate service unavailable')
    const j = await r.json()
    const rate = j.rates?.[to]
    if (!rate) throw new Error(`No rate for ${to}`)
    return { text: `${amount} ${from} = ${fmt(rate)} ${to}\nRate: 1 ${from} = ${fmt(rate / amount)} ${to}` }
  },

  'percentage-calculator': async ({ v }) => {
    const x = num(v.x), y = num(v.y)
    if (v.mode === 'is-what-percent') return { text: `${x} is ${fmt(x / y * 100)}% of ${y}` }
    if (v.mode === 'change') return { text: `Change from ${x} to ${y}: ${fmt((y - x) / Math.abs(x) * 100)}%` }
    return { text: `${x}% of ${y} = ${fmt(x / 100 * y)}` }
  },

  'age-calculator': async ({ v }) => {
    const birth = new Date(v.date)
    if (isNaN(birth)) throw new Error('Enter a valid date (YYYY-MM-DD)')
    const now = new Date()
    if (birth > now) throw new Error('The date is in the future')
    let years = now.getFullYear() - birth.getFullYear()
    let months = now.getMonth() - birth.getMonth()
    let days = now.getDate() - birth.getDate()
    if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate() }
    if (months < 0) { years--; months += 12 }
    const totalDays = Math.floor((now - birth) / 86400000)
    return {
      html: `<div class="t-stats">${stat('Age', `${years}y ${months}m ${days}d`)}${stat('Total days', totalDays)}${stat('Weeks', Math.floor(totalDays / 7))}${stat('Next birthday', nextBirthday(birth))}</div>`,
    }
  },

  'bmi-calculator': async ({ v }) => {
    const w = num(v.weight), h = num(v.height) / 100
    if (h <= 0) throw new Error('Enter a valid height')
    const bmi = w / (h * h)
    const cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obese'
    return { html: `<div class="t-stats">${stat('BMI', bmi.toFixed(1))}${stat('Category', cat)}${stat('Healthy range', '18.5 – 24.9')}</div>` }
  },

  'loan-calculator': async ({ v }) => {
    const P = num(v.amount), r = num(v.rate) / 100 / 12, n = num(v.years) * 12
    if (n <= 0) throw new Error('Enter a term')
    const pay = r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n))
    const total = pay * n
    return {
      html: `<div class="t-stats">${stat('Monthly payment', money(pay))}${stat('Total paid', money(total))}${stat('Total interest', money(total - P))}${stat('Payments', Math.round(n))}</div>`,
    }
  },

  'compound-interest': async ({ v }) => {
    const P = num(v.principal), r = num(v.rate) / 100, years = num(v.years), m = num(v.monthly)
    const months = Math.round(years * 12), mr = r / 12
    let bal = P
    for (let i = 0; i < months; i++) bal = bal * (1 + mr) + m
    const contributed = P + m * months
    return {
      html: `<div class="t-stats">${stat('Final balance', money(bal))}${stat('Contributed', money(contributed))}${stat('Interest earned', money(bal - contributed))}${stat('Years', years)}</div>`,
    }
  },

  'date-difference': async ({ v }) => {
    const a = new Date(v.start), b = new Date(v.end)
    if (isNaN(a) || isNaN(b)) throw new Error('Enter two valid dates')
    const ms = Math.abs(b - a)
    const days = Math.floor(ms / 86400000)
    return {
      html: `<div class="t-stats">${stat('Days', days)}${stat('Weeks', (days / 7).toFixed(1))}${stat('Months (approx)', (days / 30.44).toFixed(1))}${stat('Years (approx)', (days / 365.25).toFixed(2))}${stat('Hours', days * 24)}</div>`,
    }
  },

  'timezone-converter': async ({ v }) => {
    const raw = (v.date || '').trim()
    const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})[T ]?(\d{2})?:?(\d{2})?/)
    if (!m) throw new Error('Use a date like 2026-01-01T12:00')
    const [, y, mo, d, h = '0', mi = '0'] = m
    const wall = Date.UTC(+y, +mo - 1, +d, +h, +mi)
    const fromOff = zoneOffset(wall, v.from)
    const instant = wall - fromOff
    const out = new Date(instant).toLocaleString('en-US', { timeZone: v.to, dateStyle: 'full', timeStyle: 'short' })
    const back = new Date(instant).toLocaleString('en-US', { timeZone: v.from, dateStyle: 'full', timeStyle: 'short' })
    return { html: `<p class="t-big">${out}</p><p class="t-note">${back} in ${v.from} → ${v.to}</p>` }
  },

  'number-to-words': async ({ v }) => ({ text: numToWords(parseFloat(v.n)) }),

  'roman-numerals': async ({ v }) => {
    if (v.mode === 'to-roman') {
      let n = Math.floor(num(v.n))
      if (n < 1 || n > 3999) throw new Error('Use a number from 1 to 3999')
      return { text: toRoman(n) }
    }
    return { text: String(fromRoman((v.n || '').toUpperCase())) }
  },

  'binary-converter': async ({ v }) => {
    const n = parseInt((v.n || '').trim(), parseInt(v.from))
    if (!Number.isFinite(n)) throw new Error('Invalid number for that base')
    return { text: n.toString(parseInt(v.to)).toUpperCase() }
  },

  'temperature-converter': async ({ v }) => {
    const val = num(v.value)
    const c = v.from === 'C' ? val : v.from === 'F' ? (val - 32) * 5 / 9 : val - 273.15
    const out = v.to === 'C' ? c : v.to === 'F' ? c * 9 / 5 + 32 : c + 273.15
    return { text: `${fmt(val)} °${v.from} = ${fmt(out)} °${v.to}` }
  },

  'gpa-calculator': async ({ v }) => {
    const scale = v.scale === '5.0' ? { 'A': 5, 'B+': 4.5, 'B': 4, 'C+': 3.5, 'C': 3, 'D+': 2.5, 'D': 2, 'E': 1, 'F': 0 } : { 'A+': 4.0, 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0 }
    let pts = 0, cr = 0
    for (const line of (v.input || '').split('\n')) {
      if (!line.trim()) continue
      const [g, c] = line.split(/[,;\s]+/)
      const grade = (g || '').toUpperCase()
      if (!(grade in scale)) throw new Error(`Unknown grade "${g}". Use: ${Object.keys(scale).join(', ')}`)
      const credits = parseFloat(c) || 1
      pts += scale[grade] * credits
      cr += credits
    }
    if (!cr) throw new Error('Add at least one course')
    return { html: `<div class="t-stats">${stat('GPA', (pts / cr).toFixed(3))}${stat('Credits', cr)}${stat('Grade points', pts.toFixed(2))}</div>` }
  },
}

function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function nextBirthday(birth) {
  const now = new Date()
  const next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate())
  if (next < now) next.setFullYear(now.getFullYear() + 1)
  const days = Math.ceil((next - now) / 86400000)
  return `in ${days} days`
}

function zoneOffset(utcMs, tz) {
  const d = new Date(utcMs)
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(d)
  const get = (t) => parseInt(parts.find(p => p.type === t)?.value || '0')
  const asUTC = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour') % 24, get('minute'), get('second'))
  return asUTC - utcMs
}

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
function numToWords(n) {
  if (!Number.isFinite(n)) throw new Error('Enter a number')
  if (n < 0) return 'minus ' + numToWords(-n)
  if (n === 0) return 'zero'
  const chunk = (x) => {
    let s = ''
    if (x >= 100) { s += ONES[Math.floor(x / 100)] + ' hundred'; x %= 100; if (x) s += ' ' }
    if (x >= 20) { s += TENS[Math.floor(x / 10)]; x %= 10; if (x) s += '-' }
    if (x) s += ONES[x]
    return s
  }
  const scales = ['', ' thousand', ' million', ' billion', ' trillion']
  let out = [], i = 0
  while (n >= 1) {
    const part = n % 1000
    if (part) out.unshift(chunk(part) + scales[i])
    n = Math.floor(n / 1000); i++
  }
  return out.join(' ')
}

function toRoman(n) {
  const map = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
  let out = ''
  for (const [v, s] of map) while (n >= v) { out += s; n -= v }
  return out
}

function fromRoman(s) {
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 }
  let total = 0
  for (let i = 0; i < s.length; i++) {
    const cur = map[s[i]], nxt = map[s[i + 1]] || 0
    if (!cur) throw new Error('Invalid Roman numeral')
    total += cur < nxt ? -cur : cur
  }
  return total
}
