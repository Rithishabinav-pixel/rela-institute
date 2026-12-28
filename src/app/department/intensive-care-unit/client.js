'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";


 const heroSectionData = {
        title:"Institute of Intensive Care Unit",
        content:"At Rela Hospital, the ICU isn’t just a place - it’s a lifeline.",
        image:"../department-images/intensive-care-unit/institute-of-intensive-care-unit.png",
        expertLink:"/department/intensive-care-unit/team"
    }

    const ImageContentData = {
        image:"../department-images/intensive-care-unit/department-overview.png",
        title:"Department Overview",
        text:"At Rela Hospital, the ICU isn&rsquo;t just a place &ndash; it&rsquo;s a lifeline. Designed for the most vulnerable moments, our ICU combines cutting-edge technology with an unmatched human touch. Every beep of a monitor and every decision by our expert team of intensivists, nurses, and specialists reflects our commitment to saving lives and restoring hope.<br/><br/>Our holistic approach, which combines medical accuracy with emotional care for patients and their families, makes us unique. We believe in treating the person, not just the illness. Here, every effort makes a difference and every second matters."
    }

 const SpecialitiesData = {
  title:"Specialities",
  text:"Our intensive care teams provide specialised, round-the-clock care for critically ill patients, supported by experienced specialists, advanced monitoring and a multidisciplinary approach.",
  buttonLink:"",
  lists: [
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Liver Anaesthesia and Intensive Care", link:"/department/liver-anaesthesia-and-intensive-care" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Intensive Care Unit", link:"/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Neonatal Intensive Care", link:"/department/institute-of-advanced-paediatrics/neonatology" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Cardiothoracic And Heart & Lung Transplant Intensive Care Unit", link:"/department/cardiothoracic-and-heart-lung-transplant-intensive-care-unit" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Multidisciplinary Intensive Care Unit", link:"/department/multidisciplinary-intensive-care-unit" },
  ]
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
      <Specialities id="specialities" SpecialitiesData={SpecialitiesData}/>
    </>
  );
}
