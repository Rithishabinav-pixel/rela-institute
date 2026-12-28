'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";


 const heroSectionData = {
        title:"Department Of Cardiothoracic Anaesthesia",
        content:"Welcome to the Rela institute of cardiothoracic anaesthesia. We provide round the clock anaesthesia services to cardiothoracic surgical procedures as well as interventional cardiology.",
        image:"../department-images/cardiothoracic-anaesthesia/department-of-cardiothoracic-anaesthesia.png",
        expertLink:"/department/cardiothoracic-anaesthesia/team"
    }

    const ImageContentData = {
        image:"../department-images/cardiothoracic-anaesthesia/department-overview.png",
        title:"Department Overview",
        text:"Welcome to the Rela institute of cardiothoracic anaesthesia. We provide round the clock anaesthesia services to cardiothoracic surgical procedures as well as interventional cardiology. Our services are also extending to the post-operative management of patients in the cardiothoracic intensive care unit. We provide continuous epidural analgesia and patient controlled analgesia for patients after thoracic procedures and selective cardiac procedures."
    }

const ImageSpaceContentData = {
    image:"../department-images/cardiothoracic-anaesthesia/achievements.png",
    title:"Achievements",
    text:"Dr. Rela Hospital Cardiothoracic anaesthesia team had successfully performed coronary artery bypass grafting in the post live donor liver transplant patient without any complications."
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover our advanced cardiothoracic anaesthesia facilities, state-of-the-art intensive care monitoring and specialised technologies designed to support safe, high risk cardiac procedures.",
    link: "/department/cardiothoracic-anaesthesia/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={ImageSpaceContentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Cta paddingTop={0} CtaData={InfraData}/>
    </>
  );
}
