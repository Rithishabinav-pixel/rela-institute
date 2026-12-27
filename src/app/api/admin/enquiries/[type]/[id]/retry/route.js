import { NextResponse } from 'next/server'
import { isAuthenticated } from '@/lib/admin-session'
import {
  retryEnquiryEmail,
  getContactEnquiryByIdAdmin,
  getCareerEnquiryByIdAdmin,
  getContentEnquiryByIdAdmin,
  getDoctorEnquiryByIdAdmin,
  getPackageEnquiryByIdAdmin,
  getAppointmentEnquiryByIdAdmin,
  getWebsiteEnquiryByIdAdmin,
} from '@/lib/enquiries'
import { retryEnquiryZoho } from '@/lib/zoho'

const GET_FNS = {
  contact: getContactEnquiryByIdAdmin,
  career: getCareerEnquiryByIdAdmin,
  content: getContentEnquiryByIdAdmin,
  doctor: getDoctorEnquiryByIdAdmin,
  package: getPackageEnquiryByIdAdmin,
  appointment: getAppointmentEnquiryByIdAdmin,
  website: getWebsiteEnquiryByIdAdmin,
}

const RETRY_FNS = {
  email: retryEnquiryEmail,
  zoho: retryEnquiryZoho,
}

export async function POST(request, { params }) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!(request.headers.get('content-type') || '').includes('application/json')) {
    return NextResponse.json({ error: 'Unsupported request' }, { status: 415 })
  }

  const { type, id: rawId } = await params
  const getFn = GET_FNS[type]
  const id = Number(rawId)
  if (!getFn || !Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: 'Unknown enquiry' }, { status: 400 })
  }

  const body = await request.json().catch(() => null)
  const retryFn = RETRY_FNS[body?.channel]
  if (!retryFn) {
    return NextResponse.json({ error: 'Unknown delivery channel' }, { status: 400 })
  }

  const result = await retryFn(type, id)
  const enquiry = await getFn(id)

  if (!result.ok) {
    return NextResponse.json({ error: result.error, enquiry }, { status: result.status || 500 })
  }

  return NextResponse.json({ ok: true, delivered: result.delivered, enquiry })
}
