'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
        title:"Department of Emergency Medicine",
        content:"In an emergency, every decision matters but the first step stands most crucial. We ensure that our first step covers it all!",
        image:"../department-images/emergency-medicine/department-of-emergency-medicine.png",
        expertLink:"/department/emergency-medicine/team"
    }

    const ImageContentData = {
        image:"../department-images/emergency-medicine/department-overview.png",
        title:"Department Overview",
        text:"Dr. Rela Hospital is well equipped to treat and provide services to the most high-risk and extreme of injuries. We retain a team of highly trained and experienced surgeons and paramedical staff who work round the clock to handle various conditions.<br/><br/>To ensure our patients get the swiftest response, we have an advanced BLS/ACLS /trauma ambulance network with a fleet of world-class ambulances catering to a more than 50 km radius in and around Chennai. Our highlight is that we have senior emergency specialists on call around the clock who know how best to handle emergencies. But above all of these, we make critical decisions accurately within seconds because no one knows better about emergencies, saving time, and saving lives. We are honoured to be considered the best emergency medicine doctors in Chennai. With specialised advanced equipment and infrastructure, our team works to optimise the capacity and efficiency to deliver quality care to our patients."
    }

const ImageSpaceContentData = {
    image:"../department-images/emergency-medicine/achievements.png",
    title:"Achievements",
    text:"Over 500 paediatric liver transplants have been performed successfully at our emergency care facility, saving the lives of many children.",
    list: [
        "Rela&rsquo;s critical procedures in emergency medicine have been rated as the best in the field.",
        "Rela provides emergency care support and training to small peripheral hospitals.",
    ]
}

const treatmentData = [
    {
        title: "Treatments and Procedures",
        list: [
            { title: "Heart attack and stroke", link: "" },
            { title: "Head and spinal injuries", link: "" },
            { title: "Polytrauma", link: "" },
            { title: "Medico-legal cases", link: "" },
            { title: "Poisoning cases", link: "" },
            { title: "Road traffic accidents", link: "" },
            { title: "Medical and surgical emergencies", link: "" },
            { title: "Burns and injury services", link: "" },
            { title: "ENT and ophthalmology emergencies", link: "" },
            { title: "Gastrointestinal and liver emergencies", link: "" },
            { title: "Obstetric and Gynaecological emergencies", link: "" },
            { title: "Snakebite and management of other poisons", link: "" },
            { title: "Mass casualty management", link: "" },
            { title: "Basic Life Support", link: "" },
            { title: "Advanced Cardiac Life Support", link: "" },
            { title: "Managing all Emergencies, A To Z", link: "" },
        ]
    },
];

const faqData = [
  {
    title: "How do you treat an emergency patient?",
    content: "Managing Medical Emergencies Effectively",
    list: [
      "Stay composed and calm. A medical emergency is a worrying scenario that may cause people to become apprehensive.",
      "Make a quick call to medical emergency services. It takes time for help to come.",
      "Always have a first aid kit on hand, and do CPR on the patient.",
    ]
  },
  {
    title: "What are the 7 most common medical emergencies?",
    list: [
      "Bleeding",
      "Breathing difficulties",
      "Someone collapses",
      "Fit and/or epileptic seizure",
      "Severe pain",
      "Heart attack",
      "A stroke",
    ]
  },
  {
    title: "Are emergency medicine and critical care one and the same?",
    content: "Both work with seriously ill and wounded patients. Both require staff members (doctors, nurses, helpers, etc.) who have received specialised training in the relevant fields. Both ICU staff and emergency department staff lack the necessary skills to perform their jobs effectively in an ICU."
  },
];

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={ImageSpaceContentData}/>
      <Treatment id="treatments"       treatmentType=""
      title="Treatments and Procedures"
      text="Our emergency team provides round-the-clock care for medical emergencies, trauma, poisoning, burns, cardiac events and injuries, supported by advanced life-saving interventions and specialised emergency services."
      treatmentData={treatmentData}/>
      <Accordion bg="gray_bg" positionStyle="single" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
