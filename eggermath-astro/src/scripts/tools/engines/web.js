import { esc } from '../shared.js'

export default {
  'what-is-my-ip': async () => {
    let ip = 'Unavailable'
    try {
      const r = await fetch('https://api.ipify.org?format=json')
      ip = (await r.json()).ip
    } catch {}
    const rows = [
      ['Public IP', ip],
      ['Browser', navigator.userAgent.split(') ')[0] + ')'],
      ['Platform', navigator.platform || 'Unknown'],
      ['Language', navigator.language],
      ['Time zone', Intl.DateTimeFormat().resolvedOptions().timeZone],
      ['Screen', `${screen.width} × ${screen.height}`],
    ]
    return { html: rows.map(([k, val]) => `<div class="t-row"><span class="t-row-k">${esc(k)}</span><code class="t-code">${esc(val)}</code></div>`).join('') }
  },

  'meta-tag-generator': async ({ v }) => {
    const t = v.title || '', d = v.desc || '', u = v.url || '', img = v.image || ''
    const lines = [
      `<title>${t}</title>`,
      `<meta name="description" content="${d}">`,
      `<link rel="canonical" href="${u}">`,
      '',
      `<meta property="og:type" content="website">`,
      `<meta property="og:title" content="${t}">`,
      `<meta property="og:description" content="${d}">`,
      `<meta property="og:url" content="${u}">`,
      img ? `<meta property="og:image" content="${img}">` : '',
      '',
      `<meta name="twitter:card" content="${img ? 'summary_large_image' : 'summary'}">`,
      `<meta name="twitter:title" content="${t}">`,
      `<meta name="twitter:description" content="${d}">`,
      img ? `<meta name="twitter:image" content="${img}">` : '',
    ].filter(l => l !== '').join('\n')
    return { text: lines }
  },

  'og-preview': async ({ v }) => {
    const host = (() => { try { return new URL(v.url).hostname } catch { return v.url } })()
    return {
      html: `<div class="og-card">${v.image ? `<div class="og-img" style="background-image:url('${esc(v.image)}')"></div>` : '<div class="og-img og-ph">No image</div>'}<div class="og-body"><div class="og-host">${esc(host)}</div><div class="og-title">${esc(v.title || 'Title')}</div><div class="og-desc">${esc(v.desc || 'Description')}</div></div></div>`,
    }
  },

  'robots-txt': async ({ v }) => {
    const disallow = (v.disallow || '').split(',').map(s => s.trim()).filter(Boolean)
    const lines = ['User-agent: *', 'Allow: /', ...disallow.map(d => `Disallow: ${d}`), '', `Sitemap: ${v.sitemap || ''}`]
    return { text: lines.join('\n') }
  },

  'serp-preview': async ({ v }) => {
    const url = v.url || ''
    let host = url, path = ''
    try { const u = new URL(url); host = u.hostname; path = u.pathname.replace(/\/$/, '') } catch {}
    const title = v.title || ''
    const desc = v.desc || ''
    return {
      html: `<div class="serp"><div class="serp-head"><div class="serp-fav"></div><div><div class="serp-site">${esc(host)}</div><div class="serp-url">${esc(host + path)}</div></div></div><div class="serp-title">${esc(title.length > 60 ? title.slice(0, 60) + '…' : title)}</div><div class="serp-desc">${esc(desc.length > 160 ? desc.slice(0, 160) + '…' : desc)}</div></div>
      <p class="t-note">Title ${title.length}/60 · Description ${desc.length}/160 characters</p>`,
    }
  },

  'keyword-density': async ({ v }) => {
    const text = (v.input || '').toLowerCase()
    const words = text.match(/[\p{L}\p{N}']+/gu) || []
    if (!words.length) throw new Error('Paste some content first')
    const topN = Math.min(100, Math.max(5, parseInt(v.top) || 20))
    const count = (arr) => arr.reduce((m, w) => (m[w] = (m[w] || 0) + 1, m), {})
    const uni = count(words)
    const bi = count(words.slice(1).map((w, i) => words[i] + ' ' + w))
    const total = words.length
    const rows = (obj, label) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, topN)
      .map(([w, c]) => `<tr><td>${label === 'phrase' ? esc(w) : esc(w)}</td><td>${c}</td><td>${(c / total * 100).toFixed(2)}%</td></tr>`).join('')
    return {
      html: `<div class="t-stats"><div class="t-stat"><span class="t-stat-v">${total}</span><span class="t-stat-l">Words</span></div><div class="t-stat"><span class="t-stat-v">${Object.keys(uni).length}</span><span class="t-stat-l">Unique words</span></div></div>
      <h4>Top words</h4><table class="t-table"><tr><th>Word</th><th>Count</th><th>Density</th></tr>${rows(uni)}</table>
      <h4>Top phrases</h4><table class="t-table"><tr><th>Phrase</th><th>Count</th><th>Density</th></tr>${rows(bi, 'phrase')}</table>`,
    }
  },

  'utm-builder': async ({ v }) => {
    const params = { utm_source: v.source, utm_medium: v.medium, utm_campaign: v.campaign }.valueOf()
    let url
    try { url = new URL(v.url) } catch { throw new Error('Enter a valid URL') }
    Object.entries(params).forEach(([k, val]) => { if (val) url.searchParams.set(k, val) })
    return { text: url.toString() }
  },

  'sitemap-generator': async ({ v }) => {
    const urls = (v.input || '').split('\n').map(s => s.trim()).filter(Boolean)
    if (!urls.length) throw new Error('Add at least one URL')
    const today = new Date().toISOString().slice(0, 10)
    const body = urls.map(u => `  <url>\n    <loc>${esc(u)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')
    return { text: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>` }
  },
}
