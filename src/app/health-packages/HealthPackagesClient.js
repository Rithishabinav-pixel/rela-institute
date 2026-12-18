"use client"
import React, { useEffect, useState } from 'react'
import Button from '../components/UI/Button'
import Image from 'next/image'
import style from './health.module.css'
import PackageCard from '../components/UI/PackageCard'

const healthCheckData = [
    {
        icon:"/assets/images/hp_card1.svg",
        title:"Trusted Expertise",
        text:"Benefit from experienced specialists and medical expertise."
    },
    {
        icon:"/assets/images/hp_card2.svg",
        title:"Accurate Diagnostics",
        text:"Gain confidence through accurate diagnostic assessments."
    },
    {
        icon:"/assets/images/hp_card3.svg",
        title:"Comprehensive Screening",
        text:"Access multiple health assessments under one roof."
    },
    {
        icon:"/assets/images/hp_card4.svg",
        title:"Personalised Guidance",
        text:"Make informed decisions with specialist recommendations."
    }
];

const stats = [
  {
    icon:"/assets/images/ba.svg",
    title:"Book an Appointment",
    text:"Schedule Your Health Check-up With Us Today"
  },
    {
    icon:"/assets/images/tyt.svg",
    title:"Take Your Tests",
    text:"Early Insights Begin With Timely Tests."
  },
    {
    icon:"/assets/images/ri.svg",
    title:"Reports in 24hrs",
    text:"Get Your Test Reports Within 24 Hours."
    }
]

const faq = [
    {
        title:"How long does it take to receive test reports?",
        content:"Report turn around times vary depending on the investigation. Some test reports may be available within 24 hours."
    },
    {
        title:"Are paediatric speciality services available at Rela Hospital?",
        content:"Yes, the hospital offers specialised medical services for infants, children and adolescents."
    },
    {
        title:"How can I get information about treatment costs?",
        content:"You can contact the hospital directly for information about consultation fees, investigations and treatment estimates."
    },
    {
        title:"Does Rela Hospital provide intensive care services?",
        content:"Yes, the hospital has intensive care facilities for patients requiring close medical monitoring and specialised support."
    },
    {
        title:"Does Rela Hospital perform liver transplants?",
        content:"Yes, Rela Hospital is recognised for its specialised liver transplantation services."
    },
    {
        title:"Does Rela Hospital have pharmacy facilities?",
        content:"Yes, pharmacy services are available to support patients with prescribed medications."
    },
    {
        title:"How can I find the right specialist for my health concern?",
        content:"You can contact the hospital's appointment team for guidance on selecting the appropriate speciality."
    },
    {
        title:"Does Rela Hospital offer preventive health check-ups?",
        content:"Yes, patients can enquire about available health check-up packages and screening options."
    },
    {
        title:"How do I choose the right health check-up package?",
        content:"The right package depends on factors such as your age, medical history, lifestyle and existing health concerns. A doctor can help you identify the investigations relevant to your needs."
    },
    {
        title:"How often should I undergo a health check-up?",
        content:"The recommended frequency depends on your age, medical history, lifestyle and risk factors. Your doctor can suggest an appropriate screening schedule."
    },
    {
        title:"Do I need a doctor's prescription to get a blood test?",
        content:"Certain tests may require a doctor's prescription, depending on the investigation. Contact the hospital's laboratory or appointment team for guidance."
    },
    {
        title:"Can I get multiple blood tests done during one visit?",
        content:"Yes. Multiple blood investigations can generally be performed during the same visit, depending on the tests prescribed and their preparation requirements."
    },
    {
        title:"Can I undergo blood tests while taking medication?",
        content:"Some medications may influence test results. Inform your doctor about all medicines and supplements you take before undergoing investigations. Do not stop prescribed medication unless advised by your doctor."
    }
];

const splitIndex = Math.max(5, Math.ceil(faq.length / 2));

const firstFaq = faq.slice(0, splitIndex);
const secondFaq = faq.slice(splitIndex);

