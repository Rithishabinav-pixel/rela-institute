import { NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/admin-session'
import { getWebsiteEnquiryByIdAdmin } from '@/lib/enquiries'
import { readStoredResume } from '@/lib/resume-upload'

const CONTENT_TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}

export async function GET(request, { params }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const enquiry = await getWebsiteEnquiryByIdAdmin(Number(id))
  if (!enquiry || !enquiry.attachmentPath) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  }

  const buffer = await readStoredResume(enquiry.attachmentPath)
  if (!buffer) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  }

  const extension = enquiry.attachmentPath.split('.').pop()
  return new NextResponse(buffer, {
    headers: {
      'Content-Type': CONTENT_TYPES[extension] || 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${(enquiry.attachmentOriginalName || 'medical-report').replace(/"/g, '')}"`,
    },
  })
}
