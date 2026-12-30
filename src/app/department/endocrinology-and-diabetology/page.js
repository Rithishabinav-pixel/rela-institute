import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Endocrinology and Diabetology - Rela Hospital",
  description: "The Department of Endocrinology & Diabetology tenders expert care for hormone-related conditions. These hormones are controlled by the pituitary, thyroid and other glands of the endocrine system.",
  alternates: { canonical: canonicalUrl('/department/endocrinology-and-diabetology') },
}

const departmentName = "endocrinology-and-diabetology"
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

  return <Client teamLink={getDepartmentTeamLink("endocrinology-and-diabetology")} doctorsData={doctorsData} />;
}
