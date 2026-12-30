import { canonicalUrl } from '@/lib/seo'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Department Of Neuro Spine - Rela Hospital",
  description: "Spine service at Institute of Orthopaedics is fully equipped with high end technology to improve safety and accuracy in complex spine surgeries",
  alternates: { canonical: canonicalUrl('/department/neuro-spine') },
}

const departmentName = "neuro-spine"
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
    <Client teamLink={getDepartmentTeamLink("neuro-spine")} doctorsData={doctorsData} />
    <DepartmentReleaseSections bg="" departmentSlug="neuro-spine" />
    </>
  );
}
