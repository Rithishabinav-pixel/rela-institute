'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const heroSectionData = {
    title:"AASAI – Rela’s Fertility Unit.",
    content:"Where compassionate care meets advanced reproductive science, right here in Chennai.",
    image:"../department-images/aasai/aasai-–-rela’s-fertility-unit..png",
    expertLink:"/doctors"
}

const ImageContentData = {
    image:"../department-images/aasai/department-overview.png",
    title:"Department Overview",
    text:"<strong>Where Hope Finds a Way Forward</strong><br/><br/>AASAI, which means “hope” or “desire” in Tamil, stands for more than just treatment—it embodies the aspirations, courage, and emotional journey every couple carries. At Rela Hospital, we believe fertility care should address not only the biological but also the emotional and personal dimensions of parenthood.<br/><br/>Born out of a deep commitment to making fertility care more accessible, compassionate, and science-backed, AASAI offers a full spectrum of services—from affordable minimal interventions to advanced, proven pathways like IVF and ICSI.<br/><br/>We don’t just help you conceive. We walk with you—every question, every test, every heartbeat of hope."
}

const VisionMissionData = {
    bgImage:"../department-images/aasai/our-vision-and-our-mission.png",
    title:"Our Vision and Our Mission",
    text:"<b>Our Vision</b><br/>AASAI was carved from a vision to make fertility care a journey of hope, affordability, and pride, whether through early interventions or scientifically advanced treatments. We aim to support every couple in embracing parenthood confidently, holding their bundle of joy with trust and pride.<br/><br/><b>Our Mission</b><br/>To create widespread awareness that early fertility intervention matters. At AASAI, we encourage couples who have been married for a year and are unable to conceive to seek timely support, because early diagnosis and treatment can dramatically improve outcomes and reduce the number of cycles needed."
}

const CoreValuesData = {
    image:"../department-images/aasai/our-core-values.png",
    title:"Our Core Values",
    text:"AASAI is built on the foundation of values that guide every couple’s path to parenthood:",
    list:[
        "Ethical Care – Always rooted in integrity",
        "Transparency – No hidden steps, only open communication",
        "Accessibility &amp; Affordability – Fertility care within reach",
        "Supportive Approach – With emotional and financial counselling",
        "Regulatory Compliance – Strictly adhering to all Government norms and medical standards"
    ],
    bottomText:"These values are not just policies – they are promises. Because your journey deserves more than clinical excellence. It deserves compassion, clarity, and unwavering care."
}

const LeadConsultantData = {
    image:"../department-images/aasai/a-word-from-our-lead-consultant-1.png",
    bgImage:"../department-images/aasai/a-word-from-our-lead-consultant.png",
    title:"A Word from Our Lead Consultant",
    text:"“At AASAI, we don’t just treat medical cases—we listen, we understand, and we care. Every couple’s story is seen as whole and is unique, and so is our individualized treatment protocol. With ethical, evidence-based treatment, transparency, and compassion, we are here to help you start the next chapter of your life—to embark on the journey with positive emotions.”",
    text2:"<em>— Dr. S. Gayathri Devi</em><br/><em>Clinical Director, Institute of Reproductive Medicine</em>"
}

const whyChooseData = [
  {
    title: "Experienced Specialists & Embryologists",
    content: "Our team includes highly trained fertility consultants and skilled embryologists with years of clinical and lab experience."
  },
  {
    title: "State-of-the-Art IVF Lab",
    content: "Equipped with advanced reproductive technologies and precision-controlled environments to support better outcomes."
  },
  {
    title: "Personalized, Couple-Centric Care",
    content: "We understand that no two journeys are the same. Every treatment plan is tailored to suit your unique medical and emotional needs."
  },
  {
    title: "Ethical & Transparent Process",
    content: "No hidden steps, no pressure. Just open communication and guidance you can trust."
  },
  {
    title: "Strong Clinical Success Rates",
    content: "Our outcomes reflect our commitment to scientific excellence and patient-first care."
  },
  {
    title: "Complete Confidentiality",
    content: "We protect your privacy at every stage of your journey with utmost discretion and professionalism."
  }
];

