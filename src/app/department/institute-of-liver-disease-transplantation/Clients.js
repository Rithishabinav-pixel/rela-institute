"use client"

import ContentWithBg from '@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg'
import Cta from '@/app/components/DepartmentComponents/Cta/Cta'
import HeroSection from '@/app/components/DepartmentComponents/HeroSection/HeroSection'
import IconCardWithDoctor from '@/app/components/DepartmentComponents/IconCardWithDoctor/IconCardWithDoctor'
import ImageContent from '@/app/components/DepartmentComponents/ImageContent/ImageContent'
import React, { useEffect, useState } from 'react'
import style from './style.module.css'
import Image from 'next/image'
import IconBoxGrid from '@/app/components/DepartmentComponents/IconBoxGrid/IconBoxGrid'
import ContentWithBgRight from '@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import Button from '@/app/components/UI/Button'
import DoctorsSlider from '@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider'
import Treatment from '@/app/components/DepartmentComponents/Treatment/Treatment'
import ContentListBg from '@/app/components/DepartmentComponents/ContentListBg/ContentListBg'
import Awards from '@/app/components/DepartmentComponents/Awards/Awards'
import Specialities from '@/app/components/DepartmentComponents/Specialities/Specialities'

 const heroSectionData = {
        title:"Find the Right Care<br/><span>for Your Liver</span>",
        content:"Get the right guidance, specialised treatment and support at every step of your liver care journey.",
        image:"liver-transplant-hero.png",
        expertLink:"/department/institute-of-liver-disease-transplantation/team"
    }

    const ImageContentData = {
        image:"liver-transplant-overview.png",
        title:"Expert Guidance for Your Liver Health",
        text:"The liver plays an important role in digestion, metabolism and overall health. When liver disease affects its function, specialised care can help manage the condition and determine the right treatment.<br/><br/>At Rela Institute of Liver Disease & Transplantation (RILDT), liver specialists, surgeons, nurses and supporting teams work together to provide medical treatment, surgery and liver transplantation when needed.<br/><br/>From initial evaluation to treatment, recovery and long-term follow-up, care is planned around each patient's condition and individual needs."
    }

    const ContentWithBgData = {
        bgImage:"when_lt.png",
        title:"When Might You Need a Liver Transplant?",
        text:"A liver transplant may be considered when the liver is severely damaged or can no longer function properly, and other treatments may not be enough after detailed medical assessment by the transplant team.<br/><br/>Conditions that may prompt a transplant evaluation include:",
        list:[
            "Acute liver failure",
            "Liver cirrhosis and advanced chronic liver disease",
            "Selected cases of liver cancer",
            "Biliary disorders",
            "Metabolic liver diseases",
            "Inherited liver conditions",
            "Paediatric liver diseases",
            "Complications of end-stage liver disease"
        ],
        link:"https://appointments.relainstitute.com/"
    }

    const CtaData = {
        title:"Looking for the<br/><span>Right Liver Care?</span>",
        content:"Get expert guidance to understand your condition and explore the treatment options available to you.",
        link:"/department/institute-of-liver-disease-transplantation/team",
        linkText:"Consult a Liver Specialist",
        desktopImage:"your-care.svg",
        mobileImage:"your-care-m.svg"
    }

    const IconCardWithDoctorData = {
        title:"Liver Transplant Options",
        cards: [
        {
            icon:"living-donor.svg",
            title:"Living Donor Liver Transplant",
            text:"A suitable living donor, often a family member, donates a portion of their liver to the recipient. Donor safety, liver anatomy, compatibility and the needs of the recipient are assessed before transplantation.",
            link:"/department/institute-of-liver-disease-transplantation/living-donor-liver-transplantation"
        },
        {
            icon:"deceased.svg",
            title:"Deceased Donor Liver Transplant",
            text:"A liver from a deceased donor is transplanted into a recipient, subject to medical eligibility, donor availability and applicable organ-allocation procedures.",
            link:"/department/institute-of-liver-disease-transplantation/deceased-donor-liver-transplantation"
        },
    ]
    }


    const IconBoxGridData = {
        title:"Why Patients Turn to Rela for Liver Care",
        cards:[
            {
                icon:"expertise.svg",
                title:"Expertise",
                text:"Specialist-led liver disease management and transplantation."
            },
            {
                icon:"every-age.svg",
                title:"Every Age",
                text:"Dedicated care for adults and children."
            },
            {
                icon:"surgical-innovation.svg",
                title:"Surgical Innovation",
                text:"Advanced technology and surgical capabilities."
            },
            {
                icon:"critical-care.svg",
                title:"Critical Care",
                text:"Specialist support through complex treatment and recovery."
            }
        ]
    }


    const ContentWithBgRightData = {
        title:"Precision and Innovation of Our Liver Care",
        image:"lt-care.png",
        mobileImage:"lt-care-m.png",
        card:[
            {
                title:"Da Vinci",
                subTitle:"Robotic Surgery",
                text:"Minimally invasive liver and donor procedures with enhanced precision."
            },
            {
                title:"World’s Largest",
                subTitle:"Liver ICU",
                text:"Advanced monitoring systems with 24/7 care for critically ill liver patients."
            },
            {
                title:"India’s First",
                subTitle:"Dedicated Liver Emergency Care Ambulance",
                text:"Dedicated emergency transfer and stabilisation."
            },
            {
                title:"14",
                subTitle:"Operating Theatres",
                text:"Infrastructure for complex liver and hepatobiliary procedures."
            },
        ]
    }


