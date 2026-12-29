'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import IconBoxGrid from "@/app/components/DepartmentComponents/IconBoxGrid/IconBoxGrid";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";


 const heroSectionData = {
        title:"Geriatric Medicine",
        content:"Our Geriatric Medicine team provides specialised care for older adults, focusing on age-related health concerns, managing chronic conditions and supporting healthy ageing through personalised medical care.",
        image:"../department-images/department-of-geriatric-medicine/geriatric-medicine.png",
        expertLink:"/department/department-of-geriatric-medicine/team"
    }

        const ImageContentData = {
        image:"../department-images/department-of-geriatric-medicine/department-of-geriatric-medicine.png",
        title:"Department Of Geriatric Medicine",
        text:"At Rela Hospital, Chromepet, we believe aging is a journey that deserves dedicated care, deep empathy, and specialized medical expertise. The Department of Geriatrics & senior Care provides comprehensive, 360-degree healthcare tailored to the unique physical, cognitive, emotional, and social needs of adults aged 60 and above.<br/><br/>Our approach goes beyond treating illnesses. We focus on promoting healthy ageing, preserving independence and enhancing quality of life. Unlike conventional adult medicine—which often treats health conditions in isolation—geriatric care looks at the complete picture. Our multidisciplinary specialists work together to manage complex, co-existing medical conditions, support cognitive health and physical health, prevent falls and functional decline, optimize medications and promote healthy ageing. Our goal is not just a longer life but also a healthier and more independent life."
    }


   const treatmentData = [
  {
    title: "Comprehensive Geriatric Assessment (CGA)",
    content: "A detailed multidimensional evaluation analyzing medical history, physical mobility, cognitive health, functional independence, and social support structures. The CGA serves as the foundation for a customized, long-term health management plan."
  },
  {
    title: "Memory & Cognitive Health Clinic",
    content: "Focused diagnosis and compassionate care for age-related memory disorders:",
    list: [
      "Early screening for Alzheimer’s disease, Vascular Dementia, and Lewy Body Dementia.",
      "Cognitive rehabilitation therapies and caregiver guidance programs.",
      "Management of acute delirium and behavioral changes in late life."
    ],
    order:"textFirst"
  },
  {
    title: "Fall Prevention & Balance Clinic",
    content: "Recurrent falls are among the primary threats to senior mobility. Our specialized team provides:",
    list: [
      "Comprehensive fall risk assessments.",
      "Joint stability and muscle strength rehabilitation.",
      "Environmental safety counseling to reduce home hazards."
    ],
    order:"textFirst"
  },
  {
    title: "Medication Review & Polypharmacy Optimization",
    content: "Seniors frequently manage multiple prescriptions from different doctors, increasing the risk of adverse drug interactions. Our geriatricians meticulously evaluate every medication to simplify daily routines, remove redundant drugs, and prevent complications"
  },
  {
    title: "Multi-Morbidity & Frailty Management",
    content: "Integrated clinical plans for seniors coping with simultaneous chronic conditions, such as:",
    list: [
      "Type 2 Diabetes & Hypertension",
      "Chronic Kidney Disease (CKD) & Heart Failure",
      "Osteoarthritis & Osteoporosis",
      "Parkinson’s Disease & Movement Disorders"
    ],
    order:"textFirst"
  },
  {
    title: "Senior Wellness & Preventive Care",
    content: "Tailored wellness screenings designed specifically for the aging body, including DEXA bone density scans, hearing/vision tests, cardiac evaluations, and senior immunizations (Flu, Pneumococcal, Shingles)."
  }
];

  const IconBoxGridData = {
        title:"Why Choose Rela Hospital for Geriatric Medicine?",
      cards: [
  {
    icon: "../department-icons/department-of-geriatric-medicine/Quaternary Care Infrastructure.svg",
    title: "Quaternary Care Infrastructure",
    text: "Access to over 50 medical and surgical subspecialties within a 450+-bed state-of-the-art facility in Chromepet, Chennai."
  },
  {
    icon: "../department-icons/department-of-geriatric-medicine/Integrated Care Team.svg",
    title: "Integrated Care Team",
    text: "A unified team of geriatricians, neurologists, orthopedicians, psychiatrists, clinical dietitians, and physiotherapists under one roof."
  },
  {
    icon: "../department-icons/department-of-geriatric-medicine/Caregiver Empowerment.svg",
    title: "Caregiver Empowerment",
    text: "Dedicated counseling and education to assist adult children and family caregivers in managing senior care with confidence and ease."
  },
  {
    icon: "../department-icons/department-of-geriatric-medicine/Patient-Centric Environment.svg",
    title: "Patient-Centric Environment",
    text: "Facilities designed to be accessible, safe, and comfortable for elderly visitors."
  }
]
    }

       const faqData = [
    {
        title:"What is the difference between a Geriatrician and a General Physician?",
        content:"A general physician treats a wide range of medical conditions in adults of all age groups. A geriatrician is a doctor trained to care for adults over 60 years of age with a focus on the bigger picture and not just the individual diseases. They assess multiple health conditions, medications, memory, mobility, nutrition, mood and day- to – day functioning to create a coordinated care plan for a healthy aging."
    },
    {
        title:"When should my elderly parent consult a Geriatric Specialist?",
        content:"A consultation is recommended if your parent  takes 5 or more daily medications, experiences memory problems or confusions, struggles with walking or balance or has frequent falls, suffers unexplained weight loss or weakness, or experiences frequent hospital admissions or has reduced activity or increased dependence.However you don’t have to wait for a problem to arise to consult a geriatrician. Even if you are healthy, a geriatric assessment can help you understand your current health, identify future risks and create a personalized plan for healthy ageing."
    },
     {
        title:"Does Rela Hospital offer post-hospitalization rehabilitation for seniors?",
        content:"Yes. We offer comprehensive geriatric rehabilitation programs designed to help seniors regain physical strength and daily living skills after major surgery, stroke, or prolonged hospital stays"
    },
     {
        title:"What happens during your first visit?",
        content:"Your first visit begins with a detailed understanding of your medical history, current symptoms, medications and health concerns. We then assess important aspects of healthy ageing, including mobility, cognition, nutrition, physical function and independence. This helps us identify frailty, health risks and concerns that may otherwise go unnoticed. Based on these findings, we develop a personalized care plan tailored to your needs and goals. Regular follow-up helps us monitor your progress, address changing health needs and support you in maintaining health and independence as you age."
    },

]

const geriatricFaqImage = "../department-images/department-of-geriatric-medicine/frequently-asked-questions.png";

export default function Client() {
  return (
   <>
   
 <HeroSection heroSectionData={heroSectionData}/>
 <ImageContent ImageContentData={ImageContentData}/>
 <Treatment id="treatments" 
     treatmentType="with_links"
     bg="gray_bg"
     title="Specialized Clinical Services"
     text="Our specialised geriatric services focus on assessing age-related health needs, managing complex conditions and supporting cognitive health, mobility and independence through comprehensive, personalised care."
     treatmentData={treatmentData}/>


     <IconBoxGrid IconBoxGridData={IconBoxGridData}  />
     <Accordion type="image_with_accordion" bg={`gray_bg`} image={geriatricFaqImage} title="Frequently Asked Questions" AccordionData={faqData}/>

   </>
  );
}
