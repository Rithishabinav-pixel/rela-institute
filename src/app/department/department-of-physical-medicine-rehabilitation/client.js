'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";


 const heroSectionData = {
        title:"Physical Medicine Rehabilitation",
        content:"Our Physical Medicine and Rehabilitation team focuses on improving mobility, restoring physical function and supporting recovery through personalised rehabilitation programmes and specialised care.",
        image:"../department-images/department-of-physical-medicine-rehabilitation/physical-medicine-rehabilitation.png",
        expertLink:"/doctors"
    }

      const ImageContentData = {
        image:"../department-images/department-of-physical-medicine-rehabilitation/department-of-physical-medicine-rehabilitation.png",
        title:"Department Of Physical Medicine Rehabilitation",
        text:"The Department of Physical Medicine & Rehabilitation (PMR) at Rela Hospital provides comprehensive, patient-centred rehabilitation for individuals experiencing difficulties with movement, function, communication, swallowing, and activities of daily living.<br/><br/>Our rehabilitation programmes are tailored to each patient’s condition, goals, and stage of recovery. Through a multidisciplinary approach, we focus on restoring function, improving mobility, managing pain, preventing complications, and promoting independence and quality of life."
    }

  const treatmentData = [
  {
    title: "Neuro-Rehabilitation",
    content: "We provide specialised rehabilitation for patients with stroke, spinal cord injuries, Parkinson’s disease, and other neurological conditions. Treatment focuses on improving muscle strength, coordination, balance, mobility, functional activities, and independence in daily life."
  },
  {
    title: "Musculoskeletal Rehabilitation & Pain Management",
    content: "Our rehabilitation programmes address back and neck pain, arthritis, sports injuries, and chronic pain. Individualised therapy aims to reduce pain, improve flexibility and strength, restore movement, and support a safe return to daily activities."
  },
  {
    title: "ICU & Post-operative Rehabilitation",
    content: "Early rehabilitation can play an important role in recovery after critical illness, prolonged ICU stays, and major surgical procedures. Our team works towards improving strength, mobility, endurance, and functional independence while supporting the patient’s overall recovery."
  },
  {
    title: "Amputee & Prosthetic Rehabilitation",
    content: "We provide structured rehabilitation for individuals following amputation, including preparation for and adaptation to prosthetic devices. Rehabilitation focuses on strength, balance, mobility, gait training, and independence in everyday activities."
  },
  {
    title: "Paediatric Rehabilitation",
    content: "Our paediatric rehabilitation services are designed around the individual needs of children with developmental, neurological, or movement-related challenges. Therapy focuses on motor skills, mobility, coordination, functional abilities, and participation in daily activities."
  },
  {
    title: "Geriatric Rehabilitation",
    content: "Our geriatric rehabilitation programmes help older adults maintain and improve strength, balance, mobility, endurance, and functional independence. The goal is to support safe movement and participation in everyday life."
  },
  {
    title: "Onco-Rehabilitation",
    content: "Cancer and its treatment can affect strength, mobility, endurance, and daily functioning. Our onco-rehabilitation services provide supportive rehabilitation focused on physical function, mobility, strength, endurance, and overall quality of life."
  },
  {
    title: "Spasticity Management",
    content: "Spasticity can affect movement and functional activities. Our team provides assessment and appropriate rehabilitation strategies to help manage muscle stiffness, improve movement, and support functional independence."
  },
  {
    title: "Speech & Swallow Rehabilitation",
    content: "Patients with neurological conditions, stroke, or other medical conditions may experience difficulties with speech, communication, or swallowing. Our rehabilitation services focus on improving communication and supporting safe and effective swallowing."
  },
  {
    title: "Gait & Balance Training",
    content: "Gait and balance rehabilitation helps patients improve their ability to stand, walk, coordinate movements, and maintain balance. Individualised training is planned according to the patient’s functional needs and recovery goals."
  },
  {
    title: "Total Fitness & Wellness Training",
    content: "Our fitness and wellness programmes focus on maintaining strength, flexibility, mobility, endurance, and physical fitness. Programmes can be tailored to individual fitness levels, functional needs, and wellness goals."
  }
];

export default function Client() {
  return (
   <>
    <HeroSection heroSectionData={heroSectionData}/>
    <ImageContent ImageContentData={ImageContentData}/>
    <Treatment id="treatments" 
    treatmentType="with_links"
    bg="gray_bg"
    title="Comprehensive Rehabilitation Services"
    text="Our rehabilitation services bring together specialised therapies and personalised care to help patients regain mobility, improve physical function and build greater independence through every stage of recovery."
    treatmentData={treatmentData}/>
   
   </>
  );
}
