'use client';

import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";

const heroSectionData = {
    title:"Multidisciplinary Intensive Care Unit",
    content:"The Multidisciplinary Intensive Care Unit (MDICU) at RIMC is a highly specialized critical care facility that manages patients with life-threatening conditions and multi-organ dysfunction.",
    image:"../department-images/multidisciplinary-intensive-care-unit/multidisciplinary-intensive-care-unit.png",
    expertLink:"/department/multidisciplinary-intensive-care-unit/team"
}

const ImageContentData = {
    image:"../department-images/multidisciplinary-intensive-care-unit/department-overview.png",
    title:"Department Overview",
    text:"The Multidisciplinary Intensive Care Unit (MDICU) at RIMC is a highly specialized critical care facility that manages patients with life-threatening conditions and multi-organ dysfunction. Equipped with cutting-edge technology and staffed by an expert team, the MDICU ensures the highest level of intensive care, tailored to the unique needs of each patient."
}

const KeyFeaturesData = {
    image:"../department-images/multidisciplinary-intensive-care-unit/key-features.png",
    title:"Key Features:",
    list:[
        "<strong>Advanced Life Support:</strong> Mechanical ventilation, hemodialysis, and inotropic therapy for vital organ support.",
        "<strong>Expert Critical Care Team:</strong> Intensivists, ICU nurses, respiratory therapists, physiotherapists, dietitians, and clinical pharmacists providing 24/7 care.",
        "<strong>Multidisciplinary Approach:</strong> Collaboration with specialists across cardiology, pulmonology, nephrology, hepatology, and other key disciplines.",
        "<strong>Patient-Centric Care:</strong> Focus on both physiological stabilization and emotional well-being.",
        "<strong>State-of-the-Art Monitoring:</strong> Continuous monitoring of vital signs for early intervention and improved patient outcomes."
    ],
    bottomText:"At MDICU, we are committed to delivering timely, precise, and compassionate critical care to enhance recovery and survival rates."
}

const DiseasesData = {
    title:"Diseases and Conditions",
    text:"<b>Conditions we treat (Not All Inclusive)</b>",
    image:"../department-images/multidisciplinary-intensive-care-unit/diseases-and-conditions-1.png",
    mobileImage:"../department-images/multidisciplinary-intensive-care-unit/diseases-and-conditions.png",
    splitList:[
        {
            list:[
                "Acute Respiratory Distress Syndrome",
                "Acute Exacerbation of Asthma",
                "Severe Pneumonia",
                "Acute Cerebrovascular Accident (Stroke)",
                "Status Epilepticus (Seizures)",
                "Acute Demyelinating Disease",
                "Traumatic Brain Injury",
                "Post Neurosurgery Patients",
                "Polytrauma"
            ]
        },
        {
            list:[
                "Medical and Surgical Oncology Patients Requiring Organ Support",
                "Acute Myocardial Infarction (Heart Attack)",
                "Acute Decompensated Heart Failure",
                "Sepsis with Multiorgan Dysfunction Syndrome",
                "Acute Abdominal Emergencies",
                "Acute Pancreatitis",
                "Upper and Lower GI Bleed",
                "Poisoning and Drug Overdose",
                "Snakebite"
            ]
        }
    ]
}

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={KeyFeaturesData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <ContentWithBgRight bg={`gray_bg`} ContentWithBgRightData={DiseasesData}/>
    </>
  );
}
