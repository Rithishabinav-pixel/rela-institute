import { canonicalUrl } from '@/lib/seo'
import Client from './client';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Cardiothoracic And Heart & Lung Transplant Intensive Care Unit - Rela Hospital",
  description: "The Cardiothoracic and Heart & Lung Transplant Intensive Care Unit at Rela Institute & Medical Center specialises in advanced critical care planning for cardiothoracic patients.",
  alternates: { canonical: canonicalUrl('/department/cardiothoracic-and-heart-lung-transplant-intensive-care-unit') },
}

const departmentName = "cardiothoracic-and-heart-lung-transplant-intensive-care-unit"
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

  return <Client teamLink={getDepartmentTeamLink("cardiothoracic-and-heart-lung-transplant-intensive-care-unit")} doctorsData={doctorsData} />;
}
