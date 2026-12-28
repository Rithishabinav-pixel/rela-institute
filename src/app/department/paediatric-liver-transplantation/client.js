'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";

const heroSectionData = {
    title:"Department of Paediatric Liver Transplantation",
    content:"Paediatric liver transplant programme at Rela Hospital, is one of the world's largest children liver transplant programs. With more than 100 Paediatric liver transplants per year in 2022, it has evolved as the largest Paediatric liver transplant programme.",
    image:"../department-images/paediatric-liver-transplantation/department-of-paediatric-liver-transplantation.png",
    expertLink:"/doctors"
}

const ImageContentData = {
    image:"../department-images/paediatric-liver-transplantation/department-overview.png",
    title:"Department Overview",
    text:"Paediatric liver transplant programme at Rela Hospital, is one of the world’s largest children liver transplant programs. With more than 100 Paediatric liver transplants per year in 2022, it has evolved as the largest Paediatric liver transplant programme."
}

const WhyChooseData = {
    image:"../department-images/paediatric-liver-transplantation/why-choose-rela-hospital-for-paediatric-liver-transplantation.png",
    title:"Why choose Rela Hospital For Paediatric liver transplantation",
    text:"Children are not little adults; their anatomy, Physiology and requirements vary significantly. With this in mind, the visionary founder and chairman, Prof Mohamed Rela, set up an exclusive multidisciplinary team of Paediatric hepatologists, a paediatric intensivists and anaesthetists who can deal with children’s liver problems. Prof Mohamed Rela is well known for his expertise in Paediatric liver transplantation, with over 1000 Paediatric transplants performed by him. He has devised new surgical techniques to overcome the practical problems that happen during Paediatric liver transplantation. Due to this, liver transplantation is possible even in very small infants ( # Sivansh from Nepal)."
}

const ProgrammeData = {
    bgImage:"../department-images/paediatric-liver-transplantation/paediatric-liver-transplant-programme-@-rela-hospital-1.png",
    image:"../department-images/paediatric-liver-transplantation/paediatric-liver-transplant-programme-@-rela-hospital.png",
    title:"Paediatric liver transplant programme @ Rela Hospital",
    text:"We offer liver transplants for various types of liver disease. Some liver diseases are associated with liver cirrhosis, while some of the disorders, particularly metabolic , Where the liver can look normal. Apart from liver transplantation, the team provides hepatobiliary surgery for children."
}

const transplantData = [
  {
    title: "Conditions that require hepatobiliary surgery in children",
    list: [
      "Biliary atresia ( Kasai portoenterostomy )",
      "Gall stones (cholecystectomy)",
      "Choledochal cyst ( Hepaticojejunostomy)",
      "Chronic pancreatitis ( pancreaticojejunostomy )",
      "acute pancreatitis with pancreatic divisum ( hepaticojejunostomy)",
      "Liver tumours limited to lobes( liver resection)"
    ]
  },
  {
    title: "Conditions that require liver transplant",
    list: [
      "Acute Liver Failure",
      "Cirrhosis And End Stage Liver Disease",
      "Metabolic Liver Diseases",
      "genetic disorders affecting the liver: congenital hepatic fibrosis",
      "Liver Tumours- Involving whole liver",
      "Vascular Problems Of Liver Such As Butchari Syndrome"
    ]
  },
  {
    title: "Types of liver transplant offered",
    list: [
      "Live donor liver transplantation",
      "Deceased donor liver transplantation",
      "split liver transplantation",
      "mono segment liver transplantation",
      "auxiliary liver transplantation",
      "combined kidney liver transplantation"
    ]
  },
  {
    title: "Paediatric liver transplant process",
    list: [
      "Meet the children liver specialist",
      "Meet the transplant Co-odinators",
      "Meet Prof Mohamed Rela"
    ]
  }
];

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
       <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={WhyChooseData}/>
      <FullImageContent FullImageContentData={ProgrammeData}/>
      <Accordion
      bg="gray_bg"
      title="Paediatric Hepatobiliary Surgery & Liver Transplantation"
      text="Rela Hospital provides comprehensive paediatric hepatobiliary surgical care and advanced liver transplantation for children with complex liver, biliary and pancreatic conditions. Our multidisciplinary team offers specialised surgical procedures, multiple liver transplant options and dedicated guidance throughout the transplant journey."
      AccordionData={transplantData}/>
    </>
  );
}
