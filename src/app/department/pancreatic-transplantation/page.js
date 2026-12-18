import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'

export const metadata = {
  title: "Pancreatic Transplantation - Rela Hospital",
  description: "Pancreas transplantation for treatment of diabetes has evolved significantly since its inception in 1960’s. Most pancreas transplant recipients find the transition for transplantation easier than continued insulin therapy.",
}

const departmentName = "pancreatic-transplantation"
const MAX_SLIDER_DOCTORS = 7

export default async function Page() {
  const departmentDoctors = await listDoctorsByDepartmentSlug(departmentName)

  const doctorsData = departmentDoctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
    image: doctor.image || '/assets/images/doc-sample-img.png',
    name: doctor.name,
    speciality: doctor.speciality?.name || '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctors/${doctor.slug}`,
  }))

  return (
    <>
      <Client doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug={departmentName} />
    </>
  );
}
