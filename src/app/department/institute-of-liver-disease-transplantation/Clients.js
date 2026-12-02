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

 const heroSectionData = {
        title:"Find the Right Care<br/><span>for Your Liver</span>",
        content:"Get the right guidance, specialised treatment and support at every step of your liver care journey.",
        image:"liver-transplant-hero.png",
        expertLink:"/"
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
        link:"/"
    }

    const CtaData = {
        title:"Looking for the<br/><span>Right Liver Care?</span>",
        content:"Get expert guidance to understand your condition and explore the treatment options available to you.",
        link:"/",
        linkText:"Consult a Liver Specialist",
        desktopImage:"your-care.svg",
        mobileImage:"your-care-m.svg"
    }

    const IconCardWithDoctorData = {
        title:"Know Your Options",
        cards: [
        {
            icon:"living-donor.svg",
            title:"Living Donor Liver Transplant",
            text:"A suitable living donor, often a family member, donates a portion of their liver to the recipient. Donor safety, liver anatomy, compatibility and the needs of the recipient are assessed before transplantation.",
            link:"/"
        },
        {
            icon:"deceased.svg",
            title:"Deceased Donor Liver Transplant",
            text:"A liver from a deceased donor is transplanted into a recipient, subject to medical eligibility, donor availability and applicable organ-allocation procedures.",
            link:"/"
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
    title:"Liver Diseases & Metabolic Conditions",
    list:[
        {
            name:"Liver Diseases",
            link:"/"
        },
         {
            name:"Liver Cirrhosis",
            link:"/"
        },
         {
            name:"Chronic Liver Disease",
            link:"/"
        },
         {
            name:"Non-Alcoholic Fatty Liver Disease (NAFLD)",
            link:"/"
        },
         {
            name:"Alcoholic Liver Disease",
            link:"/"
        },
         {
            name:"Hepatitis B",
            link:"/"
        },
         {
            name:"Hepatitis C",
            link:"/"
        },
         {
            name:"Hepatomegaly",
            link:"/"
        }

    ]
    },
     {
    title:"Liver Diseases & Metabolic Conditions",
    list:[
        {
            name:"Liver Diseases",
            link:"/"
        },
         {
            name:"Liver Cirrhosis",
            link:"/"
        },
         {
            name:"Chronic Liver Disease",
            link:"/"
        },
         {
            name:"Non-Alcoholic Fatty Liver Disease (NAFLD)",
            link:"/"
        },
         {
            name:"Alcoholic Liver Disease",
            link:"/"
        },
         {
            name:"Hepatitis B",
            link:"/"
        },
         {
            name:"Hepatitis C",
            link:"/"
        },
         {
            name:"Hepatomegaly",
            link:"/"
        }

    ]
    },
     {
    title:"Liver Diseases & Metabolic Conditions",
    list:[
        {
            name:"Liver Diseases",
            link:"/"
        },
         {
            name:"Liver Cirrhosis",
            link:"/"
        },
         {
            name:"Chronic Liver Disease",
            link:"/"
        },
         {
            name:"Non-Alcoholic Fatty Liver Disease (NAFLD)",
            link:"/"
        },
         {
            name:"Alcoholic Liver Disease",
            link:"/"
        },
         {
            name:"Hepatitis B",
            link:"/"
        },
         {
            name:"Hepatitis C",
            link:"/"
        },
         {
            name:"Hepatomegaly",
            link:"/"
        }

    ]
    },
     {
    title:"Liver Diseases & Metabolic Conditions",
    list:[
        {
            name:"Liver Diseases",
            link:"/"
        },
         {
            name:"Liver Cirrhosis",
            link:"/"
        },
         {
            name:"Chronic Liver Disease",
            link:"/"
        },
         {
            name:"Non-Alcoholic Fatty Liver Disease (NAFLD)",
            link:"/"
        },
         {
            name:"Alcoholic Liver Disease",
            link:"/"
        },
         {
            name:"Hepatitis B",
            link:"/"
        },
         {
            name:"Hepatitis C",
            link:"/"
        },
         {
            name:"Hepatomegaly",
            link:"/"
        }

    ]
    },
     {
    title:"Liver Diseases & Metabolic Conditions",
    list:[
        {
            name:"Liver Diseases",
            link:"/"
        },
         {
            name:"Liver Cirrhosis",
            link:"/"
        },
         {
            name:"Chronic Liver Disease",
            link:"/"
        },
         {
            name:"Non-Alcoholic Fatty Liver Disease (NAFLD)",
            link:"/"
        },
         {
            name:"Alcoholic Liver Disease",
            link:"/"
        },
         {
            name:"Hepatitis B",
            link:"/"
        },
         {
            name:"Hepatitis C",
            link:"/"
        },
         {
            name:"Hepatomegaly",
            link:"/"
        }

    ]
    },
     {
    title:"Liver Diseases & Metabolic Conditions",
    list:[
        {
            name:"Liver Diseases",
            link:"/"
        },
         {
            name:"Liver Cirrhosis",
            link:"/"
        },
         {
            name:"Chronic Liver Disease",
            link:"/"
        },
         {
            name:"Non-Alcoholic Fatty Liver Disease (NAFLD)",
            link:"/"
        },
         {
            name:"Alcoholic Liver Disease",
            link:"/"
        },
         {
            name:"Hepatitis B",
            link:"/"
        },
         {
            name:"Hepatitis C",
            link:"/"
        },
         {
            name:"Hepatomegaly",
            link:"/"
        }

    ]
    },
     {
    title:"Liver Diseases & Metabolic Conditions",
    list:[
        {
            name:"Liver Diseases",
            link:"/"
        },
         {
            name:"Liver Cirrhosis",
            link:"/"
        },
         {
            name:"Chronic Liver Disease",
            link:"/"
        },
         {
            name:"Non-Alcoholic Fatty Liver Disease (NAFLD)",
            link:"/"
        },
         {
            name:"Alcoholic Liver Disease",
            link:"/"
        },
         {
            name:"Hepatitis B",
            link:"/"
        },
         {
            name:"Hepatitis C",
            link:"/"
        },
         {
            name:"Hepatomegaly",
            link:"/"
        }

    ]
    },
     {
    title:"Liver Diseases & Metabolic Conditions",
    list:[
        {
            name:"Liver Diseases",
            link:"/"
        },
         {
            name:"Liver Cirrhosis",
            link:"/"
        },
         {
            name:"Chronic Liver Disease",
            link:"/"
        },
         {
            name:"Non-Alcoholic Fatty Liver Disease (NAFLD)",
            link:"/"
        },
         {
            name:"Alcoholic Liver Disease",
            link:"/"
        },
         {
            name:"Hepatitis B",
            link:"/"
        },
         {
            name:"Hepatitis C",
            link:"/"
        },
         {
            name:"Hepatomegaly",
            link:"/"
        }

    ]
    },
    
]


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
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },
   {
    image:"/assets/images/int.png",
    name:"John Doe",
    location:"Italy"
  },

]


