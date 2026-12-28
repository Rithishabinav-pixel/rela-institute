'use client';
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
       title:"Department of Transfusion Medicine",
       content:"Department of Transfusion Medicine at Rela Hospital provides round the clock facility with complete solutions to patients in need of blood component therapy, therapeutic apheresis, and immunohaematology laboratory diagnostics.",
       image:"../department-images/transfusion-medicine/department-of-transfusion-medicine.png",
       expertLink:"/department/transfusion-medicine/team"
   }

   const ImageContentData = {
       image:"../department-images/transfusion-medicine/department-overview.png",
       title:"Department Overview",
       text:"Department of Transfusion Medicine at Rela Hospital provides round the clock facility with complete solutions to patients in need of blood component therapy, therapeutic apheresis, and immunohaematology laboratory diagnostics. We provide high-quality patient care and hospital services in support of clinical research programs, to pursue research that contributes to our knowledge and practice of transfusion medicine and related technologies, and to provide advanced training in transfusion medicine in India. In the history and development of transfusion medicine, we will be a name that will be mentioned in prominent letters."
   }

const ImageSpaceContentData = {
    image:"../department-images/transfusion-medicine/achievements.png",
    title:"Achievements",
    list:[
        "100% component separation with universal leucodepletion.",
        "100% NAT tested blood components.",
        "Advanced IH-500 fully automated for blood grouping &amp; Typing",
        "Transfusion support given for Alloimmunized/Auto immune patients",
        "Transfusion support given for Organ transplantation and major surgeries, ABO incompatible liver transplantation",
        "Facilities available for Therapeutic Apheresis, Immunoadsorption, Autologous Peripheral blood stem cell collection, cryopreservation storage",
    ]
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the automated blood collection, apheresis and immunohaematology technology used by the Department of Transfusion Medicine.",
    link: "/department/transfusion-medicine/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const treatmentData = [
    {
        title: "Blood Donor Services",
        list: [
            { name: "Blood is collected from voluntary non-remunerated blood donors.", link: "" },
            { name: "Donor screening is done by well trained staff maintaining donor privacy and confidentiality.", link: "" },
            { name: "Well equipped with automated blood collection monitors for whole blood collection and state of the art – apheresis technology for plateletpheresis using Amicor (Fresenius Kabi)", link: "" },
        ]
    },
    {
        title: "Component Preparation facility",
        list: [
            { name: "The department is committed to ensure of safe blood and components with state-of-the-art equipment for component preparation and storage under stringent quality control conditions installed in commensurate with technological advancements in blood component preparation facility", link: "" },
            { name: "100% component separation facility", link: "" },
            { name: "Universal Leukodepletion using inline blood bags ensuring the best practices in the country.", link: "" },
        ]
    },
    {
        title: "Immunohematology Laboratory",
        html: "<p>The immunohematology reference laboratory services</p><p>equipped with fully automated IH-500 Analyser using gel card technology which will help in solving complex immune-hematological problems which may arise either due to previous pregnancy, transfusion or transplantation as well as autoimmune diseases.</p><p>Battery of tests-</p><ul><li>blood grouping,</li><li>antiglobulin tests,</li><li>Antibody identification,</li><li>Antibody titration – (Iso-agglutinins ABO) &amp; Rh</li><li>extended red cell antigen typing,</li><li>Red cell elution and adsorption studies</li></ul>"
    },
    {
        title: "Infectious disease screening Laboratory",
        list: [
            { name: "Fully automated 4th generation Chemiluminscence Assay (Abott) for mandatory tests i.e. HIV 1&2, HBsAg and HCV.", link: "" },
            { name: "ID- NAT facility is also available as an extra safety layer to ensure blood safety. Most trusted technology for molecular testing of blood donors for HIV, HBV and HCV", link: "" },
        ]
    },
    {
        title: "Therapeutic Apheresis",
        list: [
            { name: "Plasma Exchange", link: "" },
            { name: "Red cell Exchange", link: "" },
            { name: "Peripheral stem cell collection", link: "" },
            { name: "LDL Apheresis", link: "" },
            { name: "Immunoadsorption using Specific Columns in ABO incompatible solid organ transplants.", link: "" },
        ],
        text: "The therapeutic use of apheresis technology is done to remove disease causing substances or blood components and providing supportive and therapeutic solutions using state of the art apheresis equipment. We are involved in advances in transfusion medicine."
    },
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={ImageSpaceContentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={InfraData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg=""
      cardBg={`gray_bg`}
      title="Treatments and Procedures"
      text="Some of the treatments and procedures supported by the transfusion medicine division are:"
      treatmentData={treatmentData}/>
    </>
  );
}
