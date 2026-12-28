'use client';

import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";

const heroSectionData = {
    title:"Welcome to the Centre of Excellence for Intestinal Rehabilitation and Nutrition Support (IRNS)",
    content:"Transforming Lives with Comprehensive Care for Intestinal Failure and Related Conditions",
    image:"../department-images/intestine-rehabilitation-unit/welcome-to-the-centre-of-excellence-for-intestinal-rehabilitation-and-nutrition-support-(irns).png",
    expertLink:"/department/intestine-rehabilitation-unit/team"
}

const ImageContentData = {
    image:"../department-images/intestine-rehabilitation-unit/department-overview.png",
    title:"Department Overview",
    text:"The Centre of Excellence for Intestinal Rehabilitation and Nutrition Support (IRNS) proudly announces its launch at Rela Hospital in Chennai, India. As the first such facility in India, our dedicated centre offers comprehensive care for infants, children, and adolescents with intestinal failure and related complex gastrointestinal conditions. With advanced medical technology, multidisciplinary expertise, and a compassionate approach, we address the unique challenges faced by our patients, aiming to become a beacon of hope for families across India and neighbouring countries."
}

const VisionData = {
    bgImage:"../department-images/intestine-rehabilitation-unit/vision-of-the-centre.png",
    title:"Vision of the Centre",
    text:"Our mission at the IRNS is to improve outcomes and enhance the quality of life for children affected by severe intestinal disorders. By integrating surgical, nutritional, and medical expertise, we strive to:",
    list:[
        "Provide cutting-edge care for children with intestinal failure.",
        "Optimize parenteral and enteral nutrition strategies to promote growth and development.",
        "Enable patients to achieve independence from artificial nutrition wherever possible, through intestinal adaptation and advanced therapies.",
        "Offer highly specialised intestinal surgery, including intestinal transplant and intestinal lengthening procedures.",
        "Provide comprehensive family support, empowering caregivers with the knowledge and tools to effectively manage their child’s condition."
    ]
}

const IntegratedCareData = {
    image:"../department-images/intestine-rehabilitation-unit/our-integrated-care-approach.png",
    title:"Our Integrated Care Approach",
    text:"At the IRNS, we adopt a comprehensive and multidisciplinary care model to address the unique needs of patients with intestinal failure. Our approach includes:",
    list:[
        "Expertise from surgeons, gastroenterologists, dietitians, and nursing specialists.",
        "Advanced therapies and medical technology to optimize patient outcomes.",
        "Collaborative care with partner healthcare facilities to ensure a seamless continuum of care.",
        "Management of home parenteral nutrition (HPN) for ongoing support."
    ]
}

const ConditionsData = {
    title:"Conditions Treated",
    text:"Our Centre of Excellence specializes in treating a range of complex gastrointestinal conditions, including:",
    image:"../department-images/intestine-rehabilitation-unit/conditions-treated.png",
    mobileImage:"../department-images/intestine-rehabilitation-unit/conditions-treated-1.png",
    splitList:[
        {
            list:[
                "Chronic Intestinal Pseudo-Obstruction: Addressing chronic intestinal motility disorders.",
                "Gastroschisis: Treating congenital abdominal wall defects.",
                "Hirschsprung Disease: Treating congenital conditions affecting the colon.",
                "Inflammatory Bowel Disease: Managing chronic inflammation of the digestive tract.",
                "Omphalocele: Treating congenital abdominal wall defects.",
                "Short Bowel Syndrome: Managing nutrient absorption challenges due to a shortened intestine."
            ]
        }
    ]
}

const ServicesData = {
    image:"../department-images/intestine-rehabilitation-unit/our-services.png",
    title:"Our Services",
    text:"Explore our specialized services at the IRNS:",
    list:[
        "<b>Advanced Intestinal Surgery:</b> Offering procedures such as intestinal transplant and intestinal lengthening.",
        "<b>Nutritional Support:</b> Optimizing parenteral and enteral nutrition strategies for growth and development.",
        "<b>Family Support:</b> Empowering caregivers with education and resources.",
        "<b>Comprehensive Care:</b> Addressing conditions like short bowel syndrome, intestinal pseudo-obstruction, and Hirschsprung’s disease."
    ]
}

const SpecialitiesData = {
    title:"Specialities",
    text:"",
    buttonLink:"",
    lists:[
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Gastroenterology, Hepatology and Transplantation", link:"/department/institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Intensive Care Unit", link:"/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Pediatric Surgery and Urology", link:"/department/institute-of-advanced-paediatrics/pediatric-surgery-and-urology" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Department of Clinical Nutrition", link:"/department/department-of-clinical-nutrition" }
    ]
}

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ContentWithBg ContentWithBgData={VisionData}/>
      <ImageSpaceContent ImageSpaceContentData={IntegratedCareData}/>
      <ContentWithBgRight bg={`gray_bg`} ContentWithBgRightData={ConditionsData}/>
      <ImageSpaceContent reverse={true} ImageSpaceContentData={ServicesData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our IRNS specialists to gain clarity and peace of mind!"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" SpecialitiesData={SpecialitiesData}/>
    </>
  );
}
