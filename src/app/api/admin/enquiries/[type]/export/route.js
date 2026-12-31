import { NextResponse } from 'next/server'
import { isEnquiriesViewer } from '@/lib/admin-session'
import { listEnquiriesForExport, getEnquiryTypeKeys } from '@/lib/enquiries'
import { stringifyCsv } from '@/lib/csv'
import { ENQUIRY_TYPES } from '@/app/admin/(dashboard)/enquiries/enquiryTypes'

function csvValue(key, value, dateFields) {
  if (value === null || value === undefined || value === '') return ''
  if (value instanceof Date || dateFields.has(key)) {
    const date = value instanceof Date ? value : new Date(value)
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value)
    return entries.length > 0 ? entries.map(([k, v]) => `${k}: ${v}`).join(' | ') : ''
  }
  return String(value)
}

export async function GET(request, { params }) {
  if (!(await isEnquiriesViewer())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { type } = await params
  if (!getEnquiryTypeKeys().includes(type)) {
    return NextResponse.json({ error: 'Unknown enquiry type' }, { status: 400 })
  }

  const typeConfig = ENQUIRY_TYPES.find((t) => t.key === type)
  const search = request.nextUrl.searchParams.get('search') || ''
  const dateFrom = request.nextUrl.searchParams.get('dateFrom') || ''
  const dateTo = request.nextUrl.searchParams.get('dateTo') || ''

  const emailStatus = request.nextUrl.searchParams.get('emailStatus') || ''
  const zohoStatus = request.nextUrl.searchParams.get('zohoStatus') || ''

  const items = await listEnquiriesForExport(type, { search, dateFrom, dateTo, emailStatus, zohoStatus })

  const dateFields = new Set(['createdAt', ...(typeConfig.dateFields || [])])
  const columns = [...typeConfig.detailFields]
  if (typeConfig.hasResume) columns.push(['__resume', 'Resume Uploaded'])
  if (typeConfig.hasAttachment) columns.push(['__attachment', 'Attachment Uploaded'])
  if (typeConfig.hasReports) columns.push(['__reports', 'Report Files Count'])

  const header = columns.map(([, label]) => label)
  const rows = items.map((item) =>
    columns.map(([key]) => {
      if (key === '__resume') return item.resumePath ? 'Yes' : 'No'
      if (key === '__attachment') return item.attachmentPath ? 'Yes' : 'No'
      if (key === '__reports') return String(item.reportFiles?.length ?? 0)
      return csvValue(key, item[key], dateFields)
    })
  )

  const csv = stringifyCsv(header, rows)
  const exportDate = new Date().toISOString().slice(0, 10)
  const filename = `${type}-enquiries-${exportDate}.csv`

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`,
    },
  })
}
