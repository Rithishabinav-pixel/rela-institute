'use client';

import Awards from "@/app/components/DepartmentComponents/Awards/Awards";
import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const heroSectionData = {
  title: "Paediatric Haematology, Oncology & Bone<br/><span> Marrow Transplantation</span>",
  content: "We provide specialised care for children with blood disorders and cancers, including advanced treatment options and bone marrow transplantation.",
  image: "../department-images/institute-of-advanced-paediatrics----paediatric-haematology-oncology-bone-marrow-transplantation/paediatric-haematology,-oncology-&-bone-marrow-transplantation.png",
  expertLink:"/doctors",
};

const ImageContentData = {
  image: "../department-images/institute-of-advanced-paediatrics----paediatric-haematology-oncology-bone-marrow-transplantation/about-the-department.png",
  title: "About the Department",
  text: "We are a team of Paediatric Haematology and Oncology specialists, providing holistic care for children, adolescents, and young adults with all types of cancers, blood disorders, and congenital immune problems. Our mission is to treat and cure these children by understanding their special needs and providing them with comprehensive, compassionate care from diagnosis through recovery. Our specialists are trained to connect with children and adolescents to ensure effective examinations, diagnosis, and treatments.<br/><br/>This state-of-the-art facility is managed by a dedicated team of paediatric haemato-oncologists, bone marrow transplant specialists, paediatric intensivists, infectious disease specialists, pathologists, counsellors, and dedicated nurses specialized in this field. We are ably supported by:",
  list: [
    "24 x 7 PICU care – 12 bedded Paediatric Intensive Care Unit managed by a team of internationally trained Paediatric Intensivists",
    "Comprehensive lab services – including Haematology, Histopathology, Immunology, and advanced molecular diagnostics like flow cytometry",
    "Round-the-clock Blood Bank with facilities for apheresis",
    "Radiology department, including state-of-the-art PET-CT scan",
  ],
};


  const ContentWithBgData = {
        bgImage:"../department-images/institute-of-advanced-paediatrics----paediatric-haematology-oncology-bone-marrow-transplantation/services-offered.png",
        title:"Services Offered",
        text:"We provide comprehensive evaluation, diagnosis, and management of blood disorders, childhood cancers, and immune deficiency diseases in children. Our services include cancer staging, multidisciplinary Tumour Board discussions for newly diagnosed patients, and chemotherapy administered according to internationally recognised standard protocols.<br/><br/>We also offer specialised Bone Marrow Transplantation (BMT) services for children with blood disorders, cancers, and immune deficiencies, covering the following transplant procedures:",
        list: [
  "Allogeneic Bone Marrow Transplantation",
  "Matched Related Donor Transplantation",
  "Matched Unrelated Donor Transplantation",
  "Cord Blood Transplantation",
  "Haploidentical (Half-Matched) Transplantation, including T-cell-depleted methods (TCR αβ/CD45 RA depletion).",
  "Autologous Bone Marrow Transplantation",
],
  }

    const treatmentData = [
    {
    title:"Haematology",
    list:[
       "Anaemia – nutritional like iron deficiency, vitamin B12 and folate deficiency",
       "Haemolytic anaemias like thalassemia, sickle cell anaemia",
       "Thrombocytopenia – ITP, platelet function disorders",
       "Aplastic anaemia – inherited, acquired",
       "Bleeding disorders including von Willebrand disease",
       "Clotting disorders like haemophilia",
       "Langerhans cell histiocytosis",
       "Hemophagocytic lymphohistiocytosis",
"Other blood disorders"
    ]
    },
     {
    title:"Oncology",
    list:[
  "Leukemias like Acute lymphoblastic leukaemia, Acute myeloid leukaemia, etc.",
  "Lymphomas – Hodgkin’s and Non-Hodgkin’s lymphoma",
  "Bone tumours – Ewing’s sarcoma, Osteosarcoma",
  "Hepatoblastoma",
  "Nephroblastoma (Wilm’s tumour)",
  "Neuroblastoma",
  "Rhabdomyosarcoma and other soft tissue sarcomas",
  "Germ cell tumours",
  "Brain tumours",
]
    },
     {
    title:"Immunology",
    text:"Evaluation of children with recurrent infections, immunological testing, and management of immune deficiencies, including Severe Combined Immune Deficiency (SCID), agammaglobulinemia, etc."
    },
     {
    title:"Bone marrow transplantation is offered for the following disorders:",
    html:`
    <strong>Haemoglobinopathies:</strong>
<ul class="common_list">
  <li>Thalassemia Major</li>
  <li>Sickle cell anaemia</li>
</ul>

<strong>Primary Immune deficiencies like SCID, Wiskott-Aldrich syndrome</strong>

<strong>Acute Leukemias:</strong>
<ul class="common_list">
  <li>Relapsed ALL</li>
  <li>High Risk AML</li>
</ul>

<strong>Lymphomas:</strong>
<ul class="common_list">
  <li>Relapsed Hodgkin Lymphoma</li>
  <li>Relapsed Non-Hodgkin Lymphoma</li>
</ul>

<strong>Severe Acquired Aplastic anaemia</strong>

<strong>Inherited marrow failure syndromes like</strong>
<ul class="common_list">
  <li>Fanconi Anaemia</li>
  <li>Pure red cell aplasia</li>
  <li>Severe Congenital Neutropenia</li>
</ul>

<strong>Inherited Metabolic disorders</strong>
    `
    },

]


