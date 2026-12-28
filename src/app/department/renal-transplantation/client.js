'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

 const heroSectionData = {
        title:"Department of Renal Transplantation",
        content:"A kidney transplant is a surgical procedure that involves implanting a healthy kidney from a living or deceased donor into a person whose kidneys are no longer functioning properly.",
        image:"../department-images/renal-transplantation/department-of-renal-transplantation.png",
        expertLink:"/department/renal-transplantation/team"
    }

    const ImageContentData = {
        image:"../department-images/renal-transplantation/department-overview.png",
        title:"Department Overview",
        text:"A kidney transplant is a surgical procedure that involves implanting a healthy kidney from a living or deceased donor into a person whose kidneys are no longer functioning properly.<br/><br/>When the kidneys lose their ability to filter, harmful levels of fluid and waste accumulate in the body, raising blood pressure and leading to kidney failure (end-stage renal disease). End-stage renal disease occurs when the kidneys have lost approximately 90% of their normal function. End-stage renal disease occurs when the kidneys no longer function."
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
