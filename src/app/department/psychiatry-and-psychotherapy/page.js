import { canonicalUrl } from '@/lib/seo'
import { listDoctorsByDepartmentSlug } from "@/lib/doctors";
import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import Client from "./client";
import { getDepartmentTeamLink } from '@/lib/departments'

export const metadata = {
  title: "Psychiatry and Psychotherapy - Rela Hospital",
  description: "The Department of Psychiatry at Rela Hospital is an integrated clinic with compassionate staff to treat acute to complex mental health conditions such as Depression, Anxiety Disorder, PTSD, OCD, Schizophrenia, Bipolar Disorder, Alcohol dependence, and other addictions.",
  alternates: { canonical: canonicalUrl('/department/psychiatry-and-psychotherapy') },
};

const MAX_SLIDER_DOCTORS = 7;

export default async function Page() {
  const doctors = await listDoctorsByDepartmentSlug('psychiatry-and-psychotherapy');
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
      <Client teamLink={getDepartmentTeamLink("psychiatry-and-psychotherapy")} doctorsData={doctorsData} />
      <DepartmentReleaseSections bg="reverse" departmentSlug="psychiatry-and-psychotherapy" />
    </>
  );
}
