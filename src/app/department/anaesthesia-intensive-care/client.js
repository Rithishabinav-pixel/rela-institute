'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

const heroSectionData = {
    title:"Department of Anaesthesia and Intensive Care",
    content:"Anesthesia refers to the use of drugs to alleviate pain caused by surgery.",
    image:"liver-transplant-hero.png",
    expertLink:"/department/anaesthesia-intensive-care/team"
}

const ImageContentData = {
    image:"pediatric-overview.png",
    title:"Department Overview",
    text:"Anaesthesia is defined as the “loss of sensation.” Anaesthetics are medications that cause anaesthesia. Anesthesia refers to the use of drugs to alleviate pain caused by surgery. These medications are known as anaesthetics. They can be administered through injection, inhalation, topical lotion, spray, eye drops, etc."
}

export default function Client({doctorsData}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <DoctorsSlider
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
    </>
  );
}
