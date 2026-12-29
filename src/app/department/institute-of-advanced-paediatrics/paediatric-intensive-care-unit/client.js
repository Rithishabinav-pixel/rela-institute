'use client';

import Awards from "@/app/components/DepartmentComponents/Awards/Awards";
import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import IconCardWithDoctor from "@/app/components/DepartmentComponents/IconCardWithDoctor/IconCardWithDoctor";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";



const heroSectionData = {
  title: "Right Care for Paediatric Intensive <br/><span>Care Unit</span>",
  content: "Our Paediatric Intensive Care Unit provides specialised monitoring and critical care for children with serious illnesses, injuries or complex medical needs.",
  image: "../department-images/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/right-care-for-paediatric-intensive-care-unit.png",
  expertLink:"/doctors",
};

const ImageContentData = {
  image: "../department-images/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/about-the-department.png",
  title: "About the Department",
  text: "Welcome to Our Pediatric Intensive Care Unit (PICU) where we provide specialized care for Critically ill children and adolescents upto 18 years – The little Champs.<br/><br/> Paediatric Acute and Critical Care Team (PACT) comprise of  7 paediatric intensivists with 24X7 care to all critically ill children and child emergencies. We along with trained PICU Nurses, Respiratory Therapist, Clinical Pharmacist , Dietician and all Pediatric Subspecialty Consultants work as a team together to provide comprehensive, coordinated, holistic care for your little champs admitted with us.<br/><br/> Our team is highly trained to handle a diverse range of medical and surgical conditions. These include severe infections, respiratory failure, cardiac and hemodynamic instability, neurological emergencies, trauma care, complex pediatric surgical conditions, and cases of poisoning. We have dedicated intensive care units for pediatric solid organ transplants and pediatric bone marrow and hemato-oncology. Our pediatric transplant ICU is renowned as one of the busiest in India and the world.<br/><br/> We understand that hospitalization can be a stressful experience for both the child and the family. Therefore, we strive to provide a family centred approach to care that involves open communication, education, emotional support to help families feel informed and empowered to be part of the child care and also to provide room for parents with children in the PICU.<br/><br/> Our PICU is equipped with state of the art medical technology and equipment to support the complex needs of the critically ill children. We have dedicated rooms equipped with advanced monitoring systems, ventilators, and other life sustaining equipment to provide continuous monitoring and support for our little champs. PACT has a track record of handling high risk children with complex needs including Multi-organ Transplantation/Mechanical Assist Device (ECMO & VAD), Renal Replacement Therapy (CRRT/SLED/PIRT/IHD), Plasma Exchange Therapy, Neuromonitoring and Cardiac Output Monitoring Technology. We are equipped with facilities to make long distance transport of Critically ill children via land and air.<br/><br/> We strive to make a difference in the life of every little champ and their families who are with us in our PICU.",
};

  const ContentWithBgData = {
        bgImage:"../department-images/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/scope-of-service.png",
        title:"Scope of service",
        text:"Our Paediatric Intensive Care Unit provides specialised critical care, close monitoring and dedicated support for children with complex medical needs.",
        list: [
  "General Paediatric ICU",
  "Paediatric Solid organ ICU",
  "Pediatric Hemo ONC /BMT ICU",
  "Paediatric Mechanical assist device Care (ECMO & VAD)",
  "Paediatric Surgical ICU",
  "Paediatric Transport Service (Land & Air)",
  "Paediatric Trauma Care",
  "Paediatric Emergency service",
  "Paediatric sedation service (Procedural sedation)",
  "Paediatric Vascular access service"
],

    }



       const IconCardWithDoctorData = {
        title:"Common problems in Children needing PICU",
        text:"There are several common problems that can lead to children being admitted to a paediatric intensive care unit (PICU). Some of these problems include:",
       cards: [
  {
    icon: "../department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/Respiratory failure.svg",
    title: "Respiratory failure",
    text: "This occurs when a child’s lungs are unable to provide enough oxygen to their body or remove enough carbon dioxide."
  },
  {
    icon: "../department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/Sepsis.svg",
    title: "Sepsis",
    text: "Sepsis is a life-threatening condition that occurs when the body’s immune response to infection becomes dysregulated, leading to widespread inflammation and organ dysfunction."
  },
  {
    icon: "../department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/Cardiac failure.svg",
    title: "Cardiac failure",
    text: "This can occur due to a variety of reasons such as congenital heart defects, cardiomyopathy, or arrhythmias."
  },
  {
    icon: "../department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/Trauma.svg",
    title: "Trauma",
    text: "Children can be admitted to the PICU due to injuries sustained from accidents or physical abuse."
  },
  {
    icon: "../department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/Neurological problems.svg",
    title: "Neurological problems",
    text: "These can include seizures, traumatic brain injuries, and meningitis."
  },
  {
    icon: "../department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/Metabolic problems.svg",
    title: "Metabolic problems",
    text: "This includes conditions such as diabetic ketoacidosis, metabolic acidosis, or electrolyte imbalances."
  },
  {
    icon: "../department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/Poisoning or drug overdose.svg",
    title: "Poisoning or drug overdose",
    text: "Accidental or intentional ingestion of toxic substances or medications can lead to the need for intensive care."
  },
  {
    icon: "../department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/Post-operative care.svg",
    title: "Post-operative care",
    text: "Some children may require intensive care after undergoing surgery, especially if the surgery was complex or involved a major organ system."
  },
],
bottomText:"Overall, the reasons for admission to the PICU can be varied and complex, and require specialized care from a team of healthcare professionals."
    }


      const CtaData = {
        title:"Looking for the<br/><span>Paediatric Care?</span>",
        content:"Get expert guidance to understand your condition and explore the treatment options available to you.",
        link:"/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit/infrastructure-and-technology",
        linkText:"View Infrastructure",
        desktopImage:"your-care.svg",
        mobileImage:"your-care-m.svg"
    }

    
const awardData = [
  {
    title: "India’s youngest Liver transplant (45 days Baby)",
  },
  {
    title: "South India’s highest no. of Paediatric Air Transport",
  },
  {
    title: "Annually 500+ Paediatric Sedation service",
  },
  {
    title: "World’s second largest Paediatric Liver transplant unit",
  },
  {
    title: "100+ Paediatric liver transplant in 2022",
  },
];

export default function Client({doctorsData, teamLink}) {
  return (
   <>
   <HeroSection heroSectionData={heroSectionData} width={40} />
   <ImageContent ImageContentData={ImageContentData} />
   <DoctorsSlider link={teamLink}
   bg={`gray_bg`}
   title="Meet Our Heart Specialists"
   text="Meet our experienced cardiology team, dedicated to providing specialised care for a wide range of heart conditions."
   doctorsData={doctorsData}/>
   <ContentWithBg ContentWithBgData={ContentWithBgData}/>
   <IconCardWithDoctor cardStyle="threeCard" IconCardWithDoctorData={IconCardWithDoctorData} />
   <Cta CtaData={CtaData} paddingTop={0}/>
   <Awards awardData={awardData}/>
   </>
  );
}
