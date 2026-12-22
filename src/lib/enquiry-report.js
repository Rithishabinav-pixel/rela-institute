import sharp from 'sharp'

// A4 landscape, in PDF points (1pt = 1/72in): 11.69in x 8.27in.
const PAGE_WIDTH_PT = 842
const PAGE_HEIGHT_PT = 595
const RASTER_SCALE = 2 // renders the SVG at 2x the page's point size for a sharp embedded image
const IMAGE_WIDTH = PAGE_WIDTH_PT * RASTER_SCALE
const IMAGE_HEIGHT = PAGE_HEIGHT_PT * RASTER_SCALE

const PALETTE = ['#2563eb', '#f97316', '#16a34a', '#dc2626', '#7c3aed', '#0891b2', '#ca8a04']

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[char]))
}

function polarToCartesian(cx, cy, r, angleDeg) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) }
}

function describeSlice(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle)
  const end = polarToCartesian(cx, cy, r, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1'
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`
}

// All layout math below is done in PDF-point space (0-842 x 0-595, matching
// the page's own MediaBox) via px(), then scaled to the raster image's pixel
// space by a single multiplication at the point each coordinate is emitted -
// coordinates must never be scaled more than once, and every element's
// extent must stay within PAGE_WIDTH_PT x PAGE_HEIGHT_PT (a value computed
// in pixel space that exceeds IMAGE_WIDTH/IMAGE_HEIGHT renders off-canvas).
function px(pt) {
  return pt * RASTER_SCALE
}

// categories: [{ label, count }], in the order they should appear in the
// pie/legend. Builds the whole single-page report as one SVG string.
function buildReportSvg({ generatedAt, dateFrom, dateTo, categories }) {
  const totalLeads = categories.reduce((sum, c) => sum + c.count, 0)
  const margin = 40

  const dateRangeLine =
    dateFrom || dateTo
      ? `Reporting Period: ${dateFrom ? escapeXml(dateFrom) : 'Start'} to ${dateTo ? escapeXml(dateTo) : 'Present'}`
      : 'Reporting Period: All available records'

  const cx = px(200)
  const cy = px(360)
  const r = px(150)

  let slices = ''
  if (totalLeads > 0) {
    let angle = 0
    categories.forEach((category, index) => {
      if (category.count <= 0) return
      const sliceAngle = (category.count / totalLeads) * 360
      const color = PALETTE[index % PALETTE.length]
      if (sliceAngle >= 359.99) {
        slices += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="2" />`
      } else {
        slices += `<path d="${describeSlice(cx, cy, r, angle, angle + sliceAngle)}" fill="${color}" stroke="#ffffff" stroke-width="2" />`
      }
      angle += sliceAngle
    })
  } else {
    slices = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e5e7eb" stroke="#d1d5db" stroke-width="2" />`
    slices += `<text x="${cx}" y="${cy}" font-size="${px(14)}" fill="#6b7280" font-family="Arial, Helvetica, sans-serif" text-anchor="middle">No enquiries</text>`
  }

  const legendX = 420
  const legendLineHeight = 46
  const swatchSize = 16
  let legendItemY = 170 // baseline of the first legend item's title line, in point space

  let legendItems = ''
  categories.forEach((category, index) => {
    const color = PALETTE[index % PALETTE.length]
    const percentage = totalLeads > 0 ? ((category.count / totalLeads) * 100).toFixed(1) : '0.0'
    legendItems += `
      <rect x="${px(legendX)}" y="${px(legendItemY - swatchSize + 3)}" width="${px(swatchSize)}" height="${px(swatchSize)}" fill="${color}" rx="3" />
      <text x="${px(legendX + swatchSize + 10)}" y="${px(legendItemY)}" font-size="${px(13)}" fill="#1c1f26" font-family="Arial, Helvetica, sans-serif" font-weight="600">${escapeXml(category.label)}</text>
      <text x="${px(legendX + swatchSize + 10)}" y="${px(legendItemY + 17)}" font-size="${px(11)}" fill="#4b5563" font-family="Arial, Helvetica, sans-serif">${category.count} leads (${percentage}%)</text>
    `
    legendItemY += legendLineHeight
  })

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${IMAGE_WIDTH}" height="${IMAGE_HEIGHT}" viewBox="0 0 ${IMAGE_WIDTH} ${IMAGE_HEIGHT}">
    <rect x="0" y="0" width="${IMAGE_WIDTH}" height="${IMAGE_HEIGHT}" fill="#ffffff" />
    <text x="${px(margin)}" y="${px(50)}" font-size="${px(20)}" font-weight="700" fill="#1c1f26" font-family="Arial, Helvetica, sans-serif">Enquiry Overview Report</text>
    <text x="${px(margin)}" y="${px(72)}" font-size="${px(11)}" fill="#6b7280" font-family="Arial, Helvetica, sans-serif">Generated on ${escapeXml(generatedAt)}</text>
    <text x="${px(margin)}" y="${px(88)}" font-size="${px(11)}" fill="#6b7280" font-family="Arial, Helvetica, sans-serif">${dateRangeLine}</text>
    <text x="${px(margin)}" y="${px(112)}" font-size="${px(15)}" font-weight="700" fill="#F47502" font-family="Arial, Helvetica, sans-serif">Total Leads Across All Forms: ${totalLeads}</text>
    <line x1="${px(margin)}" y1="${px(124)}" x2="${IMAGE_WIDTH - px(margin)}" y2="${px(124)}" stroke="#ececec" stroke-width="2" />
    ${slices}
    ${legendItems}
  </svg>`
}

async function renderSvgToJpeg(svg) {
  return sharp(Buffer.from(svg)).jpeg({ quality: 92 }).toBuffer()
}

// Hand-builds a minimal, single-page PDF with one full-page JPEG image
// embedded via /DCTDecode - avoids pulling in a PDF-generation dependency
// for what is otherwise a one-image document.
function buildSinglePageLandscapePdf(jpegBuffer) {
  const objects = []

  objects.push('<< /Type /Catalog /Pages 2 0 R >>')
  objects.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
  objects.push(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH_PT} ${PAGE_HEIGHT_PT}] /Resources << /XObject << /Im0 5 0 R >> /ProcSet [/PDF /ImageC] >> /Contents 4 0 R >>`
  )

  const content = `q ${PAGE_WIDTH_PT} 0 0 ${PAGE_HEIGHT_PT} 0 0 cm /Im0 Do Q`
  objects.push({ stream: content })

  objects.push({
    dict: `<< /Type /XObject /Subtype /Image /Width ${IMAGE_WIDTH} /Height ${IMAGE_HEIGHT} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBuffer.length} >>`,
    streamBuffer: jpegBuffer,
  })

  const chunks = []
  let offset = 0
  const offsets = []

  function push(text) {
    const buf = Buffer.from(text, 'latin1')
    chunks.push(buf)
    offset += buf.length
  }

  push('%PDF-1.4\n')

  objects.forEach((obj, index) => {
    offsets.push(offset)
    const num = index + 1

    if (typeof obj === 'string') {
      push(`${num} 0 obj\n${obj}\nendobj\n`)
    } else if (obj.stream !== undefined) {
      const streamBuf = Buffer.from(obj.stream, 'latin1')
      push(`${num} 0 obj\n<< /Length ${streamBuf.length} >>\nstream\n`)
      chunks.push(streamBuf)
      offset += streamBuf.length
      push('\nendstream\nendobj\n')
    } else if (obj.dict !== undefined) {
      push(`${num} 0 obj\n${obj.dict}\nstream\n`)
      chunks.push(obj.streamBuffer)
      offset += obj.streamBuffer.length
      push('\nendstream\nendobj\n')
    }
  })

  const xrefStart = offset
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  offsets.forEach((o) => {
    xref += `${String(o).padStart(10, '0')} 00000 n \n`
  })
  push(xref)
  push(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`)

  return Buffer.concat(chunks)
}

export async function generateEnquiryOverviewReportPdf({ categories, dateFrom = '', dateTo = '' }) {
  const generatedAt = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
  const svg = buildReportSvg({ generatedAt, dateFrom, dateTo, categories })
  const jpegBuffer = await renderSvgToJpeg(svg)
  return buildSinglePageLandscapePdf(jpegBuffer)
}
