import { NextResponse } from 'next/server'
import { isEnquiriesViewer } from '@/lib/admin-session'
import { countEnquiriesByType } from '@/lib/enquiries'
import { generateEnquiryOverviewReportPdf } from '@/lib/enquiry-report'
import { ENQUIRY_TYPES } from '@/app/admin/(dashboard)/enquiries/enquiryTypes'

export async function GET(request) {
  if (!(await isEnquiriesViewer())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const dateFrom = request.nextUrl.searchParams.get('dateFrom') || ''
  const dateTo = request.nextUrl.searchParams.get('dateTo') || ''

  const categories = await Promise.all(
    ENQUIRY_TYPES.map(async (type) => ({
      label: type.label,
      count: await countEnquiriesByType(type.key, { dateFrom, dateTo }),
    }))
  )

  const pdfBuffer = await generateEnquiryOverviewReportPdf({ categories, dateFrom, dateTo })
  const exportDate = new Date().toISOString().slice(0, 10)

  return new NextResponse(pdfBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="enquiry-overview-report-${exportDate}.pdf"`,
    },
  })
}
