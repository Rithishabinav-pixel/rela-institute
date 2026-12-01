'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import DeptCardModel from "@/app/components/DepartmentComponents/DeptCardModel/DeptCardModel";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";


 const heroSectionData = {
        title:"Find the Right Care<br/><span>for Your Liver</span>",
        content:"Get the right guidance, specialised treatment and support at every step of your liver care journey.",
        image:"liver-transplant-hero.png",
        expertLink:"/"
    }

    const ImageContentData = {
        image:"cardiac-overview.png",
        title:"Advancing The Possibilities Of Heart Care",
        text:"The liver plays an important role in digestion, metabolism and overall health. When liver disease affects its function, specialised care can help manage the condition and determine the right treatment.<br /><br /> At Rela Institute of Liver Disease & Transplantation (RILDT), liver specialists, surgeons, nurses and supporting teams work together to provide medical treatment, surgery and liver transplantation when needed.<br /><br /> From initial evaluation to treatment, recovery and long-term follow-up, care is planned around each patient's condition and individual needs."
    }

      const ContentWithBgData = {
        bgImage:"cardiac_legacy.png",
        title:"A Legacy of Cardiac Excellence",
        text:"Every number represents a patient we've supported and a procedure performed with dedicated expertise. These milestones reflect our team's experience, commitment and continued efforts to help patients receive the right treatment.",
        stats:[
          {
            count:"5000+",
            text:"Cardiac Procedures"
          },
          {
            count:"800",
            text:"Cath Lab Procedures"
          },
          {
            count:"40",
            text:"Primary PTCA Procedures"
          }
        ]
    }

    const ImageSpaceContentData = {
      image:"raising.png",
      title:"Raising the Standard Across Cardiac Care",
      text:"Discover the range of specialised services available at the Institute of Cardiac Sciences.",
      list:[
        "Cardiology",
        "Cardiothoracic Anaesthesia",
        "Cardiovascular & Thoracic Surgery",
        "Paediatric Cardiology",
        "Heart & Lung Transplantation"
      ]
    }

      const treatmentData = [
    {
    title:"Heart Transplantation & Advanced Heart-Lung Support",
    list:[
        {
            name:"Heart Transplantation",
            link:"/"
        },
         {
            name:"Lung Transplantation",
            link:"/"
        },
         {
            name:"Extracorporeal Membrane Oxygenation (ECMO)",
            link:"/"
        },
    ]
    },
     {
    title:"Coronary Artery & Interventional Procedures",
    list:[
        {
            name:"Heart Transplantation",
            link:"/"
        },
         {
            name:"Lung Transplantation",
            link:"/"
        },
         {
            name:"Extracorporeal Membrane Oxygenation (ECMO)",
            link:"/"
        },
    ]
    },
     {
    title:"Heart Valve & Aortic Procedures",
    list:[
        {
            name:"Heart Transplantation",
            link:"/"
        },
         {
            name:"Lung Transplantation",
            link:"/"
        },
         {
            name:"Extracorporeal Membrane Oxygenation (ECMO)",
            link:"/"
        },
    ]
    },
     {
    title:"Minimally Invasive & Repeat Surgery",
    list:[
        {
            name:"Heart Transplantation",
            link:"/"
        },
         {
            name:"Lung Transplantation",
            link:"/"
        },
         {
            name:"Extracorporeal Membrane Oxygenation (ECMO)",
            link:"/"
        },
    ]
    },
     {
    title:"Paediatric Liver Diseases & Transplantation",
    list:[
        {
            name:"Heart Transplantation",
            link:"/"
        },
         {
            name:"Lung Transplantation",
            link:"/"
        },
         {
            name:"Extracorporeal Membrane Oxygenation (ECMO)",
            link:"/"
        },
    ]
    },
     {
    title:"Bile Duct & Gallbladder Diseases",
    list:[
        {
            name:"Heart Transplantation",
            link:"/"
        },
         {
            name:"Lung Transplantation",
            link:"/"
        },
         {
            name:"Extracorporeal Membrane Oxygenation (ECMO)",
            link:"/"
        },
    ]
    },
]
    
const SpecialitiesData = {
  title:"Advanced Treatment Options For Better Heart Health",
  text:"Every cardiac condition needs a different approach. Our specialists work together to identify suitable medical and surgical treatments for each patient.",
  buttonLink:"",  
  lists: [{
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Liver & Digestive Health",
    link:"/doctors"
  },
    ]
  }

  const ConditionData = {
    title:"The Care You Need For Complex Cardiac Conditions",
    cardList : [
      {
    icon:"/assets/images/hlt.svg",
    name:"Heart & Lung Transplantation",
    content:"Specialised transplant services for eligible patients with advanced heart or lung disease.",
    link:"/"
  },
  {
    icon:"/assets/images/ahft.svg",
    name:"Advanced Heart Failure Therapy",
    content:"Specialised care for advanced heart failure, including heart and lung transplantation and ECMO support when needed.",
    link:"/"
  },
  {
    icon:"/assets/images/cic.svg",
    name:"Cardiac Intensive Care",
    content:"Specialised monitoring and intensive care for patients who need close support during critical illness or after complex procedures.",
    link:"/"
  },
  {
    icon:"/assets/images/ecs.svg",
    name:"Emergency Cardiac Services",
    content:"Emergency cardiac care is available 24/7, with round-the-clock access to the cardiac procedures.",
    link:"/"
  },
  
    ]
  }



  const faqData = [
    {
        title:"Who may need a liver transplant?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
      {
        title:"What is the minimum age for a liver transplant?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
      {
        title:"What are the different types of liver transplants?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
      {
        title:"When is it too late for a liver transplant?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },

      {
        title:"Who may not be eligible for a liver transplant?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
]

export default function Client({doctorsData}) {
  return (
  <>
  
  <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
  
  <ContentWithBg ContentWithBgData={ContentWithBgData}/>
  <ImageSpaceContent ImageSpaceContentData={ImageSpaceContentData}/>

  <Treatment
  treatmentType="with_links"
  bg="gray_bg"
  title="Discover the Possibilities in Heart Treatment."
  text="At Rela Institute of Cardiac Sciences, expert teams provide coordinated, comprehensive cardiac care, with services available 24/7 to support patients at every stage of treatment."
  treatmentData={treatmentData}/>

<Specialities SpecialitiesData={SpecialitiesData}/>
<DeptCardModel bg={`gray_bg`} data={ConditionData}/>
<DoctorsSlider
title="Meet Our Heart Specialists"
text="Finding the right specialist can help you make informed decisions about your heart health. Connect with Rela’s cardiac care team to discuss your condition and understand the treatment options available to you."
doctorsData={doctorsData}/>

<Accordion bg="gray_bg" positionStyle="single" title="Your Questions About Liver Care, Answered." AccordionData={faqData}/>

  </>
  );
}
