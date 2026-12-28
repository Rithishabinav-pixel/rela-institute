'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const heroSectionData = {
    title:"Department Of Neuroendocrine Tumour",
    content:"Neuroendocrine Tumours are cancers that begin in specialised cells called Neuroendocrine cells. Neuroendocrine cells have traits similar to those of nerve cells and hormone-producing cells.",
    image:"../department-images/neuroendocrine-tumour/department-of-neuroendocrine-tumour.png",
    expertLink:"/doctors"
}

const ImageContentData = {
  image: "../department-images/neuroendocrine-tumour/department-overview.png",
  title: "Department Overview",
  text: "Neuroendocrine Tumours are cancers that begin in specialised cells called Neuroendocrine cells. Neuroendocrine cells have traits similar to those of nerve cells and hormone-producing cells. A Neuroendocrine tumour can start in almost any organ throughout the body. However, it most commonly occurs in the gastrointestinal or GI tract, the lungs, pancreas, appendix, small intestine, and rectum.<br/><br/>Diagnosis and treatment of Neuroendocrine Tumours depend on the type of tumour, its location, whether it produces excess hormones, how aggressive it is, and whether it has spread to other body parts. The centre of excellence will have experts from oncology, pathology, radiology, nuclear medicine, endocrinology, surgery, gastroenterology, and nursing to enhance patient care.<br/><br/>On September 19th, 2022, Rela Hospital, a Multi-Speciality Quaternary Care Hospital at Chrompet, Chennai, launched the “Centre of Excellence for Neuroendocrine Tumours” to provide the highest standard of care and expertise to patients with neuroendocrine tumours in India. The centre was inaugurated by Noble Laureate Prof Ada E.Yonath, who won the Nobel Prize in Chemistry in 2009 for her pioneering discoveries on the structure and function of ribosomes.<br/><br/>Dr. Ilankumaran Kaliamoorthy, CEO of Rela Hospital, said, “We are delighted and honoured to have launched this centre by Prof. Ada. We at Rela Hospital are developing this new speciality or centre of excellence to address this rare tumour.”<br/><br/>Dr. C.S Mani, Senior Consultant- Surgical Oncology, Rela Hospital, said, “Neuroendocrine is a special group of cells scattered all over the body from head to foot. Recently, there has been an increase in the recognition of tumours. A few renowned celebrities like Steve Jobs, Irfan Khan, and Aretha Franklin were affected by this tumour. It is also increasing in incidence worldwide compared to last 10 to 15 years”.<br/><br/>Prof. Ada. E Yonath mentioned, “I am delighted to be here to launch this Neuroendocrine Tumour Centre at Rela Hospital. With the expertise and knowledge of the team of oncologists here, I am confident that patients with this life-threatening cancer will get the best treatment”.",
};

const treatmentData = [
    {
        list: [
            { title: "Somatostatin analogues – are a type of treatment that may prevent your body from producing too many hormones. When cancer cells have spread to other parts of the body, this may slow their growth." },
            { title: "Targeted therapy – is a type of cancer treatment in which drugs that target specific genes or proteins are used to kill cancer cells." },
            { title: "Chemotherapy – is a treatment that uses a variety of drugs to kill cancer cells." }
        ]
    }
];

const DiseasesData = {
    image:"../department-images/neuroendocrine-tumour/diseases-and-conditions-(2).png",
    bgImage:"../department-images/neuroendocrine-tumour/diseases-and-conditions.png",
    title:"Diseases and Conditions",
    text:"Healthcare providers will diagnose NETs based on the type of NET they believe you have. Endoscopic ultrasonography, for example, could be used to diagnose neuroendocrine pancreatitis. The following are the most commonly used tests:",
    list:[
        "Biopsy – Biopsies are performed by providers in order to obtain cells, fluids, tissues, or overgrowth for a microscope examination.",
        "Core needle biopsy – A fine needle and syringe are used by healthcare providers to extract fluid and tissue from lumps that show up abnormal.",
        "Urinalysis – Urine is screened for signs of health conditions by providers.",
        "Biochemical tests – determine the concentration or activity of a specific enzyme or protein in blood, urine, or tissue samples.",
        "CT scan – A CT scan creates three-dimensional visuals of your soft tissues and bones by using a series of X-rays and a computer.",
        "Magnetic resonance imaging (MRI) – is a painless test that employs a large magnet, radio waves, and a computer to produce extremely clear images of organs and structures within your body.",
        "Positron emission testing (PET) scan – A radioactive tracer is injected into your body to help detect signs of cancer."
    ]
}

const faqData = [
  {
    title: "What are the common symptoms of Neuroendocrine tumours?",
    content: (
      <p>
        There are primarily two types of neuroendocrine symptoms:<br/>
        Hormonal conditions – These include severe diarrhoea, severe gastric ulcers, and uncontrolled blood sugar levels that do not respond well to treatment. The hormones produced can differ depending on where the tumour is located in the body.<br/>
        Mechanical – These are problems that affect the purpose of one part of the body, such as a bowel obstruction or pain in a specific location. These symptoms occur as a result of the tumour physically pressing on another structure.
      </p>
    )
  },
  {
    title: "Are Neuroendocrine tumours cancerous in general?",
    content: (
      <p>
        Pathologists used to classify neuroendocrine tumours as “benign” or “malignant” based on the presence of the tumour cells under a microscope in some older classification systems. Unfortunately, these terms did not always truly depict whether or not the tumour would metastasize and become aggressive.<br/>
        All neuroendocrine tumours are now considered cancerous. In terms of how aggressive they are, there are only shades of grey. Some spread extremely quickly. Others, however, do not. But we all think of them as cancer.
      </p>
    )
  },
  {
    title: "Why are Neuroendocrine tumours tough to treat?",
    content: (
      <p>
        Many patients with neuroendocrine tumours experience progressively worsening hormonal symptoms. As a result, they may have symptoms for five to seven years before being diagnosed with a neuroendocrine tumour.<br/>
        Because they have been undetected or misdiagnosed for so long, some patients may find it difficult to rebuild trust with their medical team. By the time they receive an accurate diagnosis, they have frequently moved from doctor to doctor seeking assistance, repeatedly hearing, “I don’t do this very often, so it’s not my strength,” or “What you have is rare and very strange.”
      </p>
    )
  }
];

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Treatment id="treatments" 
      treatmentType=""
      bg="gray_bg"
      title="Treatment"
      text="The most common treatment for NET is surgery. Other treatments may be considered if your tumours are massive or have spread."
      treatmentData={treatmentData}/>
      <FullImageRightContent  FullImageRightContentData={DiseasesData}/>
      <Accordion positionStyle={`single`} bg="gray_bg" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
