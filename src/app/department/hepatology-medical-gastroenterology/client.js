'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const heroSectionData = {
    title:"Hepatology & Medical Gastroenterology",
    content:"Dr. Rela Institute & Medical Centre, Chennai",
    image:"../department-images/hepatology-medical-gastroenterology/hepatology-&-medical-gastroenterology.png",
    expertLink:"/department/hepatology-medical-gastroenterology/team"
}

const ImageContentData = {
    image:"../department-images/hepatology-medical-gastroenterology/excellence-in-liver-&-digestive-health-care.png",
    title:"Excellence in Liver & Digestive Health Care",
    text:"At Dr. Rela Institute & Medical Centre, the Institute of Liver Disease & Transplantation integrates world-renowned expertise in Hepatology and Gastroenterology to deliver state-of-the-art, compassionate, and patient-centric care."
}

const MultidisciplinaryTeamData = {
    image:"../department-images/hepatology-medical-gastroenterology/our-multidisciplinary-team-comprises_.png",
    title:"Our Multidisciplinary Team Comprises:",
    list:[
        "Hepatologists",
        "Gastroenterologists",
        "Liver &amp; GI Surgeons",
        "Interventional Radiologists",
        "Advanced Endoscopists",
        "Pathologists",
        "Nutrition Experts",
        "Specialized Nursing Professionals"
    ],
    bottomText:"By harnessing knowledge across diverse specialties, we craft individualized care pathways that extend beyond treating disease — focusing instead on recovery, holistic healing, and long-term wellness."
}

const areasOfExpertiseData = [
  {
    title: "Comprehensive Liver Care",
    content: "Expertise in compensated and decompensated liver diseases, Hepatocellular Carcinoma (HCC), and advanced management of liver-related complications including ascites and variceal bleeding."
  },
  {
    title: "Liver Transplantation",
    content: "One of the Asia’s largest and most accomplished transplant programs, providing both adult and pediatric liver transplants, complemented by comprehensive post-transplant care and long term follow-up."
  },
  {
    title: "Liver Medical & Transplant ICU Care",
    content: "Specialized proficiency in managing critically ill patients with acute liver failure, ACLF, end-stage cirrhosis, and complex post-transplant critical care."
  },
  {
    title: "Liver Disease Management",
    content: "Expertise in cholestatic liver disease, metabolic liver disorders, fatty liver disease (NAFLD/NASH), autoimmune hepatitis, Wilson’s disease, Non-Cirrhotic Portal Fibrosis (NCPF), and rare genetic liver diseases."
  },
  {
    title: "Gastrointestinal & Pancreatic Disorders",
    content: "Dedicated management of inflammatory bowel disease (IBD), irritable bowel syndrome (IBS), acute and chronic pancreatitis, and pancreatic cystic lesions."
  },
  {
    title: "Gastrointestinal Oncology",
    content: "Multidisciplinary, protocol-based care for gastrointestinal, pancreatic, and hepatobiliary malignancies."
  },
  {
    title: "Routine & Diagnostic Endoscopy",
    content: "Comprehensive services including upper GI endoscopy, colonoscopy, and sigmoidoscopy for both common and complex digestive disorders."
  },
  {
    title: "Therapeutic Endoscopy",
    content: "Advanced interventional procedures including ERCP, EUS-guided therapies, endoscopic ballooning, polypectomy, stenting and endoscopic tumor resections."
  }
];

const proceduresData = [
  {
    title: "Transient Elastography",
    content: "Non-invasive quantification of liver stiffness for fibrosis staging."
  },
  {
    title: "Endoscopic Ultrasound (EUS)",
    content: "High-resolution imaging with therapeutic guidance for pancreatic, biliary, and submucosal lesions."
  },
  {
    title: "Endoscopic Retrograde Cholangiopancreatography (ERCP)",
    content: "Diagnostic and therapeutic interventions for biliary and pancreatic ductal pathology."
  },
  {
    title: "Endoscopic Ballooning Procedures",
    content: "Targeted dilation for strictures in biliary, pancreatic, and gastrointestinal conditions."
  },
  {
    title: "Routine Endoscopic Diagnostics",
    content: "Comprehensive evaluation through upper GI endoscopy, colonoscopy, and sigmoidoscopy"
  },
  {
    title: "Advanced Endoscopy",
    content: "Equipped with high-definition endoscopes, narrow band imaging, chromoendoscopy, capsule endoscopy, and complex therapeutic endoscopy."
  },
  {
    title: "Molecular & Genetic Diagnostics",
    content: "Advanced genomic profiling for rare, inherited, and complex liver conditions."
  },
  {
    title: "Hepatic Functional Imaging",
    content: "Nuclear medicine–based evaluation of liver function for pre-transplant and complex hepatobiliary procedures."
  },
  {
    title: "Comprehensive Laboratory Services",
    content: "Specialized viral hepatitis panels, autoimmune assays, and metabolic workups."
  }
];

const ResearchData = {
    title:"Research & Academic Excellence",
    text:"The department is internationally recognized for its pioneering contributions to translational research and academic medicine, with active engagement in:",
    image:"../department-images/hepatology-medical-gastroenterology/research-&-academic-excellence.png",
    mobileImage:"../department-images/hepatology-medical-gastroenterology/research-&-academic-excellence-1.png",
    splitList:[
        {
            list:[
                "Liver regeneration and transplant immunology.",
                "Gut microbiome and its role in chronic liver disease progression.",
                "Clinical trials exploring novel therapeutics in viral hepatitis, NASH, and hepatocellular carcinoma."
            ]
        }
    ],
    bottomText:"With a strong academic footprint, the department trains future leaders in hepatology and gastroenterology through fellowship programs, DNB training, and international collaborations."
}

