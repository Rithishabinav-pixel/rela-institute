'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";

const heroSectionData = {
  title: "Neonatology",
  content: "Welcome to Neonatal Intensive Care at Rela Hospital. This is a 15 bedded quaternary care center hospital which provides complete care of the preterm baby.",
  image: "../department-images/institute-of-advanced-paediatrics----neonatology/neonatology.png",
  expertLink:"/doctors"
}

const ImageContentData = {
  image: "../department-images/institute-of-advanced-paediatrics----neonatology/department-overview.png",
  title: "Department Overview",
  text: "A NICU has a specific routine in place. By knowing the routine you can be better prepared as to what to expect during your stay. Find out how long the shifts are, and what time shift change takes place. Ask what time rounds are made, and if you are allowed to be there during these times.<br/><br/>Birth of your baby is a joyous occasion. However, the experience of being in the Neonatal Intensive Care Unit (NICU) can be overwhelming. Concern and fear may take over the excitement surrounding the birth as you are now faced with varied emotions.<br/><br/>Welcome to Neonatal Intensive care at Rela hospital. This is a 15 bedded quaternary care center hospital which provides complete care of the preterm baby. Our ambulance service stretches to our neighborhood and towns and villages nearby.<br/><br/>We care for medically unstable and critically ill newborns requiring constant nursing, complicated surgical procedures, continual respiratory support, or other intensive interventions.<br/><br/>We,",
  list: [
    "Observe critical infants.",
    "Monitor critical infants electronically.",
    "Carry out advanced therapeutic procedures.",
    "Promote maternal child contact to the fullest extent possible."
  ]
}

const ContentWithBgRightData = {
  title: "Diseases and Conditions",
  image: "../department-images/institute-of-advanced-paediatrics----neonatology/diseases-and-conditions.png",
  mobileImage: "../department-images/institute-of-advanced-paediatrics----neonatology/diseases-and-conditions-1.png",
  splitList: [
    {
      title: "Common Challenges In Newborns",
      list: [
        "Hypoglycemia",
        "Hypothermia",
        "Jaundice",
        "Sepsis",
        "Prematurity",
        "Low Birth Weight",
        "Feeding Issue",
        "Transport",
        "Twin Pregnancy",
        "Acute Liver Failure",
        "Chronic Liver Diseases ( Biliary atresia, PFIC, etc )",
        "Metabolic Liver Diseases"
      ]
    },
  ],
}

const treatmentData = [
  {
    title: "Scope Of Services",
    list: [
      "Liver Related Donor",
      "Cadaver Liver Transplant(Split Liver Transplant)",
      "Combined Liver-Kidney Transplant",
      "Auxiliary liver Transplant",
      "Monosegmental Liver Transplant(for babies less than 5 kg )"
    ]
  },
  {
    title: "Inpatient",
    list: [
      "Management of High Risk Infants",
      "Management of Pre-Term & Low Birth Weight Babies",
      "Management of Neonatal Surgical Problems",
      "Resuscitation Services – 24 x 7",
      "Incubator Care",
      "Phototherapy",
      "Exchange Transfusion",
      "Arterial Blood Gas",
      "Total Parenteral Nutrition",
      "CPAP",
      "Ventilator Support (Conventional, High Frequency)",
      "Surfactant Therapy",
      "Nitric Oxide Therapy",
      "Whole Body Cooling (Therapeutic hypothermia)",
      "New Born Screening"
    ]
  },
  {
    title: "Point Of Care",
    list: [
      "Echocardiography",
      "Hearing Assessment"
    ]
  },
  {
    title: "Outpatient Clinic",
    list: [
      "High Risk Infant Follow Up",
      "High Risk Pregnancy Counselling",
      "Vaccination"
    ]
  }
]

const InfraCtaData = {
  title: "Explore Our<br/><span> Infrastructure</span>",
  content: "Exclusive facilities at RIMC including Family Centered Care, Neonatal Liver Transplant and 24x7 transportation of sick babies.",
  link: "/department/institute-of-advanced-paediatrics/neonatology/infrastructure-and-technology",
  linkText: "View Infrastructure",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const whyRelaData = {
  image: "../department-images/institute-of-advanced-paediatrics----neonatology/why-rela.png",
  title: "Why Rela",
  text: "The staff who work in NICU have a strong commitment to providing exceptional care to infants and their families. We believe that the parent-child relationship should be nurtured from the beginning, throughout and beyond their time in NICU. In order to facilitate this, we work with the following goals in mind:",
  list: [
    "To have best survival of extreme prematurity and IUGR with intact neuro developmental outcome.",
    "To avoid hospital acquired infection to minimum level",
    "Early stimulation: Early Oral Stimulation, Position and Nesting",
    "Zero-Separation Neonatal Care (Mother – Infant dyad)"
  ]
}

const faqData = [
  {
    title: "What is oral stimulation for breastfeeding?",
    content: "During feeding, perioral stimulation with rhythmic pressure is applied to the baby's tongue, and this supports the stability of the jaw and tongue. Nonnutritive nipple sucking promotes coordination of oral movements in infants. After such treatment, infants' oral movements significantly improve. This consists of five steps, i.e., stroking cheeks, lips, jaw and tongue, and rubbing gums."
  },
  {
    title: "Why are supported positions and nesting in NICU important?",
    content: "They help normal muscle development and movement, minimize head flattening and neck/shoulder/hip tightness, promote self-comforting behaviors, reduce stress, and promote easier breathing and blood circulation.",
    list: [
      "They help normal muscle development and normal movement of your baby's arms and legs.",
      "They minimize head flattening known as 'plagiocephaly', or 'Positional plagiocephaly'.",
      "They minimize the tightness of your baby's neck, shoulder and hips.",
      "They promote self-comforting behaviors.",
      "They reduce stress and how much energy your baby uses.",
      "They promote easier breathing and blood circulation.",
      "They preserve energy levels as your baby is more comfortable and does not move around so much."
    ]
  },
  {
    title: "Why is zero separation a must (Mother – Infant dyad)?",
    content: "In exchange with international healthcare professionals and consulting the World Health Organization (WHO) recommendations, it appeared this separation had been decided on no current evidence. The WHO supports rooming-in and skin-to-skin contact, especially immediately after birth and during establishment of breastfeeding, regardless of which applies to all mothers including suspected or confirmed COVID-19 infection. Zero separation promotes:",
    list: [
      "Healthy weight gain",
      "Neurologic development",
      "Increased breastfeeding rates"
    ]
  },
  {
    title: "What can be expected from NICU staff?",
    content: "The NICU team is here to help you at all times and ensure you are kept up to date about your baby's progress. Our aim is to ensure that all parents are confident and skilled in looking after their baby. We want to help you get home as a family as soon as possible.",
    list: [
      "The NICU team is here to help you at all times and ensure you are kept up to date about your baby's progress.",
      "Our aim is to ensure that all parents are confident and skilled in looking after their baby.",
      "We want to help you get home as a family as soon as possible."
    ]
  },
];

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <ContentWithBgRight bg={`gray_bg`} ContentWithBgRightData={ContentWithBgRightData} />
      <Treatment id="treatments"         treatmentType="with_links"
        bg=""
        cardBg={`gray_bg`}
        title="Services"
        treatmentData={treatmentData} />
      <Cta paddingTop={0}  CtaData={InfraCtaData} />
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={whyRelaData} />
      <Accordion positionStyle={`single`} cardBg={`gray`} title="Frequently Asked Questions" AccordionData={faqData} />
    </>
  );
}
