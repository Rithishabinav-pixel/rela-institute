'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
        title:"Plastic and Reconstructive Surgery",
        content:"Rela Hospital’s Department of Plastic and Reconstructive Surgery is able to maintain best practice healthcare and patient care outcomes by implementing the latest proven technologies and advanced models of patient care",
        image:"../department-images/plastic-and-reconstructive-surgery/plastic-and-reconstructive-surgery.png",
        expertLink:"/doctors"
    }

    const ImageContentData = {
        image:"../department-images/plastic-and-reconstructive-surgery/department-overview.png",
        title:"Department Overview",
        text:"Rela Hospital&rsquo;s Department of Plastic and Reconstructive Surgery is able to maintain best practice healthcare and patient care outcomes by implementing the latest proven technologies and advanced models of patient care. Our infrastructure and technology are the best in the field and we are intent on helping every patient who gets admitted into our facility.<br/><br/>The reconstructive facial surgery and the types of reconstructive surgery performed at Rela Hospital&rsquo;s Department of Plastic &amp; Reconstructive Surgery are designed with the individual in mind. As experts in treating the various challenges posed by the face, our surgeons are committed to creating individual result for each patient.<br/><br/>We offer advanced surgical procedures and the latest technologies, along with a wealth of specializations. We use a multidisciplinary approach to give patients the very best of care.<br/><br/>Our best plastic surgeons in Chennai are highly skilled in concentrated areas, providing patients with a wide range of expertise including breast reconstruction, cosmetic facial procedures, complete body contouring and advanced wound care.<br/><br/>Using the latest advancements in plastic surgery, we offer compassionate and comprehensive care from the initial consultation with the surgeon to recovery and follow-up."
    }

const CtaData = {
    title: "Our<br/><span>Experts</span>",
    content: "Meet and talk to our experts !",
    link: "/department/plastic-and-reconstructive-surgery/team",
    linkText: "Meet our Experts",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the advanced infrastructure and technology used by our Department of Plastic and Reconstructive Surgery.",
    link: "/department/plastic-and-reconstructive-surgery/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const treatmentData = [
    {
        title: "Facial Plastic Surgery",
        list: [
            { name: "Aesthetic surgery of Face including Face Lift", link: "" },
            { name: "Rhinoplasty", link: "" },
            { name: "Blepharoplasty", link: "" },
            { name: "Otoplasty", link: "" },
            { name: "Anti-ageing treatments namely Botox and fillers", link: "" },
        ]
    },
    {
        title: "Reconstructive Facial Surgery",
        list: [
            { name: "Following trauma, cancer resection and facial Reanimation surgery", link: "" },
        ]
    },
    {
        title: "Aesthetic Surgery",
        list: [
            { name: "Body contouring surgery including abdominoplasty (tummy tuck), and liposuction", link: "" },
            { name: "Aesthetic Breast surgeries like breast augmentation, reduction surgeries and masotopexy", link: "" },
            { name: "Gynaecomastia surgery", link: "" },
            { name: "Facial cleft reconstruction", link: "" },
        ]
    },
    {
        title: "Burns Surgery",
        list: [
            { name: "Acute burn surgery", link: "" },
            { name: "Post burn contracture surgeries", link: "" },
            { name: "Burn scar modulation and corrections", link: "" },
        ]
    },
    {
        title: "Wound care",
        list: [
            { name: "Diabetic foot surgery, diabetic foot ulcer", link: "" },
            { name: "Complex wound management", link: "" },
        ]
    },
    {
        title: "Microsurgical reconstruction",
        list: [
            { name: "Microsurgical reconstruction of oncosurgical and other defects", link: "" },
        ]
    },
];

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Cta CtaData={CtaData}/>
      <Treatment id="treatments"       treatmentType="with_links"
      bg="gray_bg"
      title="Treatments and Procedures"
      text="Rela Hospital’s Department of Plastic and Reconstructive Surgery is able to maintain best practice healthcare and patient care outcomes by implementing the latest proven technologies and advanced models of patient care."
      treatmentData={treatmentData}/>
      <Cta bg={`gray_bg`} CtaData={InfraData}/>
    </>
  );
}
