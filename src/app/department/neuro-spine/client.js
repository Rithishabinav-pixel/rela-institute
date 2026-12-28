'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";


 const heroSectionData = {
        title:"Department Of Neuro Spine",
        content:"Spine service at Institute of Orthopaedics is fully equipped with high end technology to improve safety and accuracy in complex spine surgeries",
        image:"../department-images/neuro-spine/department-of-neuro-spine.png",
        expertLink:"/department/neuro-spine/team"
    }

    const ImageContentData = {
        image:"../department-images/neuro-spine/department-overview.png",
        title:"Department Overview",
        text:"Spine service at Institute of Orthopaedics is fully equipped with high end technology to improve safety and accuracy in complex spine surgeries. It is driven by a full time fellowship trained spine surgeon &amp; his team with more than 10 year experience in dealing with complex spinal deformity correction, mini invasive fusion and deformity surgeries for accelerated recovery, microscopic disc surgeries, motion preserving disc replacement surgeries and complex fracture reconstructions."
    }

const treatmentData = [
    {
        title: "Treatments and Procedures",
        list: [
            { title: "Spinal Intra Dural Tumors", link: "" },
            { title: "Spinal Intra Medullary Tumors", link: "" },
            { title: "Spine Bony Tumours", link: "" },
            { title: "Peadiatric Congenital Spinal Disorders", link: "" },
            { title: "Cauda Equina Syndrome", link: "" },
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
      text="Our Neuro Spine team provides specialised surgical care for complex spinal conditions, including spinal tumours, congenital spinal disorders and neurological emergencies, with a focus on precision and patient safety."
      treatmentData={treatmentData}/>
    </>
  );
}
