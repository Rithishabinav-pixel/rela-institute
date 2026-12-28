'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";


 const heroSectionData = {
        title:"Women Children Hospital",
        content:"Where compassionate care meets expertise.",
        image:"../department-images/women-childrens-hospital/women-children-hospital.png",
        expertLink:"/doctors"
    }

      const ImageContentData = {
        image:"../department-images/women-childrens-hospital/department-overview.png",
        title:"Department Overview",
        text:"Welcome to the Women & Children’s Wing at Rela Hospital, where specialised care meets compassion and excellence. Our dedicated wing is designed to cater to the unique healthcare needs of women and children, offering a comprehensive range of services and treatments across various specialties.<br/><br/>At Rela Hospital, we are committed to delivering the highest standard of care for women and children, combining expertise, compassion, and innovation to promote health, healing, and happiness. Your journey to wellness begins here, where every patient is treated with dignity, respect, and personalised attention"
    }

    const WomenSpecialitiesData = {
  title:"Specialities for Women's Health",
  text:"Our Women's Health services cover every stage of a woman's healthcare journey, from reproductive health and fertility care to pregnancy, childbirth and specialised gynaecological treatments, with a focus on individual needs.",
  buttonLink:"",  
  lists: [
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Painless Labour And Delivery",
    link: "/department/women-childrens-hospital/painless-labour-and-delivery"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "High Risk Pregnancy",
    link: "/department/women-childrens-hospital/high-risk-pregnancy"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Vaginal Birth After C Section",
    link: "/department/women-childrens-hospital/vaginal-birth-after-c-section"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Lactation Counselling",
    link: "/department/women-childrens-hospital/lactation-counselling"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Antenatal Classes",
    link: "/department/women-childrens-hospital/antenatal-classes"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Robotic Surgeries",
    link: "/department/women-childrens-hospital/robotic-surgeries"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Laparoscopic Surgeries",
    link: "/department/women-childrens-hospital/laparoscopic-surgeries"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Endoscopic Surgeries",
    link: "/department/women-childrens-hospital/endoscopic-surgeries"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Uro-Gynecology",
    link: "/department/women-childrens-hospital/uro-gynecology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Gynae-Oncology",
    link: "/department/women-childrens-hospital/gynae-oncology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Ovulation Induction",
    link: "/department/women-childrens-hospital/ovulation-induction"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "In Vitro Fertilization",
    link: "/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Intrauterine Insemination",
    link: "/department/institute-of-reproductive-medicine/intrauterine-insemination-iui-treatment"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Intracytoplasmic Sperm Injection",
    link: "/department/institute-of-reproductive-medicine/intracytoplasmic-sperm-injection-icsi"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Cryopreservation",
    link: "/department/women-childrens-hospital/cryopreservation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Frozen Embryo Transfer",
    link: "/department/women-childrens-hospital/frozen-embryo-transfer"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Preconception Counselling",
    link: "/department/women-childrens-hospital/preconception-counselling"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Infertility",
    link: "/department/women-childrens-hospital/infertility"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Fetal Medicine",
    link: "/department/fetal-medicine"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Cosmetology",
    link: "/department/women-childrens-hospital/cosmetology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Breast Care",
    link: "/department/women-childrens-hospital/breast-care"
  }
]
  }

    const ChildSpecialitiesData = {
  title:"Specialities for Children Health",
  text:"Our paediatric services bring together specialised medical expertise to support children's health at every stage of development, from newborn care and routine health needs to complex conditions requiring advanced treatment.",
  buttonLink:"",  
 lists: [
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "General Paediatrics",
    link: "/department/institute-of-advanced-paediatrics/general-paediatrics"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Neonatology",
    link: "/department/institute-of-advanced-paediatrics/neonatology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Gastroenterology & Hepatology",
    link: "/department/institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Hematology",
    link: "/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Hemato Oncology",
    link: "/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Cardiology",
    link: "/department/paediatric-cardiology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Endocrinology",
    link: "/department/institute-of-advanced-paediatrics/paediatric-endocrinology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Infectious Disease",
    link: "/department/paediatric-infectious-disease"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Intensive Care Unit",
    link: "/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Nephrology",
    link: "/department/paediatric-nephrology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Neurology",
    link: "/department/institute-of-advanced-paediatrics/paediatric-neurology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Orthopaedics",
    link: "/department/paediatric-orthopaedics-2"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Trauma",
    link: "/department/paediatric-trauma"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Pediatric Surgery and Urology",
    link: "/department/institute-of-advanced-paediatrics/pediatric-surgery-and-urology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Liver Transplantation",
    link: "/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Bone Marrow Transplantation",
    link: "/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Kidney Transplantation",
    link: "/department/renal-transplantation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Small Bowel Transplantation",
    link: "/department/women-childrens-hospital/paediatric-small-bowel-transplantation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Faciomaxillary Surgery",
    link: "/department/women-childrens-hospital/paediatric-faciomaxillary-surgery"
  }
]
  }

export default function Client({womenExperts,childrenExpert, teamLink}) {
  return (
    <>
    <HeroSection heroSectionData={heroSectionData}/>
        <ImageContent ImageContentData={ImageContentData}/>
        <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={WomenSpecialitiesData}/>
        <DoctorsSlider link={teamLink} doctorsData={womenExperts}/>

         <Specialities bg={`gray_bg`} SpecialitiesData={ChildSpecialitiesData}/>
        <DoctorsSlider link={teamLink} doctorsData={childrenExpert}/>
    </>
  );
}
