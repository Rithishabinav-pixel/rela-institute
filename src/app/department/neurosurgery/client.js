'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";



 const heroSectionData = {
        title:"Department of Neuro Sciences",
        content:"In case if you are diagnosed with a brain or spine condition, Rela Department of Neurosurgery is here for you. We welcome you to contact our Neurosurgical team about your options, what to expect, and how we can help you. We strive to provide appointments within 24 to 48 hours of your call.",
        image:"../department-images/neurosurgery/department-of-neuro-sciences.png",
        expertLink:"/department/neurosurgery/team"
    }

    const ImageContentData = {
        image:"../department-images/neurosurgery/department-overview.png",
        title:"Department Overview",
        text:"Our neurosurgeons Dr. M. Anbuselvam, Dr. Natesan Damodaran and Dr. Muralidharan Vetrivel provide treatment for a wide range of neurological conditions involving the brain and spine. Emphasizing on patient education help enable the patients to fully participate in the selection of treatment plans. They were very compassionate and understand the questions and concerns you have regarding the patient and advice different treatment plans and guide you the proper treatment suitable to patient. We strive to give 24 x 7 Emergency Neurosurgical care along with OPD and Regular Neurosurgical services with high standards.<br/><br/>Dr. M. Anbuselvam, Dr. Natesan Damodaran and Dr. Muralidharan Vetrivel would be honoured to offer you the compassionate support and effective medical care balancing the approach to non-surgical and surgical care plans that you deserve in order to live an active and fulfilling life. We like to apply our skill and training to improve quality of life and to save lives through surgical and non-surgical treatment of brain and spine conditions. With high end facilities and good experience and advanced training they are able to perform the most complex surgical procedures and provide a holistic approach to treatment. In case if you are diagnosed with a brain or spine condition, Rela Department of Neurosurgery is here for you. We welcome you to contact our Neurosurgical team about your options, what to expect, and how we can help you. We strive to provide appointments within 24 to 48 hours of your call."
    }

const achievementImage = "../department-images/neurosurgery/achievements.png";

const achievementData = [
  {
    title: "NEUROTRUMA",
    list: [
      "So far, we treated 150 plus head injury of which severe head injury contributed more than 50 %",
      "4 years old severe head injury patient treated with us and got well with holistic approach.",
      "27 years old young man travelled 350 km with severe head injury by ambulance whom refused treatment from big hospital, got discharged and get back to his work in few days."
    ]
  },
  {
    title: "CEREBROVASCULAR",
    list: [
      "Grade 6 AVM with GCS 7/15 at the age of 75, got operated for 12 hours and treated by us, now doing well.",
      "Grade 3 Aneurysm with right side weakness on 17 years old boy treated with STA-MCA bypass and got back his power on right with improving trend on his speech.",
      "58 years old lady with sudden unconscious with bleeding in the brain diagnosed as CVT cortical vein thrombosis with immediate attention and timely intervention made her back to his original position."
    ]
  },
  {
    title: "NEURO ONCOLOGY",
    list: [
      "70 years old with previous surgery on his spine for tumour, came with weakness and numbness with our team evaluation confirmed as regrowth of the lesion. Underwent long spine surgery with neuromonitoring got back his power with independent life.",
      "30 years old man with liver issue under Hepatology had a big tumour on his base of skull operated by two-stage surgery, now 100% free of tumour and problem."
    ]
  },
  {
    title: "SPINE CARE",
    list: [
      "Many patients came with back pain, we do complete evaluation and treat them with an appropriate method of management like injection procedure, minimally invasive spine surgery or Spinal fixation procedure.",
      "All spectrum is spine care is available and we are good in that."
    ]
  }
];


const CtaData = {
    title: "Our Neurosurgery<br/><span>Specialist Experts</span>",
    content: "Meet our experienced team of neurosurgeons and specialists dedicated to providing advanced, comprehensive care for brain, spine and nervous system conditions.",
    link: "/department/neurosurgery/team",
    linkText: "Meet Our Experts",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};


const treatmentData = [
    {
        title: "Liver Diseases & Metabolic Conditions",
        list: [
            { title: "Conditions that Affecting the Spine and Brain", link: "/department/neurosurgery/treatment-and-procedures" },
            { title: "Conditions that affect the spine and spinal cord", link: "/department/neurosurgery/treatment-and-procedures" },
            { title: "Advanced Neurosurgery", link: "/department/neurosurgery/treatment-and-procedures" },
        ]
    },
    
];

const InfraData = {
    title: "Our Advanced<br/><span> Infrastructure</span>",
    content: "Explore our advanced neurosurgical infrastructure, state-of-the-art operating theatres, advanced imaging systems and specialised technologies designed to support precision surgery and comprehensive brain and spine care.",
    link: "/department/neurosurgery/infrastructure-and-technology",
    linkText: "Explore Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const faqData = [
    {
        title: "What is Neurosurgery?",
        content: "Neurosurgery is a type of surgery that is performed on the brain, spinal cord, or nerves. It can be used to treat a variety of conditions, including tumors, traumatic injuries, and certain types of neurological disorders."
    },
   
];

export default function Client() {
  return (
<>


  <HeroSection heroSectionData={heroSectionData}/>
  <ImageContent ImageContentData={ImageContentData}/>
<Accordion 
type="image_with_accordion"
bg={`gray_bg`}
reverse={true}
image={achievementImage}
title="Achievements"
text="We are a team of experts in the Management of Complex Road Traffic Accidents, Head Injuries and Polytrauma. We have been successfully rendering Neurosurgical services inclusive of developmental malformations, brain tumours, spine disorders and intracranial vascular pathologies across any age, antenatal, newborn, adults and even geriatric patients in their 9th decade."
AccordionData={achievementData}/>
 <Cta paddingTop={0} bg={`gray_bg`} CtaData={CtaData}/>


<Treatment id="treatments" 
treatmentType=""
bg=""
title="Treatments and Procedures"
text="Our neurosurgical team provides specialised care for conditions affecting the brain, spine and nervous system, supported by advanced surgical techniques and a multidisciplinary approach to treatment."
treatmentData={treatmentData}/>


 <Cta paddingTop={0} CtaData={InfraData}/>
<Accordion positionStyle={`single`}  bg="gray_bg" title="Frequently Asked Quentions" AccordionData={faqData}/>

</>
  );
}
