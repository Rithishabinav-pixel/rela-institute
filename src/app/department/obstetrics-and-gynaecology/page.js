import { canonicalUrl } from '@/lib/seo'
import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import Client from "./client";
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Obstetrics and Gynaecology - Rela Hospital",
  description: "The importance of women's health cannot be emphasized enough. In several instances, women have neglected their health and well-being due to a lack of time and prioritizing their families and children before their own health.",
  alternates: { canonical: canonicalUrl('/department/obstetrics-and-gynaecology') },
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('obstetrics-and-gynaecology');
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
      <Client teamLink={getDepartmentTeamLink("obstetrics-and-gynaecology")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="" departmentSlug="obstetrics-and-gynaecology" />
    </>
  );
}
