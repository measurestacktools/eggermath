// Client-side tool runner. Loads only the engine group a tool needs.
const ENGINE_MODULES = {
  text: () => import('./engines/text.js'),
  dev: () => import('./engines/dev.js'),
  calc: () => import('./engines/calc.js'),
  generate: () => import('./engines/generate.js'),
  design: () => import('./engines/design.js'),
  web: () => import('./engines/web.js'),
  image: () => import('./engines/image.js'),
  pdf: () => import('./engines/pdf.js'),
}
const GROUP_BY_CAT = { text: 'text', dev: 'dev', calc: 'calc', gen: 'generate', color: 'design', web: 'web', image: 'image', pdf: 'pdf' }

const CDN = {
  pdflib: 'https://esm.sh/pdf-lib',
  'pdflib-enc': 'https://cdn.jsdelivr.net/npm/@cantoo/pdf-lib/+esm',
  pdfjs: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.0.379/build/pdf.min.mjs',
  marked: 'https://esm.sh/marked',
  qrcode: 'https://esm.sh/qrcode',
  barcode: 'https://esm.sh/jsbarcode',
  yaml: 'https://esm.sh/js-yaml',
  sql: 'https://esm.sh/sql-formatter',
  cronstrue: 'https://cdn.jsdelivr.net/npm/cronstrue/+esm',
  sucrase: 'https://esm.sh/sucrase',
  heic: 'https://esm.sh/heic2any',
  tesseract: 'https://esm.sh/tesseract.js',
  mammoth: 'https://esm.sh/mammoth',
  jspdf: 'https://cdn.jsdelivr.net/npm/jspdf/+esm',
  html2canvas: 'https://cdn.jsdelivr.net/npm/html2canvas/+esm',
}

const cache = new Map()
const dynImport = new Function('u', 'return import(u)')
const lib = async (name) => {
  if (!CDN[name]) throw new Error('Unknown library: ' + name)
  if (!cache.has(name)) cache.set(name, dynImport(CDN[name]))
  return cache.get(name)
}

const cfgEl = document.getElementById('tool-config')
const cfg = cfgEl ? JSON.parse(cfgEl.textContent) : {}
const form = document.getElementById('tool-form')
const statusEl = document.getElementById('tool-status')
const resultEl = document.getElementById('tool-result')
const emptyEl = document.getElementById('tool-empty')

const t = (key, fallback) => document.documentElement.dataset[`i18n${key}`] || fallback
const i18n = {
  copy: t('Copy', 'Copy'),
  copied: t('Copied', 'Copied'),
  download: t('Download', 'Download'),
  error: t('Error', 'Something went wrong'),
}

function setStatus(msg, kind = 'info') {
  if (!msg) { statusEl.hidden = true; statusEl.textContent = ''; return }
  statusEl.hidden = false
  statusEl.className = 'status ' + kind
  statusEl.textContent = msg
}

form?.querySelectorAll('input[type=range]').forEach(r => {
  const out = r.parentElement.querySelector('output')
  const upd = () => { if (out) out.textContent = r.value }
  r.addEventListener('input', upd)
  upd()
})

const AUTOSTART_CATS = new Set(['image', 'pdf'])
const isAutostart = AUTOSTART_CATS.has(cfg.cat)
const hasFileInput = !!form?.querySelector('input[type=file]')

form?.querySelectorAll('.drop').forEach(drop => {
  const input = drop.querySelector('input[type=file]')
  const chips = drop.parentElement.querySelector('[data-chips]')
  const label = drop.querySelector('.drop-text')
  const render = () => {
    const files = input ? [...input.files] : []
    if (chips) {
      chips.innerHTML = ''
      files.forEach((f, idx) => {
        const chip = el('span', 'chip', `${f.name} · ${(f.size / 1024).toFixed(0)} KB`)
        const x = el('button', 'chip-x', '×')
        x.type = 'button'
        x.setAttribute('aria-label', 'Remove ' + f.name)
        x.addEventListener('click', () => {
          const dt = new DataTransfer()
          files.filter((_, i) => i !== idx).forEach(f2 => dt.items.add(f2))
          input.files = dt.files
          render()
        })
        chip.appendChild(x)
        chips.appendChild(chip)
      })
    }
    if (label) {
      label.textContent = files.length
        ? `${files.length} file${files.length > 1 ? 's' : ''} selected`
        : (label.dataset.empty || '')
    }
  }
  if (!input) return
  input.addEventListener('change', () => {
    render()
    // Dropzone-autostart (competitor pattern): files chosen → run immediately.
    if (isAutostart && input.files.length) runTool()
  })
  ;['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over') }))
  ;['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over') }))
  drop.addEventListener('drop', e => {
    if (e.dataTransfer?.files?.length) {
      const dt = new DataTransfer()
      ;[...e.dataTransfer.files].forEach(f => dt.items.add(f))
      input.files = dt.files
      render()
      if (isAutostart) runTool()
    }
  })
})

form?.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault()
    form.requestSubmit()
  }
})

function copyText(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const old = btn.textContent
    btn.textContent = i18n.copied
    setTimeout(() => { btn.textContent = old }, 1500)
  })
}

