'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/cardiothoracic-and-heart-lung-transplant-intensive-care-unit"

const heroSectionData = {
    title:"Cardiothoracic And Heart & Lung Transplant Intensive Care Unit",
    content:"The Cardiothoracic and Heart & Lung Transplant Intensive Care Unit at Rela Institute & Medical Center specializes in advanced care planning for cardiothoracic patients.",
    image:"../department-images/cardiothoracic-and-heart-lung-transplant-intensive-care-unit/cardiothoracic-and-heart-&-lung-transplant-intensive-care-unit.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/cardiothoracic-and-heart-lung-transplant-intensive-care-unit/department-overview.png",
    title:"Department Overview",
    text:"The Cardiothoracic and Heart & Lung Transplant Intensive Care Unit at Rela Institute & Medical Center specializes in advanced care planning for cardiothoracic patients. We provide perioperative management for patients undergoing corrective cardiac surgeries, revascularization procedures, valvular procedures, and thoracic & vascular surgeries.<br/><br/>Our expertise extends to preoperative evaluation and stabilization of heart and lung failure patients awaiting organ transplantation, ensuring they are optimized until a suitable donor organ becomes available. We also provide comprehensive postoperative care for transplant recipients."
}

const CriticalCareData = {
    image:"../department-images/cardiothoracic-and-heart-lung-transplant-intensive-care-unit/multidisciplinary-critical-care-&-advanced-life-support.png",
    title:"Multidisciplinary Critical Care & Advanced Life Support",
    text:"Our multidisciplinary ICU team includes cardiac surgeons, cardiac anesthesiologists and intensivists, cardiologists, pulmonologists, infectious disease specialists, highly skilled nursing staff, perfusionists, technicians, physician assistants, physiotherapists, nutritionists, and clinical pharmacists. Together, we ensure holistic and specialized care for our patients.<br/><br/>With in-depth expertise in heart and lung anatomy and advanced monitoring techniques, our team delivers high critical care standards.<br/><br/>We are proficient in managing mechanical circulatory support (MCS) devices, including:",
    list:[
        "Extracorporeal Membrane Oxygenation (ECMO)",
        "Intra-aortic Balloon Pump (IABP)",
        "Impella",
        "Left Ventricular Assist Devices (LVADs)"
    ],
    bottomText:"These advanced therapies act as bridging tools for transplantation in critically ill patients."
}

const diseasesData = [
  {
    title: "Heart Conditions:",
    list: [
      "Coronary Artery Diseases – Coronary Artery Bypass Surgery (On-Pump & Off-Pump)",
      "Valvular Heart Diseases – Mitral, Aortic, Tricuspid, or Double Valve Repair & Replacement",
      "Pericardial Diseases – Pericardiectomy & Pericardial Window",
      "Congenital Heart Defects – ASD, VSD, PDA, TOF",
      "Mediastinal Mass Excision"
    ]
  },
  {
    title: "Vascular Conditions:",
    list: [
      "Vascular Embolectomy",
      "Aortic Dissection",
      "Aortic Aneurysm – Bentall’s Procedure"
    ]
  },
  {
    title: "Lung Conditions:",
    list: [
      "Pneumonectomy & Lobectomy",
      "Bronchopleural Fistula Repair",
      "CEPH – Pulmonary Endarterectomy",
      "Pleural Diseases Requiring Decortication – VATS/Open",
      "Airway Injuries & Diseases – Tracheal Reconstruction"
    ]
  },
  {
    title: "Heart & Lung Failure:",
    list: [
      "ICU stabilization of patients with decompensated heart and lung failure",
      "Heart Transplantation",
      "Lung Transplantation",
      "Heart & Lung Transplantation",
      "Mechanical Circulatory Support (MCS)",
      "Extracorporeal Membrane Oxygenation (ECMO)",
      "Ventricular Assist Devices (VADs)",
      "Minimally Invasive Cardiac Surgeries (MICS)",
      "Robotic Cardiac Surgeries"
    ]
  }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={CriticalCareData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg="gray_bg"
      title="Diseases and Conditions"
      treatmentData={diseasesData}/>
    </>
  );
}
