'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

 const heroSectionData = {
        title:"Department of Paediatric Infectious Disease",
        content:"In India, childhood infections are one of the most common reasons children fall sick. Rela Hospital has excellent paediatric specialists in our Department of Paediatric Infectious Disease",
        image:"../department-images/paediatric-infectious-disease/department-of-paediatric-infectious-disease.png",
        expertLink:"/doctors"
    }

    const ImageContentData = {
        image:"../department-images/paediatric-infectious-disease/department-overview.png",
        title:"Department Overview",
        text:"In India, childhood infections are one of the most common reasons children fall sick. Rela Hospital has excellent paediatric specialists in our Department of Paediatric Infectious Disease who assist in the diagnosis and management of children with a variety of known or suspected infections as well as immune deficiencies. Children are commonly referred for outpatient evaluation of recurrent or prolonged infections, persistent fever, suspected immune deficiency, enlarged lymph nodes, pneumonia, and a wide range of childhood infections. We also treat and manage children with chronic infections such as HIV, Hepatitis B Virus, and Hepatitis C Virus. We have become the preferred hospital among parents in Chennai to help their children receive the best and comprehensive care.<br/><br/>Children with meningitis, encephalitis, bone infections, endocarditis, and other serious and complex infections are usually evaluated by infectious disease specialists in the inpatient setting at our facility.<br/><br/>We have the best doctors, world class facility with cutting edge and scientifically advanced medical technology available so that parents can rest assured that their child is in safe hands."
    }

const CtaData = {
    title: "Our<br/><span>Experts</span>",
    content: "Meet and talk to our experts !",
    link: "/doctors",
    linkText: "Meet our Experts",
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
