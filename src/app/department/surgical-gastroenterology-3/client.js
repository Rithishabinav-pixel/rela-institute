'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
        title:"Department Of Surgical Gastroenterology",
        content:"Surgical gastroenterology deals with the management of diseases and issues related to the gastrointestinal tract that require surgical intervention.",
        image:"../department-images/surgical-gastroenterology-3/department-of-surgical-gastroenterology.png",
        expertLink:"/department/surgical-gastroenterology-3/team"
    }

    const ImageContentData = {
        image:"../department-images/surgical-gastroenterology-3/department-overview.png",
        title:"Department Overview",
        text:"Surgical gastroenterology deals with the management of diseases and issues related to the gastrointestinal tract that require surgical intervention. It includes the oesophagus, stomach, pancreas, liver, gall bladder and biliary tract, small and large intestine, rectum and anus."
    }

const treatmentData = [
    {
        title: "Gastrointestinal conditions that are treated with surgery at Rela –",
        list: [
            { name: "Appendicitis", link: "" },
            { name: "Colon cancer and other gastrointestinal cancers", link: "" },
            { name: "Diverticular disease", link: "" },
            { name: "Gallbladder disease", link: "" },
            { name: "Gastroesophageal reflux disease (GERD) and Hiatal hernias", link: "" },
            { name: "Hernia", link: "" },
            { name: "Inflammatory Bowel Disease", link: "" },
            { name: "Rectal prolapse", link: "" },
            { name: "Weight loss, e.g. Gastric bypass", link: "" },
        ]
    },
    {
        title: "Surgical Gastroenterology Services",
        list: [
            { name: "Photo Coagulation Therapy", link: "" },
            { name: "Laser Coagulation Therapy", link: "" },
            { name: "Drainage of pancreatic pseudocyst H.S.V. & G.J", link: "" },
            { name: "Surgery for Oesophageal Stricture", link: "" },
            { name: "Surgery for Hydatid disease", link: "" },
            { name: "Surgery for Achalasia Cardia", link: "" },
            { name: "Surgery for various liver cysts", link: "" },
            { name: "Surgery for Hiatus Hernia", link: "" },
            { name: "Total gastrectomy with Roux-En-Y Loop", link: "" },
            { name: "Radical resections for cancer of the Bowel", link: "" },
            { name: "Pouch surgery for inflammatory bowel disease", link: "" },
            { name: "Management of intestinal fistulae", link: "" },
        ]
    },
    {
        title: "Types of Surgical Gastroenterology",
        list: [
            { name: "Open surgery – The surgeon makes a large cut opening up the body to conduct the surgery.", link: "" },
            { name: "Minimally Invasive Surgery – In laparoscopic surgery, the surgeon makes a few minor cuts to the body and uses a camera to see inside the body. The surgeon inserts the camera through one cut and small tools through the other cuts to conduct the surgery.", link: "" },
        ]
    },
    {
        title: "Risks and Side Effects of Surgical Gastroenterology",
        list: [
            { name: "Infection", link: "" },
            { name: "Pain", link: "" },
            { name: "Bleeding and blood clots", link: "" },
            { name: "Damage to another body part", link: "" },
            { name: "Reaction to anaesthesia", link: "" },
        ]
    },
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg="gray_bg"
      title="Treatments and Procedures"
      text="Surgical gastroenterology deals with the management of diseases and issues related to the gastrointestinal tract that require surgical intervention."
      treatmentData={treatmentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
    </>
  );
}
