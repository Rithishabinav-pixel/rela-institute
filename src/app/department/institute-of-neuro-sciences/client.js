'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";

const heroSectionData = {
  title: "Institute of Neuro Sciences",
  content: "Advanced. Integrated. Patient-Centred. Our Institute of Neuro Sciencess brings together a highly specialised, multidisciplinary team offering advanced surgical expertise, critical care, precision diagnostics, and structured recovery pathways.",
  image: "../department-images/institute-of-neuro-sciences/institute-of-neuro-sciences.png",
  expertLink:"/department/institute-of-neuro-sciences/team"
}

const ImageContentData = {
  image: "../department-images/institute-of-neuro-sciences/department-overview.png",
  title: "Department Overview",
  text: "Advanced. Integrated. Patient-Centred.<br/><br/>Our Institute of Neuro Sciencess brings together a highly specialised, multidisciplinary team offering advanced surgical expertise, critical care, precision diagnostics, and structured recovery pathways. With subspecialists covering every branch of Neuro Sciencess, we deliver comprehensive, outcome-driven care tailored to each patient."
}

const TreatmentsCtaData = {
  title: "Explore Our<br/><span> Treatments</span>",
  content: "From Deep Brain Stimulation and endovascular neurosurgery to epilepsy surgery and skull base tumour care, supported by a dedicated neuropathology laboratory for precision diagnostics.",
  link: "/department/institute-of-neuro-sciences/treatments-and-procedures",
  linkText: "View Treatments and Procedures",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const ContentWithBgData = {
  bgImage: "../department-images/institute-of-neuro-sciences/neurocritical-care-&-acute-neuro-services.png",
  title: "Neurocritical Care &amp; Acute Neuro Services",
  text: "A fully equipped and specialized Neurocritical Care Unit handling:",
  list1Title: "Neuroemergency &amp; Critical Care",
  list: [
    "Acute ischemic stroke with rapid triage for",
    "Mechanical Thrombectomy",
    "IV thrombolysis",
    "Subarachnoid &amp; intracerebral haemorrhage",
    "Large vessel occlusion stroke (ELVO)",
    "Traumatic brain injury (TBI)",
    "Status epilepticus",
    "Severe neuromuscular respiratory failure",
    "Post-operative cerebrovascular &amp; brain tumour care"
  ]
}

const InfraCtaData = {
  title: "Explore Our<br/><span> Infrastructure</span>",
  content: "Advanced monitoring and technology including multimodal neuromonitoring, continuous EEG, point-of-care ultrasound, transcranial Doppler and high-end neuroimaging with 24/7 endovascular &amp; neurosurgical support.",
  link: "/department/institute-of-neuro-sciences/infrastructure-and-technology",
  linkText: "View Infrastructure",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const SpecialitiesData = {
  title: "Specialities",
  text: "Explore specialised neurological and neurosurgical care for conditions affecting the brain, spine, nerves and movement, with dedicated services for adults and children.",
  buttonLink: "",
  lists: [
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Neurology", link: "/department/neurology" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Neurosurgery", link: "/department/neurosurgery" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Neuro Spine", link: "/department/neuro-spine" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Paediatric Neurology", link: "/department/institute-of-advanced-paediatrics/paediatric-neurology" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Rela Centre For Mobility & Movement", link: "/department/rela-centre-for-mobility-movement" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Center For Hearing, Communication & Swallow Sciences", link: "/department/centre-for-hearing-communication-swallow-sciences" },
  ]
}

const faqData = [
  {
    title: "What are the different types of neuro treatment?",
    content: "There are several different types of neuro treatment, including medication, surgery, rehabilitation, and therapy."
  },
  {
    title: "What medications are used to treat neurological disorders?",
    content: "Medications used to treat neurological disorders can include pain relievers, anticonvulsants, antidepressants, antipsychotics, and other drugs. The specific medication used will depend on the type and severity of the condition being treated."
  },
  {
    title: "What is rehabilitation for neurological conditions?",
    content: "Rehabilitation for neurological conditions can include physical therapy, occupational therapy, and speech therapy. The goal of rehabilitation is to help the patient regain function and improve quality of life."
  },
  {
    title: "What is the role of therapy in neuro treatment?",
    content: "Therapy, such as cognitive behavioral therapy, can be an important part of neuro treatment for some patients. Therapy can help patients manage symptoms and improve their ability to function in daily life."
  },
  {
    title: "What is the prognosis for patients with neurological conditions?",
    content: "The prognosis for patients with neurological conditions can vary widely, depending on the type and severity of the condition, as well as the patient's overall health and response to treatment."
  },
  {
    title: "Are there any treatments for neurological conditions that are in development?",
    content: "Yes, there are several treatments for neurological conditions that are in development, including new medications, surgical techniques, and rehabilitation approaches. Research is ongoing to improve our understanding of neurological conditions and develop more effective treatments."
  },
  {
    title: "What is the importance of early diagnosis and treatment for neurological conditions?",
    content: "Early diagnosis and treatment of neurological conditions can be critical for improving outcomes and reducing the risk of complications. It is important for patients to seek prompt medical attention if they experience any symptoms of a neurological condition."
  },
];

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <ContentWithBg  ContentWithBgData={ContentWithBgData} />
      <DoctorsSlider link={teamLink}
      bg="gray_bg"
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
      <Cta bg="gray_bg" paddingTop={0} CtaData={TreatmentsCtaData} />

      <Specialities id="specialities"  SpecialitiesData={SpecialitiesData} />
      <Cta paddingTop={0}  CtaData={InfraCtaData} />

      <Accordion positionStyle={`single`}  bg="gray_bg" title="Frequently Asked Questions" AccordionData={faqData} />
    </>
  );
}
