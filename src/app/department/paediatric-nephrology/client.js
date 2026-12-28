'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

 const heroSectionData = {
        title:"Department of Paediatric Nephrology",
        content:"At Rela Hospital’s Department of Paediatric Nephrology, we believe childhood kidney disease is a continuum from prevention, to acute kidney injury (AKI) or disease, to chronic kidney disease (CKD), to dialysis, to transplantation, to rehabilitation.",
        image:"../department-images/paediatric-nephrology/department-of-paediatric-nephrology.png",
        expertLink:"/department/paediatric-nephrology/team"
    }

    const ImageContentData = {
        image:"../department-images/paediatric-nephrology/department-overview.png",
        title:"Department Overview",
        text:"At Rela Hospital&rsquo;s Department of Paediatric Nephrology, we believe childhood kidney disease is a continuum from prevention, to acute kidney injury (AKI) or disease, to chronic kidney disease (CKD), to dialysis, to transplantation, to rehabilitation. Every member of the department is proficient in providing care at any point along this continuum. This makes us the most comprehensive as well as one of the best paediatric kidney care hospital in Chennai as well as in India.<br/><br/>In fact, the entire nephrology team, which includes specialized nurses, and nutritionist, evaluate and treat children with kidney disease from infancy to adolescence in the most comprehensive yet most medically sophisticated manner. They care for those with urinary tract infections, hypertension, haematuria, proteinuria, glomerulonephritis, and nephrotic syndrome, vasculitis, and systemic lupus erythematosus and chronic kidney disease, including those who require chronic dialysis or transplantation.<br/><br/>We continuously strive to improve the care we provide by integrating recent discoveries and established treatments."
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
