import { NextResponse } from 'next/server'
import { isEnquiriesViewer } from '@/lib/admin-session'
import { getWebsiteEnquiryByIdAdmin } from '@/lib/enquiries'
import { readStoredResume } from '@/lib/resume-upload'

const CONTENT_TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  png: 'image/png',
  jpg: 'image/jpeg',
}

export async function GET(request, { params }) {
  if (!(await isEnquiriesViewer())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const enquiry = await getWebsiteEnquiryByIdAdmin(Number(id))
  if (!enquiry || !enquiry.attachmentPath) {
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  }

  // AHA payment screenshots now save to their own directory, but older rows
  // were saved under the shared resumes dir before that change - check
  // there too so those existing uploads stay downloadable.
  const isAhaForm = enquiry.formName === 'aha-acls-and-bls-programs'
  const buffer = isAhaForm
    ? (await readStoredResume(enquiry.attachmentPath, { subdir: 'aha-acls-and-bls-programs-uploads' })) ??
      (await readStoredResume(enquiry.attachmentPath))
    : await readStoredResume(enquiry.attachmentPath)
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
