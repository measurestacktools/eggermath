import { esc, diffHtml, stat } from '../shared.js'

const words = (s) => (s.trim().match(/[\p{L}\p{N}'-]+/gu) || [])
const sentences = (s) => (s.match(/[^.!?]+[.!?]+/g) || []).length

export default {
  'word-counter': async ({ v }) => {
    const t = v.input || ''
    const w = words(t).length
    const chars = t.length
    const lines = t ? t.split('\n').length : 0
    const readMin = Math.ceil(w / 200)
    return {
      html: `<div class="t-stats">${stat('Words', w)}${stat('Characters', chars)}${stat('Sentences', sentences(t))}${stat('Lines', lines)}${stat('Reading time', readMin + ' min')}</div>`,
    }
  },

  'character-counter': async ({ v }) => {
    const t = v.input || ''
    const noSpaces = t.replace(/\s/g, '').length
    const letters = (t.match(/\p{L}/gu) || []).length
    const digits = (t.match(/\d/g) || []).length
    return {
      html: `<div class="t-stats">${stat('Characters', t.length)}${stat('Without spaces', noSpaces)}${stat('Letters', letters)}${stat('Digits', digits)}${stat('Lines', t ? t.split('\n').length : 0)}</div>`,
    }
  },

  'case-converter': async ({ v }) => {
    const t = v.input || ''
    const mode = v.mode
    const wordsArr = t.match(/[\p{L}\p{N}]+/gu) || []
    let out = t
    if (mode === 'upper') out = t.toUpperCase()
    else if (mode === 'lower') out = t.toLowerCase()
    else if (mode === 'title') out = t.replace(/\p{L}[\p{L}\p{N}]*/gu, w => w[0].toUpperCase() + w.slice(1).toLowerCase())
    else if (mode === 'sentence') out = t.toLowerCase().replace(/(^\s*\p{L})|([.!?]\s+\p{L})/gu, m => m.toUpperCase())
    else if (mode === 'camel') out = wordsArr.map((w, i) => i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()).join('')
    else if (mode === 'snake') out = wordsArr.map(w => w.toLowerCase()).join('_')
    else if (mode === 'kebab') out = wordsArr.map(w => w.toLowerCase()).join('-')
    else if (mode === 'alternating') out = [...t].map((c, i) => i % 2 ? c.toUpperCase() : c.toLowerCase()).join('')
    return { text: out }
  },

  'remove-duplicate-lines': async ({ v }) => {
    const seen = new Set()
    const out = (v.input || '').split('\n').filter(l => {
      const k = l.trim()
      if (seen.has(k)) return false
      seen.add(k)
      return true
    })
    return { text: out.join('\n') }
  },

  'sort-lines': async ({ v }) => {
    const lines = (v.input || '').split('\n')
    const m = v.mode
    if (m === 'asc') lines.sort((a, b) => a.localeCompare(b))
    else if (m === 'desc') lines.sort((a, b) => b.localeCompare(a))
    else if (m === 'numeric') lines.sort((a, b) => (parseFloat(a) || 0) - (parseFloat(b) || 0))
    else if (m === 'length') lines.sort((a, b) => a.length - b.length)
    else lines.reverse()
    return { text: lines.join('\n') }
  },

  'text-diff': async ({ v }) => ({ html: diffHtml(v.a || '', v.b || '') }),

  'find-replace': async ({ v }) => {
    let t = v.input || ''
    const find = v.find || ''
    if (!find) throw new Error('Enter something to find')
    const flags = v.caseSensitive ? 'g' : 'gi'
    if (v.regex) {
      let re
      try { re = new RegExp(find, flags) } catch (e) { throw new Error('Invalid regular expression: ' + e.message) }
      t = t.replace(re, v.replace || '')
    } else {
      t = t.split(find)
      t = t.join(v.replace || '')
      // case-insensitive fallback handled by regex above when needed
    }
    return { text: t }
  },

  'lorem-ipsum': async ({ v }) => {
    const base = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
    const n = Math.max(1, parseInt(v.count) || 3)
    const unit = v.unit
    let out = ''
    if (unit === 'words') out = base.split(' ').slice(0, n).join(' ')
    else if (unit === 'sentences') out = base.split('. ').slice(0, n).map(s => s.replace(/\.?$/, '.')).join(' ')
    else out = Array.from({ length: n }, () => base).join('\n\n')
    return { text: out }
  },

  'slug-generator': async ({ v }) => ({
    text: (v.input || '').toString().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''),
  }),

  'remove-line-breaks': async ({ v }) => {
    const t = v.input || ''
    let out
    if (v.mode === 'no-space') out = t.replace(/\s*\n+\s*/g, '')
    else if (v.mode === 'trim-lines') out = t.split('\n').map(l => l.trim()).filter(Boolean).join('\n')
    else out = t.replace(/\s*\n+\s*/g, ' ')
    return { text: out }
  },
}