const CarePhilosophyData = {
    image:"../department-images/hepatology-medical-gastroenterology/our-care-philosophy-1.png",
    bgImage:"../department-images/hepatology-medical-gastroenterology/our-care-philosophy.png",
    title:"Our Care Philosophy",
    text:"We believe in advancing beyond the traditional treatment paradigm by emphasizing:",
    list:[
        "<b>Precision in Diagnosis</b> – Technology-driven, evidence-based clinical evaluations.",
        "<b>Personalized Therapeutics</b> – Individualized treatment strategies tailored to each patient’s condition and needs.",
        "<b>Sustained Support</b> – Structured follow-up, rehabilitation, and lifelong monitoring for chronic and post-transplant patients.",
        "<b>Patient Empowerment</b> – Equipping patients and families with knowledge and confidence to make informed decisions."
    ]
}

const diagnosticProceduresImage = "../department-images/hepatology-medical-gastroenterology/diagnostic-and-therapeutic-procedures.png";
const diseasesAndConditionsImage = "../department-images/hepatology-medical-gastroenterology/diseases-and-conditions.png";

const diseasesData = [
  {
    title: "Liver Disorders",
    list: [
      "Viral hepatitis (A, B, C, E)",
      "Alcoholic liver disease",
      "Non-Alcoholic Fatty Liver Disease (NAFLD/NASH)",
      "Cirrhosis (compensated & decompensated)",
      "Acute Liver Failure (ALF) & Chronic Liver Disease (CLD)",
      "Ascites & Portal Hypertension",
      "Hepatic Encephalopathy",
      "Wilson’s disease & other metabolic/genetic liver disorders",
      "Autoimmune hepatitis",
      "Primary Biliary Cholangitis (PBC) & Primary Sclerosing Cholangitis (PSC)",
      "Budd-Chiari Syndrome",
      "Hepatorenal Syndrome",
      "Benign & malignant liver tumors: Hemangioma, Adenoma, Hepatocellular Carcinoma (HCC), Hepatoblastoma, Liver Metastasis"
    ]
  },
  {
    title: "Gastrointestinal Disorders",
    list: [
      "Acid reflux / GERD",
      "Gastritis & Peptic Ulcer Disease",
      "Irritable Bowel Syndrome (IBS)",
      "Inflammatory Bowel Disease (Ulcerative Colitis, Crohn’s Disease)",
      "Celiac Disease",
      "Gastrointestinal bleeding (upper & lower GI)",
      "Diverticular disease",
      "Functional bowel disorders",
      "Gastrointestinal infections (bacterial, viral, parasitic)"
    ]
  },
  {
    title: "Pancreatic & Biliary Disorders",
    list: [
      "Acute & Chronic Pancreatitis",
      "Pancreatic cysts & tumors",
      "Gallstones & gallbladder disease (including gallbladder polyps)",
      "Bile duct stones (Choledocholithiasis)",
      "Cholangitis",
      "Cholangiocarcinoma (bile duct tumors)"
    ]
  }
];

const faqData = [
  {
    title: "Difference between Hepatology & Gastroenterology",
    list: [
      "Hepatology specializes in the liver, pancreas, gallbladder, and bile ducts.",
      "Gastroenterology encompasses the entire digestive tract, including the esophagus, stomach, intestines, and colon."
    ]
  },
  {
    title: "Commonly Treated Conditions",
    content: "Viral hepatitis, cirrhosis, liver cancer, Wilson’s disease, NCPF, autoimmune liver diseases, GERD, IBD, IBS, celiac disease, pancreatitis, and gastrointestinal malignancies."
  },
  {
    title: "Diagnostic Modalities",
    content: "Comprehensive laboratory evaluation, ultrasound, CT, MRI, liver biopsy, upper GI endoscopy, colonoscopy, ERCP, and EUS."
  },
  {
    title: "Therapeutic Modalities",
    content: "Lifestyle modification, pharmacological therapy, advanced endoscopic interventions, surgical procedures, and liver transplantation."
  }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={MultidisciplinaryTeamData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg=""
      cardBg={`gray_bg`}
      title="Areas of Expertise"
      treatmentData={areasOfExpertiseData}/>
      <Accordion
      type="image_with_accordion"
      bg={`gray_bg`}
      image={diagnosticProceduresImage}
      title="Diagnostic and Therapeutic Procedures"
      text="Our department is equipped with cutting-edge diagnostic platforms ensuring precision, accuracy, and early disease detection:"
      AccordionData={proceduresData}/>
      <ContentWithBgRight bg="" ContentWithBgRightData={ResearchData}/>
      <FullImageRightContent FullImageRightContentData={CarePhilosophyData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Accordion
      type="image_with_accordion"
      cardBg="gray"
      image={diseasesAndConditionsImage}
      title="Diseases and Conditions"
      text="<b>Conditions We Treat</b><br/>Our Hepatology and Medical Gastroenterology team provides expert management of a wide range of liver, gastrointestinal, pancreatic, and biliary conditions."
      AccordionData={diseasesData}/>
      <Accordion positionStyle={`single`} bg="gray_bg" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
