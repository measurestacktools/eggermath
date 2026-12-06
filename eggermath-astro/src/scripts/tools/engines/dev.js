import { esc, diffHtml, md5, card } from '../shared.js'

const b64enc = (s) => {
  const b = new TextEncoder().encode(s)
  let bin = ''
  for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode(...b.subarray(i, i + 0x8000))
  return btoa(bin)
}
const b64dec = (s) => {
  const bin = atob(s.replace(/\s/g, ''))
  const b = Uint8Array.from(bin, c => c.charCodeAt(0))
  return new TextDecoder().decode(b)
}

function parseCsv(text, delim) {
  const rows = []
  let row = [], cell = '', q = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++ }
      else if (c === '"') q = false
      else cell += c
    } else if (c === '"') q = true
    else if (c === delim) { row.push(cell); cell = '' }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = '' }
    else if (c !== '\r') cell += c
  }
  if (cell || row.length) { row.push(cell); rows.push(row) }
  return rows.filter(r => r.some(v => v !== ''))
}

function prettyXml(node, level = 0, indent = '  ') {
  if (node.nodeType === 3) {
    const t = node.nodeValue.trim()
    return t ? indent.repeat(level) + esc(t) + '\n' : ''
  }
  if (node.nodeType === 8) return indent.repeat(level) + '<!--' + esc(node.nodeValue) + '-->\n'
  if (node.nodeType !== 1) return ''
  const attrs = [...node.attributes].map(a => ` ${a.name}="${esc(a.value)}"`).join('')
  const kids = [...node.childNodes].filter(c => c.nodeType === 1 || (c.nodeType === 3 && c.nodeValue.trim()))
  if (!kids.length) return indent.repeat(level) + `<${node.tagName}${attrs}/>\n`
  return indent.repeat(level) + `<${node.tagName}${attrs}>\n` +
    [...node.childNodes].map(c => prettyXml(c, level + 1, indent)).join('') +
    indent.repeat(level) + `</${node.tagName}>\n`
}

const prettyHtml = (html, indent) => {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const walk = (node, level) => {
    if (node.nodeType === 3) {
      const t = node.nodeValue.trim()
      return t ? indent.repeat(level) + esc(t) + '\n' : ''
    }
    if (node.nodeType === 8) return indent.repeat(level) + '<!--' + esc(node.nodeValue) + '-->\n'
    if (node.nodeType !== 1) return ''
    const attrs = [...node.attributes].map(a => ` ${a.name}="${esc(a.value)}"`).join('')
    const voidTags = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']
    const kids = [...node.childNodes].filter(c => c.nodeType === 1 || (c.nodeType === 3 && c.nodeValue.trim()))
    const tag = node.tagName.toLowerCase()
    if (!kids.length || voidTags.includes(tag)) {
      return indent.repeat(level) + `<${tag}${attrs}>` + (node.textContent.trim() ? esc(node.textContent.trim()) : '') + (voidTags.includes(tag) ? '' : `</${tag}>`) + '\n'
    }
    return indent.repeat(level) + `<${tag}${attrs}>\n` + [...node.childNodes].map(c => walk(c, level + 1)).join('') + indent.repeat(level) + `</${tag}>\n`
  }
  return [...doc.body.childNodes].map(n => walk(n, 0)).join('')
}

