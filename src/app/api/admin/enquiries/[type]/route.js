import { NextResponse } from 'next/server'
import { isEnquiriesViewer } from '@/lib/admin-session'
import {
  listContactEnquiriesAdmin,
  listCareerEnquiriesAdmin,
  listContentEnquiriesAdmin,
  listDoctorEnquiriesAdmin,
  listPackageEnquiriesAdmin,
  listAppointmentEnquiriesAdmin,
  listWebsiteEnquiriesAdmin,
} from '@/lib/enquiries'

const LIST_FNS = {
  contact: listContactEnquiriesAdmin,
  career: listCareerEnquiriesAdmin,
  content: listContentEnquiriesAdmin,
  doctor: listDoctorEnquiriesAdmin,
  package: listPackageEnquiriesAdmin,
  appointment: listAppointmentEnquiriesAdmin,
  website: listWebsiteEnquiriesAdmin,
}

export async function GET(request, { params }) {
  if (!(await isEnquiriesViewer())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { type } = await params
  const listFn = LIST_FNS[type]
  if (!listFn) {
    return NextResponse.json({ error: 'Unknown enquiry type' }, { status: 400 })
  }

  const page = Number(request.nextUrl.searchParams.get('page')) || 1
  const search = request.nextUrl.searchParams.get('search') || ''
  const dateFrom = request.nextUrl.searchParams.get('dateFrom') || ''
  const dateTo = request.nextUrl.searchParams.get('dateTo') || ''
  const emailStatus = request.nextUrl.searchParams.get('emailStatus') || ''
  const zohoStatus = request.nextUrl.searchParams.get('zohoStatus') || ''
  const result = await listFn({ page, search, dateFrom, dateTo, emailStatus, zohoStatus })
  return NextResponse.json(result)
}
