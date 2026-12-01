'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";



 const heroSectionData = {
        title:"Paediatric Gastroenterology, Hepatology and Transplantation",
        content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
        image:"liver-transplant-hero.png",
        expertLink:"/department/institute-of-advanced-paediatrics/team"
    }

      const ImageContentData = {
        image:"pediatric-overview.png",
        title:"Paediatric Gastroenterology",
        text:"This speciality deals with problems of the stomach and intestines of children. It is not uncommon for newborn babies and children to have tummy pain. Most of the time, it subsides by itself and is harmless. But sometimes, it can be due to serious conditions such as gallstones, intussusception, appendicitis etc. Children’s gastrointestinal problems include diarrhoea, vomiting, Constipation, etc. Paediatric gastro specialists  at Rela Hospital are specially trained To look after children’s gastrointestinal problems. "
    }


     const ImageSpaceContentData = {
        image:"pu-sos.png",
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
        link:"/"
    }



export default function Client() {
  return (
   <>
   
    <HeroSection heroSectionData={heroSectionData}/>
       <ImageContent ImageContentData={ImageContentData}/>
   
   </>
  );
}
