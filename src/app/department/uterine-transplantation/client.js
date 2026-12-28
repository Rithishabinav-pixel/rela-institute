'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";

const heroSectionData = {
  title: "Uterine Transplantation",
  content: "Uterine Transplantation is a very recent breakthrough in the world of reproductive medicine and organ transplant.",
  image: "../department-images/uterine-transplantation/uterine-transplantation.png",
  expertLink:"/doctors"
}

const ImageContentData = {
  image: "../department-images/uterine-transplantation/department-overview.png",
  title: "Department Overview",
  text: "<b>Uterine Transplantation</b> is a very recent breakthrough in the world of reproductive medicine and organ transplant, a boon for those girls who have not attained puberty in their life and are not having menstruation (medically called primary and secondary Amenorrhea). Absence of menstruation could be due to the underdeveloped or absence of the secondary reproductive organs. In certain cases, the periods may not start at all, despite the normal presence and functioning of secondary sexual organs in those hormonal evaluation and medical therapy can help to overcome the problem."
}

const diseasesData = {
  image: "../department-images/uterine-transplantation/diseases-and-conditions.png",
  title: "Diseases and Conditions",
  text: "There are various causes that can lead to Amenorrhea including disorders of the outflow tract related to uterus, vagina, ovaries, anterior pituitary and even problems related to <b>Central Nervous System.</b><br/><br/>One in 500 women suffer from absolute uterine factor infertility.<br/><br/>In around 20% of the cases, anatomical abnormalities can cause <b>Amenorrhea</b> while surgical correction and intervention would help them in achieving the desired results. In case of issues with the pituitary gland, hormonal therapy is suggested to get the desired results.<br/><br/>However, in severe cases like a patient diagnosed with rare Mullerian agenesis Mayer Rokitansky Küster Hauser Syndrome which affects 1 in every 4500 females during birth is a <b>congenital disorder</b>. These women are born without uterus and vagina, but ovaries are well developed and mostly normal ovulation occurs. Diagnosis is done through karyotyping and ultrasound. The treatment will start only after the patient attains the age of commencing sexual activity. <b>Vaginoplasty</b> is usual first line of treatment whereas non-surgical procedures like vaginal dilators can be done if there is enough vaginal length."
}

const CtaData = {
  title: "Explore Our<br/><span> Treatments</span>",
  content: "Learn about the Uterine Transplantation program at Rela Hospital, from evaluation to embryo transfer.",
  link: "/department/uterine-transplantation/treatments-and-procedures",
  linkText: "View Treatments and Procedures",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <ImageSpaceContent bg="gray_bg" reverse ImageSpaceContentData={diseasesData} />
      <Cta bg={`gray_bg`} paddingTop={0} CtaData={CtaData} />
    </>
  );
}
