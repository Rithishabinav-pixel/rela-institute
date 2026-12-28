'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";

const heroSectionData = {
  title: "Institute of Cancer Centre",
  content: "“Cancer is Curable If Treated Early” – Rela Hospital understands that the road to free oneself from Cancer is the most difficult to travel through.",
  image: "../department-images/institute-of-cancer-centre/institute-of-cancer-centre.png",
  expertLink: "/department/institute-of-cancer-centre/team"
}

const ImageContentData = {
  image: "../department-images/institute-of-cancer-centre/department-overview.png",
  title: "Department Overview",
  text: "“CANCER IS CURABLE IF TREATED EARLY”<br/><br/>Rela Hospital understands that the road to free oneself from Cancer is the most difficult to travel through. That is why with the strong motivation of our trained healthcare professionals, we are directing our entire focus on improving the patient’s quality of life. Adding a boon to the existing patient-care centre is the Rela Cancer Centre, our latest unit that will outgrow the standards of safe treatment through innovation and compassion to ensure we stand by your side so that you are not left alone in this battle. Your successful cure is the ultimate destination.<br/><br/>An oncologist is a doctor who treats cancer and provides medical care for a person diagnosed with cancer. An oncologist may also be called a cancer specialist."
}

const treatmentData = [
  {
    title: "Cancer treatment at Rela",
    text: "Cancer treatment can effectively control the spread of cancer and prevent its recurrence through <b>medical oncology, surgical oncology, and radiation oncology.</b> These specialised fields work together to remove, kill or damage the cancerous cells in the affected body area."
  },
  {
    title: "Medical oncology",
    text: "Medical oncology focuses on the use of systemic therapies such as chemotherapy, hormone therapy, and targeted therapy to treat cancer. Chemotherapy uses drugs to destroy cancer cells while preserving healthy cells. Hormone therapy is used to treat cancers such as breast cancer and prostate cancer that are sensitive to hormones. Targeted therapy uses drugs that target specific molecules or pathways that are involved in cancer cell growth and survival."
  },
  {
    title: "Surgical oncology",
    text: "Surgical oncology involves the removal of tumors and other cancerous tissues through surgical procedures. This can include procedures such as lumpectomy, mastectomy, or the removal of organs such as the liver or lungs. Surgical oncologists work closely with medical oncologists and radiation oncologists to determine the best approach for each patient."
  },
  {
    title: "Radiation Oncology",
    text: "Radiation oncology uses high-energy radiation to kill cancer cells and shrink tumors. This may involve external beam radiation therapy or brachytherapy, which involves the placement of radioactive sources inside the body near the tumor. Radiation therapy can be used alone or in combination with other treatments such as surgery or chemotherapy."
  },
  {
    title: "We also offer advanced treatment options including:",
    list: [
      "Allogenic Bone Marrow Transplantation (Matched Related, Matched Unrelated, and Haploidentical) for high-risk and relapsed leukemias and lymphomas.",
      "Autologous BMT for lymphoma, neuroblastoma, Ewing sarcoma.",
      "Immunotherapy for selected cancers."
    ]
  }
]

const ServicesData = {
  image: "../department-images/institute-of-cancer-centre/services-1.png",
  bgImage: "../department-images/institute-of-cancer-centre/services.png",
  title: "Services",
  text: "Rela’s multispeciality hospital offers state-of-the-art preventive, diagnostic, therapeutic, and interventional oncology services. In addition, we are reputed to have the best oncologists in Chennai, Tamil Nadu.<br/><br/><b>Paediatric Oncology</b><br/>The team of Paediatric Cancer specialists offers holistic care for children, adolescents, and young adults with all types of cancers. Cancers in children are unique, and we understand their special needs, providing them with comprehensive, compassionate care from diagnosis through recovery. All children newly diagnosed with cancer are evaluated, discussed in a multidisciplinary tumour board, and chemotherapy is instituted as per international standard protocols. The various childhood cancers treated include:",
  list: [
    "Blood cancers (Leukemia) like Acute lymphoblastic leukaemia, Acute myeloid leukaemia.",
    "Lymphomas – Hodgkin’s and Non-Hodgkin’s lymphoma.",
    "Bone cancers – Ewing’s sarcoma, Osteosarcoma.",
    "Liver cancer – hepatoblastoma.",
    "Cancers of the kidney – Nephroblastoma (Wilms tumour).",
    "Neuroblastoma.",
    "Rhabdomyosarcoma and other soft tissue sarcomas.",
    "Germ cell tumours.",
    "Brain tumours."
  ]
}

