'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
        title:"Pancreatic Transplantation",
        content:"Pancreas transplantation for treatment of diabetes has evolved significantly since its inception in 1960’s. Most pancreas transplant recipients find the transition for transplantation easier than continued insulin therapy.",
        image:"../department-images/pancreatic-transplantation/pancreatic-transplantation.png",
        expertLink:"/department/pancreatic-transplantation/team"
    }

    const ImageContentData = {
        image:"../department-images/pancreatic-transplantation/department-overview.png",
        title:"Department Overview",
        text:"<b>Overview of Pancreatic Transplantation</b><br/><br/>Pancreas transplantation for treatment of diabetes has evolved significantly since its inception in 1960&rsquo;s. Most pancreas transplant recipients find the transition for transplantation easier than continued insulin therapy.There is enough compelling evidence that pancreas transplant is not only acutely life-enhancing, but also life-saving. Although other complementary therapies are currently actively being investigated for the treatment of diabetes such as implantable insulin pumps, gene therapy and artificial pancreas, there is currently none proven to be more beneficial than a pancreas transplant. It goes without saying that pancreas transplant offers the &lsquo;best medical therapy&rsquo; for type 1 diabetes and selected type 2 diabetes patients."
    }

const treatmentData = [
    {
        title: "Treatments and Procedures",
        list: [
            { title: "Pancreas Transplant", link: "" },
            { title: "Kidney Transplant", link: "" },
            { title: "Combined Pancreas & Kidney Transplant", link: "" },
            { title: "Vascular Access – Fistula Formation For Dialysis", link: "" },
        ]
    },
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Treatment id="treatments" 
      treatmentType=""
      title="Treatments and Procedures"
      text="Explore specialised surgical procedures for pancreatic and kidney conditions, including organ transplantation and vascular access solutions for dialysis."
      treatmentData={treatmentData}/>
    </>
  );
}
