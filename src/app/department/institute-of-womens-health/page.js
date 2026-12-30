import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Women's Health - Rela Hospital",
  description: "Women’s Health is a “Comprehensive Perinatal Centre” – a relatively new concept which deals in totality from pre-pregnancy to post-delivery including newborn care under one roof",
  alternates: { canonical: canonicalUrl('/department/institute-of-womens-health') },
}

const departmentName = "institute-of-womens-health"
const MAX_SLIDER_DOCTORS = 7

export default async function Page() {
  const departmentDoctors = await listDoctorsByDepartmentSlug(departmentName)

  const doctorsData = departmentDoctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
    image: doctor.image || '/assets/images/doc-sample-img.png',
    name: doctor.name,
    speciality: doctor.speciality?.name || '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctor/${doctor.slug}`,
  }))

  return <Client teamLink={getDepartmentTeamLink("institute-of-womens-health")} doctorsData={doctorsData} />;
}
