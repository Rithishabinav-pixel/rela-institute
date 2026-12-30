import { canonicalUrl } from '@/lib/seo'
import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import Client from "./client";
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Department Of Ophthalmology - Rela Hospital",
  description: "Ophthalmology is the field of medical study which pertains to the conditions of the eye. Ophthalmologists specialize in the treatment and diagnosis of such ailments and also perform corrective surgeries like laser therapy.",
  alternates: { canonical: canonicalUrl('/department/ophthalmology') },
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('ophthalmology');
  const doctorsData = doctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
    image: doctor.image || '/assets/images/doc-sample-img.png',
    name: doctor.name,
    speciality: doctor.speciality?.name || '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctor/${doctor.slug}`,
  }));

  return (
    <Client teamLink={getDepartmentTeamLink("ophthalmology")} doctorsData={doctorsData} />
  );
}
