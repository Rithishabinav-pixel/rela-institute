import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "HPB Surgery & Liver Transplantation - Rela Hospital",
  description: "Rela Hospital has a team comprising the best pancreas and liver specialists in Chennai who perform liver and pancreas operations with both the traditional open method and minimally invasive approaches, including robotic and laparoscopic procedures.",
  alternates: { canonical: canonicalUrl('/department/hpb-surgery-liver-transplantation') },
}

const departmentName = "hpb-surgery-liver-transplantation"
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

  return (
    <>
      <Client teamLink={getDepartmentTeamLink("hpb-surgery-liver-transplantation")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="reverse" departmentSlug={departmentName} />
    </>
  );
}
