'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";

const heroSectionData = {
  title: "Clinical Hematology, BMT and Cellular Therapy",
  content: "The Department of Clinical Hematology, Bone Marrow Transplant (BMT) & Cellular Therapy is dedicated to delivering high-quality, holistic care for patients with both benign and malignant blood disorders.",
  image: "../department-images/clinical-haematology-bmt-and-cellular-therapy/clinical-hematology-bmt-and-cellular-therapy.png",
  expertLink:"/department/clinical-haematology-bmt-and-cellular-therapy/team"
}

const ImageContentData = {
  image: "../department-images/clinical-haematology-bmt-and-cellular-therapy/department-overview.png",
  title: "Department Overview",
text: "The Department of Clinical Hematology, Bone Marrow Transplant (BMT) &amp; Cellular Therapy is dedicated to delivering high-quality, holistic care for patients with both benign and malignant blood disorders. We believe that excellence in blood care requires precision, compassion, and seamless multidisciplinary coordination.<br/><br/>At Rela Hospital, our patients benefit from an exceptionally integrated ecosystem that brings together:<br/><br/><ul class='common_list'><li>Blood Bank</li><li>Apheresis Centre</li><li>Hematology Laboratory Services</li><li>Day Care Services</li><li>Infectious Disease Department</li><li>24×7 Critical Care Services</li></ul><br/>All housed under one roof, these services work in precise coordination to provide safe, personalised, and comprehensive hematology care."}

const CtaData = {
  title: "Diseases and Conditions",
  content: "Learn about the conditions we treat and the services offered by the Department of Clinical Hematology, BMT and Cellular Therapy at Rela Hospital.",
  link: "/department/clinical-haematology-bmt-and-cellular-therapy/diseases-and-conditions",
  linkText: "View Diseases and Conditions",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const whyRelaData = {
  image: "../department-images/clinical-haematology-bmt-and-cellular-therapy/why-rela.png",
  title: "Why Rela",
  text: "<b>Excellence in Bone Marrow Transplantation</b><br/><br/>Our strong BMT outcomes have helped many patients return to cancer-free lives. Rela’s BMT specialists treat adults and children with leukemia and a wide spectrum of blood, plasma, and bone marrow disorders. We ensure that every patient is counselled about all appropriate treatment options—including advanced and experimental therapies—so that care is tailored to their individual needs.<br/><br/>Our team manages a wide range of conditions, including:",
  list: [
    "Acute and chronic leukemias",
    "Myelodysplastic syndromes",
    "Lymphomas (Hodgkin’s and Non-Hodgkin’s)",
    "Multiple myeloma",
    "Amyloidosis and related disorders"
  ],
  bottomText: "We continually adopt the latest advancements in cancer care and research, ensuring our patients receive the most up-to-date treatment options."
}

const InfraCtaData = {
  title: "Explore Our<br/><span> Infrastructure</span>",
  content: "Our department is supported by state-of-the-art facilities, including round-the-clock critical care, blood bank, laboratory services and advanced radiology.",
  link: "/department/clinical-haematology-bmt-and-cellular-therapy/infrastructure-and-technology",
  linkText: "View Infrastructure",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

const SpecialitiesData = {
  title: "Specialities",
  text: "Explore specialised haematology services, from blood banking and laboratory investigations to apheresis, day care, infection management and critical care support.",
  buttonLink: "",
  lists: [
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Blood Bank", link: "" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Apheresis Centre", link: "" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Hematology Laboratory Services", link: "" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Day Care Services", link: "" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "Infectious Disease Department", link: "/department/infectious-disease" },
    { icon: "/assets/images/sample-ceo-icon.svg", title: "24×7 Critical Care Services", link: "" },
  ]
}

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <Cta CtaData={CtaData} />
      <ImageSpaceContent bg="gray_bg" ImageSpaceContentData={whyRelaData} />
      <DoctorsSlider link={teamLink}
        bg=""
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
      <Cta paddingTop={0} CtaData={InfraCtaData} />
      <Specialities id="specialities" bg="gray_bg" SpecialitiesData={SpecialitiesData} />
    </>
  );
}
