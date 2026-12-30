import React from "react";
import { notFound } from "next/navigation";
import style from "./detail.module.css";
import DoctorCard from "@/app/components/UI/DoctorCard";
import Button from "@/app/components/UI/Button";
import DoctorTabs from "./DoctorTabs";
import { getDoctorBySlugPublic } from "@/lib/doctors";
import { canonicalUrl } from "@/lib/seo";

export const revalidate = 3600

export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const doctor = await getDoctorBySlugPublic(slug);
    if (!doctor) return {};
    return {
      title: doctor.metaTitle || doctor.name,
      description: doctor.metaDescription || `${doctor.name}, ${doctor.position} at Rela Hospital${doctor.speciality?.name ? ` specialising in ${doctor.speciality.name}` : ""}. ${doctor.education}. Book an appointment or request a second opinion.`,
      alternates: { canonical: canonicalUrl(`/doctor/${slug}`) },
    };
  } catch {
    return {};
  }
}

export default async function Page({ params }) {
  const { slug } = await params;

  let doctor = null;
  let error = "";

  try {
    doctor = await getDoctorBySlugPublic(slug);
  } catch {
    error = "Could not load doctor. Please try again.";
  }

  if (error) {
    return (
      <section className={style.doctorProfile}>
        <div className={`container ${style.container}`}>
          <p>{error}</p>
        </div>
      </section>
    );
  }

  if (!doctor) {
    notFound();
  }

  const sliderTab = doctor.tabs.map((tab) => ({
    button: tab.heading,
    content: tab.content,
  }));

  if (doctor.articleCards?.length) {
    sliderTab.push({ button: "Articles", cards: doctor.articleCards });
  }
  if (doctor.mediaArticleCards?.length) {
    sliderTab.push({ button: "Media", cards: doctor.mediaArticleCards });
  }
  if (doctor.successStoryCards?.length) {
    sliderTab.push({ button: "Success Stories", cards: doctor.successStoryCards });
  }
  if (doctor.expertTalkCards?.length) {
    sliderTab.push({ button: "Expert Talk", cards: doctor.expertTalkCards });
  }

  const cardDoctor = {
    image: doctor.image,
    name: doctor.name,
    // speciality: [...new Set(doctor.departments.map((department) => department.name))].join(", "),
    speciality:doctor.speciality?.name ?? '',
    position: doctor.position,
    mainPosition: doctor.mainPosition,
    link: `/doctor/${slug}`,
  };

  return (
    <>
      <section className={style.doctorProfile}>
        <div className={`container ${style.container}`}>
          <div className={style.docContent}>

            <div className={style.doctorMainDetails}>
              {/* notranslate: see src/app/components/UI/DoctorCard.js */}
              <h1 className={`common_heading ${style.doctorName} notranslate`}>
                {doctor.name}
              </h1>

              {/* notranslate: degree abbreviations (MBBS, MD, etc.) shouldn't be machine-translated */}
              <p className={`${style.doctorEducation} notranslate`}>
                {doctor.education}
              </p>

              <p className={`orange_text ${style.doctorPosition}`}>
                {doctor.position}
              </p>

              <div className={style.doctorSpecialities}>
                {doctor.departments.map((department) => (
                  <span key={department.id}>{department.name}</span>
                ))}
              </div>
            </div>

            <hr />

            <div className={style.buttons}>
              <Button
                link="https://appointments.relainstitute.com/"
                classname="orange_btn"
                text="Book an Appointment"
              />

              <Button
                link="/second-opinion"
                classname="white_btn stroked"
                text="Request a Second Opinion"
              />
            </div>

            <DoctorTabs sliderTab={sliderTab} />
          </div>

          <div className={style.docImage}>
            <DoctorCard
              doctor={cardDoctor}
              cardStyle="doctorDetailCard"
              disableLink={true}
            />
          </div>
        </div>
      </section>
    </>
  );
}
