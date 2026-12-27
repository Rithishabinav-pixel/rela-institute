'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import { trackURLDataAccessed } from "next/dist/server/dynamic-rendering-utils";

const heroSectionData = {
    title:"Department of Paediatric HPB Surgery & Liver Transplantation",
    content:"The Department of Paediatric Liver Transplantation: The department provides comprehensive evaluation",
    image:"../department-images/paediatric-hpb-surgery-liver-transplantation/department-of-paediatric-hpb-surgery-&-liver-transplantation.png",
    expertLink:"/department/paediatric-hpb-surgery-liver-transplantation/team"
}

const ImageContentData = {
    image:"../department-images/paediatric-hpb-surgery-liver-transplantation/department-overview.png",
    title:"Department Overview",
    text:"The Department of Paediatric Liver Transplantation: The department provides comprehensive evaluation, treatment and care for children with all forms of liver disease, including those with end-stage or potentially fatal liver diseases requiring life-saving liver transplant, or other major surgical procedures such as liver resection."
}

const OtherServicesData = {
    image:"../department-images/paediatric-hpb-surgery-liver-transplantation/the-other-service-we-offer-are.png",
    title:"The other service we offer are:",
    list:[
        "Jaundice clinic",
        "Gastro and endoscopy services",
        "Paediatric liver cancer",
        "Paediatric liver intensive care",
        "<a href=\"/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation\">Paediatric liver transplantation</a>",
        "Nutritional services"
    ]
}

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={trackURLDataAccessed} ImageSpaceContentData={OtherServicesData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
    </>
  );
}
