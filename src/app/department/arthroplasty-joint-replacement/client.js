'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
        title:"Department of Arthroplasty (Joint Replacement)",
        content:"All contemporary surgical methods in total joint replacement with the most advanced techniques like computer navigation will be offered on an outpatient/ short stay basis using accelerated rehabilitation and pain management protocols.",
        image:"../department-images/arthroplasty-joint-replacement/department-of-arthroplasty.png",
        expertLink:"/department/arthroplasty-joint-replacement/team"
    }

    const ImageContentData = {
        image:"../department-images/arthroplasty-joint-replacement/department-overview.png",
        title:"Department Overview",
        text:"All contemporary surgical methods in total joint replacement with the most advanced techniques like computer navigation will be offered on an outpatient/ short stay basis using accelerated rehabilitation and pain management protocols. The unit has tremendous experience and expertise in the field of revision joint replacement surgery to help patients regain mobility after a failed joint replacement. It is also one of the few units in India offering muscle sparing direct anterior hip replacement surgeries to patients helping patients to return home and recover faster."
    }

const treatmentData = [
    {
        title: "Treatments and Procedures",
        list: [
            { title: "Computer assisted and robotic joint replacement surgery", link: "" },
            { title: "Minimal access total joint replacement", link: "" },
            { title: "Out - patient hip replacement (Direct anterior hip replacement)", link: "" },
            { title: "Out - patient knee replacement (Uni-condylar replacement)", link: "" },
            { title: "Patient specific (customized) knee replacement", link: "" },
            { title: "Shoulder, Elbow and Ankle replacement surgery", link: "" },
            { title: "Joint replacement surgery", link: "" },
            { title: "Joint preserving surgeries (Osteotomies)", link: "" },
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
      text="Our joint replacement procedures combine surgical precision with personalised care to improve joint function, ease discomfort and support a smoother recovery."
      treatmentData={treatmentData}/>
    </>
  );
}
