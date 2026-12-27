'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

const heroSectionData = {
    title:"Department of Medical Oncology",
    content:"At Rela Hospital, our Medical Oncology Department in Chennai offers comprehensive cancer care using the latest evidence-based treatments and precision medicine approaches.",
    image:"../department-images/medical-oncology/department-of-medical-oncology.png",
    expertLink:"/department/medical-oncology/team"
}

const ImageContentData = {
    image:"../department-images/medical-oncology/department-overview.png",
    title:"Department Overview",
    text:"At Rela Hospital, our Medical Oncology Department in Chennai offers comprehensive cancer care using the latest evidence-based treatments and precision medicine approaches. We focus on delivering safe, effective, and personalised cancer treatment, tailored to the unique biology of each patient’s tumour.<br/><br/>Our team of experienced medical oncologists specialises in advanced chemotherapy protocols, targeted cancer therapies, immunotherapy, and hormonal treatments. We treat early-stage, advanced, recurrent, and metastatic cancers with a patient-centred approach aimed at achieving the best possible outcomes while minimising side effects."
}

// Items follow the live page order.
const cancerCareImage = "../department-images/medical-oncology/medical-oncology-&-personalised-cancer-care.png";

const cancerCareData = [
  {
    title: "Personalised & Precision Oncology Care",
    content: "We provide precision oncology through close collaboration with molecular pathologists, enabling detailed genomic testing, mutation profiling, and biomarker analysis. This allows us to design personalised treatment plans based on tumour genetics and immune signatures, helping identify targeted drugs and immunotherapies with improved efficacy and reduced toxicity."
  },
  {
    title: "Advanced Cancer Treatments & Day-Care Chemotherapy",
    content: (
      <>
        <p>Rela Hospital houses a dedicated Day-Care Chemotherapy Unit, equipped with modern infusion chairs, advanced monitoring systems, and specialised oncology nursing care to ensure patient comfort and safety.</p>
        <br/>
        <p>We also offer advanced cancer treatments such as monoclonal antibody therapy, CAR-T cell therapy, and precision immunotherapy for select cancer types, following global treatment protocols and standards of care.</p>
      </>
    )
  },
  {
    title: "Holistic & Supportive Cancer Care",
    content: "Beyond treatment, our oncology team prioritises patient education, emotional support, supportive care, and long-term follow-up, ensuring compassionate and continuous care throughout every stage of the cancer journey."
  },
  {
    title: "Medical Oncology Services & Treatments",
    list: [
      "Chemotherapy (Day-Care and Inpatient)",
      "Targeted therapy for precision cancer treatment",
      "Immunotherapy for advanced, recurrent, and metastatic cancers",
      "Hormone therapy for breast and prostate cancers",
      "Precision oncology using molecular and genetic profiling",
      "Supportive and palliative cancer care to manage side effects"
    ]
  }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Accordion
      type="image_with_accordion"
      reverse={true}
      bg={`gray_bg`}
      image={cancerCareImage}
      title="Medical Oncology & Personalised Cancer Care"
      text="Rela Hospital provides comprehensive medical oncology services, combining precision-based cancer treatment, advanced therapies, day-care chemotherapy and holistic supportive care. Our multidisciplinary team focuses on personalised treatment plans, patient comfort, improved outcomes and continuous support throughout every stage of the cancer journey."
      AccordionData={cancerCareData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
    </>
  );
}
