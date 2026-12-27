'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

const heroSectionData = {
    title:"Department of Anaesthesia and Intensive Care",
    content:"Anesthesia refers to the use of drugs to alleviate pain caused by surgery.",
    image:"../department-images/anaesthesia-intensive-care/department-of-anaesthesia-and-intensive-care.png",
    expertLink:"/department/anaesthesia-intensive-care/team"
}

const ImageContentData = {
    image:"../department-images/anaesthesia-intensive-care/department-overview.png",
    title:"Department Overview",
    text:"Anaesthesia is defined as the “loss of sensation.” Anaesthetics are medications that cause anaesthesia. Anesthesia refers to the use of drugs to alleviate pain caused by surgery. These medications are known as anaesthetics. They can be administered through injection, inhalation, topical lotion, spray, eye drops, etc."
}

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
    </>
  );
}
