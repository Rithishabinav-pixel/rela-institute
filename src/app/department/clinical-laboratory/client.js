'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = `/department/clinical-laboratory`


const heroSectionData = {
    title:"Department of Clinical Laboratory",
    content:"Our specialized doctors work with different specialties like Liver Transplant, BMT, Gastroenterology, Paediatrics, Oncology, Neurosurgery, Urology and Nephrology. We are also involved in research and publish in peer-reviewed journals.",
    image:"../department-images/clinical-laboratory/department-of-clinical-laboratory.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/clinical-laboratory/department-overview.png",
    title:"Department Overview",
    text:"The Clinical Laboratory Services at Rela Hospital is one of the largest in Chennai and is housed on two floors with over 10000SqFt. The lab services offered by Rela Hospital includes Histopathology, Cytopathology, Microbiology, Serology, Clinical chemistry, Hematology, Transplant immunology and advanced Molecular diagnostics. We are providing round the clock(24×7) comprehensive support for patient diagnosis which is equipped with the latest cutting-edge technology and state of the art diagnostic equipment’s for rapid, accurate and precise lab reports as per international standard. Our specialized doctors work with different specialties like Liver Transplant, BMT, Gastroenterology, Paediatrics, Oncology, Neurosurgery, Urology and Nephrology. We are also involved in research and publish in peer-reviewed journals.<br/><br/><b>How we are better than others</b><br/><br/>Our Clinical Laboratory Services provides the treating physicians with the most comprehensive laboratory in-house testing menu available with appropriate interpretation/advisory services and functioning as a reference clinical laboratory.<br/><br/>We are providing unique diagnostic services to the patients and physician with rapid turnaround time, immediate critical alert reporting as per international standard, for inpatient & outpatient services with utmost customer service.<br/><br/>We are ensuring the quality of results by practising internationally recommended Internal Quality control and participating in External Quality Control conducted by national and international forums."
}

const MilestonesData = {
    image:"../department-images/clinical-laboratory/milestones.png",
    title:"Milestones",
    text:"Our Clinical Laboratory – The Pinnacle of Technology",
    list:[
        "NABL (National Accreditation Board for Testing and Calibration Laboratories) Certified laboratory",
        "It is also among the few labs in the city that offers both SARS-COV2 Real time RT-PCR test and CBNAAT Cephied Xpert® Xpress SARS-CoV-2 (A rapid test for the detection of the 2019 novel coronavirus that causes COVID-19)",
        "All Inflammatory biomarkers, haematology tests and coagulation assays for covid-19 are available under one roof",
        "SARS-CoV-2 IgG antibody test is also available"
    ]
}

const AchievementsData = {
    image:"../department-images/clinical-laboratory/achievements-2.png",
    bgImage:"../department-images/clinical-laboratory/achievements.png",
    title:"Achievements",
    text:"Our Clinical Laboratory – The Pinnacle of Technology",
    list:[
        "NABL (National Accreditation Board for Testing and Calibration Laboratories) Certified laboratory",
        "It is also among the few labs in the city that offers both SARS-COV2 Real time RT-PCR test and CBNAAT Cephied Xpert® Xpress SARS-CoV-2 (A rapid test for the detection of the 2019 novel coronavirus that causes COVID-19)",
        "All Inflammatory biomarkers, haematology tests and coagulation assays for covid-19 are available under one roof",
        "SARS-CoV-2 IgG antibody test is also available"
    ],
    link:"/department/clinical-laboratory/achievements"
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the clinical labs and molecular diagnostics technology used by our Clinical Laboratory department.",
    link: `${DEPT_URL}/infrastructure-and-technology`,
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const treatmentData = [
    {
        title: "Clinical Laboratory Specialities",
        list: [
            { title: "Histopathology", link: "/department/clinical-laboratory/histopathology" },
            { title: "Clinical Biochemistry", link: "/department/clinical-laboratory/clinical-biochemistry" },
            { title: "Haematology & Coagulation", link: "/department/clinical-laboratory/haematology-coagulation" },
            { title: "Microbiology & Serology", link: "/department/clinical-laboratory/microbiology-serology" },
            { title: "Transplant Immunology and Molecular Diagnostics", link: "/department/clinical-laboratory/transplant-immunology-and-molecular-diagnostics" },
        ]
    },
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={MilestonesData}/>
      <FullImageRightContent FullImageRightContentData={AchievementsData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={InfraData}/>
      <Treatment id="treatments" 
      treatmentType=""
      bg=""
      cardBg={`gray_bg`}
      title="Treatments and Procedures"
      treatmentData={treatmentData}/>
    </>
  );
}
