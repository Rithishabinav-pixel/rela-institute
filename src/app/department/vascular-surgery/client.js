'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";

const heroSectionData = {
  title: "Vascular Surgery",
  content: "The world runs on a supply chain that brings us essential goods. The human body is no different and its supply chain is the vascular system.",
  image: "../department-images/vascular-surgery/vascular-surgery.png",
  expertLink:"/department/vascular-surgery/team"
}

const ImageContentData = {
  image: "../department-images/vascular-surgery/department-overview.png",
  title: "Department Overview",
  text: "The world runs on a supply chain that brings us essential goods. The human body is no different and its supply chain is the vascular system. A collection of blood vessels of varying sizes, this integrated network circulates essential nutrients and oxygen to the cells of the body for energy generation. They also remove waste compounds and regulate body temperature.<br/><br/>Also known as the circulatory system, it is a vital component of the human body as every functional system depends on the vascular system. Naturally, keeping it healthy is a top priority. Vascular surgery is an effective procedure employed to achieve this."
}

const whatIsVascularSurgeryData = {
  image: "../department-images/vascular-surgery/what-is-vascular-surgery_.png",
  title: "What is Vascular Surgery?",
  text: "The circulatory system or vascular system is made up of arteries and veins. They do a very important job of transporting blood across the body. Sometimes, a blood clot develops or there is a buildup of plaque restricting blood flow. This blockage can lead to severe complications if left untreated.<br/><br/>Vascular surgery is a surgical sub-speciality that treats such problems in the vascular system."
}

const TreatmentCtaData = {
  title: "Explore Our<br/><span> Treatments</span>",
  content: "Learn about the conditions treated by vascular surgery and the non-surgical and surgical treatments and procedures available at Rela Hospital.",
  link: "/department/vascular-surgery/treatments-and-procedures",
  linkText: "View Treatments and Procedures",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const diagnosisImage = "../department-images/vascular-surgery/diagnosis.png";

const diagnosisData = [
  {
    title: "Ankle Brachial Index",
    content: "This test helps understand the severity of PAD ( Peripheral Artery Disease). This test is done by measuring the blood pressure in both arms and ankles. These are then compared."
  },
  {
    title: "Ultrasound Scans",
    content: "Ultrasound Scans help diagnose various conditions. Using sound waves pictures of blood vessels are made. Diseases diagnosed using ultrasound are:-",
    list: [
      "Aneurysms",
      "Carotid Artery Disease",
      "Varicose Vein."
    ]
  }
]

const InfraCtaData = {
  title: "Explore Our<br/><span> Infrastructure</span>",
  content: "Rela Hospital’s vascular surgical department houses the very best in medical equipment, from High-Tech labs that diagnose conditions accurately to the latest surgical equipment.",
  link: "/department/vascular-surgery/infrastructure-and-technology",
  linkText: "View Infrastructure",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const whyRelaData = {
  image: "../department-images/vascular-surgery/why-rela.png",
  title: "Why Rela",
  text: "<b>Our Expertise</b><br/>Rela Hospital is proud to be the home for a vascular surgery department that is at par with international standards. Comprising top-notch surgeons, courteous support staff and state-of-the-art equipment, we are one of the premier institutions in the region.<br/><br/>Our medical professionals conduct thousands of vascular surgeries annually and possess years of experience in treating vascular diseases. From accurate diagnosis to effective treatments, our experts ensure you get the best care.<br/><br/>With our experts by your side, you can rest without fear. We will ensure that you get back on your feet in no time.<br/><br/>A prime vascular system is essential for long and fulfilling life. We understand the importance of vascular health and will always be by your side in the quest for a higher quality of life."
}

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <ImageSpaceContent bg="gray_bg" reverse ImageSpaceContentData={whatIsVascularSurgeryData} />
      <Cta bg="gray_bg" paddingTop={0} CtaData={TreatmentCtaData} />
      <DoctorsSlider link={teamLink}
        bg=""
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
      <Accordion
        type="image_with_accordion"
        bg="gray_bg"
        image={diagnosisImage}
        title="Diagnosis"
        text="To diagnose a patient’s disease, a vascular surgeon checks medical history and lifestyle. And then based on the patient’s symptoms, the surgeon may carry out some physical tests.<br/><br/>Extra tests done for diagnosing vascular diseases include:"
        AccordionData={diagnosisData} />
      <Cta bg="gray_bg" paddingTop={0} CtaData={InfraCtaData} />
      <ImageSpaceContent ImageSpaceContentData={whyRelaData} />
    </>
  );
}
