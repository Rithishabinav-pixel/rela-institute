'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";


 const heroSectionData = {
        title:"Institute of Advanced Paediatrics",
        content:"Rela Hospital offers the best quaternary-level Pediatric care in the country in a kid-friendly environment.",
        image:"../department-images/institute-of-advanced-paediatrics/institute-of-advanced-paediatrics.png",
        expertLink:"/department/institute-of-advanced-paediatrics/team"
    }

    const ImageContentData = {
        image:"../department-images/institute-of-advanced-paediatrics/institute-overview.png",
        title:"Institute Overview",
        text:"The Institute of Advanced Paediatrics at Rela Hospital, Chennai, Consists of multiple Paediatrics of specialities that offer treatment for various children&rsquo;s conditions. It has more than 20 paediatric subspecialties which offers comprehensive services from simple ailments to complex multi-organ transplantation under one roof. In addition, this centre offers <b>24/7 emergency and Intensive care for newborns and children</b> by experienced consultants. Our advanced approaches to <b>paediatric medical and surgical therapies</b> and innovative research help ensure a continuum of excellence patients need and deserve.<br/><br/>Paediatrics services offer specialised medical care to infants, children and adolescents (from birth to 18 years). We provide comprehensive child care, including growth and development assessment, dietary advice, immunisation Services and treatment of common paediatric ailments such as cough, cold, fever and wheezing etc., by experienced paediatricians in a child-friendly ambience. Counselling and appropriate treatment for chronic conditions like wheezing, childhood fits, school-related problems and behavioural issues."
    }

 const SpecialitiesData = {
  title:"Specialities",
  text:"Our Advanced Paediatrics services bring together specialised expertise across childhood health, from newborn care and routine medical needs to complex conditions requiring multidisciplinary treatment and advanced paediatric interventions.",
  buttonLink:"",
  lists: [
    { icon:"/assets/images/sample-ceo-icon.svg", title:"General Paediatrics", link:"/department/institute-of-advanced-paediatrics/general-paediatrics" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Neonatology", link:"/department/institute-of-advanced-paediatrics/neonatology" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Gastroenterology, Hepatology and Transplantation", link:"/department/institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Cardiology", link:"/department/paediatric-cardiology" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Endocrinology", link:"/department/institute-of-advanced-paediatrics/paediatric-endocrinology" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Haematology, Oncology & Bone Marrow Transplantation", link:"/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric HPB Surgery & Liver Transplantation", link:"/department/paediatric-hpb-surgery-liver-transplantation" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Infectious Disease", link:"/department/paediatric-infectious-disease" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Intensive Care Unit", link:"/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Nephrology", link:"/department/paediatric-nephrology" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Neurology", link:"/department/institute-of-advanced-paediatrics/paediatric-neurology" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Orthopaedics", link:"/department/paediatric-orthopaedics-2" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Trauma", link:"/department/paediatric-trauma" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Pediatric Surgery and Urology", link:"/department/institute-of-advanced-paediatrics/pediatric-surgery-and-urology" },
  ]
}

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={SpecialitiesData}/>
    </>
  );
}
