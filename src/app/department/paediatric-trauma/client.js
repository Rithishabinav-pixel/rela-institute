'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

 const heroSectionData = {
        title:"Department of Paediatric Trauma",
        content:"According to statistics, the leading cause for death in children between the ages of 1 and 14 years is trauma, which also is one of the reasons for temporary or permanent disability in kids.",
        image:"../department-images/paediatric-trauma/department-of-paediatric-trauma.png",
        expertLink:"/department/paediatric-trauma/team"
    }

    const ImageContentData = {
        image:"../department-images/paediatric-trauma/department-overview.png",
        title:"Department Overview",
        text:"According to statistics, the leading cause for death in children between the ages of 1 and 14 years is trauma, which also is one of the reasons for temporary or permanent disability in kids.<br/><br/>Rela Hospital&rsquo;s Department of Paediatric trauma is committed to combating traumatic injuries through advanced medical care, innovative education programs, leadership in advocacy and research, and aggressive prevention and safety programs.<br/><br/>We are the foremost and the best in Chennai in trauma evaluation, stabilization, treatment, and care of children who have experienced a traumatic injury. Not only do we have the experience that comes from providing trauma care for more children than most other hospitals, but we have the expertise that can only be developed through commitment to research that helps explain the factors at play in traumatic injuries in children, and the best methods for education and prevention.<br/><br/>Rela&rsquo;s services include emergency, diagnostic, surgical and acute care as well as comprehensive rehabilitation services. Our unparallel commitment is to help injured children get back to healthy daily activities as soon as possible."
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
