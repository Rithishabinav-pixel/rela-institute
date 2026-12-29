'use client';

import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import ContentWithSubCards from "@/app/components/DepartmentComponents/ContentWithSubCards/ContentWithSubCards";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";

const heroSectionData = {
    title:"Department of Surgical Oncology",
    content:"Surgical Oncology in Chennai | Advanced Cancer Surgery at Rela Hospital",
    image:"../department-images/surgical-oncology/department-of-surgical-oncology.png",
    expertLink:"/department/surgical-oncology/team"
}

const ImageContentData = {
    image:"../department-images/surgical-oncology/department-overview.png",
    title:"Department Overview",
    text:"Rela Hospital offers advanced Surgical Oncology services in Chennai, delivering comprehensive cancer surgery supported by a robust multidisciplinary care model. Our expert surgical oncologists combine clinical excellence, cutting-edge technology, and compassionate care to ensure safe, evidence-based cancer treatment with a strong focus on outcomes, faster recovery, and long-term quality of life."
}

const MultidisciplinaryCareData = {
    image:"../department-images/surgical-oncology/multidisciplinary-cancer-care.png",
    title:"Multidisciplinary Cancer Care",
    text:"Every patient benefits from a collaborative treatment approach, where surgical oncologists work closely with:",
    list:[
        "Medical and radiation oncologists",
        "Interventional radiologists",
        "Pathologists and genetic specialists",
        "Rehabilitation and supportive care teams"
    ],
    bottomText:"This integrated model enables personalised surgical planning, selecting the most appropriate technique—robotic surgery, minimally invasive procedures, or advanced endoscopic approaches—based on cancer type, stage, and patient needs."
}

// The live page has no cards for this section, so no department cards are shown.
const AdvancedTechniquesData = {
    title:"Advanced Surgical Oncology Techniques",
    text:"Rela Hospital is a leader in precision-driven cancer surgery, offering:",
    list:[
        "Robotic-assisted cancer surgeries",
        "Minimally invasive and endoscopic cancer surgeries, including scarless breast and thyroid procedures",
        "Cytoreductive Surgery (CRS) with HIPEC for peritoneal surface malignancies",
        "Video-Assisted Thoracoscopic Surgery (VATS) for thoracic cancers"
    ],
    image:"../department-images/surgical-oncology/advanced-surgical-oncology-techniques.png",
      departments: [
    {
      icon: "robotic-surgery.svg",
      name: "Robotic Surgery",
      link: "/department/robotic-surgery"
    },
    {
      icon: "cancer-centre.svg",
      name: "Cancer surgeries",
      link: "/department/institute-of-cancer-centre"
    }
  ],
}

const SpecialisedSurgeriesData = {
    bgImage:"../department-images/surgical-oncology/specialised-cancer-surgeries.png",
    title:"Specialised Cancer Surgeries",
    text:"Our Surgical Oncology team manages complex and high-risk cancers, including:",
    list:[
        "Breast cancer surgery: Breast Conserving Surgery, oncoplastic reconstruction, mastectomy",
        "Head & neck cancer surgery with complex resections and reconstructions",
        "Gastrointestinal cancer surgery: colorectal and gastric cancers",
        "Gynaecologic cancer surgery: ovarian, cervical, and endometrial cancers",
        "Urologic cancer surgery: kidney and prostate cancers",
        "Sarcoma and musculoskeletal tumour resections",
        "Endocrine cancer surgery: thyroid and parathyroid tumours"
    ]
}


const BeyondSurgeryData = {
    image:"../department-images/surgical-oncology/beyond-surgery.png",
    title:"Beyond surgery",
    text:"Patients receive comprehensive supportive oncology care, including:",
list:[
    "Onco-nutrition and metabolic support",
    "Physiotherapy and cancer rehabilitation",
    "Specialised oncology nursing and stoma care education",
    "Pain management and palliative care services",
    "Structured post-operative follow-up through dedicated helplines",
    "Trusted Destination for International Cancer Patients",
],
bottomText:"Rela Hospital is a preferred choice for international cancer patients, offering seamless coordination from initial consultation through surgery, recovery, and long-term follow-up."
}


export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={MultidisciplinaryCareData}/>
      <ContentWithSubCards reverse={true} ContentWithSubCardsData={AdvancedTechniquesData}/>
      <ContentWithBg ContentWithBgData={SpecialisedSurgeriesData}/>
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={BeyondSurgeryData}/>

      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
    </>
  );
}
