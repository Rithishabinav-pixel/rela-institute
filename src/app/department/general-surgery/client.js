'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

 const heroSectionData = {
        title:"Department of General Surgery",
        content:"From routine procedures to complex interventions, delivering safe, advanced care for your fastest recovery.",
        image:"../department-images/general-surgery/department-of-general-surgery.png",
        expertLink:"/department/general-surgery/team"
    }

    const ImageContentData = {
        image:"../department-images/general-surgery/department-overview.png",
        title:"Department Overview",
        text:"At Rela Hospital, our Department of General Surgery provides comprehensive surgical care, defined by precision, expertise, and compassion. Our highly skilled team handles everything from routine procedures to the most complex surgeries, ensuring every patient receives safe, personalized treatment leveraging the latest techniques and technology.<br/><br/>We prioritize minimally invasive approaches whenever clinically appropriate, facilitating faster recovery and fewer complications. Whether it&rsquo;s hernia repair, gallbladder removal, or intricate gastrointestinal surgery, our surgeons collaborate seamlessly with specialists across departments, guaranteeing truly multidisciplinary care.<br/><br/>With an unwavering commitment to clinical excellence and patient comfort, we guide you every step of the way."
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
