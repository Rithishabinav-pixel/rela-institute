'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const heroSectionData = {
    title:"Where Rare Diseases Meet Rare Expertise",
    content:"At Rela Hospital’s Centre of Excellence for Rare Diseases, we believe rare conditions deserve extraordinary care delivered with empathy, precision, and multidisciplinary strength.",
    image:"../department-images/rare-diseases/where-rare-diseases-meet-rare-expertise.png",
    expertLink:"/doctors"
}

const ImageContentData = {
    image:"../department-images/rare-diseases/where-rare-is-not-overlooked.-it’s-understood..png",
    title:"Where Rare is Not Overlooked. It’s Understood.",
    text:"Rare disorders in children can be complex, fast-progressing, and emotionally overwhelming for families. At Rela Hospital, we bring together one of India’s most experienced paediatric teams to diagnose and treat rare conditions, including prolonged jaundice in newborns, rare liver diseases, and inherited metabolic disorders.<br/><br/>We are one of the few centres in India offering combined liver-kidney transplants for complex disorders like Primary Hyperoxaluria, and have earned national recognition for our work in paediatric hepatology, neonatology, and genetic disease care."
}

const diseasesData = [
  {
    title: "Metabolic Disorders in Children",
    html: "<p>These disorders occur when a missing or defective enzyme disrupts the body’s ability to process nutrients.</p><p>Common conditions we treat include:</p><ul class=\"common_list\"><li>Galactosemia</li><li>Tyrosinemia</li><li>Methylmalonic Acidemia</li></ul><p>These illnesses may cause toxic build-up and damage to the liver, kidneys, or brain.</p><p>Treatment at Rela includes:</p><ul class=\"common_list\"><li>Metabolic screening</li><li>Enzyme replacement therapy</li><li>Diet and drug-based management</li><li>Transplant where needed</li></ul>"
  },
  {
    title: "Alagille Syndrome",
    html: "<p>A genetic disorder affecting the bile ducts, heart, and other organs.</p><p>Symptoms include:</p><ul class=\"common_list\"><li>Persistent jaundice</li><li>Heart murmur</li><li>Distinct facial features</li><li>Poor growth</li></ul><p>Our care team provides:</p><ul class=\"common_list\"><li>Genetic testing</li><li>Monitoring of liver, cardiac, and renal function</li><li>Surgical or transplant support if needed</li></ul>"
  },
  {
    title: "Caroli’s Disease",
    html: "<p>This congenital liver disease causes enlarged bile ducts and can lead to recurrent infections.</p><p>Symptoms include:</p><ul class=\"common_list\"><li>Abdominal pain</li><li>Cholangitis</li><li>Liver cysts</li></ul><p>Treatment at Rela includes:</p><ul class=\"common_list\"><li>Infection management</li><li>Imaging-guided diagnosis</li><li>Surgery or transplant in severe cases</li></ul>"
  },
  {
    title: "PFIC (Progressive Familial Intrahepatic Cholestasis)",
    html: "<p>A group of inherited liver disorders that prevent bile from flowing properly, leading to progressive liver damage.</p><p>Symptoms include:</p><ul class=\"common_list\"><li>Severe itching</li><li>Chronic jaundice</li><li>Growth delay</li></ul><p>Treatment at Rela includes:</p><ul class=\"common_list\"><li>Genetic confirmation</li><li>Medical management</li><li>Timely liver transplantation when necessary</li></ul>"
  }
];

const WhyChooseData = {
    image:"../department-images/rare-diseases/why-choose-rela_.png",
    title:"Why Choose Rela?",
    list:[
        "One of India’s few centres with proven success in combined liver-kidney transplants",
        "Dedicated paediatric hepatology & transplant unit",
        "Advanced neonatal, metabolic, and genetic diagnostic capabilities",
        "Multidisciplinary care with long-term follow-up support"
    ]
}

const faqData = [
  {
    title: "How is a rare liver disorder diagnosed in a newborn?",
    content: "Through clinical signs, advanced imaging, metabolic screening, and genetic tests."
  },
  {
    title: "Is surgery always required for biliary atresia?",
    content: "Not always, but early Kasai surgery greatly improves outcomes. Some may require a liver transplant later."
  },
  {
    title: "Can metabolic disorders be managed without a transplant?",
    content: "Some can be controlled with diet and medication; others may need a liver transplant, depending on severity."
  }
];

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg="gray_bg"
      title="Diseases and Conditions"
      text="Rare Diseases We Treat"
      treatmentData={diseasesData}/>
      <ImageSpaceContent ImageSpaceContentData={WhyChooseData}/>
      <Accordion positionStyle={`single`} bg="gray_bg" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
