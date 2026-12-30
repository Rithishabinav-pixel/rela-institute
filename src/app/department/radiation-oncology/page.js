import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Radiation Oncology - Rela Hospital",
  description: "The Department of Radiation Oncology at Rela multispeciality hospital uses next-generation technology, the latest protocols, and the renowned expertise of highly qualified doctors to create some of the most progressive and advanced radiation therapy services.",
  alternates: { canonical: canonicalUrl('/department/radiation-oncology') },
}

const departmentName = "radiation-oncology"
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

  return <Client teamLink={getDepartmentTeamLink("radiation-oncology")} doctorsData={doctorsData} />;
}
