'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";

const heroSectionData = {
  title: "Ophthalmology",
  content: "The eyes have been crowned as “windows to the soul” but that epithet does not do these sensory organs justice.",
  image: "../department-images/ophthalmology/ophthalmology.png",
  expertLink:"/doctors"
}

const ImageContentData = {
  image: "../department-images/ophthalmology/department-overview.png",
  title: "Department Overview",
  text: "The eyes have been crowned as “windows to the soul” but that epithet does not do these sensory organs justice. From watching our favorite shows to paying attention to a presentation at work, our eyes are indispensable. The quality of vision should never be compromised and at Rela Hospital, we strive to ensure just that. State-of-the-art equipment and an excellent track-record of our team are the pillars of DRela Hospital’s ophthalmology department.<br/><br/><b>What is ophthalmology?</b><br/>Ophthalmology is the field of medical study which pertains to the conditions of the eye. Ophthalmologists specialize in the treatment and diagnosis of such ailments and also perform corrective surgeries like laser therapy."
}

const CtaData = {
  title: "Diseases and Conditions",
  content: "There are various states of vision and each of them require a unique corrective measure to ensure normal sight.",
  link: "/department/ophthalmology/diseases-and-conditions",
  linkText: "View Diseases and Conditions",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const whyRelaData = {
  image: "../department-images/ophthalmology/why-rela.png",
  title: "Why Rela",
  text: "<b>Rela Hospital’s Ophthalmology Department</b><br/>Rela Hospital’s ophthalmology department offers the very best expertise available in ophthalmology.",
  list: [
    "A team of experts up to date in the latest advancements in the field of ophthalmology.",
    "Machinery equipped with the current technology.",
    "Experience of handling 1000’s of patients and procedures."
  ],
  bottomText: "Rela Hospital’s Ophthalmology department has the know-how to diagnose any eye problems. With Rela Hospital you can get a solution to all your eye problems both simple and complex. At Rela Hospital we perform complex surgical procedures and prescribe corrective measures. Rela Hospital is equipped to meet your comprehensive eye care needs. With Rela Hospital at your service you can relax knowing you are in safe hands."
}

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      
      <ImageSpaceContent bg="gray_bg" ImageSpaceContentData={whyRelaData} />
      <Cta bg={`gray_bg`} paddingTop={0} CtaData={CtaData} />
      <DoctorsSlider link={teamLink}
        bg=""
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
    </>
  );
}