const awardData = [
  {
    text: "As a team, we have performed more than 700 BMTs over the last 10 years.",
  },
  {
    text: "First team in the state of Tamil Nadu to perform haploidentical BMT for Thalassaemia.",
  },
  {
    text: "Felicitated by the Government of Andhra Pradesh for providing successful Bone Marrow Transplantation services under the Dr YSR Aarogyasri Healthcare Trust.",
  },
  {
    text: "Facilitated with Times Health Excellence award for outstanding services in the field of Pediatric Hematology/Oncology and Bone Marrow Transplantation.",
  },
  {
    text: "Our area of expertise is haploidentical BMT (both T-cell deplete and T-cell replete) for both malignant and non-malignant disorders in children.",
  }, 
];


  const ImageSpaceContentData = {
      image:"../department-images/institute-of-advanced-paediatrics----paediatric-haematology-oncology-bone-marrow-transplantation/why-should-you-choose-us_.png",
      title:"Why should you choose us?",
      text:"Our dedicated team provides specialised bone marrow transplant care, combining clinical expertise, advanced treatment approaches and support throughout the patient journey.",
      list:[
        "One of the very few centres in India which does both T cell deplete and T cell replete types of haploidentical Bone Marrow Transplants.",
        "Survival rates are on par with international standards.",
        "Team of 3 doctors with cumulative experience of more than 25 years.",
        "BMT done under government schemes – both Tamil Nadu and Andhra Pradesh Government schemes.",
      ],
      bottomText:"For unaffordable patients, we do fundraising through crowdfunding and Kids-In-Need (KIN) foundation (www.kinfoundationindia.com)."
    }

export default function Client({doctorsData, teamLink}) {
  return (
  <>
   <HeroSection heroSectionData={heroSectionData} width={55} />
   <ImageContent ImageContentData={ImageContentData} />

   <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Meet Our Heart Specialists"
      text="Meet our experienced team of pediatric heart specialists, dedicated to providing expert guidance and comprehensive care across a wide range of cardiac conditions."
      doctorsData={doctorsData}/>
       <ContentWithBg ContentWithBgData={ContentWithBgData}/>

       <Treatment id="treatments" 
       treatmentType="with_links"
       cardBg="gray_bg"
       bg=""
       title="The Scope of Liver Care At Rela"
       text="Rela Institute of Liver Disease & Transplantation provides specialised care for liver, biliary and related conditions in adults and children, from medical management and surgery to liver transplantation."
       treatmentData={treatmentData}/>
  
   <Awards awardData={awardData}/>
     <ImageSpaceContent ImageSpaceContentData={ImageSpaceContentData}/>
   
  </>
  );
}
