import { canonicalUrl } from '@/lib/seo'
import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import Client from "./client";
import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Neuro Sciencess - Rela Hospital",
  description: "Neuro Sciences, also called neural science, is the study of how the nervous system develops, structures and functions.",
  alternates: { canonical: canonicalUrl('/department/institute-of-neuro-sciences') },
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('institute-of-neuro-sciences');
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
    <Client teamLink={getDepartmentTeamLink("institute-of-neuro-sciences")} doctorsData={doctorsData} />
    <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-neuro-sciences" />
    </>
  );
}
