import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import Client from "./client";

export const metadata = {
  title: "Best Cancer Treatment Centre in Chennai | Rela Hospital",
  description: "\"Rela Cancer Treatment Centre\" specialised in Clinical Haemato, Gastrointestinal, Gynaecologic, Medical, Paediatric Haematology, and Radiation Oncology treatment",
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('institute-of-cancer-centre');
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
      <DepartmentReleaseSections bg="" departmentSlug="institute-of-cancer-centre" />
    </>
  );
}
