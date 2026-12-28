
"use client";

import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";

const heroSectionData = {
  title: "Find the Right Care for <br/>Your <span>Paediatric Neurology</span>",
  content: "Get the right guidance, specialised treatment and support at every step of your liver care journey.",
  image: "../department-images/institute-of-advanced-paediatrics----paediatric-neurology/find-the-right-care-for-your-paediatric-neurology.png",
  expertLink:"/doctors",
};

const ImageContentData = {
  image: "../department-images/institute-of-advanced-paediatrics----paediatric-neurology/about-the-department.png",
  title: "About the Department",
  text: "Pediatric Neurology is one of the most consulted subspecialties in Pediatrics. With the growing incidence of developmental problems, including delays in walking and speech, seizures, epilepsy, and headaches in children, Pediatric Neurology offers effective management of these conditions. It’s important to recognize that children are distinct from adults in their medical needs. With specialized training in Pediatric Neurology, experts can deliver personalized care and precise management, tailoring therapy to your child’s specific condition. This individualized approach enhances outcomes and significantly influences your child’s quality of life.",
};

const ContentWithBgData = {
  bgImage: "../department-images/institute-of-advanced-paediatrics----paediatric-neurology/services-offered.png",
  title: "Services Offered",
  text: "Our Paediatric Neurology team offers specialised assessments and diagnostic tests to evaluate neurological conditions, understand each child's needs and guide appropriate care.",
  list: [
    "Neurodevelopmental assessment",
    "Routine EEG (awake and sleep EEG)",
    "Video EEG (short-term and long-term)",
    "Nerve conduction studies",
    "BERA",
    "VEP",
  ],
  link: "https://appointments.relainstitute.com/",
};

const SpecialitiesData = {
  title: "Common Problems in Children",
  text: "Children may experience a range of neurological and developmental conditions that affect their health, behaviour, learning and everyday activities. Early evaluation helps guide appropriate care and support.",
  buttonLink: "",
  lists: [
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Seizures and epilepsy" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Headaches and migraine" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Developmental delay" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Speech delay" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Head injury" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Faints (Syncope) and falls" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Autism" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Behavioral problems, ADHD" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Sleep disorders" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Cerebral palsy" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Head shape abnormalities" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Cyclic vomiting syndrome" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Childhood stroke" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Movement disorders" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Tics" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Bell’s palsy" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Inflammatory disorders including Demyelination, ADEM, Multiple Sclerosis" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Spine problems including gait abnormalities" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Muscle disorders" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Genetic disorders" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Neurometabolic disorders" },
  ],
};

const CtaData = {
  title: "Looking for the<br/><span>Right Liver Care?</span>",
  content: "Get expert guidance to understand your condition and explore the treatment options available to you.",
  link: "https://appointments.relainstitute.com/",
  linkText: "Consult a Liver Specialist",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg",
};

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} width={55} />
      <ImageContent ImageContentData={ImageContentData} />
      <ContentWithBg ContentWithBgData={ContentWithBgData} />
      <Specialities id="specialities" SpecialitiesData={SpecialitiesData} />
      <Cta CtaData={CtaData} paddingTop={0} />
    </>
  );
}
