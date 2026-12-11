'use client';

import ContentVectorImage from "@/app/components/DepartmentComponents/contentVectorImage/ContentVectorImage";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";


 const heroSectionData = {
        title:"Department of Cardiology",
        content:"Heart, the vital muscular organ in the human body is what defines our overall wellbeing. If you are heart healthy, it means your body’s physiology is functioning at its optimal level",
        image:"liver-transplant-hero.png",
        expertLink:""
    }

    const ImageContentData = {
        image:"pediatric-overview.png",
        title:"Department Overview",
        text:"Heart, the vital muscular organ in the human body is what defines our overall wellbeing. If you are heart healthy, it means your body’s physiology is functioning at its optimal level, aiding other organs, and is in fact striking a perfect balance between the physical and mental wellbeing too. Heart is not just an organ that pumps oxygen rich blood through the body but is also undeniably an epicentre of your emotions, which often defines your mood, temperament and bears the brunt of stress. Unfortunately, many young lives are succumbing to heart-related ailments owing to various factors and it means that this crucial organ needs that extra special care and attention, in these fast-paced lives. Cardiology, a major branch in the study of medicine deals with the diagnosis and prevention of various cardiac conditions. Precise diagnosis backed by the expert doctors; state-of-the-art facilities play an imperative role in saving a life – as each second counts. The Department of Cardiology at Dr. Rela Institute & Medical Care functions as a Centre of Excellence in Cardiac Sciences is one such incredible health facility backed by internationally acclaimed cardiologists, super trained support staff offering best practices in non-invasive and interventional procedures, along with round-the-clock comprehensive emergency services. We believe that the medical needs of every patient are different and would require tailor-made treatment plans for a complete recovery. The ‘Heart Team Approach’ followed by our experts ensures collective decision by the team for an overall care. The Department of Cardiology at Dr. Rela Institute & Medical Care offers a wide range of invasive and non-invasive both for diagnostics and intervention purposes. Read on to know more about our services."
    }

     const whyChooseData = {
        image:"pu-sos.png",
        title:"Achievements",
        text:"",
        list:[
          "Successfully completed over 800 Cath procedures since inception of the hospital, that includes 700 coronary angiograms, over 100 PTCA (angioplasty) procedures.",
          "Successfully performed Rotablation assisted PTCA procedure in chronic liver disease patient listed for transplant.",
          "Successfully performed over 40 primary PTCA procedures with average door to balloon"
        ]
    }

 const SpecialitiesData = {
  title:"Specialities",
  text:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus volutpat metus eget justo euismod, a consequat est tincidunt. Cras non ultrices leo.",
  buttonLink:"",  
  lists: [{
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Department of Paediatric Cardiology",
    link:"/department/institute-of-cardiac-sciences/heart-transplantation"
  },
  
    ]
  }

 const CtaData = {
    title: "Explore Cardiology<br/><span> Infrastructure</span>",
    content: "Discover our advanced cardiology facilities, state-of-the-art cardiac imaging systems and specialised treatment technologies designed to support accurate diagnosis, advanced cardiac procedures and comprehensive heart care.",
    link: "/department/cardiology/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};


const treatmentData = [
    {
        title: "Liver Diseases & Metabolic Conditions",
        list: [
            { title: "Primary Angioplasty", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Elective Coronary Angiography and Angioplasty", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Complex Coronary Angioplasty with Advanced Imaging Technology (IVUS & OCT)", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Chronic Total Occlusion PCI", link: "/department/cardiology/treatment-and-procedures" },
            { title: "FFR Guided PCI", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Diagnostic Cardiac Catheterisation", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Percutaneous Valvuloplasty", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Transcutaneous Aortic Valve Implantation (TAVR)", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Implantation of Pacemakers", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Implantation of Automatic Cardiac Defibrillators", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Implantation of IVC Filters", link: "/department/cardiology/treatment-and-procedures" },
            { title: "ASD/VSD/PDA/Collateral Device Closures", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Coil Closure of PDA/MAPCAs", link: "/department/cardiology/treatment-and-procedures" },
            { title: "Balloon Pulmonary/Aortic Valvuloplasty", link: "/department/cardiology/treatment-and-procedures" },
            { title: "LPA/PDA/Coarctation of Aorta: Balloon Dilation and Stenting", link: "/department/cardiology/treatment-and-procedures" },
        ]
    },
];

 const ContentVectorImageData = {
  title:"Diseases and Conditions",
  image:"so-about-img.png",
  list:[
    "Coronary Artery Disease (CAD)",
    "Heart Arrhythmias",
    "Heart Failure"
  ]
}




export default function Client() {
  return (
  <>
  
  <HeroSection heroSectionData={heroSectionData}/>
    <ImageContent ImageContentData={ImageContentData}/>
   <ImageSpaceContent reverse={true} bg={`gray_bg`} ImageSpaceContentData={whyChooseData}/>
   <Specialities SpecialitiesData={SpecialitiesData}/>
    <Cta paddingTop={0} CtaData={CtaData}/>
    <Treatment
    treatmentType=""
    bg="gray_bg"
    title="Treatments and Procedures"
    text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed maximus volutpat fermentum. Quisque pulvinar nisl tellus. Nulla facilisi. Ut sit amet justo metus."
    treatmentData={treatmentData}/>
  <ContentVectorImage ContentVectorImageData={ContentVectorImageData}/>



  </>
  );
}
