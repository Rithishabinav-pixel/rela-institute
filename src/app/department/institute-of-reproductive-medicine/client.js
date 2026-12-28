'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";


 const heroSectionData = {
        title:"Institute of Reproductive Medicine",
        content:"Infertility or inability to procreate, is unfortunately a major issue that is being confronted by millions of couples across the globe. Reproductive system is quite a complex structure in the human body, where physical, mental, hormonal, emotional factors should align for the reproductive health to be fully functional.",
        image:"../department-images/institute-of-reproductive-medicine/institute-of-reproductive-medicine.png",
        expertLink:"/department/institute-of-reproductive-medicine/team"
    }


        const ImageContentData = {
        image:"../department-images/institute-of-reproductive-medicine/department-overview.png",
        title:"Department Overview",
        text:"Rela Institute has set up a state-of-the-art Institute of Reproductive Medicine that provides exceptional Fertility care. We have teamed up with GBR Fertility who has 15 years of experience to provide service at Institute of Reproductive Medicine. Our Reproductive Medicine department provides advanced treatments like PGD, PGS, ERA etc., for our patients who come in advanced age and stage with multiple complications. Expectant mothers who have conceived through assisted reproductive techniques like IVF & ICSI treatment and having other health issues like previous multiple miscarriages, genetic issues, high blood pressure, diabetes, bleeding disorders, thalassemia, etc. needs comprehensive care."
    }

    const SpecialitiesData = {
  title:"Services",
  text:"Explore a range of fertility treatments and assisted reproductive techniques designed to address different reproductive needs. Our specialists guide individuals and couples through available options, from fertility evaluation to advanced treatment.",
  buttonLink:"/",  
  lists: [
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Intrauterine Insemination"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Invitro fertilization"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Intracytoplasmic sperm injection"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Laser Assisted hatching"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Freezing & Vitrification"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Donor Program"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Pre-Genetic diagnosis"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Pre-Genetic screening"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Embryo donation & adoption"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Surrogacy"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Male infertility services"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Advanced assisted reproductive techniques"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Operative Services"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Uterine Transplants"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Onco fertility & Fertility preservations"
  }
]
  }

   const CtaData = {
        title:"Looking for the<br/><span>Reproductive Care?</span>",
        content:"Get expert guidance to understand your condition and explore the treatment options available to you.",
        link:"https://appointments.relainstitute.com/",
        linkText:"Consult a Specialist",
        desktopImage:"your-care.svg",
        mobileImage:"your-care-m.svg"
    }

        const treatmentData = [
    {
   list: [
  {
    title: "Intrauterine Insemination (IUI)",
    link: "/department/institute-of-reproductive-medicine/intrauterine-insemination-iui-treatment"
  },
  {
    title: "In Vitro Fertilization (IVF)",
    link: "/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment"
  },
  {
    title: "Intracytoplasmic Sperm Injection (ICSI)",
    link: "/department/institute-of-reproductive-medicine/intracytoplasmic-sperm-injection-icsi"
  },
  {
    title: "Laser Assisted Hatching (LAH)",
    link: "/department/institute-of-reproductive-medicine/laser-assisted-hatching-lah"
  },
  {
    title: "Freezing & Vitrification",
    link: "/department/institute-of-reproductive-medicine/freezing-vitrification"
  },
  {
    title: "Donor Program",
    link: "/department/institute-of-reproductive-medicine/donor-program"
  },
  {
    title: "Pre-Genetic Diagnosis (PGD)",
    link: "/department/institute-of-reproductive-medicine/pre-genetic-diagnosis-pgd-and-pre-genetic-screening-pgs"
  },
  {
    title: "Pre-Genetic Screening (PGS)",
    link: "/department/institute-of-reproductive-medicine/pre-genetic-diagnosis-pgd-and-pre-genetic-screening-pgs"
  },
  {
    title: "Embryo Donation & Adoption",
    link: "/department/institute-of-reproductive-medicine/embryo-donation-and-surrogacy"
  },
  {
    title: "Surrogacy",
    link: "/department/institute-of-reproductive-medicine/embryo-donation-and-surrogacy"
  },
  {
    title: "Male Infertility Services",
    link: "/department/institute-of-reproductive-medicine/male-infertility-services"
  },
  {
    title: "Advanced Assisted Reproductive Techniques",
    link: "/department/institute-of-reproductive-medicine/advanced-assisted-reproductive-techniques"
  },
  {
    title: "Uterine Transplants (UTx)",
    link: "/department/institute-of-reproductive-medicine/uterine-transplants-utx"
  },
  {
    title: "Oncofertility & Fertility Preservation",
    link: "/department/institute-of-reproductive-medicine/oncofertility-fertility-preservation"
  }
    ]
    },
     
    
]


  const teamData = {
    title: "Meet Our<br/><span>Expert Team</span>",
    content: "Our experienced specialists provide personalised reproductive care, guiding you through every step of your fertility journey.",
    link: "/department/institute-of-reproductive-medicine/team",
    linkText: "Meet Our Experts",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
}


export default function Client() {
  return (
   <>
   
    <HeroSection heroSectionData={heroSectionData}/>
     <ImageContent ImageContentData={ImageContentData}/>
     <Specialities id="specialities" bg="gray_bg" SpecialitiesData={SpecialitiesData}/>
     <Cta bg="gray_bg" CtaData={CtaData} paddingTop={0}/>

     <Treatment id="treatments" 
     title="The Scope of Liver Care At Rela"
     text="Rela Institute of Liver Disease & Transplantation provides specialised care for liver, biliary and related conditions in adults and children, from medical management and surgery to liver transplantation."
     treatmentData={treatmentData}/>
      <Cta CtaData={teamData} paddingTop={0}/>

   </>
  );
}
