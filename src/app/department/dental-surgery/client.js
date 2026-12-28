'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/dental-surgery"

const heroSectionData = {
    title:"Department of Dental Surgery",
    content:"The service here includes hospital dentistry where comprehensive dental care is provided for medically compromised patients integrated with general medicine and other specialities.",
    image:"../department-images/dental-surgery/department-of-dental-surgery.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/dental-surgery/department-overview.png",
    title:"Department Overview",
    text:"The Department of Dental Surgery at Rela Hospital is situated in second floor alongside the several other out patient departments. Our team consists of experienced dentists and visiting consultants. We offer a wide range of services utilizing the recent advancements and technology. The service here includes hospital dentistry where comprehensive dental care is provided for medically compromised patients integrated with general medicine and other specialities. A complete dental check up is a part of several health packages available at the hospital."
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the infrastructure and technology used by our Dental Surgery department.",
    link: `${DEPT_URL}/infrastructure-and-technology`,
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const readMore = (title, text, slug) => ({
    title,
    text,
    order:"textFirst",
    list:[{ name:"Read More", link:`${DEPT_URL}/${slug}` }]
})

const treatmentData = [
  readMore("Aesthetic & Cosmetic Dentistry", "The ever-growing demand for a beautiful smile has led to many innovative and simple options for cosmetic dental problems.", "aesthetic-and-cosmetic-dentistry"),
  readMore("Conservative Dentistry- Preserving tooth structure", "As the name implies, this aspect of dentistry deals with dental cavity management and other tooth structure loss problems.", "conservative-dentistry-preserving-tooth-structure"),
  readMore("Geriatric Dentistry", "This specializes in the dental care for older and senior citizens. As they already are under various mental and physical stress, their dental management will be dealt with special care and caution.", "geriatric-dentistry"),
  readMore("Gum diseases and management- Periodontics", "Gum health is essential for a good oral hygiene. When your gums are inflamed, they become painful and bleed easily.", "gum-diseases-and-management-periodontics"),
  readMore("Oral Medicine- Diagnosis and Treatment Plan", "Diagnosis is the crucial aspect in treating any disease. Our dental team at Rela Hospital gives you the expert opinion and diagnosis with the aid of diagnostic equipment’s like Radio Visuogram (RVG), Digital OPG and CT scan.", "oral-medicine-diagnosis-and-treatment-plan"),
  readMore("Oral & Maxillofacial Surgery", "Specializes in Surgery of face, mouth, and jaws. It is an internationally recognized surgical specialty.", "oral-maxillofacial-surgery"),
  readMore("Preventive and Interceptive Dentistry", "Dental problems, if not all, some of them can be prevented if addressed early. The preventive & interceptive dentistry mainly addresses to children below 15 years of age.", "preventive-and-interceptive-dentistry"),
  readMore("Paediatric Dentistry", "Paediatric dentistry deals with oral health of infants, children and adolescents.", "paediatric-dentistry"),
  readMore("Root Canal Treatment- Endodontics", "Dental cavities when very painful are treated by an elaborate and deep debridement of the tooth and its roots.", "root-canal-treatment-endodontics"),
  readMore("Special Care Dentistry", "At Rela Hospital, our team of dentists take special care and caution in providing dental treatment to patients with medical disorders.", "special-care-dentistry"),
  readMore("Sedation Dentistry", "Are you anxious about your dental treatment. You no longer need to fear about the dentist and the dental operatory.", "sedation-dentistry"),
  readMore("Teeth replacement- Prosthodontics", "Many young and old patients suffer from missing teeth, it’s not only a cosmetic problem but also a functional loss as proper grinding and chewing are affected.", "teeth-replacement-prosthodontics"),
  readMore("Teeth Straightening- Orthodontics", "“A smile is the prettiest thing you’ll ever wear”. Hollywood smile is everybody’s dream.", "teeth-straightening-orthodontics")
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      bg="gray_bg"
      doctorsData={doctorsData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={InfraData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg=""
      cardBg={`gray_bg`}
      title="Treatments and Procedures"
      treatmentData={treatmentData}/>
    </>
  );
}
