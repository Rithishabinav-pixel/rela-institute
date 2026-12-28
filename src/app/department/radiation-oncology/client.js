'use client';

import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
        title:"Department of Radiation Oncology",
        content:"The Department of Radiation Oncology at Rela multispeciality hospital uses next-generation technology, the latest protocols, and the renowned expertise of highly qualified doctors to create some of the most progressive and advanced radiation therapy services.",
        image:"../department-images/radiation-oncology/department-of-radiation-oncology.png",
        expertLink:"/department/radiation-oncology/team"
    }

    const ImageContentData = {
        image:"../department-images/radiation-oncology/department-overview.png",
        title:"Department Overview",
        text:"The Department of Radiation Oncology at Rela multispeciality hospital uses next-generation technology, the latest protocols, and the renowned expertise of highly qualified doctors to create some of the most progressive and advanced radiation therapy services, making us one of the best Radiation Oncology Hospitals in Chennai. Our Radiation Oncology team uses the most advanced technology and innovative therapies to effectively treat patients. We are committed to advancing the science and practice of radiation oncology and developing novel treatment approaches so that patients have the best opportunity for positive outcomes with fewer side effects."
    }

const ContentWithBgData = {
    bgImage:"../department-images/radiation-oncology/why-rela.png",
    title:"Why Rela",
    text:"Patients will undergo screening for common cancer through clinical examination.<br/><br/>Patients and their families will be given palliative care through counseling regarding all the concerns related to cancer therapy, prognosis, health, and fertility issues related to cancer and its treatment. This way they can live and adjust to life with cancer.<br/><br/>Patients have access to NABL accredited pathology lab.<br/><br/>In required situations, patients will be prescribed morphine and other medication for advanced cancer pain relief.<br/><br/>Additional care will be provided to manage symptoms related to advanced, incurable cancers with supportive and systematic management."
}

const ImageSpaceContentData = {
    image:"../department-images/radiation-oncology/achievements.png",
    title:"Achievements",
    text:"At Rela&rsquo;s, our list of achievements has just begun making its mark in the field. We have a long way to go in treating maximum number of patients with compassion and care. We are touted to become one of the best centers that provide complete radiation oncology in Chennai",
    bottomText:"For appointments, call our patient care co-ordinator at +91 7305917111"
}

const treatmentData = [
    {
        title: "Radiation therapy services cover all radiation therapy procedures. These services are:",
        list: [
            { name: "X-knife based Stereotactic Radiosurgery (SRS)", link: "" },
            { name: "X-knife based Streotactic Body Radiotherapy (SBRT)", link: "" },
            { name: "4-dimensional gated Radiotherapy (4D-RT)", link: "" },
            { name: "Volumetric Modulated Arc Therapy (VMAT)", link: "" },
            { name: "Image Guided Radiotherapy (IGRT)", link: "" },
            { name: "Intensity modulated Radiotherapy (IMRT)", link: "" },
            { name: "Palliative radiotherapy", link: "" },
            { name: "Accelerated Partial Breast Irradiation (APBI)", link: "" },
            { name: "Breast Brachytherapy", link: "" },
            { name: "Gynaecological cancer Brachytherapy", link: "" },
            { name: "Head and Neck Brachytherapy", link: "" },
            { name: "Sarcoma Brachytherapy", link: "" },
        ]
    },
    {
        title: "Screening, Counselling and Palliative care services",
        list: [
            { name: "Screening for common cancers by clinical examination.", link: "" },
            { name: "Counselling regarding cancer therapy, outcomes, prognosis, health and fertility issues related to cancers and its treatment.", link: "" },
            { name: "Administering morphine and other medications for advanced cancer pain relief", link: "" },
            { name: "Manage symptoms related to advanced, incurable cancers with supportive and symptomatic management.", link: "" },
        ]
    },
    {
        title: "Common conditions one can diagnose",
        list: [
            { name: "Cancerous lesions", link: "" },
            { name: "Recurrent cancer lesions", link: "" },
            { name: "Health conditions caused due to cancer", link: "" },
            { name: "Side-effects of cancer therapy", link: "" },
        ]
    },
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ContentWithBg ContentWithBgData={ContentWithBgData}/>
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={ImageSpaceContentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg="gray_bg"
      title="Treatments and Procedures"
      text="The Department of Radiation Oncology at Rela Institute provides a range of treatments and procedures that cover all aspects of radiation oncology treatment process. We ensure that people from all ages are helped through all stages of cancer, making us one of the best Cancer Hospital in Chennai. Presently Radiation services will be offered by our team of doctors at a hospital associated with us until we setup a state-of-the-art Radiation Oncology facility at our centre. Our goal is to become a one of the best Radiation Oncology treatment centres."
      treatmentData={treatmentData}/>
    </>
  );
}
