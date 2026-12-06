import { hexToRgb, rgbToHex, rgbToHsl, hslToHex, clamp } from '../shared.js'

const swatch = (hex, label = hex) => `<div class="sw" style="background:${hex}"><span>${label}</span></div>`
const parseColor = (s) => {
  s = (s || '').trim()
  if (/^#?[0-9a-f]{3,8}$/i.test(s)) return hexToRgb(s.startsWith('#') ? s : '#' + s)
  const m = s.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i)
  if (m) return { r: +m[1], g: +m[2], b: +m[3] }
  throw new Error('Enter a HEX or RGB color')
}
const lum = (hex) => {
  const { r, g, b } = hexToRgb(hex)
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4) }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const contrast = (a, b) => {
  const l1 = lum(a), l2 = lum(b)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

export default {
  'hex-rgb': async ({ v }) => {
    const { r, g, b } = parseColor(v.color)
    const hex = rgbToHex(r, g, b)
    const hsl = rgbToHsl(r, g, b)
    return {
      html: `${swatch(hex)}<table class="t-table"><tr><th>HEX</th><td><code>${hex}</code></td></tr><tr><th>RGB</th><td><code>rgb(${r}, ${g}, ${b})</code></td></tr><tr><th>HSL</th><td><code>hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)</code></td></tr></table>`,
    }
  },

  'palette-generator': async ({ v }) => {
    const { r, g, b } = hexToRgb(v.base)
    const hsl = rgbToHsl(r, g, b)
    const shifts = { analogous: [-40, -20, 0, 20, 40], complementary: [0, 180, 30, 210, 15], triadic: [0, 120, 240, 60, 300], tetradic: [0, 90, 180, 270, 45], monochrome: [0, 0, 0, 0, 0] }
    const colors = (shifts[v.scheme] || shifts.analogous).map((dh, i) => {
      const dl = v.scheme === 'monochrome' ? (i - 2) * 12 : 0
      return hslToHex(hsl.h + dh, hsl.s, clamp(hsl.l + dl, 5, 95))
    })
    return { html: `<div class="sw-row">${colors.map(c => swatch(c)).join('')}</div><code class="t-code">${colors.join(', ')}</code>` }
  },

  'gradient-generator': async ({ v }) => {
    const css = v.type === 'radial'
      ? `background: radial-gradient(circle, ${v.a}, ${v.b});`
      : `background: linear-gradient(${v.dir}, ${v.a}, ${v.b});`
    return {
      html: `<div class="t-preview" style="${css.replace('background: ', '')}"></div>`,
      text: css,
    }
  },

  'box-shadow': async ({ v }) => {
    const { r, g, b } = hexToRgb(v.color)
    const css = `box-shadow: ${v.x}px ${v.y}px ${v.blur}px ${v.spread}px rgba(${r}, ${g}, ${b}, ${v.opacity});`
    return {
      html: `<div class="t-shadow-wrap"><div class="t-shadow-box" style="${css.replace('box-shadow: ', '')}"></div></div>`,
      text: css,
    }
  },

  'contrast-checker': async ({ v }) => {
    const ratio = contrast(v.fg, v.bg)
    const badge = (ok) => `<span class="badge ${ok ? 'ok' : 'bad'}">${ok ? 'Pass' : 'Fail'}</span>`
    return {
      html: `<div class="t-preview" style="background:${v.bg};color:${v.fg};display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700">Preview text</div>
      <p class="t-big">${ratio.toFixed(2)} : 1</p>
      <table class="t-table"><tr><th>AA normal text</th><td>${badge(ratio >= 4.5)}</td></tr><tr><th>AA large text</th><td>${badge(ratio >= 3)}</td></tr><tr><th>AAA normal text</th><td>${badge(ratio >= 7)}</td></tr><tr><th>AAA large text</th><td>${badge(ratio >= 4.5)}</td></tr></table>`,
    }
  },

  'border-radius': async ({ v }) => {
    const css = `border-radius: ${v.tl}px ${v.tr}px ${v.br}px ${v.bl}px;`
    return {
      html: `<div class="t-shadow-wrap"><div class="t-round" style="${css.replace('border-radius: ', '')}"></div></div>`,
      text: css,
    }
  },
}
