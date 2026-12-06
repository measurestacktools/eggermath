import { readAs, esc, diffHtml } from '../shared.js'

const parsePages = (str, max) => {
  const set = new Set()
  for (const part of String(str || '').split(',')) {
    const p = part.trim()
    if (!p) continue
    const m = p.match(/^(\d+)\s*-\s*(\d+)$/)
    if (m) {
      const a = parseInt(m[1]), b = parseInt(m[2])
      for (let i = Math.min(a, b); i <= Math.max(a, b); i++) if (i >= 1 && i <= max) set.add(i - 1)
    } else if (/^\d+$/.test(p)) {
      const n = parseInt(p)
      if (n >= 1 && n <= max) set.add(n - 1)
    } else throw new Error(`Invalid page selection: "${p}"`)
  }
  return set
}

const pdfBlob = (data, name) => ({ name, blob: new Blob([data], { type: 'application/pdf' }) })

const loadPdfJs = async (lib, file) => {
  const pdfjs = await lib('pdfjs')
  pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.0.379/build/pdf.worker.min.mjs'
  const data = await readAs(file, 'buffer')
  return pdfjs.getDocument({ data }).promise
}

const pdfText = async (lib, file) => {
  const doc = await loadPdfJs(lib, file)
  const pages = []
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i)
    const content = await page.getTextContent()
    pages.push(content.items.map(it => it.str).join(' '))
  }
  return pages
}

