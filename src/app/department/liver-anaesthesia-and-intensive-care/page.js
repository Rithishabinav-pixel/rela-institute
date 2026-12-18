import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import Client from "./client";

export const metadata = {
  title: "Liver Anaesthesia and Intensive Care - Rela Hospital",
  description: "Busy schedules and bustling lives tend to push our health down in our priority list. The liver bears the brunt of such a lifestyle and the rising instances of liver-related ailments are a testament to this phenomenon.",
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('liver-anaesthesia-and-intensive-care');
  const doctorsData = doctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
    image: doctor.image || '/assets/images/doc-sample-img.png',
    name: doctor.name,
    speciality: doctor.speciality?.name || '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctors/${doctor.slug}`,
  }));

  return (
    <>
      <Client doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug="liver-anaesthesia-and-intensive-care" />
    </>
  );
}
