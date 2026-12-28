'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";

const heroSectionData = {
  title: "Liver Anaesthesia and Intensive Care",
  content: "Busy schedules and bustling lives tend to push our health down in our priority list. The liver bears the brunt of such a lifestyle and the rising instances of liver-related ailments are a testament to this phenomenon.",
  image: "../department-images/liver-anaesthesia-and-intensive-care/liver-anaesthesia-and-intensive-care.png",
  expertLink:"/department/liver-anaesthesia-and-intensive-care/team"
}

const ImageContentData = {
  image: "../department-images/liver-anaesthesia-and-intensive-care/department-overview.png",
  title: "Department Overview",
  text: "Busy schedules and bustling lives tend to push our health down in our priority list. The liver bears the brunt of such a lifestyle and the rising instances of liver-related ailments are a testament to this phenomenon. Liver health is pivotal to lead a contented life making liver care and the treatment of liver-related illnesses an important aspect of medical care. Dr Rela’s Dr. Julia Wendon Liver Intensive Care Unit is one of the top hepatology divisions in the country and is equipped with state-of-the-art medical technology to provide care on par with international standards. Named after Prof. Julia Wendon, a pioneer in the field of liver critical care and our mentor; we seek to emulate her principles."
}

const liverFunctionImage = "../department-images/liver-anaesthesia-and-intensive-care/what-does-the-liver-do_.png";

const liverFunctionData = [
  { title: "Haemoglobin processing", content: "It is a processing centre for haemoglobin as the liver stores iron." },
  { title: "Glucose regulation", content: "One of the metabolic functions of the liver is the conversion of excess glucose in the blood to glycogen. Glycogen serves as energy storage and is converted back to glucose when there is a shortage." },
  { title: "Bile production", content: "Bile is a fluid made up of bile salts, bilirubin, cholesterol, water and electrolytes that are produced by the liver. It aids digestion by facilitating the breakdown and absorption of fats in the small intestine. Bile also aids in the degradation of certain proteins." },
  { title: "Nutrient Store", content: "The liver acts as a storage space for various nutrients, particularly vitamins and minerals. It functions as a reserve store of vitamins A, D, E, K, and B12 and can hold substantial quantities at a time. The liver stores iron as ferritin which is essential for the production of red blood cells. It also stores trace amounts of copper that are required by the body and releases them at appropriate conditions." },
  { title: "Blood Filtration", content: "The liver functions as a filter for the blood as it helps to remove excess amounts of hormones like estrogen from it." },
  { title: "Detoxify blood", content: "The liver also detoxifies the blood by removing external toxic components particularly those associated with drugs and alcohol." },
  { title: "Aids immune response", content: "The liver is home to a large number of Kupffer Cells that are capable of destroying foreign agents." },
  { title: "Assists blood clotting", content: "Vitamin K is essential to form the coagulants required for blood clotting. The liver facilitates clotting via bile production as it is required for vitamin K absorption." },
  { title: "Albumin production", content: "Albumin is a protein in the blood that is responsible for the transport of hormones, enzymes and proteins. It also ensures that fluid within the blood vessels does not leak out. Thus, it is a vital component of the blood serum and is produced by the liver." },
  { title: "Bilirubin regulation", content: "Bilirubin is a compound that is yellowish in colour and formed following the breakdown of haemoglobin in red blood cells. It is required for the formation of the next generation of red blood cells. The liver regulates its concentration and stores it for future use." },
  { title: "Angiotensinogen synthesis", content: "Angiotensinogen is a hormone that regulates fluid balance and blood pressure. The liver is involved in its production." }
]

const TreatmentCtaData = {
  title: "Explore Our<br/><span> Treatments</span>",
  content: "The treatment protocols for hepatic diseases vary with the type of disorder but basic principles are often similar. Medical therapy, supportive care and transplants are often employed for more serious liver conditions.",
  link: "/department/liver-anaesthesia-and-intensive-care/treatments-and-procedures",
  linkText: "View Treatments and Procedures",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const DiagnosisData = {
  bgImage: "rela-vision-bg.png",
  image: "rela-vision.png",
  title: "Diagnosis",
  text: "It is not practical to diagnose a liver disease on the basis of symptoms alone as they overlap with numerous other conditions. There are specific screening techniques that can be utilised to detect liver disease.<br/><br/>These include:",
  list: [
    "Blood tests: The idea is to measure the time it takes for blood to clot. The longer the period, the higher the likelihood of liver disease as it is involved in the clotting mechanism.",
    "Imaging tests: Non-invasive imaging technology such as ultrasounds, CT and MRI scans can be used to generate images of the liver thereby helping the doctor to make a diagnosis.",
    "Liver biopsy: This involves the removal of a tiny piece of liver tissue which is examined to determine the state of liver health."
  ]
}

const InfraCtaData = {
  title: "Explore Our<br/><span> Infrastructure</span>",
  content: "We possess a 36-bed strong liver ICU and a 24-bed liver transplant ICU specially designed to provide 24/7 adult and pediatric liver care.",
  link: "/department/liver-anaesthesia-and-intensive-care/infrastructure-and-technology",
  linkText: "View Infrastructure",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const whyRelaData = {
  image: "pu-sos.png",
  title: "Why Rela",
  text: "Acute liver failure is one of the most severe and life-threatening illnesses and requires intensive care. Dr. Rela Hospital is equipped with the latest technology to tackle the disease and our doctors are leading figures in liver treatment throughout the country. We have intensive care units that are dedicated exclusively to liver patients and our team is helmed by Professor Mohammed Rela whose extensive experience includes more than 4000 liver transplant surgeries."
}

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <Accordion
        type="image_with_accordion"
        bg="gray_bg"
        image={liverFunctionImage}
        title="What does the liver do?"
        text="The liver is a cone-shaped organ that is situated just below the rib cage. It is located on the right side of the abdominal cavity and has a characteristic reddish-brown colour. The liver weighs around 1.5 kilograms but its functionality massively outweighs its smaller size. The liver plays an indispensable part in metabolism and detoxification.<br/><br/>Its functions include:"
        AccordionData={liverFunctionData} reverse={true} />
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={TreatmentCtaData} />
      <DoctorsSlider link={teamLink}
        bg=""
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
      <FullImageContent bg={`gray_bg`}  FullImageContentData={DiagnosisData} />
      <ImageSpaceContent  ImageSpaceContentData={whyRelaData} />
      <Cta paddingTop={0} CtaData={InfraCtaData} />

    </>
  );
}
