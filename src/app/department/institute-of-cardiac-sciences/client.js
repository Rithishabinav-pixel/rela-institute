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
        title:"Rela Hospital Institute <br/><span>Of Cardiac Sciences</span>",
        content:"Rela Institute of Cardiac Sciences brings together expert teams, advanced technology and coordinated care at every stage of cardiac problems, from diagnosis and interventional cardiology to complex heart surgery and heart and lung transplantation.",
        image:"../department-images/institute-of-cardiac-sciences/rela-hospital-institute-of-cardiac-sciences.png",
        expertLink:"/department/institute-of-cardiac-sciences/team"
    }

    const ImageContentData = {
        image:"../department-images/institute-of-cardiac-sciences/advancing-the-possibilities-of-heart-care.png",
        title:"Advancing The Possibilities Of Heart Care",
        text:"At the Institute of Cardiac Sciences at Rela Hospital, Chennai, expert cardiac care comes together across cardiology, cardiac surgery, cardiac anaesthesia, intensive care, paediatric cardiology, and heart and lung transplantation. From early detection to advanced procedures, surgery and emergency care, our multidisciplinary teams bring together specialised expertise, advanced technology and evidence-based treatments to deliver comprehensive care for every heartbeat."
    }

      const ContentWithBgData = {
        bgImage:"../department-images/institute-of-cardiac-sciences/a-legacy-of-cardiac-excellence.png",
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
      image:"../department-images/institute-of-cardiac-sciences/raising-the-standard-across-cardiac-care.png",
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
        title: "Heart Transplantation & Advanced Heart-Lung Support",
        list: [
            {
                name: "Heart Transplantation",
                link: "/department/institute-of-cardiac-sciences/heart-transplantation"
            },
            {
                name: "Lung Transplantation",
                link: "/department/institute-of-cardiac-sciences/lung-transplantation"
            },
            {
                name: "Extracorporeal Membrane Oxygenation (ECMO)",
                link: "/department/institute-of-cardiac-sciences/ecmo"
            }
        ]
    },
    {
        title: "Coronary Artery & Interventional Procedures",
        list: [
            {
                name: "Coronary Artery Bypass Grafting (CABG)",
                link: "/department/cardiothoracic-and-vascular-surgery/coronary-artery-bypass-grafting"
            },
            {
                name: "Interventional Cardiology",
                link: "/department/institute-of-cardiac-sciences/interventional-cardiology"
            },
            {
                name: "Primary Angioplasty / Percutaneous Coronary Intervention (PCI)",
                link: "/department/cardiology/primary-angioplasty"
            },
            {
                name: "Pacemaker Insertion & Battery Change",
            }
        ]
    },
    {
        title: "Heart Valve & Aortic Procedures",
        list: [
            {
                name: "Aortic Valve Replacement / Repair",
                link: "/department/cardiothoracic-and-vascular-surgery/aortic-valve-replacements-repair"
            },
            {
                name: "Mitral Valve Surgery",
                link: "/department/cardiothoracic-and-vascular-surgery/mitral-valve-surgery"
            },
            {
                name: "Valve-Sparing or Valve-Repair Surgery",
            },
            {
                name: "Aortic Aneurysm Surgery",
            },
            {
                name: "Thoracic Endovascular Aortic Repair (TEVAR)",
                text:"Thoracic Endovascular Aortic Repair or TEVAR is a minimally invasive procedure, that would repair the major blood vessel in the body, called aorta. To repair any dysfunction of aorta, the surgeon inserts stent graft through a minimal incision made in the groin region. The metal-mesh device repairs the aorta and keeps it open allowing good flow of oxygen-rich blood throughout the body. It is done if the patient is suffering either from stenosis, aneurysm, transection and dissection."
            },
            {
                name: "Bentall Procedure",
            },
            {
                name: "Maze Procedure",
            },
            {
                name: "Pulmonary Endarterectomy",
            }
        ]
    },
    {
        title: "Minimally Invasive & Repeat Surgery",
        list: [
            {
                name: "Minimally Invasive Cardiac Surgery (MICS)",
            },
            {
                name: "Redo Sternotomy / Redo Cardiac & Thoracic Procedures",
                link: "/department/cardiothoracic-and-vascular-surgery/redo-sternotomy-redo-cardiac-thoracic-procedures"
            }
        ]
    },
    {
        title: "Paediatric & Congenital Heart Procedures",
        list: [
            {
                name: "Atrial Septal Defect (ASD) Closure",
            },
            {
                name: "Ventricular Septal Defect (VSD) Closure",
            },
            {
                name: "Patent Ductus Arteriosus (PDA) Ligation",
            },
            {
                name: "Invasive Paediatric Procedures",
                link: "/department/institute-of-cardiac-sciences/invasive-paediatric-procedures"
            }
        ]
    },
    {
        title: "Thoracic Surgery & Other Procedures",
        list: [
            {
                name: "Lung Resection",
            },
            {
                name: "Video-Assisted Thoracoscopic Surgery (VATS)",
            },
            {
                name: "Decortication",
            },
            {
                name: "Thoracic Trauma Surgery",
            },
            {
                name: "Mediastinal Tumour",
            }
        ]
    }
];
    