export default {
  'merge-pdf': async ({ files, lib }) => {
    if (!files || files.length < 2) throw new Error('Select at least two PDF files')
    const { PDFDocument } = await lib('pdflib')
    const out = await PDFDocument.create()
    for (const f of files) {
      const doc = await PDFDocument.load(await readAs(f, 'buffer'))
      const pages = await out.copyPages(doc, doc.getPageIndices())
      pages.forEach(p => out.addPage(p))
    }
    return { files: [pdfBlob(await out.save(), 'merged.pdf')] }
  },

  'split-pdf': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument } = await lib('pdflib')
    const src = await PDFDocument.load(await readAs(f, 'buffer'))
    const wanted = parsePages(v.range, src.getPageCount())
    if (!wanted.size) throw new Error('Enter a page range like 2-5')
    const out = await PDFDocument.create()
    const pages = await out.copyPages(src, [...wanted])
    pages.forEach(p => out.addPage(p))
    return { files: [pdfBlob(await out.save(), 'split.pdf')] }
  },

  'compress-pdf': async ({ files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument } = await lib('pdflib')
    const doc = await PDFDocument.load(await readAs(f, 'buffer'))
    const data = await doc.save({ useObjectStreams: true })
    return { files: [pdfBlob(data, 'compressed.pdf')], note: `${(f.size / 1024).toFixed(0)} KB → ${(data.length / 1024).toFixed(0)} KB` }
  },

  'pdf-to-word': async ({ files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const pages = await pdfText(lib, f)
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>Converted document</title></head><body>${pages.map((p, i) => `<h3>Page ${i + 1}</h3><p>${esc(p)}</p>`).join('')}</body></html>`
    return { files: [{ name: 'converted.doc', blob: new Blob([html], { type: 'application/msword' }) }], note: 'Text-based PDFs convert best. Scanned pages need OCR.' }
  },

  'word-to-pdf': async ({ files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a .docx file')
    const mammoth = await lib('mammoth')
    const { value: text } = await mammoth.extractRawText({ arrayBuffer: await readAs(f, 'buffer') })
    const { jsPDF } = await lib('jspdf')
    const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
    const margin = 56, maxW = 595 - margin * 2
    pdf.setFont('helvetica', 'normal').setFontSize(11)
    const lines = pdf.splitTextToSize(text || '(empty document)', maxW)
    let y = margin
    for (const line of lines) {
      if (y > 842 - margin) { pdf.addPage(); y = margin }
      pdf.text(line, margin, y)
      y += 16
    }
    return { files: [{ name: 'document.pdf', blob: pdf.output('blob') }] }
  },

  'pdf-to-jpg': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const scale = Math.min(4, Math.max(1, parseFloat(v.scale) || 2))
    const doc = await loadPdfJs(lib, f)
    const out = []
    for (let i = 1; i <= Math.min(doc.numPages, 50); i++) {
      const page = await doc.getPage(i)
      const viewport = page.getViewport({ scale })
      const canvas = document.createElement('canvas')
      canvas.width = viewport.width
      canvas.height = viewport.height
      await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise
      const blob = await new Promise(res => canvas.toBlob(res, 'image/jpeg', 0.92))
      out.push({ name: `page-${String(i).padStart(2, '0')}.jpg`, blob })
    }
    return { files: out }
  },

  'jpg-to-pdf': async ({ files, lib }) => {
    if (!files || !files.length) throw new Error('Select image files first')
    const { PDFDocument } = await lib('pdflib')
    const doc = await PDFDocument.create()
    for (const f of files) {
      const buf = await readAs(f, 'buffer')
      const img = f.type === 'image/png' ? await doc.embedPng(buf) : await doc.embedJpg(buf)
      const page = doc.addPage([img.width, img.height])
      page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height })
    }
    return { files: [pdfBlob(await doc.save(), 'images.pdf')] }
  },

  'rotate-pdf': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument, degrees } = await lib('pdflib')
    const doc = await PDFDocument.load(await readAs(f, 'buffer'))
    const angle = parseInt(v.angle) || 90
    doc.getPages().forEach(p => p.setRotation(degrees((p.getRotation().angle + angle) % 360)))
    return { files: [pdfBlob(await doc.save(), 'rotated.pdf')] }
  },

  'delete-pdf-pages': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument } = await lib('pdflib')
    const doc = await PDFDocument.load(await readAs(f, 'buffer'))
    const doomed = parsePages(v.pages, doc.getPageCount())
    if (!doomed.size) throw new Error('Enter pages to delete, e.g. 1, 3-5')
    ;[...doomed].sort((a, b) => b - a).forEach(i => doc.removePage(i))
    return { files: [pdfBlob(await doc.save(), 'edited.pdf')] }
  },

  'organize-pdf': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument } = await lib('pdflib')
    const src = await PDFDocument.load(await readAs(f, 'buffer'))
    const order = [...parsePages(v.order, src.getPageCount())]
    if (!order.length) throw new Error('Enter the new order, e.g. 3,1,2')
    const out = await PDFDocument.create()
    const pages = await out.copyPages(src, order)
    pages.forEach(p => out.addPage(p))
    return { files: [pdfBlob(await out.save(), 'organized.pdf')] }
  },

  'watermark-pdf': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument, StandardFonts, rgb, degrees } = await lib('pdflib')
    const doc = await PDFDocument.load(await readAs(f, 'buffer'))
    const font = await doc.embedFont(StandardFonts.HelveticaBold)
    const text = v.text || 'CONFIDENTIAL'
    const size = parseInt(v.size) || 40
    const opacity = Math.min(0.6, Math.max(0.05, parseFloat(v.opacity) || 0.2))
    for (const page of doc.getPages()) {
      const { width, height } = page.getSize()
      page.drawText(text, {
        x: Math.max(10, width / 2 - font.widthOfTextAtSize(text, size) / 2),
        y: height / 2 - size / 2,
        size, font, opacity, color: rgb(0.55, 0.55, 0.55), rotate: degrees(45),
      })
    }
    return { files: [pdfBlob(await doc.save(), 'watermarked.pdf')] }
  },

  'protect-pdf': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    if (!v.password) throw new Error('Enter a password')
    const mod = await lib('pdflib-enc')
    const { PDFDocument } = mod
    const doc = await PDFDocument.load(await readAs(f, 'buffer'))
    if (typeof doc.encrypt !== 'function') throw new Error('Encryption is unavailable in this browser')
    doc.encrypt({ userPassword: v.password, ownerPassword: v.password, permissions: { printing: 'highResolution', modifying: false, copying: false } })
    return { files: [pdfBlob(await doc.save(), 'protected.pdf')] }
  },

  'unlock-pdf': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument } = await lib('pdflib-enc')
    const doc = await PDFDocument.load(await readAs(f, 'buffer'), { password: v.password || undefined, ignoreEncryption: true })
    return { files: [pdfBlob(await doc.save(), 'unlocked.pdf')], note: 'Only use this on documents you own.' }
  },

  'sign-pdf': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument, rgb } = await lib('pdflib')
    const doc = await PDFDocument.load(await readAs(f, 'buffer'))
    const canvas = document.createElement('canvas')
    canvas.width = 600; canvas.height = 180
    const ctx = canvas.getContext('2d')
    ctx.font = 'italic 72px "Brush Script MT", cursive'
    ctx.fillStyle = '#0b2a6b'
    ctx.textBaseline = 'middle'
    ctx.fillText(v.signature || 'Signature', 20, 90)
    const png = await doc.embedPng(canvas.toDataURL('image/png'))
    const page = doc.getPages()[doc.getPageCount() - 1]
    const { width } = page.getSize()
    page.drawImage(png, { x: width - 220, y: 30, width: 190, height: 57 })
    return { files: [pdfBlob(await doc.save(), 'signed.pdf')] }
  },

  'pdf-page-numbers': async ({ v, files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const { PDFDocument, StandardFonts, rgb } = await lib('pdflib')
    const doc = await PDFDocument.load(await readAs(f, 'buffer'))
    const font = await doc.embedFont(StandardFonts.Helvetica)
    doc.getPages().forEach((page, i) => {
      const { width, height } = page.getSize()
      const label = `${i + 1} / ${doc.getPageCount()}`
      const tw = font.widthOfTextAtSize(label, 10)
      const pos = v.position || 'bottom-center'
      const x = pos.endsWith('right') ? width - tw - 32 : width / 2 - tw / 2
      const y = pos.startsWith('top') ? height - 26 : 18
      page.drawText(label, { x, y, size: 10, font, color: rgb(0.3, 0.3, 0.3) })
    })
    return { files: [pdfBlob(await doc.save(), 'numbered.pdf')] }
  },

  'extract-pdf-text': async ({ files, lib }) => {
    const f = files?.[0]
    if (!f) throw new Error('Choose a PDF file')
    const pages = await pdfText(lib, f)
    return { text: pages.map((p, i) => `--- Page ${i + 1} ---\n${p}`).join('\n\n') }
  },

  'compare-pdf': async ({ files, lib }) => {
    if (!files || files.length < 2) throw new Error('Select two PDF files')
    const a = (await pdfText(lib, files[0])).join('\n')
    const b = (await pdfText(lib, files[1])).join('\n')
    return { html: diffHtml(a, b) }
  },

  'html-to-pdf': async ({ v, lib }) => {
    if (!(v.input || '').trim()) throw new Error('Paste some HTML first')
    const { jsPDF } = await lib('jspdf')
    const html2canvas = (await lib('html2canvas')).default
    const holder = document.createElement('div')
    holder.style.cssText = 'position:fixed;left:-9999px;top:0;width:794px;background:#fff;color:#000;padding:32px;font:14px system-ui'
    holder.innerHTML = v.input
    document.body.appendChild(holder)
    try {
      const canvas = await html2canvas(holder, { backgroundColor: '#ffffff', scale: 2 })
      const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
      const w = 595, h = canvas.height * w / canvas.width
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, w, h)
      return { files: [{ name: 'page.pdf', blob: pdf.output('blob') }] }
    } finally { holder.remove() }
  },
}
