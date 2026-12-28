'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentVectorImage from "@/app/components/DepartmentComponents/contentVectorImage/ContentVectorImage";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";

const heroSectionData = {
    title:"Department of Infectious Disease",
    content:"From your winter sniffles to notorious pneumonia, infectious diseases are one of the most common causes of ailments that haunt us.",
    image:"../department-images/infectious-disease/department-of-infectious-disease.png",
    expertLink:"/department/infectious-disease/team"
}

const ImageContentData = {
    image:"../department-images/infectious-disease/department-overview.png",
    title:"Department Overview",
    text:"From your winter sniffles to notorious pneumonia, infectious diseases are one of the most common causes of ailments that haunt us. The culprits behind these diseases are microscopic but their size belies their immense potency. Giant strides in medical research have shed light on these pathogens and have paved the way for novel treatments and recovery protocols. A good number of infectious diseases can be mitigated therapeutically and pose a fraction of the threat they did a century back. However, viral diseases such as Ebola (EVD) still prove to be elusive. Moreover, newer strains of microorganisms that could pose a threat to humans are being discovered on a daily basis making the scope of infectious diseases quite vast."
}

const transmissionImage = "../department-images/infectious-disease/what-are-infectious-diseases_.png";

const transmissionData = [
  {
    title: "Direct Contact",
    content: "This transmission occurs through direct physical contact with an infected person. This is one of the more common means of transmission."
  },
  {
    title: "Indirect Contact",
    content: "This mode of transmission occurs due to contact with an object touched by an infected person. This object could be anything from objects in the patients’ bedrooms to medical equipment."
  },
  {
    title: "Droplet Particles",
    content: (
      <>
        <p>Large droplets expelled by the patient is the carrier of pathogens here. These droplets come from the patient’s respiratory tract during coughing or sneezing. Humans within a 1-meter radius of the patient are in danger of getting infected. These droplets could enter their nasal or oral mucosa.</p>
        <br/>
        <p>Droplet particles can also facilitate transmission by indirect contact. The droplets expelled by the patient could land on objects. Some pathogens may then survive on these objects. Humans in contact with such objects are in danger of getting infected.</p>
      </>
    )
  },
  {
    title: "Airborne Particles",
    content: "Some pathogens can rest on dust and other airborne particles. Such pathogens remain suspended in the air and can travel widely along with it. Humans in this path are in danger of inhaling the pathogen and getting infected."
  },
  {
    title: "Common Vehicle",
    content: "Common vehicle transmission refers to the transmission through a polluted substance. This could be food, medication, intravenous fluid or shared equipment. Such modes of transmission pose a threat of a wide outbreak."
  },
  {
    title: "Vector Borne",
    content: "This mode of transmission refers to transmission by insects or animals."
  },
  {
    title: "Increase in Infectious Diseases",
    content: "Infectious diseases are becoming more and more common. More than 30 new diseases have broken out in 20 years. The transmission of infectious diseases is also happening at rates hitherto unheard of. Globalization, the rise in the human population, and climate changes are all factors the same. Infectious diseases dominate WHO’s list of health threats. So it’s up to us to be aware and be on the lookout for the symptoms of these diseases."
  }
];

const SymptomsData = {
    image:"../department-images/infectious-disease/symptoms-of-infectious-diseases.png",
    title:"Symptoms of Infectious Diseases",
    text:"The symptoms of infectious diseases vary based on the disease. But some common symptoms you can keep an eye out for are:",
    list:[
        "Fever",
        "Diarrhoea",
        "Fatigue",
        "Muscle Aches",
        "Coughing"
    ]
}

const SpecialitiesData = {
    title:"Specialities",
    text:"We provide specialised care for infants, children and adolescents, focusing on the diagnosis, treatment and prevention of a wide range of health conditions. Our multidisciplinary team delivers personalised, compassionate care to support every child's health, recovery and overall well-being.",
    buttonLink:"",
    lists:[
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Paediatric Infectious Diseases",
            link:"/department/paediatric-infectious-disease"
        }
    ]
}

const ContentVectorImageData = {
    title:"Diseases and Conditions",
    image:"so-about-img.png",
    list:[
        "Common cold",
        "The flu (influenza)",
        "COVID-19",
        "Strep throat",
        "Salmonella",
        "Tuberculosis",
        "Ringworm (like athlete’s foot)",
        "Fungal nail infections",
        "Giardiasis",
        "Toxoplasmosis"
    ]
}

const faqData = [
  {
    title: "Who is at risk of getting infectious diseases?",
    content: "All of us are at risk of catching an infectious disease. But people with a weakened immune system have a higher degree of risk. People in the high-risk category include:",
    list: [
      "People undergoing cancer treatment",
      "People who recently had an organ transplant",
      "People who haven’t taken vaccines against diseases",
      "Healthcare Workers",
      "AIDS Patients"
    ]
  },
  {
    title: "What are infectious diseases?",
    content: (
      <>
        <p>Infectious diseases are diseases that can spread from person to person. Infectious diseases are caused by pathogens like bacteria, viruses, fungi and parasites.</p>
        <br/>
        <p>Human to human transmission of these pathogens can happen in many ways.</p>
      </>
    )
  }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Accordion
      type="image_with_accordion"
      reverse={true}
      bg={`gray_bg`}
      image={transmissionImage}
      title="What are infectious diseases?"
      text="Infectious diseases are diseases that can spread from person to person. Infectious diseases are caused by pathogens like bacteria, viruses, fungi and parasites.<br/><br/>Human-to-human transmission of these pathogens can happen in many ways."
      AccordionData={transmissionData}/>
      <ImageSpaceContent ImageSpaceContentData={SymptomsData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" SpecialitiesData={SpecialitiesData}/>
      <ContentVectorImage bg={`gray_bg`} ContentVectorImageData={ContentVectorImageData}/>
      <Accordion positionStyle={`single`} title="Frequently Asked Questions" cardBg="gray" AccordionData={faqData}/>
    </>
  );
}
