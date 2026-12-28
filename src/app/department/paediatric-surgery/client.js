'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";

 const heroSectionData = {
        title:"Department of Paediatric Surgery",
        content:"Rela Hospital’s Department of Paediatric Surgery is well-known across the globe for our nonpareil surgeons, who are globally recognized in paediatric surgery and they have a long history of providing advanced and compassionate treatment to their patients.",
        image:"liver-transplant-hero.png",
        expertLink:"/department/paediatric-surgery/team"
    }

    const ImageContentData = {
        image:"pediatric-overview.png",
        title:"Department Overview",
        text:"Rela Hospital&rsquo;s Department of Paediatric Surgery is well-known across the globe for our nonpareil surgeons, who are globally recognized in paediatric surgery and they have a long history of providing advanced and compassionate treatment to their patients.<br/><br/>Our family-centred care is the most important factor in achieving success in paediatric surgical cases. Each plan we devise is focused on what specific aspects of the child&rsquo;s problem needs immediate attention. To this end, we have an all-encompassing team that not only Paediatric Surgeons, but also experienced nurses, Paediatric Urologists, Paediatric Radiologists, and Paediatric Pathologists &ndash; all of who are experts in giving focused care for the child. We all partner to provide a unified plan, which eliminates the confusion that can arise when treatment plans are offered by multiple independent specialists.<br/><br/>Each year, our exceptional surgical team performs thousands of procedures&mdash;from the simplest to the most complex&mdash;on babies, infants, children, adolescents, and young adults. As a parent, you can rest assured that this experience translates into the best possible outcomes and compassionate care for your child in a safe and nurturing environment."
    }

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
    </>
  );
}
