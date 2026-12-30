import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Infectious Disease - Rela Hospital",
  description: "From your winter sniffles to notorious pneumonia, infectious diseases are one of the most common causes of ailments that haunt us.",
  alternates: { canonical: canonicalUrl('/department/infectious-disease') },
}

const departmentName = "infectious-disease"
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
      <Client teamLink={getDepartmentTeamLink("infectious-disease")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug={departmentName} />
    </>
  );
}