export default function HealthPackagesClient({ packages }) {

 const [mobile,setMobile] = useState(false);
     const [activeFaq,setActiveFaq] = useState(0);

       useEffect(()=>{

         const checkDevice = () =>{
         setMobile(window.innerWidth<767);
         }

         checkDevice();
         window.addEventListener("resize",checkDevice);

         return(()=>{
         window.removeEventListener("resize",checkDevice);
         })


       },[])


  return (
    <>

       <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>Don't Wait For Symptoms <span> To Check In</span></h1>
                <p className='white_text'>Take a proactive approach to your health with comprehensive check-up packages at Rela Hospital. From essential screenings to advanced assessments, explore options designed to help you understand your health better and make informed decisions about your well-being.</p>
                <div className={style.buttons}>
<button onClick={() => {
    document.getElementById("packages")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }}
  className="common_btn white_btn orange_btn">
  Book a Health Check-up
  <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt="" />
</button>                
</div>
            </div>
        </div>
    </section>



    {/* checkup section  */}
<section className={`common_section no_padding_bottom ${style.checkup_section}`}>
    <div className={`container ${style.container}`}>
        <div className={style.image} data-aos="fade-right">
            <Image src="/assets/images/checkup.png" width={730} height={797} alt='Everything You Need To Know About Our Packages'/>
        </div>
        <div className={`${style.content} ${style.top_heading} top_heading inner`}  data-aos="fade-left">
            <h2 className='common_heading'>Everything You Need To Know About Our Packages</h2>
            <p>Your health is worth looking into, not leaving it to chance. From essential screenings to more comprehensive assessments, Rela Hospital offers a range of health check-up packages to suit different needs. Get a closer look at the tests, specialist consultations and package inclusions before making your choice. A clearer understanding of your health can be the first step towards making informed choices for your well-being.</p>
            <Button classname="orange_btn" type="download" text="Download Brochure" link="/assets/pdf/MHC.pdf"/>
        </div>
    </div>
</section>


<section className={`common_section dark_bg ${style.healthCheck_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center`} data-aos="fade-up">
            <h2 className='common_heading white_text'>The Benefits Of Choosing Rela Hospital For Health Screening</h2>
        </div>
        <div className={style.cards} data-aos="fade-up">
            {healthCheckData.map((item,i)=>(
                <div className={`${style.card} top_heading inner`} key={i} >
                    <Image className={style.icon} src={item.icon} width={80} height={80} alt=''/>
                    <h3 className=''>{item.title}</h3>
                    <p>{item.text}</p>
                </div>
            ))}
        </div>
    </div>
</section>


{/* packages  */}
<section className={`common_section ${style.packages_section}`} id='packages'>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center`} data-aos="fade-up">
            <h2 className='common_heading'>Take A Closer Look At Our Health Packages</h2>
            <p>From essential screenings to advanced assessments, discover options that bring trusted expertise, accurate diagnostics and greater confidence to your health decisions.</p>
        </div>


<div className={style.packageCards}>
    {packages.map((item,i)=>(
        <PackageCard item={item} key={item.id ?? i} duration={i}/>
    ))}
</div>

    </div>
</section>



<section className={`common_section no_padding_top ${style.yourCare_section}`}>
  <div className={`container ${style.container}`}>
<div className={style.statsArea}>
    <div className={`${style.blurLayer}`}>
      <div className={style.right}></div>
      <div className={style.center}></div>
    </div>
    <div className={`${style.content} top_heading left`} data-aos="fade-right">
      <h2 className="common_heading white_text">A Simple, Smooth Health Screening Experience</h2>
      <div className={style.actions}>
        <button onClick={() => {
    document.getElementById("packages")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }}
  className="common_btn white_btn orange_btn">
  Book a Health Check-up
  <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt="" />
</button> 
        <Button classname="orange_btn" type="download" text="Download Brochure" link="/assets/pdf/MHC.pdf"/>
        

      </div>
    </div>

    <div className={style.stats} data-aos="fade-left">
      {stats.map((item,index)=>(
        <div className={style.card} key={index} >
          <Image src={item.icon} width={80} height={80} alt={item.title}/>
          <h3 className='white_text'>{item.title}</h3>
          <p className="white_text">{item.text}</p>
        </div>
      ))}
    </div>

</div>
  </div>
</section>

<section className={`common_section gray_bg ${style.faq_section}`}>
<div className={`container section_container column ${style.container}`}>
    <div className={`top_heading ${style.top_heading} center`}>
    <div className={style.title}  data-aos="fade-up">
        <h2 className='common_heading'>Common Questions About Health Packages</h2>
    </div>
    </div>
  <div className={style.faq} data-aos="fade-left">

    <div className={style.cards} data-aos="fade-right">
        {firstFaq.map((item, i) => (
            <div
                className={`${style.card} ${activeFaq === i ? style.active : ""}`}
                key={i}
            >
                <div
                    className={style.head}
                    onClick={() => setActiveFaq(prev => prev === i ? null : i)}
                >
                    <h3>{item.title}</h3>
                    <button>
                        <Image
                            src="/assets/images/faq-arrow.svg"
                            width={32}
                            height={32}
                            alt=""
                        />
                    </button>
                </div>

                <div className={style.body}>
                    <div>{item.content}</div>
                </div>
            </div>
        ))}
    </div>

    <div className={style.cards} data-aos="fade-left">
        {secondFaq.map((item, i) => {
            const actualIndex = i + splitIndex;

            return (
                <div
                    className={`${style.card} ${activeFaq === actualIndex ? style.active : ""}`}
                    key={actualIndex}
                >
                    <div
                        className={style.head}
                        onClick={() => setActiveFaq(prev => prev === actualIndex ? null : actualIndex)}
                    >
                        <h3>{item.title}</h3>
                        <button>
                            <Image
                                src="/assets/images/faq-arrow.svg"
                                width={32}
                                height={32}
                                alt=""
                            />
                        </button>
                    </div>

                    <div className={style.body}>
                        <div>{item.content}</div>
                    </div>
                </div>
            );
        })}
    </div>

</div>
</div>
</section>


    </>
  )
}