const treatmentData = [
    {
        title: "Liver Diseases & Metabolic Conditions",
        list: [
            { name: "Liver Diseases", link: "/department/institute-of-liver-disease-transplantation/liver-diseases" },
            { name: "Liver Cirrhosis", link: "/department/institute-of-liver-disease-transplantation/liver-cirrhosis" },
            { name: "Chronic Liver Disease", link: "/department/institute-of-liver-disease-transplantation/chronic-liver-disease" },
            { name: "Non-Alcoholic Fatty Liver Disease (NAFLD)", link: "/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease" },
            { name: "Alcoholic Liver Disease", link: "/department/institute-of-liver-disease-transplantation/alcoholic-liver-disease" },
            { name: "Hepatitis B", link: "/department/institute-of-liver-disease-transplantation/hepatits-b" },
            { name: "Hepatitis C", link: "/department/institute-of-liver-disease-transplantation/hepatitis-c" },
            { name: "Hepatomegaly", link: "/department/institute-of-liver-disease-transplantation/hepatomegaly" }
        ]
    },
    {
        title: "Complications & Related Liver Conditions",
        list: [
            { name: "Ascites", link: "/department/institute-of-liver-disease-transplantation/ascites" },
            { name: "Hepatic Encephalopathy", link: "/department/institute-of-liver-disease-transplantation/hepatic-encephalopathy" },
            { name: "Portal Hypertension", link: "/department/institute-of-liver-disease-transplantation/portal-hypertension" },
            { name: "Budd–Chiari Syndrome", link: "/department/institute-of-liver-disease-transplantation/budd-chiari-syndrome" },
            { name: "Primary Biliary Cholangitis", link: "/department/institute-of-liver-disease-transplantation/primary-biliary-cholangitis" },
            { name: "Hepatorenal Syndrome", link: "/department/institute-of-liver-disease-transplantation/hepatorenal-syndrome" }
        ]
    },
    {
        title: "Acute & Advanced Liver Failure",
        list: [
            { name: "Acute Liver Failure", link: "/department/institute-of-liver-disease-transplantation/acute-liver-failure" },
            { name: "Management of Chronic Liver Disease", link: "/department/institute-of-liver-disease-transplantation/management-of-chronic-liver-disease" },
            { name: "Management of Acute Liver Failure", link: "/department/institute-of-liver-disease-transplantation/management-of-acute-liver-failure" }
        ]
    },
    {
        title: "Liver Cancer & Tumours",
        list: [
            { name: "Liver Cancer", link: "/department/institute-of-liver-disease-transplantation/liver-cancer" },
            { name: "Liver Tumours", link: "/department/institute-of-liver-disease-transplantation/liver-tumours" },
            { name: "Primary Hepatocellular Carcinoma (HCC)", link: "/department/institute-of-liver-disease-transplantation/primary-hcc-hepatocellular-carcinoma" },
            { name: "Liver Metastasis", link: "/department/institute-of-liver-disease-transplantation/liver-metastasis" },
            { name: "Liver Adenoma", link: "/department/institute-of-liver-disease-transplantation/liver-adenoma" },
            { name: "Liver Haemangioma", link: "/department/institute-of-liver-disease-transplantation/hemangioma" },
            { name: "Hepatoblastoma", link: "/department/institute-of-liver-disease-transplantation/hepatoblastoma" },
            { name: "Bile Duct Tumours", link: "/department/institute-of-liver-disease-transplantation/bile-duct-tumors" }
        ]
    },
    {
        title: "Paediatric Liver Diseases & Transplantation",
        list: [
            { name: "Paediatric Liver Disease",  },
            { name: "Paediatric Liver Transplantation", link: "/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation" },
            { name: "Wilson’s Disease", link: "/department/institute-of-liver-disease-transplantation/wilson-disease" },
            { name: "Crigler–Najjar Syndrome", link: "/department/institute-of-liver-disease-transplantation/crigler-najjar-syndrome" },
            { name: "Galactosemia", link: "/department/institute-of-liver-disease-transplantation/galactosemia" },
            { name: "Hepatoblastoma", link: "/department/institute-of-liver-disease-transplantation/hepatoblastoma" }
        ]
    },
    {
        title: "Bile Duct & Gallbladder Diseases",
        list: [
            { name: "Gallbladder Diseases", link: "/department/institute-of-liver-disease-transplantation/gall-bladder-diseases" },
            { name: "Gallstone Disease", link: "/department/institute-of-liver-disease-transplantation/gall-stone-disease" },
            { name: "Gallbladder Polyps", link: "/department/institute-of-liver-disease-transplantation/gallbladder-polyps" },
            { name: "Choledocholithiasis (Bile Duct Stones)", link: "/department/institute-of-liver-disease-transplantation/choledocholithiasis" },
            { name: "Cholangitis", link: "/department/institute-of-liver-disease-transplantation/cholangitis" },
            { name: "Primary Biliary Cholangitis", link: "/department/institute-of-liver-disease-transplantation/primary-biliary-cholangitis" },
            { name: "Bile Duct Tumours", link: "/department/institute-of-liver-disease-transplantation/bile-duct-tumors" }
        ]
    },
    {
        title: "Pancreatic Diseases",
        list: [
            { name: "Diseases of the Pancreas", link: "/department/institute-of-liver-disease-transplantation/diseases-of-the-pancreas" },
            { name: "Acute Pancreatitis",  }
        ]
    },
    {
        title: "Liver Surgery & Transplantation",
        list: [
            { name: "Liver Transplantation", link: "/department/institute-of-liver-disease-transplantation/liver-transplantation" },
            { name: "Living Donor Liver Transplantation", link: "/department/institute-of-liver-disease-transplantation/living-donor-liver-transplantation" },
            { name: "Deceased Donor Liver Transplantation", link: "/department/institute-of-liver-disease-transplantation/deceased-donor-liver-transplantation" },
            { name: "Paediatric Liver Transplantation", link: "/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation" },
            { name: "Combined Liver and Kidney Transplantation", link: "/department/institute-of-liver-disease-transplantation/combined-liver-and-kidney-transplantation" },
            { name: "Liver Resection", link: "/department/institute-of-liver-disease-transplantation/liver-resection" }
        ]
    },
    {
        title: "Pancreas & Kidney Transplantation",
        list: [
            { name: "Pancreas Transplant", link: "/department/pancreatic-transplantation" },
            { name: "Kidney Transplant", link: "/department/renal-transplantation" },
            { name: "Combined Pancreas & Kidney Transplant",  }
        ]
    },
    {
        title: "Vascular Access for Dialysis",
        list: [
            { name: "Vascular Access – Fistula Formation for Dialysis",  }
        ]
    }
];


