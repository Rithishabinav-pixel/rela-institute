import { canonicalUrl } from '@/lib/seo'
import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import Client from "./client";
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Department of Clinical Haematology, BMT and Cellular Therapy - Rela Hospital",
  description: "The department of Clinical Haemato Oncology is passionate about the quality of life our patients lead. We use the advancement of medicine to help heal our patients, making us one of the finest hospitals for blood cancer treatment in Chennai",
  alternates: { canonical: canonicalUrl('/department/clinical-haematology-bmt-and-cellular-therapy') },
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('clinical-haematology-bmt-and-cellular-therapy');
  const doctorsData = doctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
    image: doctor.image || '/assets/images/doc-sample-img.png',
    name: doctor.name,
    speciality: doctor.speciality?.name || '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctor/${doctor.slug}`,
  }));

  return (
    <>
      <Client teamLink={getDepartmentTeamLink("clinical-haematology-bmt-and-cellular-therapy")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="reverse" departmentSlug="clinical-haematology-bmt-and-cellular-therapy" />
    </>
  );
}
