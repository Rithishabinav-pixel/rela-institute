import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import { listDoctorsByDepartmentSlug } from '@/lib/doctors'

export const metadata = {
  title: "Pulmonologist Near Me | Pulmonary Medicine | Rela Hospital",
  description: "Pulmonologists and pulmonary medicine offer treatment for the pulmonary condition of the lungs. We have the best pulmonologist doctors in Chennai | Pulmonologist Near Me",
}

const departmentName = "pulmonary-medicine"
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
      <DepartmentReleaseSections bg="reverse" departmentSlug={departmentName} />
    </>
  );
}
