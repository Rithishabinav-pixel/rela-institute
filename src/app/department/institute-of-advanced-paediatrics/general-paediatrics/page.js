import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import Client from "./client";

export const metadata = {
  title: "Best General Paediatrician in Chennai-Dr. Rela Institute",
  description: "Cutting-edge medical treatment by the Paediatricians for tots and adolescents at Rela. Find the doctor and book the appointment now.",
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('institute-of-advanced-paediatrics/general-paediatrics');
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
      <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-advanced-paediatrics/general-paediatrics" />
    </>
  );
}
