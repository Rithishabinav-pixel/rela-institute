'use client';

import Link from "next/link";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/institute-of-trauma-centre-and-care"

const heroSectionData = {
    title:"Institute of Trauma Centre & Care",
    content:"Rela Hospital is well equipped to treat and provide services to the most high-risk and extreme of injuries. We retain a team of highly trained and experienced surgeons and paramedical staff who work round the clock to handle a variety of conditions.",
    image:"../department-images/institute-of-trauma-centre-and-care/institute-of-trauma-centre-&-care.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/institute-of-trauma-centre-and-care/department-overview.png",
    title:"Department Overview",
    text:"Rela Hospital is well equipped to treat and provide services to the most high-risk and extreme of injuries. We retain a team of highly trained and experienced surgeons and paramedical staff who work round the clock to handle a variety of conditions.<br/><br/>To ensure our patients get the swiftest response, we have an advanced BLS/ACLS /trauma ambulance network with a fleet of world class ambulances catering to a radius of more than 50 kms in and around Chennai. Our highlight is that we have senior emergency specialist on-call round-the-clock who know exactly how best to handle any kind of emergencies. But above all of these, we make critical decisions accurately within seconds because no one knows better about emergencies, saving time, and saves lives. We are honored to be considered having the <strong>best emergency medicine doctors in Chennai</strong>. With specialized advance equipments and infrastructure our team works to optimize the capacity and efficiency to deliver quality care to our patients."
}

const AchievementsData = {
    image:"../department-images/institute-of-trauma-centre-and-care/achievements.png",
    title:"Achievements",
    list:[
        "First Geriatric Emergency Unit unit in INDIA",
        "As a team we have saved over 2,000 lives in the past two years"
    ]
}

const SpecialitiesData = {
    title:"Specialities",
    text:"",
    buttonLink:"",
    lists:[
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Emergency Medicine", link:"/department/emergency-medicine" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Trauma", link:"/department/paediatric-trauma" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Abdominal Trauma", link:"/department/abdominal-trauma" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Plastic and Reconstructive Surgery", link:"/department/plastic-and-reconstructive-surgery" }
    ]
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the infrastructure and technology used by our Institute of Trauma Centre & Care.",
    link: `${DEPT_URL}/infrastructure-and-technology`,
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const treatmentText = (
    <>
        Being the centre with the latest emergency treatments and procedures, <Link href="/department/emergency-medicine">Rela Hospital’s Department of Emergency Medicine</Link> has ensured that we provide up-to-date services to our patients. We have to our credit a mobile hospital with our ambulance services that renders timely service to the urgent emergency cases. Our critical procedures in emergency medicine have been rated as the best emergency medicine procedures.
    </>
)

const treatmentData = [
    {
        list: [
            { title: "Medico legal cases" },
            { title: "Poisoning cases" },
            { title: "Road traffic accidents" },
            { title: "Medical and surgical emergencies" },
            { title: "Head and spinal injuries" },
            { title:  "Heart attacks & strokes"},
            { title: "Burns and injury services" },
            { title: "ENT and ophthalmology emergencies" },
            { title: "Gastrointestinal and liver emergencies" },
            { title:  "Obstetric and gynaecological emergencies"},
            { title: "Snake bite and management of other poisons" },
            { title: "Mass casualty management" },
            { title: "Basic Life Support" },
            { title: "Advanced Cardiac Life Support" },
            { title: "Managing all Emergencies, A To Z" }
        ]
    }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={AchievementsData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={SpecialitiesData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={InfraData}/>
      <Treatment id="treatments" 
      treatmentType=""
      bg=""
      title="Treatments and Procedures"
      text={treatmentText}
      treatmentData={treatmentData}/>
    </>
  );
}