const InfraData = {
  title: "Explore Our<br/><span> Infrastructure</span>",
  content: "Discover the TrueBeam radiotherapy system, PET-CT imaging and mammography technology available at Rela Hospital's Institute of Cancer Centre.",
  link: "/department/institute-of-cancer-centre/infrastructure-and-technology",
  linkText: "View Infrastructure",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const whyRelaData = {
  image: "../department-images/institute-of-cancer-centre/why-rela.png",
  title: "Why Rela",
  text: "Not all cancers are identical, so we strive to provide individualistic patient care. Despite being built with advanced technology, patients will be treated under a team of Expert oncologists trained to make every decision by keeping a patient’s safety in mind. As a result, the treatments are always customised to provide specialised care to our patients."
}

const SpecialitiesData = {
  title: "Specialities",
  text: "Our cancer care services bring together medical, surgical and radiation oncology, along with specialised expertise across different cancer types and treatment needs.",
  buttonLink: "",
  lists: [
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Clinical Haemato Oncology", link: "/department/clinical-haematology-bmt-and-cellular-therapy" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Medical Oncology", link: "/department/medical-oncology" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Paediatric Haematology, Oncology & Bone Marrow Transplantation", link: "/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Radiation Oncology", link: "/department/radiation-oncology" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Surgical Oncology", link: "/department/surgical-oncology" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Nuclear Medicine", link: "/department/nuclear-medicine" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Gastrointestinal Oncology", link: "" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Gynaecologic Oncology", link: "" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Centre For Hearing, Communication & Swallow Sciences", link: "/department/centre-for-hearing-communication-swallow-sciences" },
  ]
}

const faqData = [
  {
    title: "what is Surgical Oncology",
    content: "Multidisciplinary care is a priority for the Division of Surgical Oncology in the fight against cancer. To guarantee that our patients receive the greatest treatments and care, our skilled surgeons collaborate with medical oncologists, radiation oncologists, pathologists, and other medical team members. They are experts in treating different types of cancer."
  },
  {
    title: "What are the three types of treatment for cancer?",
    list: ["Surgery", "Chemotherapy", "Radiation treatment"]
  },
  {
    title: "Which cancers can be cured?",
    content: "5 Curable Cancers are -",
    list: ["Prostate Cancer", "Thyroid Cancer", "Testicular Cancer", "Melanoma", "Breast Cancer - Early Stage"]
  },
  {
    title: "What is the latest treatment for cancer?",
    content: "The latest cancer treatment method, called immunotherapy, targets cancer cells with the immune system. For some patients, interventional radiology offers an alternative to surgery by utilising less invasive procedures involving needles and catheters."
  },
  {
    title: "Can Stage 4 cancer be cured?",
    content: "Cancer in stage 4 is typically incurable. Additionally, it is unlikely that the cancer can be totally cured because by the time it is identified, it has typically spread throughout the body. Treatment aims to prolong life and enhance your quality of life."
  },
  {
    title: "Can cancer be cured completely?",
    content: "The type and stage of a person’s cancer, the sort of treatment they can receive, and other factors all affect whether or not their cancer can be cured. Different malignancies have varying chances of being cured. But every cancer requires a unique approach to treatment."
  },
]

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <Treatment id="treatments" 
        treatmentType="with_links"
        bg="gray_bg"
        title="Treatments and Procedures"
        text="Explore a range of cancer treatment options, including medical, surgical and radiation oncology, alongside advanced therapies tailored to different cancer types and patient needs."
        treatmentData={treatmentData} />
      <Cta bg={`gray_bg`} paddingTop={0} CtaData={InfraData} />

      <FullImageRightContent FullImageRightContentData={ServicesData} />
      <ImageSpaceContent reverse={true} bg="gray_bg" ImageSpaceContentData={whyRelaData} />
      <DoctorsSlider link={teamLink}
        bg=""
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
      <Specialities id="specialities" bg={`gray_bg`}  SpecialitiesData={SpecialitiesData} />
      <Accordion positionStyle="single"cardBg={`gray`} title="Frequently Asked Questions" AccordionData={faqData} />
    </>
  );
}
