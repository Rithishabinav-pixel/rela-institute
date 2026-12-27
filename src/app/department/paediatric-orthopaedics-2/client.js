'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";

const heroSectionData = {
    title:"Department of Paediatric Orthopaedics",
    content:"Kids are not small adults. Their orthopaedic problems and their solutions require special and unique expertise. Institute of Orthopaedics has a qualified full time paediatric orthopaedic specialist to deliver high quality paediatric orthopaedic care.",
    image:"../department-images/paediatric-orthopaedics-2/department-of-paediatric-orthopaedics.png",
    expertLink:"/department/paediatric-orthopaedics-2/team"
}

const ImageContentData = {
    image:"../department-images/paediatric-orthopaedics-2/department-overview.png",
    title:"Department Overview",
    text:"Kids are not small adults. Their orthopaedic problems and its solutions require special and unique expertise. Institute of Orthopaedics has a qualified full time paediatric orthopaedic specialist to deliver high quality paediatric orthopaedic care. The unit specialises in treating paediatric trauma, acquired and congenital limb deformities<br/><br/>Whether it&rsquo;s a broken arm, a sports-related injury or the most complex condition, our children&rsquo;s orthopaedic department is committed to providing comprehensive and compassionate care for paediatric, adolescent, and young adult patients. We are committed to providing the best possible care for every child we treat.<br/><br/>In our specialty programs and clinics, we treat the full spectrum of orthopaedic conditions &ndash; ranging from fractures and sports-related injuries to scoliosis, hip conditions, brachial plexus and cerebral palsy. We blend cutting-edge treatments and surgical approaches (when needed) with prompt, family-centred care. Our advanced imaging capabilities help us provide the most accurate diagnosis.<br/><br/>Our treatments and innovations have evolved over the time but our philosophy has never changed: to relentlessly provide the best orthopaedic care and patient service possible in order to improve the quality of life for our patients. We&rsquo;re here for your family and are committed to support you every step of the way."
}

const ServicesData = {
    image:"../department-images/paediatric-orthopaedics-2/paediatric-orthopaedics-services.png",
    title:"Paediatric Orthopaedics Services",
    text:"PAEDIATRIC orthopedists use many techniques, including observation of growth, physical therapy, braces, and splints, and occasionally surgery, to treat various conditions like congenital deformities, injuries, neurological disorders, and scoliosis.<br/><br/>Paediatric orthopaedics services:",
    list:[
        "24/7 Fracture service",
        "Limb length and deformity correction",
        "Cerebral palsy",
        "Clubfoot &amp; Hip dysplasia",
        "Fracture related complications",
        "Growth modulation"
    ]
}

const achievementImage = "../department-images/paediatric-orthopaedics-2/achievements.png";

const achievementData = [
  {
    title: "Paediatric Orthopaedic Urgent Care Clinic",
    content: "A daily clinic dedicated to seeing children with injuries and musculoskeletal problems that require prompt evaluation and care."
  },
  {
    title: "Children congenital and acquired foot and ankle disorders (Happy feet program)",
    content: "To provide comprehensive and focussed care for various foot and ankle disorders and deformities like clubfoot, vertical talus, flatfoot and more."
  },
  {
    title: "Bone and Soft Tissue Tumor Program",
    content: "Combining the expertise of orthopaedic oncology service to provide medical and surgical care for children and adolescents with benign or malignant bone and soft tissue tumors."
  },
  {
    title: "Brachial Plexus Program",
    content: "Provides comprehensive care for children with acute and chronic brachial plexus palsies with residual shoulder disorders and contractures."
  },
  {
    title: "Cerebral Palsy Program",
    content: "Provides interdisciplinary, state-of-the-art evaluation and treatment of children with a variety of neuromuscular conditions including static encephalopathy, progressive neuromuscular conditions and congenital anomalies."
  },
  {
    title: "Child and Young Adult Hip Preservation Program",
    content: "Offers internationally recognised expertise for treating hip disorders in children, adolescents and young adults like hip dysplasia (DDH), perthes, SCFE and hip deformities."
  },
  {
    title: "Limb reconstruction and growth modulation Program",
    content: "Offers services focussed on limb reconstruction for various congenital, post traumatic and post infective limb deformities and lime length discrepancies."
  }
];

const InfraData = {
    title: "Infrastructure<br/><span>&amp; Technology</span>",
    content: "At the department of paediatric orthopaedics, we are committed to deliver excellence in children care through various services and technologies.",
    link: "/department/paediatric-orthopaedics-2/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={ServicesData}/>
      <Accordion
      cardBg={`gray`}
      type="image_with_accordion"
      image={achievementImage}
      title="Achievements"
      AccordionData={achievementData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={InfraData}/>
    </>
  );
}
