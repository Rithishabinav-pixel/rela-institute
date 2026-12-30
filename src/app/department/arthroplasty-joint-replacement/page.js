import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Arthroplasty (Joint Replacement) - Rela Hospital",
  description: "All contemporary surgical methods in total joint replacement with the most advanced techniques like computer navigation will be offered on an outpatient/ short stay basis using accelerated rehabilitation and pain management protocols.",
  alternates: { canonical: canonicalUrl('/department/arthroplasty-joint-replacement') },
}

const departmentName = "arthroplasty-joint-replacement"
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

  return <Client teamLink={getDepartmentTeamLink("arthroplasty-joint-replacement")} doctorsData={doctorsData} />;
}
