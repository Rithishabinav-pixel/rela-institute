import { canonicalUrl } from '@/lib/seo'
import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import Client from "./client";
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Vascular surgery - Rela Hospital",
  description: "The world runs on a supply chain that brings us essential goods. The human body is no different and its supply chain is the vascular system.",
  alternates: { canonical: canonicalUrl('/department/vascular-surgery') },
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('vascular-surgery');
  const doctorsData = doctors.slice(0, MAX_SLIDER_DOCTORS).map((doctor) => ({
    image: doctor.image || '/assets/images/doc-sample-img.png',
    name: doctor.name,
    speciality: doctor.speciality?.name || '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctor/${doctor.slug}`,
  }));

  return (
    <Client teamLink={getDepartmentTeamLink("vascular-surgery")} doctorsData={doctorsData} />
  );
}
