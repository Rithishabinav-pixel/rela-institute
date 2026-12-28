'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/hpb-surgery-liver-transplantation"

const heroSectionData = {
    title:"Department Of HPB Surgery & Liver Transplantation",
    content:"Rela Hospital has a team comprising the best pancreas and liver specialists in Chennai who perform liver and pancreas operations with both the traditional open method and minimally invasive approaches, including robotic and laparoscopic procedures.",
    image:"../department-images/hpb-surgery-liver-transplantation/department-of-hpb-surgery-&-liver-transplantation.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/hpb-surgery-liver-transplantation/department-overview.png",
    title:"Department Overview",
    text:"Rela Hospital has a team comprising the best pancreas and liver specialists in Chennai who perform liver and pancreas operations with both the traditional open method and minimally invasive approaches, including robotic and laparoscopic procedures, the Whipple procedure, Auto Islet surgery, bile duct resections, and liver resections.<br/><br/>The HPB surgeons at Rela Hospital provide consistent and seamless treatment for patients with malignancies and diseases in the pancreas, liver, gall bladder and bile duct. These specialists endeavour to provide expert medical treatment and deeply compassionate care at every stage of your journey.<br/><br/>When it comes to liver surgery, Rela Hospital is one the best hospitals for liver cancer in Chennai and is also one of the top 10 liver transplant hospitals in India. Our doctors are experts in liver surgery and also transplantation."
}

const reasonsImage = "../department-images/hpb-surgery-liver-transplantation/some-of-the-reasons-to-opt-for-rela-hospital-hpb-&-liver-surgeons_.png";

const reasonsData = [
  {
    title: "Expert care",
    content: "As leaders in the field, our HPB and Liver surgeons are nationally and internationally regarded. They are often sought after to teach surgeons at other health institutions to perform these procedures."
  },
  {
    title: "Experience",
    content: "We are one of the best HPB & liver surgery hospitals in India, performing more HPB & Liver surgeries than most other hospitals in the nation and are able to transform more lives with every passing year!"
  },
  {
    title: "Innovation",
    content: "Depending on your specific needs, our surgeons can use traditional open surgery or progressive cutting-edge technologies such as minimally invasive laparoscopic and robotic procedures that result in less pain, fewer infections and a faster overall recovery."
  },
  {
    title: "Research",
    content: "We undertake research aimed at developing new procedures and innovative technologies – pioneering studies that have moved and continue to move the field forward! Our clinical trials unit provides you access to some of the newest, most innovative treatments available for HPB-related conditions."
  },
  {
    title: "Patient-centred care",
    content: "Our dedicated HPB & Liver surgery team provides guidance and expert care at every stage of your medical journey — helping you to understand your diagnosis, make informed decisions about what treatment would best suit your specific needs and support you throughout your recovery."
  },
  {
    title: "Complete support",
    content: "Many of our patients benefit from our custom education classes. Led by advanced care practitioners, these classes help you gain a thorough understanding of your disease, your particular procedure and also what occurs during recovery."
  }
];

const ConditionsData = {
    image:"../department-images/hpb-surgery-liver-transplantation/the-most-common-conditions-we-treat-include.png",
    title:"The most common conditions we treat include",
    list:[
        "Benign (non-cancerous) tissue growth in the liver, pancreas, bile duct or gall bladder",
        "Cancers of the liver, pancreas, bile duct or gallbladder",
        "Neuroendocrine tumours (when certain cells develop into tumours)",
        "Acute and chronic pancreatitis (inflammation of the pancreas)",
        "Infections or abscesses (pockets of fluid or pus)",
        "Portal hypertension (abnormally high blood pressure in the large vein that brings blood from the intestine to the liver)",
        "Complete HPB Surgical Care"
    ],
    bottomText:"Our team is led by the best liver transplant specialist in Chennai, who is also accredited as a leading light in the global medical community. Being led by such an expert, Rela Hospital is widely regarded as the best hospital for organ transplant procedures. Apart from this, we also we have also made liver surgery in India far more accessible, with our affordable costs of surgery."
}

// No treatment below has its own page in this project, so none is linked.
const treatmentData = [
    {
        title: "Invasive PEDIATRIC PROCEDURES",
        list: [
            { title: "ASD/VSD/PDA/Collateral device closures" },
            { title: "Coil closure of PDA/MAPCAs" },
            { title: "Balloon pulmonary/ aortic valvuloplasty" },
            { title: "LPA/PDA/Coarctation of aorta stenting" },
            { title: "Balloon dilatation of coarctation of aorta and branch PA" },
        ]
    },
];

const SpecialitiesData = {
    title:"Specialities",
    text:"",
    buttonLink:"",
    lists:[
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Robotic Surgery",
            link:"/department/robotic-surgery"
        }
    ]
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the infrastructure and technology used by our HPB Surgery & Liver Transplantation department.",
    link: `${DEPT_URL}/infrastructure-and-technology`,
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Accordion
      reverse={true}
      type="image_with_accordion"
      bg={`gray_bg`}
      image={reasonsImage}
      title="Some of the reasons to opt for Rela Hospital HPB & Liver surgeons:"
      AccordionData={reasonsData}/>
      <ImageSpaceContent ImageSpaceContentData={ConditionsData}/>
      <Treatment id="treatments" 
      treatmentType=""
      bg="gray_bg"
      title="Treatments & Procedures"
      text="Invasive PEDIATRIC PROCEDURES"
      treatmentData={treatmentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={SpecialitiesData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={InfraData}/>
    </>
  );
}
