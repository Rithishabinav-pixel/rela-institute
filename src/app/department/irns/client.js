'use client';

import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import IconBoxGrid from "@/app/components/DepartmentComponents/IconBoxGrid/IconBoxGrid";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";




 const heroSectionData = {
        title:"Intestinal Rehabilitation and Nutrition Support",
        content:"Transforming Lives with Comprehensive Care for Intestinal Failure and Related Conditions",
        image:"../department-images/irns/intestinal-rehabilitation-and-nutrition-support.png",
        expertLink:"/doctors"
    }

      const ImageContentData = {
        image:"../department-images/irns/department-overview.png",
        title:"Department Overview",
        text:"The Centre of Excellence for Intestinal Rehabilitation and Nutrition Support (IRNS) proudly announces its launch at Rela Hospital in Chennai, India. As the first such facility in India, our dedicated centre offers comprehensive care for infants, children, and adolescents with intestinal failure and related complex gastrointestinal conditions. With advanced medical technology, multidisciplinary expertise, and a compassionate approach, we address the unique challenges faced by our patients, aiming to become a beacon of hope for families across India and neighbouring countries."
    }

     const ContentWithBgData = {
        bgImage:"../department-images/irns/vision-of-the-centre.png",
        title:"Vision of the Centre",
        text:"Our mission at the IRNS is to improve outcomes and enhance the quality of life for children affected by severe intestinal disorders. By integrating surgical, nutritional, and medical expertise, we strive to:",
        list: [
  "Provide cutting-edge care for children with intestinal failure.",
  "Optimize parenteral and enteral nutrition strategies to promote growth and development.",
  "Enable patients to achieve independence from artificial nutrition wherever possible, through intestinal adaptation and advanced therapies.",
  "Offer highly specialised intestinal surgery, including intestinal transplant and intestinal lengthening procedures.",
  "Provide comprehensive family support, empowering caregivers with the knowledge and tools to effectively manage their child’s condition."
],
        link:"https://appointments.relainstitute.com/"
    }

     const ImageSpaceContentData = {
      image:"../department-images/irns/our-integrated-care-approach.png",
      title:"Our Integrated Care Approach",
      text:"At the IRNS, we adopt a comprehensive and multidisciplinary care model to address the unique needs of patients with intestinal failure. Our approach includes:",
      list: [
  "Expertise from surgeons, gastroenterologists, dietitians, and nursing specialists.",
  "Advanced therapies and medical technology to optimize patient outcomes.",
  "Collaborative care with partner healthcare facilities to ensure a seamless continuum of care.",
  "Management of home parenteral nutrition (HPN) for ongoing support."
],
    }

      const IconBoxGridData = {
        title:"Conditions Treated",
        text:"Our Centre of Excellence specializes in treating a range of complex gastrointestinal conditions, including:",
        cards: [
  {
    icon: "expertise.svg",
    title: "Chronic Intestinal Pseudo-Obstruction",
    text: "Addressing chronic intestinal motility disorders."
  },
    {
    icon: "expertise.svg",
    title: "Gastroschisis",
    text: "Treating congenital abdominal wall defects."
  },
  {
    icon: "expertise.svg",
    title: "Hirschsprung Disease",
    text: "Treating congenital conditions affecting the colon."
  },
  {
    icon: "expertise.svg",
    title: "Inflammatory Bowel Disease",
    text: "Managing chronic inflammation of the digestive tract."
  },
  {
    icon: "expertise.svg",
    title: "Omphalocele",
    text: "Treating congenital abdominal wall defects."
  },
  {
    icon: "expertise.svg",
    title: "Short Bowel Syndrome",
    text: "Managing nutrient absorption challenges due to a shortened intestine."
  }
]
    }

      const ServicesData = {
      image:"../department-images/irns/our-services.png",
      title:"Our Services",
      text:"Explore our specialized services at the IRNS:",
      list: [
  "<b>Advanced Intestinal Surgery:</b> Offering procedures such as intestinal transplant and intestinal lengthening.",
  "<b>Nutritional Support:</b> Optimizing parenteral and enteral nutrition strategies for growth and development.",
  "<b>Family Support:</b> Empowering caregivers with education and resources.",
  "<b>Comprehensive Care:</b> Addressing conditions like short bowel syndrome, intestinal pseudo-obstruction, and Hirschsprung’s disease."
],
    }

    const CtaData = {
        title:"Looking for the<br/><span>Right Experts?</span>",
        content:"Meet and talk to our IRNS specialists to gain clarity and peace of mind!",
        link:"/doctors",
        linkText:"Consult a Specialist",
        desktopImage:"your-care.svg",
        mobileImage:"your-care-m.svg"
    }


    const SpecialitiesData = {
  title:"Advanced Treatment Options For Better Heart Health",
  text:"Every cardiac condition needs a different approach. Our specialists work together to identify suitable medical and surgical treatments for each patient.",
  buttonLink:"",  
  lists: [
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Gastroenterology, Hepatology and Transplantation",
    link: "/department/institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatric Intensive Care Unit",
    link: "/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Pediatric Surgery and Urology",
    link: "/department/institute-of-advanced-paediatrics/pediatric-surgery-and-urology"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Department of Clinical Nutrition",
    link: "/department/department-of-clinical-nutrition"
  }
]
  }


export default function Client() {
  return (
  <>
  
  <HeroSection heroSectionData={heroSectionData}/>
    <ImageContent ImageContentData={ImageContentData}/>
    <ContentWithBg ContentWithBgData={ContentWithBgData}/>
    <ImageSpaceContent ImageSpaceContentData={ImageSpaceContentData}/>
    <IconBoxGrid bgType="gray_bg" cardStyle="threeCard" IconBoxGridData={IconBoxGridData}  />
    <ImageSpaceContent reverse={true} ImageSpaceContentData={ServicesData}/>
    <Cta CtaData={CtaData} paddingTop={0}/>
    <Specialities id="specialities" bg="gray_bg" SpecialitiesData={SpecialitiesData}/>
  </>
  );
}
