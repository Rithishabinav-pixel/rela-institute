'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/paediatric-cardiology"

const heroSectionData = {
    title:"Department of Paediatric Cardiology",
    content:"The Department of Paediatric Cardiology at Rela Hospital offers a team-based specialized approach that provides the best care for tender hearts to children.",
    image:"../department-images/paediatric-cardiology/department-of-paediatric-cardiology.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/paediatric-cardiology/department-overview.png",
    title:"Department Overview",
    text:"The Department of Paediatric Cardiology at Rela Hospital offers a team-based specialized approach that provides the best care for tender hearts to children. Our team includes multidisciplinary professionals like Paediatric cardiologists, Interventional cardiologists, Critical care specialist, Cardiothoracic surgeon, other super specialists trained in their respective fields. Paediatric heart care at Rela Hospital is both an art and science where tender hearts are nurtured back to health."
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the infrastructure and technology used by our Paediatric Cardiology department.",
    link: `${DEPT_URL}/infrastructure-and-technology`,
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const treatmentData = [
    {
        list: [
            { title: "ASD/VSD/PDA/Collateral device closures" },
            { title: "Coil closure of PDA/MAPCAs" },
            { title: "Balloon pulmonary/ aortic valvuloplasty" },
            { title: "LPA/PDA/Coarctation of aorta stenting" },
            { title: "Balloon dilatation of coarctation of aorta and branch PA" }
        ]
    }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      bg="gray_bg"
      doctorsData={doctorsData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={InfraData}/>
      <Treatment id="treatments" 
      treatmentType=""
      bg=""
      title="Treatments and Procedures"
      text={<strong>Invasive PEDIATRIC PROCEDURES</strong>}
      treatmentData={treatmentData}/>
    </>
  );
}
