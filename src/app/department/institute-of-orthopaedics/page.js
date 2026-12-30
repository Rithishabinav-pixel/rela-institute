import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Orthopaedics - Rela Hospital",
  description: "Rela Hospital's Orthopaedic and Spine Surgery' team is comprised of some of the area's most dedicated and respected doctors and clinical staff, who specialize in Orthopaedics, joint replacement, knee replacement, advanced joint replacement treatments in Chennai and some of the best hip resurfacing doctors in India and Spinal Surgery.",
  alternates: { canonical: canonicalUrl('/department/institute-of-orthopaedics') },
}

const departmentName = "institute-of-orthopaedics"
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
      <Client teamLink={getDepartmentTeamLink("institute-of-orthopaedics")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="reverse" departmentSlug={departmentName} />
    </>
  );
}
