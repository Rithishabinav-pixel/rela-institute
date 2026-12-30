'use client';
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
       title:"Feel More Like the You You've Always Imagined.",
       content:"Explore cosmetic and aesthetic surgical options with personalised medical guidance, experienced care and attention to your individual goals at Rela Hospital.",
       image:"../department-images/cosmetology/feel-more-like-the-you-you've-always-imagined..png",
       expertLink:"/doctors"
   }

   const ImageContentData = {
       image:"../department-images/cosmetology/care-that-brings-out-your-confidence.png",
       title:"Care That Brings Out Your Confidence",
       text:"Choosing to undergo cosmetic surgery is a personal decision. Whether you wish to address a physical feature, explore reconstructive possibilities or make changes to your appearance, understanding your options is an important first step. At Rela Hospital, our approach to cosmetology focuses on understanding your expectations, discussing suitable procedures and helping you make informed decisions about your care. Every individual's needs and goals are different, and we believe that the right approach begins with a thorough understanding of what matters to you."
   }


const teamData = {
    title: "Meet Our<br/><span>Expert Team</span>",
    content: "Our multidisciplinary team of specialists at Rela Hospital is dedicated to providing expert medical guidance, compassionate care and personalised support throughout your breast health journey.",
    link: "/doctors",
    linkText: "Meet Our Doctors",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};


const diseasesAndConditionsImage = "../department-images/cosmetology/why-choose-rela-hospital-for-cosmetology_.png";

const diseasesData = [
    {
        title: "Care That Understands Your Goals",
        content: "Your reasons for considering cosmetic surgery are personal. We focus on understanding your expectations and concerns before discussing suitable care options."
    },
    {
        title: "Individualised Treatment Planning",
        content: "Explore treatment possibilities based on your needs, preferences and medical considerations."
    },
    {
        title: "Informed Surgical Decisions",
        content: "Understand the procedures, considerations and potential outcomes involved before making decisions about cosmetic surgery."
    },
    {
        title: "A Focus on Your Well-being",
        content: "Your health and safety remain important considerations throughout the process, from initial consultation to discussions about treatment and recovery."
    },
    {
        title: "Support at Every Step",
        content: "Receive guidance throughout your journey, helping you approach each stage of your aesthetic care with greater clarity and confidence."
    },
];

const CtaData = {
    title: "Expertise You<br/><span>Can Trust</span>",
    content: "Connect with our experienced specialists for personalised care and expert medical guidance.",
    link: "/department/cosmetology/team",
    linkText: "Meet Our Experts",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};


export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
   
     

      <Accordion
      bg={`gray_bg`}
      reverse={true}
      type="image_with_accordion"
      image={diseasesAndConditionsImage}
      title="Why Choose Rela Hospital for Cosmetology?"
text="At Rela Hospital, we combine medical expertise with personalised aesthetic care, focusing on your individual goals, safety and overall well-being throughout your treatment journey."
      AccordionData={diseasesData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={CtaData}/>
    </>
  );
}
