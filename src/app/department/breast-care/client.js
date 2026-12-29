'use client';
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
       title:"Your Breast Health Deserves Attention. Your Care Deserves Expertise.",
       content:"From understanding changes in your breast health to evaluating concerns and exploring treatment options, find compassionate, expert-led care at Rela Hospital.",
       image:"../department-images/breast-care/your-breast-health-deserves-attention.-your-care-deserves-expertise..png",
       expertLink:"/department/breast-care/team"
   }

   const ImageContentData = {
       image:"../department-images/breast-care/understanding-your-breast-health-starts-here.png",
       title:"Understanding Your Breast Health Starts Here",
       text:"Breast health is an important part of your overall well-being. Whether you have noticed a change, are experiencing discomfort, need guidance on screening or have been advised to undergo further evaluation, seeking timely medical attention can make a difference. At Rela Hospital, we aim to support women through every stage of their breast health journey, with a focus on understanding individual concerns, identifying potential problems and guiding patients towards appropriate care. From routine assessments and diagnostic evaluation to treatment planning and ongoing support, our approach places your health, comfort and confidence at the centre of care."
   }


const teamData = {
    title: "Meet Our<br/><span>Expert Team</span>",
    content: "Our multidisciplinary team of specialists at Rela Hospital is dedicated to providing expert medical guidance, compassionate care and personalised support throughout your breast health journey.",
    link: "/department/breast-care/team",
    linkText: "Meet Our Doctors",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};


const diseasesAndConditionsImage = "../department-images/breast-care/why-choose-rela-hospital-for-breast-care_.png";

const diseasesData = [
    {
        title: "Expert Medical Guidance",
        content: "Get medical guidance to understand breast health concerns, assess symptoms and explore appropriate next steps."
    },
    {
        title: "Care That Begins with Listening",
        content: "Every concern deserves attention. Our approach focuses on understanding your symptoms, medical history and individual needs."
    },
    {
        title: "Support Through Evaluation and Diagnosis",
        content: "Access medical evaluation and diagnostic support to help identify changes and guide further investigations when required."
    },
    {
        title: "A Coordinated Approach to Care",
        content: "From your initial consultation to further evaluation and treatment planning, receive guidance through each stage of your care journey."
    },
    {
        title: "Compassionate and Personalised Attention",
        content: "We recognise that breast health concerns can be difficult to navigate. Our focus is on making your experience more comfortable, informed and supportive."
    },
];


export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
   
     

      <Accordion
      bg={`gray_bg`}
      reverse={true}
      type="image_with_accordion"
      image={diseasesAndConditionsImage}
      title="Why Choose Rela Hospital for Breast Care?"
text="At Rela Hospital, we offer personalised breast care through expert medical guidance, comprehensive evaluation and compassionate support at every stage of your care journey."
      AccordionData={diseasesData}/>
       <Cta paddingTop={0} bg={`gray_bg`} CtaData={teamData}/>
    </>
  );
}
