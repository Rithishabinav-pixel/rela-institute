'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
        title:"Department of Internal Medicine",
        content:"Internists at Rela Hospital Department of Internal Medicine in Chennai are primary care doctors who are experts in treating patients with common as well as rare diseases.",
        image:"../department-images/internal-medicine/department-of-internal-medicine.png",
        expertLink:"/department/internal-medicine/team"
    }

    const ImageContentData = {
        image:"../department-images/internal-medicine/department-overview.png",
        title:"Department Overview",
        text:"Internists at Rela Hospital&rsquo;s Department of Internal Medicine in Chennai are primary care doctors who are experts in treating patients with common as well as rare diseases. They skilfully diagnose problems and manage severe chronic illnesses in patients who have more than one condition or disease.<br/><br/>An internal medicine doctor specializes in whole-body care for adults. At the department, doctors, who are best internal medicine specialist in Chennai focus on the interactions of all your body systems and know how to help you with just about every complaint you may have: from asthma to arthritis, headaches to high blood pressure, and dizziness to diabetes.<br/><br/>We are your best asset when it comes to living a strong, healthy life. We provide routine preventive care, diagnosis, and treatment for problems from the common to the not-so-common. Our top general physicians in Chennai, including our top lady general physician doctors in Chennai, also teach healthy lifestyles choices, emphasizing wellness rather than illness. With education and assistance on diet, exercise, mental health, and stress reduction, among others&mdash;plus the compassionate attention of our doctors every step of the way."
    }

const treatmentData = [
    {
        title: "Treatments and Procedures",
        list: [
            { title: "Diabetes management", link: "" },
            { title: "Mental health assessment", link: "" },
            { title: "Education programs", link: "" },
            { title: "Blood pressure and related conditions", link: "" },
            { title: "Stomach pain, vomiting, diarrhea and jaundice", link: "" },
            { title: "Respiratory diseases like asthma, allergies, lung infection, cough, sinusitis, tuberculosis, and pneumonia", link: "" },
            { title: "primary care & adult internal medicine", link: "" },
            { title: "internal medicine and paediatrics", link: "" },
        ]
    },
];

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
      <Treatment id="treatments" 
      treatmentType=""
      cardBg={`gray`}
      title="Treatments and Procedures"
      text="At Rela Department of Internal Medicine, we have special expertise in treating and managing diabetes, hypertension, skin disorders, heart disease and osteoporosis, which are internal medicine diseases, disorders, and syndromes. Our common procedures in internal medicine are as follows:"
      treatmentData={treatmentData}/>
    </>
  );
}
