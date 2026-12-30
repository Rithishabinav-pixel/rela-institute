import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Paediatric Nephrology - Rela Hospital",
  description: "At Rela Hospital’s Department of Paediatric Nephrology, we believe childhood kidney disease is a continuum from prevention, to acute kidney injury (AKI) or disease, to chronic kidney disease (CKD), to dialysis, to transplantation, to rehabilitation.",
  alternates: { canonical: canonicalUrl('/department/paediatric-nephrology') },
}

const departmentName = "paediatric-nephrology"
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

  return <Client teamLink={getDepartmentTeamLink("paediatric-nephrology")} doctorsData={doctorsData} />;
}
