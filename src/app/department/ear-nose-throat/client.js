'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

 const heroSectionData = {
        title:"Department Of Ear, Nose & Throat",
        content:"The ENT or the ear nose and throat department in Rela Hospital caters to the diagnosis and treatment of people who are suffering from illnesses and disorders pertaining to the Ear, Nose and Throat.",
        image:"../department-images/ear-nose-throat/department-of-ear,-nose-&-throat.png",
        expertLink:"/department/ear-nose-throat/team"
    }

    const ImageContentData = {
        image:"../department-images/ear-nose-throat/department-overview.png",
        title:"Department Overview",
        text:"ENT, which stands for Ear, Nose, and Throat, is a specialised medical field that focuses on the diagnosis, treatment, and management of disorders and conditions affecting the ears, nose, throat, and related structures of the head and neck. Also known as otolaryngology, ENT encompasses a broad range of medical issues, from common ailments such as ear infections and allergies to more complex conditions like hearing loss, sinusitis, and throat cancer."
    }



const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the advanced theatre equipment and technology used by our Ear, Nose & Throat department.",
    link: "/department/ear-nose-throat/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const faqData = [
  {
    title: "What is the best way to stop a nosebleed?",
    content: "To stop a nosebleed effectively, follow these steps",
    list: [
      "Pinch all the soft parts of your nose together between your thumb and two fingers.",
      "Press firmly towards your face, compressing the pinched parts of the nose against the facial bones.",
      "Keep your head upright (avoid leaning back) to prevent blood from being swallowed, which can irritate the stomach.",
      "Maintain the pinch for at least 5 minutes.",
    ]
  },
];




 const ContentWithBgRightData = {
        title:"Our Experts at Rela Hospital",
            text:"ENT doctors, also called otolaryngologists or ENT specialists at Rela Hospital, are highly trained medical professionals who provide comprehensive care for patients of all ages, from infants to the elderly. They play a vital role in managing various ear-related issues such as hearing loss, ear infections, balance disorders, and tinnitus. In the realm of nose and sinus health, ENT doctors diagnose and treat conditions like chronic sinusitis, nasal congestion, allergies, and nasal polyps. Additionally, they address throat-related problems, including tonsillitis, voice disorders, swallowing difficulties, and even head and neck cancers.<br/><br/>ENT doctors employ a variety of diagnostic techniques, including physical examinations, imaging tests, and specialised procedures to accurately identify the underlying causes of patients&rsquo; symptoms. Once a diagnosis is made, they develop personalised treatment plans that may involve medication, therapies, or surgical interventions. From minimally invasive procedures like endoscopic sinus surgery and balloon sinuplasty to more complex surgeries such as tonsillectomies and cochlear implants, ENT doctors are trained to perform a wide range of procedures to help their patients find relief and improve their quality of life.",
        image:"../department-images/ear-nose-throat/our-experts-at-rela-hospital.png",
        mobileImage:"../department-images/ear-nose-throat/our-experts-at-rela-hospital-1.png",
    }

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ContentWithBgRight bg={`gray_bg`} ContentWithBgRightData={ContentWithBgRightData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Cta paddingTop={0} CtaData={InfraData}/>
      <Accordion bg={`gray_bg`} cardBg={``} positionStyle="single" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
