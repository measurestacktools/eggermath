import { readAs, loadImg, canvasBlob, clamp } from '../shared.js'

const imgFrom = async (f) => loadImg(await readAs(f, 'dataURL'))
const canvasOf = (w, h) => {
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(w))
  c.height = Math.max(1, Math.round(h))
  return c
}
const first = (files) => {
  if (!files || !files.length) throw new Error('Choose a file first')
  return files[0]
}
const toDataUrl = (canvas, type = 'image/png', q) => canvas.toDataURL(type, q)
const extOf = (type) => type === 'image/jpeg' ? 'jpg' : type === 'image/webp' ? 'webp' : 'png'

export default {
  'compress-image': async ({ v, files }) => {
    const img = await imgFrom(first(files))
    const c = canvasOf(img.naturalWidth, img.naturalHeight)
    c.getContext('2d').drawImage(img, 0, 0)
    const type = files[0].type === 'image/png' ? 'image/webp' : 'image/jpeg'
    const q = clamp(parseFloat(v.quality) || 0.7, 0.05, 1)
    const blob = await canvasBlob(c, type, q)
    const url = URL.createObjectURL(blob)
    return { image: url, files: [{ name: `compressed.${extOf(type)}`, blob }], note: `Original ${(files[0].size / 1024).toFixed(0)} KB → ${(blob.size / 1024).toFixed(0)} KB` }
  },

  'resize-image': async ({ v, files }) => {
    const img = await imgFrom(first(files))
    let w = parseInt(v.width) || 0, h = parseInt(v.height) || 0
    if (!w && !h) throw new Error('Enter a width or height')
    if (v.keepRatio) {
      if (w && !h) h = Math.round(w * img.naturalHeight / img.naturalWidth)
      if (h && !w) w = Math.round(h * img.naturalWidth / img.naturalHeight)
    }
    if (!w) w = img.naturalWidth
    if (!h) h = img.naturalHeight
    const c = canvasOf(w, h)
    c.getContext('2d').drawImage(img, 0, 0, w, h)
    return { image: toDataUrl(c), note: `${img.naturalWidth}×${img.naturalHeight} → ${w}×${h}` }
  },

  'convert-image': async ({ v, files }) => {
    const img = await imgFrom(first(files))
    const c = canvasOf(img.naturalWidth, img.naturalHeight)
    const ctx = c.getContext('2d')
    if (v.format === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height) }
    ctx.drawImage(img, 0, 0)
    const blob = await canvasBlob(c, v.format, 0.92)
    return { image: URL.createObjectURL(blob), files: [{ name: `converted.${extOf(v.format)}`, blob }] }
  },

  'crop-image': async ({ v, files }) => {
    const img = await imgFrom(first(files))
    const x = clamp(parseInt(v.x) || 0, 0, img.naturalWidth - 1)
    const y = clamp(parseInt(v.y) || 0, 0, img.naturalHeight - 1)
    const w = clamp(parseInt(v.width) || 200, 1, img.naturalWidth - x)
    const h = clamp(parseInt(v.height) || 200, 1, img.naturalHeight - y)
    const c = canvasOf(w, h)
    c.getContext('2d').drawImage(img, x, y, w, h, 0, 0, w, h)
    return { image: toDataUrl(c) }
  },

  'rotate-image': async ({ v, files }) => {
    const img = await imgFrom(first(files))
    const mode = v.mode
    const rot = mode === 'rotate-90' ? Math.PI / 2 : mode === 'rotate-180' ? Math.PI : mode === 'rotate-270' ? -Math.PI / 2 : 0
    const flip = mode === 'flip-h' ? [-1, 1] : mode === 'flip-v' ? [1, -1] : [1, 1]
    const swap = mode === 'rotate-90' || mode === 'rotate-270'
    const w = swap ? img.naturalHeight : img.naturalWidth
    const h = swap ? img.naturalWidth : img.naturalHeight
    const c = canvasOf(w, h)
    const ctx = c.getContext('2d')
    ctx.translate(w / 2, h / 2)
    ctx.rotate(rot)
    ctx.scale(flip[0], flip[1])
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2)
    return { image: toDataUrl(c) }
  },

  'heic-to-jpg': async ({ files, lib }) => {
    if (!files || !files.length) throw new Error('Choose HEIC files first')
    const heic2any = (await lib('heic')).default
    const out = []
    for (const f of files) {
      const blob = await heic2any({ blob: f, toType: 'image/jpeg', quality: 0.92 })
      out.push({ name: f.name.replace(/\.(heic|heif)$/i, '') + '.jpg', blob: Array.isArray(blob) ? blob[0] : blob })
    }
    return { files: out }
  },

  'image-to-base64': async ({ files }) => {
    const f = first(files)
    return { text: await readAs(f, 'dataURL') }
  },

  'base64-to-image': async ({ v }) => {
    const raw = (v.input || '').trim()
    if (!raw) throw new Error('Paste a Base64 string or data URL')
    const url = raw.startsWith('data:') ? raw : 'data:image/png;base64,' + raw.replace(/\s/g, '')
    const img = await loadImg(url)
    const c = canvasOf(img.naturalWidth, img.naturalHeight)
    c.getContext('2d').drawImage(img, 0, 0)
    const blob = await canvasBlob(c, 'image/png')
    return { image: url, files: [{ name: 'decoded.png', blob }] }
  },

  'favicon-generator': async ({ files }) => {
    const img = await imgFrom(first(files))
    const sizes = [16, 32, 48, 180, 192, 512]
    const out = []
    for (const s of sizes) {
      const c = canvasOf(s, s)
      c.getContext('2d').drawImage(img, 0, 0, s, s)
      const blob = await canvasBlob(c, 'image/png')
      out.push({ name: s === 180 ? 'apple-touch-icon.png' : `favicon-${s}x${s}.png`, blob })
    }
    return { files: out, note: 'Add <link rel="icon" href="/favicon-32x32.png"> to your HTML head.' }
  },

  'image-to-ico': async ({ files }) => {
    const img = await imgFrom(first(files))
    const s = 64
    const c = canvasOf(s, s)
    c.getContext('2d').drawImage(img, 0, 0, s, s)
    const png = await canvasBlob(c, 'image/png')
    const pngBuf = new Uint8Array(await png.arrayBuffer())
    const header = new Uint8Array(22)
    const dv = new DataView(header.buffer)
    dv.setUint16(0, 0, true); dv.setUint16(2, 1, true); dv.setUint16(4, 1, true)
    dv.setUint8(6, s === 256 ? 0 : s); dv.setUint8(7, s === 256 ? 0 : s)
    dv.setUint8(8, 0); dv.setUint8(9, 0)
    dv.setUint16(10, 1, true); dv.setUint16(12, 32, true)
    dv.setUint32(14, pngBuf.length, true); dv.setUint32(18, 22, true)
    return { files: [{ name: 'favicon.ico', blob: new Blob([header, pngBuf], { type: 'image/x-icon' }) }] }
  },

  'svg-to-png': async ({ v, files }) => {
    const f = first(files)
    const text = await readAs(f, 'text')
    const size = clamp(parseInt(v.size) || 512, 16, 4096)
    const blob = new Blob([text], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    try {
      const img = await loadImg(url)
      const c = canvasOf(size, size)
      c.getContext('2d').drawImage(img, 0, 0, size, size)
      return { image: toDataUrl(c) }
    } finally { URL.revokeObjectURL(url) }
  },

  'svg-optimizer': async ({ v }) => {
    let svg = v.input || ''
    if (!svg.trim()) throw new Error('Paste SVG code first')
    const before = svg.length
    svg = svg
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\?xml[\s\S]*?\?>/g, '')
      .replace(/<!DOCTYPE[\s\S]*?>/g, '')
      .replace(/\s+/g, ' ')
      .replace(/>\s+</g, '><')
      .replace(/\s+(\/?>)/g, '$1')
      .trim()
    return { text: svg, note: `${before} → ${svg.length} characters (${Math.max(0, Math.round((1 - svg.length / before) * 100))}% smaller)` }
  },

  'remove-exif': async ({ files }) => {
    const img = await imgFrom(first(files))
    const c = canvasOf(img.naturalWidth, img.naturalHeight)
    c.getContext('2d').drawImage(img, 0, 0)
    const blob = await canvasBlob(c, 'image/png')
    return { image: URL.createObjectURL(blob), files: [{ name: 'clean.png', blob }], note: 'All EXIF, GPS and camera metadata removed.' }
  },

  'watermark-image': async ({ v, files }) => {
    const img = await imgFrom(first(files))
    const c = canvasOf(img.naturalWidth, img.naturalHeight)
    const ctx = c.getContext('2d')
    ctx.drawImage(img, 0, 0)
    const size = Math.max(16, Math.round(img.naturalWidth / 20))
    ctx.font = `600 ${size}px system-ui, sans-serif`
    ctx.globalAlpha = clamp(parseFloat(v.opacity) || 0.5, 0.05, 1)
    ctx.fillStyle = '#ffffff'
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'
    ctx.lineWidth = Math.max(1, size / 12)
    ctx.textAlign = 'right'
    ctx.textBaseline = 'bottom'
    const txt = v.text || '© eggermath.com'
    ctx.strokeText(txt, c.width - size, c.height - size)
    ctx.fillText(txt, c.width - size, c.height - size)
    return { image: toDataUrl(c) }
  },

  'image-to-text': async ({ v, files, lib }) => {
    const f = first(files)
    const url = await readAs(f, 'dataURL')
    const { createWorker } = await lib('tesseract')
    const worker = await createWorker(v.lang || 'eng')
    try {
      const { data } = await worker.recognize(url)
      if (!data.text.trim()) throw new Error('No text found in that image')
      return { text: data.text.trim() }
    } finally { await worker.terminate() }
  },

  'collage-maker': async ({ v, files }) => {
    if (!files || !files.length) throw new Error('Select at least one image')
    const imgs = []
    for (const f of files.slice(0, 9)) imgs.push(await imgFrom(f))
    const cols = clamp(parseInt(v.cols) || 2, 1, 3)
    const rows = Math.ceil(imgs.length / cols)
    const cw = Math.max(...imgs.map(i => i.naturalWidth))
    const ch = Math.max(...imgs.map(i => i.naturalHeight))
    const gap = clamp(parseInt(v.gap) || 0, 0, 40)
    const c = canvasOf(cols * cw + (cols - 1) * gap, rows * ch + (rows - 1) * gap)
    const ctx = c.getContext('2d')
    ctx.fillStyle = v.bg || '#ffffff'
    ctx.fillRect(0, 0, c.width, c.height)
    imgs.forEach((img, i) => {
      const x = (i % cols) * (cw + gap), y = Math.floor(i / cols) * (ch + gap)
      ctx.drawImage(img, x, y, cw, ch)
    })
    return { image: toDataUrl(c) }
  },
}