const awardData = [
    {
        tag:"1 Month",
        title:"Youngest Successful Liver Transplant in India",
        text:"A 10-hour successful transplant performed by a specialist team in a one-month-old baby."
    },
    {
        tag:"First in Asia",
        title:"Paediatric Auxiliary Liver Transplant",
        text:"A pioneering paediatric transplant milestone."
    },
    {
        tag:"First in South Asia",
        title:"Hospital to Perform Paediatric Auxiliary Liver Transplant",
        text:"A landmark achievement in specialised paediatric transplantation."
    },
    {
        tag:"First in India",
        title:"Successful Split & Auxiliary Liver Transplant Surgery",
        text:"A pioneering achievement in advanced liver transplant techniques."
    },
    {
        tag:"First in India",
        title:"Adult Swap Liver Transplant",
        text:"A landmark in adult liver transplantation."
    },
    {
        tag:"Newborn Care",
        title:"Newborn Transplant Expertise",
        text:"Specialised care and infrastructure for newborn and underweight babies."
    }
]

const internationalPatients = [
  {
    image:"/assets/images/int.png",
    name:"A.K. Kaluhendiwela",
    location:"Sri Lanka"
  },
  {
    image:"/assets/images/int.png",
    name:"Ameela Jeewantha",
    location:"Sri Lanka"
  },
  {
    image:"/assets/images/int.png",
    name:"Aanish Naaser",
    location:""
  },
  {
    image:"/assets/images/int.png",
    name:"K. Thiyaganathan",
    location:"Sri Lanka"
  },
  {
    image:"/assets/images/int.png",
    name:"Nibir Mahmud",
    location:"Bangladesh"
  },
  {
    image:"/assets/images/int.png",
    name:"Morad Hady",
    location:"Sudan"
  },
  {
    image:"/assets/images/int.png",
    name:"Abdulwali Rahmani",
    location:"Afghanistan"
  },
  {
    image:"/assets/images/int.png",
    name:"Madyan Al Balushi",
    location:"Sultanate of Oman"
  },
  {
    image:"/assets/images/int.png",
    name:"Boris Milieiev",
    location:"Ukraine"
  }
];


