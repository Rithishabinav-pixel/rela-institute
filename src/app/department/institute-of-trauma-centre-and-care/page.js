import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Best Trauma Hospital & Surgeon India (Trauma Centre & Care)",
  description: "Dr. Rela Hospital has the top trauma surgeons with the best equipment, specialized and experienced trauma care doctors in India.",
  alternates: { canonical: canonicalUrl('/department/institute-of-trauma-centre-and-care') },
}

const departmentName = "institute-of-trauma-centre-and-care"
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
      <Client teamLink={getDepartmentTeamLink("institute-of-trauma-centre-and-care")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug={departmentName} />
    </>
  );
}
