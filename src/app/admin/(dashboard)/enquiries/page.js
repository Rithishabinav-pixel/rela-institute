import {
  listContactEnquiriesAdmin,
  listCareerEnquiriesAdmin,
  listContentEnquiriesAdmin,
  listDoctorEnquiriesAdmin,
  listPackageEnquiriesAdmin,
  listAppointmentEnquiriesAdmin,
  listWebsiteEnquiriesAdmin,
} from '@/lib/enquiries'
import { getCurrentSession, ROLES } from '@/lib/admin-session'
import EnquiriesPageClient from './EnquiriesPageClient'
import style from '../../content/content-admin.module.css'

export const metadata = {
  title: 'Enquiries — Admin',
}

export default async function EnquiriesPage() {
  const [session, contact, career, content, doctor, pkg, appointment, website] = await Promise.all([
    getCurrentSession(),
    listContactEnquiriesAdmin({ page: 1 }),
    listCareerEnquiriesAdmin({ page: 1 }),
    listContentEnquiriesAdmin({ page: 1 }),
    listDoctorEnquiriesAdmin({ page: 1 }),
    listPackageEnquiriesAdmin({ page: 1 }),
    listAppointmentEnquiriesAdmin({ page: 1 }),
    listWebsiteEnquiriesAdmin({ page: 1 }),
  ])

  const readOnly = session?.role !== ROLES.ADMIN

  return (
    <>
      <div className={style.pageHeader}>
        <h1 className={style.pageTitle}>Enquiries</h1>
      </div>
      <EnquiriesPageClient
        initialResults={{ contact, career, content, doctor, package: pkg, appointment, website }}
        readOnly={readOnly}
      />
    </>
  )
}