const faqData = [
    {
        title: "Who may need a liver transplant?",
        content: "A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
    {
        title: "What are the different types of liver transplants?",
        content: "The two main types are living donor liver transplantation (LDLT), in which a living donor donates a portion of their liver, and deceased donor liver transplantation (DDLT), in which a liver from a deceased donor is transplanted into the recipient. Other procedures, including split, auxiliary and swap transplantation, may be considered in selected circumstances. The appropriate option depends on medical assessment, donor availability and other clinical factors."
    },
    {
        title: "What is the minimum age for a liver transplant?",
        content: "There is no single minimum age that applies to every liver transplant. Infants and children may undergo transplantation when they have serious liver conditions that cannot be adequately managed with other treatments. Eligibility is determined by a specialised paediatric transplant team."
    },
    {
        title: "When is it too late for a liver transplant?",
        content: "Eligibility depends on the severity of liver disease, the patient's overall health and other medical factors. Some conditions may make transplantation too risky, but age alone does not determine eligibility. A transplant team must assess each case individually."
    },
    {
        title: "Who may not be eligible for a liver transplant?",
        content: "Eligibility depends on individual medical circumstances. Certain uncontrolled infections, cancers that cannot be adequately treated, severe medical conditions or circumstances that prevent safe long-term treatment may affect eligibility. The transplant team assesses the potential benefits and risks before making a recommendation."
    },
    {
        title: "How much liver can be donated?",
        content: "In living donor liver transplantation, a portion of the donor's liver is transplanted into the recipient. The portion selected depends on the donor's anatomy, the recipient's needs and the transplant team's assessment. Both the donor's remaining liver and the transplanted portion undergo regeneration and growth over time, although recovery varies."
    },
    {
        title: "Is living liver donation safe?",
        content: "Living liver donation involves major surgery and carries risks for the donor. Potential donors undergo detailed medical and psychological evaluation to assess suitability and protect their health. The transplant team should explain the risks, benefits and alternatives before any decision is made."
    },
    {
        title: "What are the risks of a liver transplant?",
        content: "Potential complications include bleeding, infection, blood clots, bile duct problems, rejection of the transplanted liver, reactions to anaesthesia and side effects of immunosuppressive medicines. The original liver disease may also recur in some cases. The transplant team explains the risks and measures used to manage them."
    },
    {
        title: "What is the success rate of a liver transplant?",
        content: "Outcomes vary depending on the recipient's health, the underlying disease, transplant-related factors and follow-up care. The transplant team can explain relevant outcome data and what it may mean for an individual patient."
    },
    {
        title: "How long can a liver transplant patient live?",
        content: "Many liver transplant recipients live for many years, and some live for decades. Individual outcomes depend on several factors, including overall health, the cause of liver failure, complications and adherence to prescribed care."
    },
    {
        title: "How many people live 20 years after a liver transplant?",
        content: "Long-term survival varies across patient groups and transplant centres. Reliable figures should be based on current, clearly defined transplant outcome data. A transplant specialist can explain the available statistics and their relevance to an individual patient."
    },
    {
        title: "Can a person live normally after a liver transplant?",
        content: "Many recipients return to everyday activities after recovery. Ongoing medical reviews, prescribed medicines, blood tests and lifestyle guidance remain important for long-term health. Recovery and activity levels differ from person to person."
    },
    {
        title: "What is the patient's quality of life after transplant surgery?",
        content: "Quality of life can improve following transplantation, although recovery varies. The first few months often involve close monitoring, medication adjustments and gradual recovery. Patients should follow their transplant team's advice and attend all scheduled reviews."
    },
    {
        title: "How long does recovery take?",
        content: "Recovery depends on the patient's health, the type of transplant and whether complications occur. The transplant team provides individual guidance on hospital discharge, activity, rehabilitation and returning to daily routines."
    },
    {
        title: "Will the patient experience excessive pain after surgery?",
        content: "Pain and discomfort can occur after transplant surgery. The care team monitors pain and provides appropriate treatment. Patients should report severe, worsening or unexpected pain to their medical team."
    },
    {
        title: "Is the scar large?",
        content: "The size and appearance of surgical scars depend on the procedure and surgical approach. The surgeon can explain what to expect in the patient's specific case."
    },
    {
        title: "Are lifelong medications required?",
        content: "Liver transplant recipients generally need long-term immunosuppressive medication to help prevent rejection. The type and dose depend on individual circumstances. Patients should never stop or change prescribed medicines without consulting their transplant team."
    },
    {
        title: "Can liver disease recur after a transplant?",
        content: "Some underlying liver diseases can recur after transplantation, while others may not. The likelihood depends on the original condition and other clinical factors. Regular monitoring helps the team identify and manage potential problems."
    },
    {
        title: "What are the first signs of liver rejection?",
        content: "Possible signs may include fatigue, jaundice, abdominal discomfort, fever or changes in blood test results. Rejection can also occur without obvious symptoms, which is why scheduled monitoring is important. Contact the transplant team promptly if you notice concerning symptoms, and seek urgent medical attention for severe symptoms."
    },
    {
        title: "What should not be eaten after a liver transplant?",
        content: "Dietary advice depends on the patient's medical needs and recovery. General precautions may include avoiding raw or undercooked foods that increase infection risk, following guidance on salt and sugar intake, and avoiding alcohol when advised. Patients should follow their transplant team's or dietitian's individual recommendations."
    }
];


const ContentListBgData = {
    title:"Helping You Return to <span>Everyday Life</span>",
    bgImage:"return-bg.png",
    image:"family.png",
    imageWidth:35,
    text:[
        "Recovery continues beyond the transplant procedure.",
        "Consistent follow-up and adherence to medical advice are essential for protecting the transplanted liver and supporting long-term health."
    ],
    listData:{
        title:"Your post-transplant care includes:",
        list:[
            "Anti-rejection medications",
            "Regular blood tests",
            "Nutrition and healthy eating",
            "Follow-up consultations",
            "Physical activity and rehabilitation",
            "Lifestyle modifications",
            "Infection prevention",
            "Recognising warning signs"
        ]
    }
}


const CtaData2 = {
    title: "Infrastructure &<br/><span>Technology</span>",
    content: "Explore our advanced medical technology, modern facilities and specialised infrastructure designed to support comprehensive patient care.",
    link: "/department/institute-of-liver-disease-transplantation/infrastructure-and-technology",
    linkText: "Explore Our Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
}

    const CtaData3 = {
        title:"Have Questions About Liver<br/><span> Transplantation?</span>",
        content:"Speak with our transplant team to understand the evaluation process and determine the next steps for your care.",
        link:"https://appointments.relainstitute.com/",
        linkText:"Book an Appointment",
        desktopImage:"your-care.svg",
        mobileImage:"your-care-m.svg"
    }

     const CtaData4 = {
        title:"Take the Next Step Towards Advanced<br/><span>Liver Care</span>",
        content:"Speak with a specialist to understand your condition, explore treatment options and discuss the next steps in your care.",
        link:"https://appointments.relainstitute.com/",
        linkText:"Book an Appointment",
        desktopImage:"your-care.svg",
        mobileImage:"your-care-m.svg"
    }

    const SpecialitiesData = {
  title:"Specialities",
  text:"Explore our specialised Liver disease transplantation services, delivered by experienced teams using advanced technology and a comprehensive approach to heart care.",
  buttonLink:"",  
  lists: [
    {
        icon: "/assets/department-icons/robotic-surgery.svg",
        title: "Robotic Surgery",
        link: "/department/robotic-surgery"
    },
    {
        icon: "/assets/department-icons/hpb-surgery-liver-transplantation.svg",
        title: "HPB Surgery & Liver Transplantation",
        link: "/department/hpb-surgery-liver-transplantation"
    },
    {
        icon: "/assets/department-icons/paediatric-hpb-surgery-liver-transplantation.svg",
        title: "Paediatric HPB Surgery & Liver Transplantation",
        link: "/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation"
    },
    {
        icon: "/assets/department-icons/hepatology-medical-gastroenterology.svg",
        title: "Hepatology & Medical Gastroenterology",
        link: "/department/hepatology-medical-gastroenterology"
    },
    {
        icon: "/assets/department-icons/paediatric-gastroenterology-hepatology-and-transplantation.svg",
        title: "Paediatric Gastroenterology, Hepatology and Transplantation",
        link: "/department/paediatric-gastroenterology-hepatology-and-transplantation"
    },
    {
        icon: "/assets/department-icons/abdominal-trauma.svg",
        title: "Abdominal Trauma",
        link: "/department/abdominal-trauma"
    },
    {
        icon: "/assets/department-icons/liver-anaesthesia-and-intensive-care.svg",
        title: "Liver Anaesthesia and Intensive Care",
        link: "/department/liver-anaesthesia-and-intensive-care"
    },
    {
        icon: "/assets/department-icons/transfusion-medicine.svg",
        title: "Transfusion medicine",
        link: "/department/transfusion-medicine"
    },
    {
        icon: "/assets/department-icons/pancreatic-transplantation.svg",
        title: "Pancreatic Transplantation",
        link: "/department/pancreatic-transplantation"
    }
]
  }

export default function Clients({doctorsData, teamLink}) {

        const [mobile,setMobile] = useState(false);
         const [laptop,setLaptop] = useState(false);
         useEffect(()=>{
              
                  const checkDevice = () =>{
                  setMobile(window.innerWidth<1200);
                  setLaptop(window.innerWidth<1400);
                  }
              
                  checkDevice();
                  window.addEventListener("resize",checkDevice);
              
                  return(()=>{
                  window.removeEventListener("resize",checkDevice);
                  })
              
              
                },[])

  return (



    <>
    
    {/* hero banner section  */}
    <HeroSection heroSectionData={heroSectionData}/>
    <ImageContent ImageContentData={ImageContentData}/>
    <ContentWithBg ContentWithBgData={ContentWithBgData}/>
    <Cta CtaData={CtaData}/>
    <IconCardWithDoctor IconCardWithDoctorData={IconCardWithDoctorData} paddingTop={0}/>

{/* journey  */}
    
<section className={`common_section gray_bg ${style.journeySection}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className='top_heading center' data-aos="fade-up">
            <h2 className='common_heading'>What to Expect on Your Transplant Journey</h2>
        </div>
<div className={style.cards} data-aos="fade-up">

    <div className={style.column}>
    <div className={`${style.card} ${style.card1}`}>
        <h3 className={style.count}>01</h3>
        <h4>Initial Consultation</h4>
        <p>Reviewing your medical history, symptoms and previous treatments.</p>
    </div>
    </div>

    <div className={style.column}>
    <div className={`${style.card} ${style.card2}`}>
        <h3 className={style.count}>02</h3>
        <h4>Transplant Evaluation</h4>
        <p>Assessing your health and suitability for transplantation through detailed tests and specialist consultations.</p>
    </div>
    <div className={`${style.card} ${style.card3}`}>
        <h3 className={style.count}>03</h3>
        <h4>Donor Assessment</h4>
        <p>Evaluating the living donor's health, safety and compatibility.</p>
    </div>
    </div>

      <div className={style.column}>
    <div className={`${style.card} ${style.card4}`}>
        <h3 className={style.count}>04</h3>
        <h4>Treatment Planning</h4>
        <p>Explaining the procedure, potential risks, recovery and long-term care.</p>
    </div>
    </div>


      <div className={style.column}>
    <div className={`${style.card} ${style.card5}`}>
        <h3 className={style.count}>05</h3>
        <h4>Transplant Surgery</h4>
        <p>Replacing the diseased liver with a healthy donor liver or a portion of one.</p>
    </div>
    <div className={`${style.card} ${style.card6}`}>
        <h3 className={style.count}>06</h3>
        <h4>Recovery and Follow-Up</h4>
        <p>Supporting your recovery with monitoring, medication guidance, nutrition and regular follow-up.</p>
    </div>
    </div>

</div>

    </div>
</section>

{/* expert  */}

<section className={`common_section ${style.expertSection}`}>
    <div className={`container section_container column ${style.container}`}>
<div className={`top_heading center`} data-aos="fade-up">
    <h2 className='common_heading'>Experts Working Together for You</h2>
    <p>Liver transplantation involves more than surgery. Specialists across multiple disciplines work together to assess your condition, guide treatment and support your recovery at every stage.</p>
</div>
<div className={style.diagram_container} data-aos="fade-up">
    {!mobile && 
    <div className={style.image}>
    <Image src="/assets/images/expert-diagram.png" width={823} height={440} alt='Experts Working Together for You'/>
    </div>
    }
    <div className={style.card}>
        <h3>01</h3>
        <h4>Assessment & Diagnosis</h4>
        <p>Liver specialists, radiologists, pathologists and transplant coordinators work together to evaluate your condition and plan the next steps in your care.</p>
    </div>
     <div className={style.card}>
        <h3>02</h3>
        <h4>Surgery & Critical Care</h4>
        <p>Transplant surgeons, anaesthesia specialists and critical-care teams work together to support you through surgery and immediate recovery.</p>
    </div>
    <div className={style.card}>
        <h3>03</h3>
        <h4>Recovery & Follow-Up</h4>
        <p>Nurses, dietitians, physiotherapists and psychological support professionals help you navigate recovery, build healthy habits and continue long-term care.</p>
    </div>
</div>
    </div>
</section>

<IconBoxGrid bgType="gray_bg" IconBoxGridData={IconBoxGridData}  />

<ContentWithBgRight ContentWithBgRightData={ContentWithBgRightData}/>
 <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={SpecialitiesData}/>
<Treatment id="treatments" 
treatmentType="with_links"
cardBg={`gray_bg`}
title="The Scope of Liver Care At Rela"
text="Rela Institute of Liver Disease & Transplantation provides specialised care for liver, biliary and related conditions in adults and children, from medical management and surgery to liver transplantation."
treatmentData={treatmentData}/>

<Cta bg="" CtaData={CtaData2} paddingTop={0}/>

{/* return section  */}
<ContentListBg data={ContentListBgData}/>

<Cta CtaData={CtaData3} paddingBottom={0}/>

<DoctorsSlider link={teamLink}
title="Trusted Doctors. Advanced Care."
doctorsData={doctorsData}/>

{/* awards  */}
<Awards awardData={awardData}/>


<section className={`common_section  ${style.internationalSection}`}>

<div className={`section_container column ${style.section_container}`}>
 <div className={`container ${style.container}`}>

  <div className={style.left} data-aos="fade-right">
      <div className={`top_heading column ${style.top_heading}`}>
<h2 className="common_heading white_text">World-Class Care, Wherever You Call Home.</h2>
<Image src="/assets/images/flags.svg" width={284} height={39} alt="Flags of countries we serve"/>
<p className="white_text">At Rela Hospital, care knows no borders. Looking for specialised medical care in India? Our team is here to guide you through your treatment journey.</p>
<Button text="Explore International Patient Services" link="/international-patients" classname="orange_btn"/>
      </div>

      <div className={style.trusted}>
        <Image src="/assets/images/usr.png" width={60} height={60} alt=""/>
        <Image src="/assets/images/usr1.png" width={60} height={60} alt=""/>
        <Image src="/assets/images/usr2.png" width={60} height={60} alt=""/>
<div>
  <span>1 M+</span>
  <p>Trusted by  happy International Patients</p>
</div>
      </div>

      </div>

<div className={style.right} >

<div className={style.userMarqueeWrapper}>
  <div className={style.wrapper}>
{internationalPatients.map((patients,i)=>(
  <div className={style.card} key={i}>
    <div className={style.image}> <Image src={patients.image} width={100} height={100} alt={patients.name}/> </div>
    <div className={style.detail}>
      <h3 className={style.name}>{patients.name}</h3>
      <p className={style.location}>{patients.location}</p>
      </div>

  </div>
))}
</div>
</div>

<div className={style.userMarqueeWrapper}>
  <div className={`${style.wrapper} ${style.reverse}`}>
{internationalPatients.map((patients,i)=>(
  <div className={style.card} key={i}>
    <div className={style.image}> <Image src={patients.image} width={100} height={100} alt={patients.name}/> </div>
    <div className={style.detail}>
      <h3 className={style.name}>{patients.name}</h3>
      <p className={style.location}>{patients.location}</p>
      </div>

  </div>
))}
</div>
</div>

</div>


    </div>



  </div>
</section>

<Accordion  bg="gray_bg" title="Understanding Liver Transplantation" AccordionData={faqData}/>
<Cta bg="gray_bg" CtaData={CtaData4} paddingTop={0}/>



    </>
  )
}
