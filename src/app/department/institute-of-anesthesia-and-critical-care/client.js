'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const heroSectionData = {
    title:"Institute of Anaesthesia & Critical Care",
    content:"Anaesthesia is defined as the \"loss of sensation.\" Anaesthetics are medications that cause anaesthesia. Anesthesia refers to the use of drugs to alleviate pain caused by surgery. These medications are known as anaesthetics.",
    image:"../department-images/institute-of-anesthesia-and-critical-care/institute-of-anaesthesia-and-critical-care.png",
    expertLink:"/department/institute-of-anesthesia-and-critical-care/team"
}

const ImageContentData = {
    image:"../department-images/institute-of-anesthesia-and-critical-care/department-overview.png",
    title:"Department Overview",
    text:"Anaesthesia is defined as the “loss of sensation.” Anaesthetics are medications that cause anaesthesia. Anesthesia refers to the use of drugs to alleviate pain caused by surgery. These medications are known as anaesthetics. They can be administered through injection, inhalation, topical lotion, spray, eye drops, etc."
}

const WhyAnaesthesiaData = {
    image:"../department-images/institute-of-anesthesia-and-critical-care/why-is-anaesthesia-used_.png",
    title:"Why is anaesthesia used?",
    text:"Minor procedures, such as tooth filling, may require anaesthesia. It might be used through childbirth or other procedures like colonoscopies. An anaesthetic may be administered by a dentist, nurse, or doctor in some cases."
}

const TypesOfAnaesthesiaData = {
    image:"../department-images/institute-of-anesthesia-and-critical-care/different-types-of-anaesthesia-2.png",
    bgImage:"../department-images/institute-of-anesthesia-and-critical-care/different-types-of-anaesthesia.png",
    title:"Different types of anaesthesia",
    text:"Anaesthesia is primarily divided into three types:",
    list:[
        "<b>Local Anaesthesia</b><br/>A small body area is numbed by local anaesthesia. It could be applied to a tooth that needs to be extracted or to a small area around a wound that requires stitches. During regional anaesthesia, you are awake and alert.",
        "<b>Regional Anaesthesia</b><br/>It is used to numb more significant body parts, such as an arm, a leg, or everything well below the waist. You might be fully conscious during the procedure, or you might be sedated. Regional anaesthesia can be used during childbirth, a C-section, or minor surgeries.",
        "<b>General Anaesthesia</b><br/>The entire body is affected by general anaesthesia. It renders you unconscious and immobile. It is used in major surgical procedures such as heart surgery, brain surgery, back surgery, and organ transplants."
    ]
}

const SpecialitiesData = {
    title:"Specialities",
    text:"",
    buttonLink:"",
    lists:[
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Cardiothoracic Anaesthesia",
            link:"/department/cardiothoracic-anaesthesia"
        },
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Anaesthesia & Intensive Care",
            link:"/department/anaesthesia-intensive-care"
        },
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Liver Anaesthesia and Intensive Care",
            link:"/department/liver-anaesthesia-and-intensive-care"
        },
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Paediatric Intensive Care Unit",
            link:"/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit"
        }
    ]
}

const diseasesData = [
  {
    title: "Anaesthetic awareness",
    content: "While under general anaesthesia, if the patient can recall their surroundings or an event related to the surgery, it is called anaesthesia awareness (waking up). Although it can be upsetting, patients rarely feel pain during anaesthesia awareness. Only one or two out of every 1,000 surgical treatments involving general anaesthesia result in a patient becoming aware or conscious."
  },
  {
    title: "Collapsed lung (atelectasis)",
    content: "Atelectasis is the breakdown of a whole lung or section of the lung (lobe). The tiny air sacs (alveoli) inside the lung deflate or fill with alveolar fluid. It alters your regular breathing pattern and impacts the interaction of lung gases, causing the air sacs (alveoli) to collapse. It occurs following heart bypass surgery."
  },
  {
    title: "Malignant hyperthermia",
    content: "Malignant hyperthermia is a strong reaction to certain anaesthetic drugs. Malignant hyperthermia complications can be fatal if not treated promptly. The gene that exposes you to the risk of cancerous hyperthermia is usually inherited, but it can also result from a random genetic change."
  },
  {
    title: "Nerve damage",
    content: "Nerve damage is an uncommon side effect of spinal or epidural injection. A single nerve is affected, resulting in numbness or slight muscle weakness. An epidural injection is injected into the space surrounding your spinal cord. The injection could be local anaesthesia or pain reliever."
  },
  {
    title: "Postoperative delirium",
    content: "Post-operative delirium (POD) occurs in patients who have had surgical procedures and anaesthesia, typically peaking one to three days after the process. It must be distinguished from emergence delirium, which happens in 8 to 20% of patients after waking up from general anaesthesia, particularly in children."
  },
  {
    title: "The risk factors surrounding an anaesthesia",
    content: "If you suffer from or have previously suffered from any of the following conditions, your anaesthesia risk may be increased:",
    list: [
      "Anaesthesia allergies or historical background of adverse reactions to anaesthesia",
      "Diabetes",
      "Cardiovascular disease",
      "Blood pressure is high.",
      "Kidney issues",
      "Lung problems",
      "Obesity",
      "Obstructive sleep apnea (OSA)",
      "Stroke",
      "Seizures",
      "Smoking or drinking two or more alcoholic drinks daily also increases your risk."
    ],
    order:"textFirst"
  }
];

const faqData = [
  {
    title: "What is anesthesiology?",
    content: "Anesthesiology is the branch of medicine concerned with relieving pain during the perioperative period. Anesthesia refers to the medications used, and the doctor who specialises in this field is known as an anesthesiologist."
  },
  {
    title: "How is the future of anesthesiology?",
    content: "With an ageing population, increased surgical volume, and increased demand for anaesthesia professionals, more procedures for elderly and sicker patients will be required, and anaesthesia professionals will be in high order. As a result, anesthesiology will increasingly become a shift-work job."
  },
  {
    title: "What are the five primary responsibilities of an anesthesiologist?",
    content: "Anesthesiologists are doctors specialising in anaesthesia, pain control, and intensive care medicine. Physician anaesthetists evaluate, monitor, and supervise patient care before, during, and after surgery and deliver anaesthesia, leading the Anesthesia Care Team and ensuring optimal patient safety."
  }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={WhyAnaesthesiaData}/>
      <FullImageRightContent FullImageRightContentData={TypesOfAnaesthesiaData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" SpecialitiesData={SpecialitiesData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg="gray_bg"
      title="Diseases and Conditions"
      treatmentData={diseasesData}/>
      <Accordion
      type=""
      positionStyle="single"
      cardBg="gray"
      title="Frequently Asked Questions"
      AccordionData={faqData}/>
    </>
  );
}
