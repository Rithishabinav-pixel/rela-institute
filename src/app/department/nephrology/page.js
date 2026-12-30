import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Department of Nephrology - Rela Hospital",
  description: "Renal medicine is an exciting field in modern era and essential one considering the growing prevalence of diabetes and metabolic syndrome. It is important to diagnose renal disease at an early stage as it helps to treat or delay the progression of renal disease",
  alternates: { canonical: canonicalUrl('/department/nephrology') },
}

const departmentName = "nephrology"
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

  return <Client teamLink={getDepartmentTeamLink("nephrology")} doctorsData={doctorsData} />;
}
