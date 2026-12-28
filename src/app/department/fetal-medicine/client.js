'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";


 const heroSectionData = {
        title:"Department Of Fetal Medicine",
        content:"Mediscans is known worldwide for their advanced Perinatal ultrasound scans and fetal therapeutics.",
        image:"../department-images/fetal-medicine/department-of-fetal-medicine.png",
        expertLink:"/doctors"
    }

    const ImageContentData = {
        image:"../department-images/fetal-medicine/department-overview.png",
        title:"Department Overview",
        text:"Mediscans is known worldwide for their advanced Perinatal ultrasound scans and fetal therapeutics. With 37 years of experience in this field of pregnancy scans and fetal scans they have pioneered several innovations and techniques that has improved the accuracy of diagnosis of fetal anomalies while inside mother&rsquo;s womb."
    }

const CtaData = {
    title: "Expertise You<br/><span>Can Trust</span>",
    content: "Connect with our experienced specialists for personalised care and expert medical guidance.",
    link: "/doctors",
    linkText: "Meet Our Experts",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Cta CtaData={CtaData}/>
    </>
  );
}
