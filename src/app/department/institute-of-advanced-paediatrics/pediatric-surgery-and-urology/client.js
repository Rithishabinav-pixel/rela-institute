'use client';

import ImageContent from '@/app/components/DepartmentComponents/ImageContent/ImageContent';
import style from './style.module.css'
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import DoctorsSlider from '@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider';
import Treatment from '@/app/components/DepartmentComponents/Treatment/Treatment';
import IconCardWithDoctor from '@/app/components/DepartmentComponents/IconCardWithDoctor/IconCardWithDoctor';
import ContentWithBg from '@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg';
import ImageSpaceContent from '@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent';
import ContentListBg from '@/app/components/DepartmentComponents/ContentListBg/ContentListBg';
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion';


 const heroSectionData = {
        title:"Find the Pediatric Surgery and <span>Urology</span>",
        content:"Our Department of Paediatric Surgery and Urology provides specialised surgical care for infants, children and adolescents, addressing a wide range of conditions with a focus on their individual needs and well-being.",
        image:"../department-images/institute-of-advanced-paediatrics----pediatric-surgery-and-urology/find-the-pediatric-surgery-and-urology.png",
        expertLink:"/department/institute-of-advanced-paediatrics/team"
    }

      const ImageContentData = {
        image:"../department-images/institute-of-advanced-paediatrics----pediatric-surgery-and-urology/precision-and-care-in-paediatric-surgery.png",
        title:"Precision and Care in Paediatric Surgery",
        text:"The Paediatric Surgery and Urology department offers comprehensive and complete care from the smallest preterm neonates to adolescents, with an emphasis on safe surgical practices and the best evidence-based guidelines followed worldwide.<br><br>The team of experts offer Advanced Laparoscopy and Thoracoscopy surgical techniques for even neonates with the latest minimally invasive surgical systems available.<br><br>A multidisciplinary team approach is followed for fetal diagnosis and counseling of antenatally detected correctable surgical anomalies to ensure the best outcomes, working closely with Obstetricians, Neonatologists, and Fetal medicine experts.<br><br>The stress and anxiety of parents and the child requiring surgical procedures are understandable, and the team of Paediatric trained & oriented staff ensures a friendly and communicative decision-making process with the safety and comfort of the child being paramount.<br><br>The best outcomes for our surgical patients are the primary objective of the team, who have the wealth of both expertise and experience in managing children needing surgical procedures."
    }




    const ImageSpaceContentData = {
        image:"../department-images/institute-of-advanced-paediatrics----pediatric-surgery-and-urology/scope-of-services.png",
        title:"Scope of Services",
        text:"Paediatric Surgery and Urology encompasses the following subspeciality surgeries for neonates,infants, children & adolescents.  ",
        list:[
            "Gastroenterology Surgery",
            "Thoracic Surgery",
            "Urology including Endourology",
            "Surgical Oncology",
            "General Paediatric Surgery, including Head vs Neck surgery",
            "Hepatobiliary Surgery",
            "Adolescent Gynaecology Surgery",
            "Laparoscopy/Thoracoscopy/Minimally Invasive Surgery(MIS) "
        ],
        bottomText:"Outpatient clinics, inpatient services and emergency services are available",
        link:"https://appointments.relainstitute.com/"
    }


    const ContentListBgData = {
    title:"Outpatient Services",
    bgImage:"../department-images/institute-of-advanced-paediatrics----pediatric-surgery-and-urology/outpatient-services.png",
    imageWidth:25,
    text:[
        "Antenatal Diagnosis & Counseling",
        "Detection of congenital anomalies on Antenatal Ultrasonography in Target Scans can be stressful for the expectant parents. Many such conditions are correctable and can be successfully dealt with in the postnatal period. Working together with a team of experts in Fetal Medicine, Obstetrics, Neonatology we offer counseling regarding the nature of these conditions and the expected outcomes and management of them in the postnatal period. "
    ],
    listData:{
        title:"Your post-transplant care includes:",
        list:[
            "Pelviectasis / Hydronephrosis",
            "Oesophageal Atresia (TEF/OA)",
            "Lower Urinary Tract Obstruction",
            "Intestinal Atresia / Obstruction",
            "Diaphragmatic Hernia (CDH)",
            "Intra-abdominal Cysts",
            "Pulmonary Airway Malformation (CPAM/CCAM)",
        ],
        text:"Other outpatient services include Bedwetting Clinic, Urodynamics and Uroflowmetry, Bowel Incontinence Management, Enteral and Parenteral Nutrition Support, and Stoma Care."
    }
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

export default function Client({doctorsData, teamLink}) {
  return (
<>

 <HeroSection heroSectionData={heroSectionData}/>
    <ImageContent ImageContentData={ImageContentData}/>
<DoctorsSlider link={teamLink} title="Meet Our Heart Specialists" text="Finding the right specialist can help you make informed decisions about your heart health. Connect with Rela’s cardiac care team to discuss your condition and understand the treatment options available to you." bg={`gray_bg`} doctorsData={doctorsData}/>

  <ImageSpaceContent ImageSpaceContentData={ImageSpaceContentData}/>

<ContentListBg data={ContentListBgData} listWrap="full"/>
<Accordion  bg="gray_bg"
text='Many surgical procedures that we perform on children can be safely done as a daycare/short stay procedure, minimizing the hospital stay and ensuring safe return of the child to the home environment faster. <br/><br/>The Paediatric Daycare Surgery Unit is dedicated to the care of children needing short stay procedures. Some examples of surgeries done as day care are: circumcision, inguinal herniotomy, hydrocoele- sac ligation, tongue tie release, orchidopexy, excision of soft tissue swellings -dermoid, sebaceous cysts, abscess- incision & drainage, lymph node biopsy, rectal polypectomy, placement of implantable central venous access- Hickman lines/ Chemoport insertion etc.'
 title="Inpatient Services" AccordionData={faqData}/>

</>
  );
}
