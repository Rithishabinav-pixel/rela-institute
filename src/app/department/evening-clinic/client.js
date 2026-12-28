'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";

// Banner uses placeholder copy by request.
const heroSectionData = {
    title:"Expert Care That Fits Your Schedule",
    content:"Consult experienced specialists across multiple departments from Monday to Saturday, 5:30 PM to 8:30 PM, with reduced waiting times and convenient access under one roof.",
    image:"../department-images/evening-clinic/expert-care-that-fits-your-schedule.png",
    expertLink:"/department/evening-clinic/team"
}

const ImageContentData = {
    image:"../department-images/evening-clinic/department-overview.png",
    title:"Department Overview",
    text:"At Rela Hospital, we know that life doesn’t pause for health concerns, and getting care during regular hours isn’t always possible.<br/><br/><strong>Maalai Maruthuvam</strong>, our Evening Clinics initiative, offers a flexible and accessible solution. Operating from <strong>Monday to Saturday, 5:30 PM to 8:30 PM</strong>, the clinic brings together a team of experienced specialists across multiple departments—all under one roof, in a patient-friendly environment.<br/><br/>Whether it’s a routine consultation, follow-up, or first-time evaluation, our evening clinics are designed to ensure you receive timely, expert care without disrupting your day."
}

const WhyChooseData = {
    image:"../department-images/evening-clinic/why-choose-evening-clinics-at-rela.png",
    title:"Why choose Evening Clinics at Rela?",
    list:[
        "Reduced waiting times",
        "Comfortable, family-friendly setting",
        "Post-work and after-school convenience",
        "Ideal for parents, professionals, and caregivers",
        "All specialties are located on a single floor for quick access"
    ],
    bottomText:"Because your health and your family’s deserve attention that fits your schedule."
}

const SpecialitiesData = {
    title:"Specialities",
    text:"",
    buttonLink:"",
    lists:[
        { icon:"/assets/images/e-gp.svg", title:"General Paediatrics", link:"/department/institute-of-advanced-paediatrics/general-paediatrics" },
        { icon:"/assets/images/e-cardio.svg", title:"Cardiology", link:"/department/cardiology" },
        { icon:"/assets/images/e-im.svg", title:"Internal Medicine", link:"/department/internal-medicine" },
        { icon:"/assets/images/e-gs.svg", title:"General Surgery", link:"/department/general-surgery" },
        { icon:"/assets/images/e-og.svg", title:"Obstetrics and Gynaecology", link:"/department/obstetrics-and-gynaecology" },
        { icon:"/assets/images/e-p.svg", title:"Psychiatry", link:"/department/psychiatry-and-psychotherapy" },
        { icon:"/assets/images/e-neonatology.svg", title:"Neonatology", link:"/department/institute-of-advanced-paediatrics/neonatology" },
        { icon:"/assets/images/e-pn.svg", title:"Paediatric Neurology", link:"/department/institute-of-advanced-paediatrics/paediatric-neurology" },
        { icon:"/assets/images/e-pulmonology.svg", title:"Pulmonology", link:"/department/pulmonary-medicine" },
        { icon:"/assets/images/e-urology.svg", title:"Urology", link:"/department/urology" }
    ]
}

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={WhyChooseData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={SpecialitiesData}/>
    </>
  );
}