export default {
  'json-formatter': async ({ v }) => {
    const raw = (v.input || '').trim()
    if (!raw) throw new Error('Paste some JSON first')
    let parsed
    try { parsed = JSON.parse(raw) } catch (e) { throw new Error('Invalid JSON: ' + e.message) }
    const indent = v.indent === '0' ? 0 : parseInt(v.indent)
    return { text: JSON.stringify(parsed, null, indent), note: 'Valid JSON' }
  },

  'json-to-csv': async ({ v }) => {
    let data
    try { data = JSON.parse(v.input || '[]') } catch (e) { throw new Error('Invalid JSON: ' + e.message) }
    if (!Array.isArray(data)) throw new Error('Expected a JSON array of objects')
    const keys = [...new Set(data.flatMap(o => (o && typeof o === 'object') ? Object.keys(o) : []))]
    const q = (x) => {
      const s = x == null ? '' : (typeof x === 'object' ? JSON.stringify(x) : String(x))
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s
    }
    const csv = [keys.join(','), ...data.map(o => keys.map(k => q(o?.[k])).join(','))].join('\n')
    return { text: csv }
  },

  'csv-to-json': async ({ v }) => {
    const delim = v.delimiter === '\\t' ? '\t' : v.delimiter
    const rows = parseCsv(v.input || '', delim)
    if (!rows.length) throw new Error('Paste some CSV first')
    const [head, ...body] = rows
    const json = body.map(r => Object.fromEntries(head.map((h, i) => [h.trim(), r[i] ?? ''])))
    return { text: JSON.stringify(json, null, 2) }
  },

  'xml-formatter': async ({ v }) => {
    const doc = new DOMParser().parseFromString(v.input || '', 'application/xml')
    const err = doc.querySelector('parsererror')
    if (err) throw new Error('Invalid XML: ' + err.textContent.split('\n')[0])
    return { text: prettyXml(doc.documentElement, 0, ' '.repeat(parseInt(v.indent) || 2)).trim() }
  },

  'yaml-formatter': async ({ v, lib }) => {
    const yaml = await lib('yaml')
    let data
    try { data = yaml.load(v.input || '') } catch (e) { throw new Error('Invalid YAML: ' + e.message) }
    return { text: v.out === 'json' ? JSON.stringify(data, null, 2) : yaml.dump(data, { indent: 2, lineWidth: 100 }) }
  },

  base64: async ({ v }) => {
    const t = v.input || ''
    if (v.mode === 'decode') {
      try { return { text: b64dec(t) } } catch { throw new Error('Invalid Base64 input') }
    }
    return { text: b64enc(t) }
  },

  'url-encode': async ({ v }) => {
    const t = v.input || ''
    const m = v.mode
    if (m === 'encode') return { text: encodeURI(t) }
    if (m === 'decode') return { text: decodeURI(t) }
    if (m === 'encode-component') return { text: encodeURIComponent(t) }
    return { text: decodeURIComponent(t) }
  },

  'html-formatter': async ({ v }) => ({ text: prettyHtml(v.input || '', ' '.repeat(parseInt(v.indent) || 2)).trim() }),

  'css-minifier': async ({ v }) => ({
    text: (v.input || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim(),
  }),

  'js-minifier': async ({ v }) => ({
    text: (v.input || '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|[^:\\])\/\/[^\n]*/g, '$1')
      .replace(/\n\s*/g, '\n').replace(/\n/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\s*([{};:,()=+\-*/<>!&|?\[\]])\s*/g, '$1')
      .trim(),
  }),

  'markdown-editor': async ({ v, lib }) => {
    const { marked } = await lib('marked')
    const html = marked.parse(v.input || '', { async: false })
    return { html: `<div class="md-preview">${html}</div>`, text: html }
  },

  'regex-tester': async ({ v }) => {
    const pattern = v.pattern || ''
    if (!pattern) throw new Error('Enter a regular expression')
    let re
    try { re = new RegExp(pattern, v.flags || '') } catch (e) { throw new Error('Invalid regex: ' + e.message) }
    const text = v.input || ''
    const matches = []
    let m, guard = 0
    if (re.global) {
      while ((m = re.exec(text)) && guard++ < 5000) {
        matches.push(m)
        if (m[0] === '') re.lastIndex++
      }
    } else if ((m = re.exec(text))) matches.push(m)
    let html = '', last = 0
    for (const mm of matches) {
      html += esc(text.slice(last, mm.index)) + `<mark class="t-mark">${esc(mm[0])}</mark>`
      last = mm.index + mm[0].length
    }
    html += esc(text.slice(last))
    const list = matches.slice(0, 100).map((mm, i) => `<li><code>${esc(JSON.stringify(mm[0]))}</code> at index ${mm.index}${mm.length > 1 ? ' · groups: ' + esc(JSON.stringify(mm.slice(1))) : ''}</li>`).join('')
    return {
      html: `<p class="t-note">${matches.length} match${matches.length === 1 ? '' : 'es'}</p><pre class="t-pre">${html}</pre>${list ? `<ol class="t-list">${list}</ol>` : ''}`,
    }
  },

  'jwt-decoder': async ({ v }) => {
    const parts = (v.input || '').trim().split('.')
    if (parts.length < 2) throw new Error('That does not look like a JWT')
    const dec = (p) => {
      const s = p.replace(/-/g, '+').replace(/_/g, '/')
      return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0))))
    }
    const header = dec(parts[0]), payload = dec(parts[1])
    return {
      html: card('Header', `<pre class="t-pre">${esc(JSON.stringify(header, null, 2))}</pre>`) +
        card('Payload', `<pre class="t-pre">${esc(JSON.stringify(payload, null, 2))}</pre>`) +
        `<p class="t-note">Signature is not verified in the browser.</p>`,
    }
  },

  'uuid-generator': async ({ v }) => {
    const n = Math.min(100, Math.max(1, parseInt(v.count) || 5))
    const list = Array.from({ length: n }, () => v.upper ? crypto.randomUUID().toUpperCase() : crypto.randomUUID())
    return { text: list.join('\n') }
  },

  'hash-generator': async ({ v }) => {
    const t = v.input || ''
    const buf = new TextEncoder().encode(t)
    const hex = (ab) => [...new Uint8Array(ab)].map(b => b.toString(16).padStart(2, '0')).join('')
    const sha = async (alg) => hex(await crypto.subtle.digest(alg, buf))
    const rows = [
      ['MD5', md5(t)],
      ['SHA-1', await sha('SHA-1')],
      ['SHA-256', await sha('SHA-256')],
      ['SHA-384', await sha('SHA-384')],
      ['SHA-512', await sha('SHA-512')],
    ]
    return { html: rows.map(([k, val]) => card(k, `<code class="t-code">${val}</code>`)).join('') }
  },

  'cron-parser': async ({ v, lib }) => {
    const expr = (v.cron || '').trim()
    const fields = expr.split(/\s+/)
    if (fields.length !== 5 && fields.length !== 6) throw new Error('Cron expressions need 5 fields: minute hour day month weekday')
    const cronstrue = await lib('cronstrue')
    const cron = cronstrue.default || cronstrue
    let desc
    try { desc = cron.toString(expr) } catch (e) { throw new Error('Invalid cron expression: ' + e.message) }
    const labels = ['Minute', 'Hour', 'Day of month', 'Month', 'Day of week']
    const table = fields.slice(-5).map((f, i) => `<tr><th>${labels[i]}</th><td><code>${esc(f)}</code></td></tr>`).join('')
    return { html: `<p class="t-big">${esc(desc)}</p><table class="t-table">${table}</table>` }
  },

  'timestamp-converter': async ({ v }) => {
    const raw = (v.value || '').trim()
    if (!raw) throw new Error('Enter a timestamp or a date')
    let d
    if (/^\d+$/.test(raw)) d = new Date(parseInt(raw) * (raw.length <= 10 ? 1000 : 1))
    else d = new Date(raw)
    if (isNaN(d)) throw new Error('Could not parse that date')
    const tz = v.tz === 'local'
    const fmt = (opts) => d.toLocaleString('en-US', opts)
    const rows = [
      ['Unix (seconds)', Math.floor(d.getTime() / 1000)],
      ['Unix (ms)', d.getTime()],
      ['ISO 8601', d.toISOString()],
      ['UTC', d.toUTCString()],
      ['Local', fmt({ dateStyle: 'full', timeStyle: 'long' })],
      ['Time zone', tz ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'UTC'],
    ]
    return { html: rows.map(([k, val]) => `<div class="t-row"><span class="t-row-k">${esc(k)}</span><code class="t-code">${esc(val)}</code></div>`).join('') }
  },

  'sql-formatter': async ({ v, lib }) => {
    const { format } = await lib('sql')
    try { return { text: format(v.input || '', { language: 'sql', tabWidth: 2 }) } } catch (e) { throw new Error('Could not format SQL: ' + e.message) }
  },

  'code-diff': async ({ v }) => ({ html: diffHtml(v.a || '', v.b || '') }),

  'typescript-playground': async ({ v, lib }) => {
    const { transform } = await lib('sucrase')
    try {
      const out = transform(v.input || '', { transforms: ['typescript'] })
      return { text: out.code }
    } catch (e) { throw new Error('TypeScript error: ' + e.message) }
  },
}