function el(tag, cls, text) {
  const n = document.createElement(tag)
  if (cls) n.className = cls
  if (text != null) n.textContent = text
  return n
}

function renderResult(res) {
  resultEl.innerHTML = ''
  resultEl.hidden = false
  if (emptyEl) emptyEl.hidden = true
  if (res.note) resultEl.appendChild(el('p', 'result-note', res.note))
  if (res.text) {
    const wrap = el('div', 'result-block')
    const head = el('div', 'result-head')
    head.appendChild(el('span', 'result-label', 'Text'))
    const btn = el('button', 'btn tiny', i18n.copy)
    btn.type = 'button'
    btn.addEventListener('click', () => copyText(res.text, btn))
    head.appendChild(btn)
    wrap.appendChild(head)
    const pre = el('pre', 'result-pre', res.text)
    wrap.appendChild(pre)
    resultEl.appendChild(wrap)
  }
  if (res.html) {
    const wrap = el('div', 'result-block')
    const box = el('div', 'result-html')
    box.innerHTML = String(res.html).replace(/<script[\s\S]*?<\/script>/gi, '').replace(/\son\w+="[^"]*"/gi, '')
    wrap.appendChild(box)
    resultEl.appendChild(wrap)
  }
  if (res.image) {
    const wrap = el('div', 'result-block')
    const img = el('img', 'result-img')
    img.src = res.image
    img.alt = cfg.title ? cfg.title + ' result' : 'Result'
    wrap.appendChild(img)
    if (String(res.image).startsWith('data:')) {
      const a = el('a', 'btn tiny', i18n.download)
      a.href = res.image
      a.download = (cfg.slug || 'result') + '.' + (String(res.image).match(/^data:image\/(\w+)/)?.[1] || 'png')
      wrap.appendChild(a)
    }
    resultEl.appendChild(wrap)
  }
  if (res.files && res.files.length) {
    const wrap = el('div', 'result-block')
    for (const f of res.files) {
      const url = URL.createObjectURL(f.blob)
      const a = el('a', 'btn file-btn', `${i18n.download} ${f.name} (${(f.blob.size / 1024).toFixed(0)} KB)`)
      a.href = url
      a.download = f.name
      wrap.appendChild(a)
    }
    if (res.files.length > 1) {
      const all = el('button', 'btn file-btn', `${i18n.download} all (${res.files.length})`)
      all.type = 'button'
      all.addEventListener('click', () => downloadAllFiles(res.files))
      wrap.appendChild(all)
    }
    resultEl.appendChild(wrap)
  }
}

async function downloadAllFiles(files) {
  const { default: JSZip } = await import('https://esm.sh/jszip@3.10.1')
  const zip = new JSZip()
  const used = new Map()
  for (const f of files) {
    let name = f.name
    if (used.has(name)) { used.set(name, used.get(name) + 1); name = name.replace(/(\.[^.]+)$/, ` (${used.get(name)})$1`) }
    else used.set(name, 0)
    zip.file(name, f.blob)
  }
  const blob = await zip.generateAsync({ type: 'blob' })
  const url = URL.createObjectURL(blob)
  const a = el('a', 'btn file-btn', i18n.download)
  a.href = url
  a.download = (cfg.slug || 'files') + '.zip'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

async function runTool() {
  if (!form) return
  const v = {}
  const files = []
  form.querySelectorAll('[name]').forEach(inp => {
    if (inp.type === 'checkbox') v[inp.name] = inp.checked
    else if (inp.type === 'file') files.push(...inp.files)
    else v[inp.name] = inp.value
  })
  const engine = await (async () => {
    const group = GROUP_BY_CAT[cfg.cat] || 'text'
    const mod = await ENGINE_MODULES[group]()
    return mod.default[cfg.engine]
  })()
  if (!engine) { setStatus(i18n.error + ': engine not found', 'error'); return }
  const submit = form.querySelector('button[type=submit]')
  if (submit) submit.disabled = true
  setStatus('…', 'loading')
  resultEl.hidden = true
  try {
    const res = await engine({ v, files, lib })
    renderResult(res || {})
    setStatus('')
  } catch (err) {
    setStatus(err && err.message ? err.message : i18n.error, 'error')
  } finally {
    if (submit) submit.disabled = false
  }
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault()
  await runTool()
})

// Live mode (competitor pattern, our implementation): results update as you
// type — no button press needed. Debounced 250ms.
const LIVE_THEMES = new Set(['live', 'split', 'code'])
if ((LIVE_THEMES.has(cfg.theme) || LIVE_THEMES.has(cfg.cat)) && !hasFileInput) {
  let timer = null
  const schedule = () => {
    clearTimeout(timer)
    timer = setTimeout(() => runTool(), 250)
  }
  form?.addEventListener('input', schedule)
  form?.addEventListener('change', schedule)
  // Run once on load so the panel shows a result immediately (like leaders do).
  schedule()
}

form?.addEventListener('reset', () => {
  resultEl.hidden = true
  if (emptyEl) emptyEl.hidden = false
  setStatus('')
  form.querySelectorAll('input[type=file]').forEach(f => {
    const label = f.parentElement.querySelector('.drop-text')
    if (label?.dataset.empty) label.textContent = label.dataset.empty
  })
})