const faqData = [
    {
        title:"Who may need a liver transplant?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
      {
        title:"What is the minimum age for a liver transplant?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
      {
        title:"What are the different types of liver transplants?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
      {
        title:"When is it too late for a liver transplant?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },

      {
        title:"Who may not be eligible for a liver transplant?",
        content:"A liver transplant may be recommended for patients with severe liver failure, advanced cirrhosis, selected liver cancers or certain inherited and metabolic liver conditions. A transplant team must evaluate the patient's condition to determine whether transplantation is appropriate."
    },
]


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

export default function Clients({doctorsData}) {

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
    <Image src="/assets/images/expert-diagram.png" width={823} height={440} alt=''/>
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

<Treatment
treatmentType="with_links"
bg="gray_bg"
title="The Scope of Liver Care At Rela"
text="Rela Institute of Liver Disease & Transplantation provides specialised care for liver, biliary and related conditions in adults and children, from medical management and surgery to liver transplantation."
treatmentData={treatmentData}/>

<Cta bg="gray_bg" CtaData={CtaData} paddingTop={0}/>

{/* return section  */}
<ContentListBg data={ContentListBgData}/>

<Cta CtaData={CtaData} paddingBottom={0}/>

<DoctorsSlider doctorsData={doctorsData}/>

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

<Accordion  bg="gray_bg" title="Your Questions About Liver Care, Answered." AccordionData={faqData}/>
<Cta bg="gray_bg" CtaData={CtaData} paddingTop={0}/>



    </>
  )
}