const whyChooseImage = "../department-images/aasai/why-choose-aasai-–-rela-fertility-unit.png";

const treatmentText = (
  <>
    <strong>Services offered at Aasai – Rela Fertility Unit</strong><br/>
    Personalized care. Proven methods. Compassion at every step.<br/>
    Whether you’re just starting or seeking advanced options, we offer comprehensive, couple-centric services tailored to your unique journey:
  </>
)

const treatmentData = [
  {
    title: "Core Fertility Services",
    list: [
      "Couple Evaluation for Infertility",
      "Preconceptional Counselling",
      "Ovulation Induction",
      "IUI (Intrauterine Insemination)",
      "IVF (In Vitro Fertilization)",
      "ICSI (Intracytoplasmic Sperm Injection)",
      "Frozen Embryo Transfer (FET)",
      "PGT (Preimplantation Genetic Testing)",
      "Laser Assisted Hatching"
    ]
  },
  {
    title: "Fertility Preservation",
    list: [
      "Social Egg Freezing",
      "Embryo Cryopreservation",
      "Gamete Cryopreservation (especially for oncology patients)",
      "Oocyte Cryopreservation",
      "Ovarian Tissue Cryopreservation",
      "Uterine Transplant"
    ]
  },
  {
    title: "Surgical Interventions",
    list: [
      {
        name: (
          <>
            Fertility Enhancing Surgeries for:
            <ul className="common_list">
              <li>Endometriosis</li>
              <li>Fibroids</li>
              <li>Adenomyosis</li>
            </ul>
          </>
        )
      },
      "Fertility Preserving Surgeries in Cancer Patients",
      "Minimally Invasive Robotic Surgeries",
      "Laparoscopic Fertility Surgeries"
    ]
  },
  {
    title: "Additional Supportive Care",
    list: [
      "Antenatal Care for pregnancies achieved through fertility treatment",
      "Counselling and Emotional Support throughout your journey"
    ]
  }
];

const faqData = [
  {
    title: "What is the first step in fertility treatment?",
    content: <>The first step is a <strong>comprehensive fertility evaluation</strong> for both partners. This includes a review of your medical history, physical examinations, blood tests, hormonal assessments, and imaging studies to understand any underlying issues. This helps your fertility specialist recommend the most appropriate course of action.</>
  },
  {
    title: "How do I know which treatment is right for me?",
    content: <>Your treatment plan is tailored after evaluating factors like <strong>age, medical history, duration of infertility, and test results</strong>. Some may benefit from simpler options like ovulation induction or IUI, while others may need IVF or advanced techniques. Your doctor will walk you through all choices and help you decide what suits you best—medically and emotionally.</>
  },
  {
    title: "How many cycles of IVF are needed?",
    content: <>It varies. While <strong>some couples succeed in the first cycle</strong>, others may require <strong>multiple attempts</strong> depending on age, egg and sperm quality, underlying conditions, and previous treatment history. Your doctor will guide you through realistic expectations and support you throughout.</>
  },
  {
    title: "What is the success rate?",
    content: <>Success rates vary based on age, diagnosis, and treatment type. On average, <strong>IVF success rates range from 40–60% per cycle</strong> for women under 35, with slightly lower rates for older age groups. At AASAI, our outcomes reflect our commitment to <strong>scientific precision and compassionate care</strong>.</>
  }
];

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ContentWithBg ContentWithBgData={VisionMissionData}/>
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={CoreValuesData}/>
      <FullImageRightContent FullImageRightContentData={LeadConsultantData}/>
      <Accordion
      reverse={true}
      type="image_with_accordion"
      bg={`gray_bg`}
      image={whyChooseImage}
      title="Why Choose AASAI – Rela Fertility Unit"
      text="Choosing a fertility center is a deeply personal decision. At AASAI, we combine world-class care with a heartfelt commitment to walk with you, every step of the way."
      AccordionData={whyChooseData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg=""
      cardBg={`gray_bg`}
      title="Treatments and Procedures"
      text={treatmentText}
      treatmentData={treatmentData}/>
      <Accordion positionStyle={`single`} bg="gray_bg" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
