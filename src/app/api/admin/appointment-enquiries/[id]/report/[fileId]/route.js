import { NextResponse } from 'next/server'
import { isEnquiriesViewer } from '@/lib/admin-session'
import { getAppointmentEnquiryByIdAdmin } from '@/lib/enquiries'
import { readStoredReport } from '@/lib/appointment-report-upload'

export async function GET(request, { params }) {
  if (!(await isEnquiriesViewer())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id, fileId } = await params
  const enquiry = await getAppointmentEnquiryByIdAdmin(Number(id))
  const file = enquiry?.reportFiles.find((f) => f.id === Number(fileId))

  if (!file) {
    return NextResponse.json({ error: 'Report not found' }, { status: 404 })
  }

  const buffer = await readStoredReport(file.storedPath)
  if (!buffer) {
    return NextResponse.json({ error: 'Report not found' }, { status: 404 })
  }

  const extension = file.storedPath.split('.').pop()
  const contentType = extension === 'pdf' ? 'application/pdf' : extension === 'png' ? 'image/png' : 'image/jpeg'

  return new NextResponse(buffer, {
    headers: {
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="${file.originalName.replace(/"/g, '')}"`,
    },
  })
}
