import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Renal Transplantation - Rela Hospital",
  description: "A renal transplant is a surgical procedure that involves implanting a healthy kidney from a living or deceased donor into a person whose kidneys are no longer functioning properly.",
  alternates: { canonical: canonicalUrl('/department/renal-transplantation') },
}

const departmentName = "renal-transplantation"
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

  return <Client teamLink={getDepartmentTeamLink("renal-transplantation")} doctorsData={doctorsData} />;
}