const SpecialitiesData = {
  title:"Advanced Treatment Options For Better Heart Health",
  text:"Every cardiac condition needs a different approach. Our specialists work together to identify suitable medical and surgical treatments for each patient.",
  buttonLink:"",  
  lists: [{
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Heart Transplantation",
    link:"/department/institute-of-cardiac-sciences/heart-transplantation"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Lung Transplantation",
    link:"/department/institute-of-cardiac-sciences/lung-transplantation"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Extracorporeal membrane oxygenation (ECMO) ",
    link:"/department/institute-of-cardiac-sciences/ecmo"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Coronary Artery Bypass Grafting",
    link:"/department/cardiothoracic-and-vascular-surgery/coronary-artery-bypass-grafting"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Aortic Valve Replacements/ Repair",
    link:"/department/cardiothoracic-and-vascular-surgery/aortic-valve-replacements-repair"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Mitral Valve Surgery",
    link:"/department/cardiothoracic-and-vascular-surgery/mitral-valve-surgery"
  },
  {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Mitral Valve Surgery",
    link:"/department/cardiothoracic-and-vascular-surgery/mitral-valve-surgery"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Redo Sternotomy/Redo Cardiac & Thoracic Procedures",
    link:"/department/cardiothoracic-and-vascular-surgery/redo-sternotomy-redo-cardiac-thoracic-procedures"
  },
   {
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Invasive Paediatric Procedures",
    link:"/department/institute-of-cardiac-sciences/invasive-paediatric-procedures"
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
    link:"/department/heart-and-lung-transplantation"
  },
  {
    icon:"/assets/images/ahft.svg",
    name:"Advanced Heart Failure Therapy",
    content:"Specialised care for advanced heart failure, including heart and lung transplantation and ECMO support when needed.",
    link:""
  },
  {
    icon:"/assets/images/cic.svg",
    name:"Cardiac Intensive Care",
    content:"Specialised monitoring and intensive care for patients who need close support during critical illness or after complex procedures.",
    link:""
  },
  {
    icon:"/assets/images/ecs.svg",
    name:"Emergency Cardiac Services",
    content:"Emergency cardiac care is available 24/7, with round-the-clock access to the cardiac procedures.",
    link:""
  },
  
    ]
  }



const faqData = [
    {
        title: "What specialities are available at the Institute of Cardiac Sciences?",
        content: "The Institute of Cardiac Sciences offers specialised services across cardiology, cardiac surgery, paediatric cardiology, transplantation, electrophysiology, intensive care and advanced heart failure treatment."
    },
    {
        title: "What treatments and procedures are available?",
        content: "The department lists a range of services, including coronary angioplasty, coronary artery bypass grafting, valve surgery, minimally invasive cardiac surgery, heart and lung transplantation, ECMO, paediatric heart procedures and thoracic surgery."
    },
    {
        title: "Does Rela Hospital provide emergency cardiac care?",
        content: "The cardiac team provides round-the-clock services across a wide range of procedures and emergency care. Contact the hospital ambulance directly for urgent assistance!"
    },
    {
        title: "How do I find the right cardiac specialist?",
        content: "Explore our specialities or browse the ‘Our Experts’ directory to find the right cardiac specialist for you."
    },
    {
        title: "How can I book an appointment?",
        content: "Use the ‘Book an Appointment’ option or submit an enquiry through the hospital's contact form."
    }
];

export default function Client({doctorsData, teamLink}) {
  return (
  <>
  
  <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
  
  <ContentWithBg ContentWithBgData={ContentWithBgData}/>
  <ImageSpaceContent ImageSpaceContentData={ImageSpaceContentData}/>

  <Treatment id="treatments" 
  treatmentType="with_links"
  bg="gray_bg"
  title="Discover the Possibilities in Heart Treatment."
  text="At Rela Institute of Cardiac Sciences, expert teams provide coordinated, comprehensive cardiac care, with services available 24/7 to support patients at every stage of treatment."
  treatmentData={treatmentData}/>

<Specialities id="specialities" SpecialitiesData={SpecialitiesData}/>
<DeptCardModel bg={`gray_bg`} data={ConditionData}/>
<DoctorsSlider link={teamLink}
title="Meet Our Heart Specialists"
text="Finding the right specialist can help you make informed decisions about your heart health. Connect with Rela’s cardiac care team to discuss your condition and understand the treatment options available to you."
doctorsData={doctorsData}/>

<Accordion bg="gray_bg" positionStyle="single" title="Your Questions About Liver Care, Answered." AccordionData={faqData}/>

  </>
  );
}
