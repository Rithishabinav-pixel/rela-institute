"use client"

import React, { useEffect, useState } from 'react'
import style from './infrastructure.module.css'
import Button from '../components/UI/Button'
import Image from 'next/image'
import AnimatedCounter from '../components/UI/AnimatedCounter'
import useSectionInView from '../components/UI/useSectionInView'


const decisionsData = [
    {
        icon: "/assets/images/advanced-diagnostic-facilities.svg",
        title: "Advanced Diagnostic Facilities",
        text: "Modern laboratory, microbiology and radiology facilities support early detection and help doctors make informed treatment decisions."
    },
    {
        icon: "/assets/images/comprehensive-organ-support.svg",
        title: "Comprehensive Organ Support",
        text: "Ventilators, dialysis systems and ECMO equipment provide specialised support for patients with complex medical needs."
    },
    {
        icon: "/assets/images/bedside-diagnostic-technology.svg",
        title: "Bedside Diagnostic Technology",
        text: "Dedicated ultrasound, X-ray and echocardiogram equipment allow essential investigations to be performed within the ICU."
    },
    {
        icon: "/assets/images/specialised-icu-infrastructure.svg",
        title: "Specialised ICU Infrastructure",
        text: "Individual patient cubicles, isolation facilities and specialised mattresses support patient comfort, safety and infection prevention."
    },
]

export default function InfrastructureClient() {

    const [advancedSectionRef, countersInView] = useSectionInView();

     const [mobile,setMobile] = useState(false);
    
           useEffect(()=>{
    
             const checkDevice = () =>{
             setMobile(window.innerWidth<1200);
             }
    
             checkDevice();
             window.addEventListener("resize",checkDevice);
    
             return(()=>{
             window.removeEventListener("resize",checkDevice);
             })
    
    
           },[])

  return (
<>

 {/* hero section  */}
         <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>Research And Technology Behind<br className='desktop_break'/><span> Every Breakthrough</span></h1>
                <p className='white_text'>Rela Hospital combines advanced medical technology, specialised equipment and experienced critical care teams to support timely diagnosis, continuous monitoring and treatment for patients with complex medical needs.</p>
            </div>
        </div>
    </section>


{/* support section  */}
<section className={`common_section ${style.support_section}`}>
    <div className={`container ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
        
                <h2 className='common_heading'>The Science And Systems <span>Behind Patient Care</span></h2>
                <p>Rela Hospital brings together advanced diagnostic facilities, specialised equipment and experienced medical teams to support patients who need intensive care. From continuous monitoring and organ support to complex bedside procedures, every capability is designed to help doctors make timely decisions and provide appropriate treatment.</p>
                <Button classname="orange_btn" link="https://appointments.relainstitute.com/" text="Book an Appointment"/>
     
        </div>
        <div className={style.image} ref={advancedSectionRef} data-aos="fade-left">
              <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={450} start={countersInView} /><span>+</span></h3>
<p className="">Hospital Beds</p>
  </div>

     <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={130} start={countersInView} /><span></span></h3>
<p className="">Critical Care Beds</p>
  </div>

     <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={50} start={countersInView} /><span>+</span></h3>
<p className=""> Medical Disciplines</p>
  </div>

     <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={8} start={countersInView} /><span></span></h3>
<p className="">Operating Suites</p>
  </div>
            <Image src="/assets/images/support.png" width={600} height={600} alt='The Science And Systems Behind Patient Care'/>
        </div>
    </div>
</section>


{/* fertility section  */}

<section className={`${style.fertility_section}`}>
<div className={`container section_container column ${style.container}`}>
    <div className={style.content} data-aos="fade-left">
        <div className='top_heading left'>
            <h2 className='common_heading'>Every Space Designed With Patient Needs In Mind</h2>
            <p>Rela Hospital’s advanced infrastructure brings together specialised ICU facilities, bedside diagnostics and dedicated equipment to support timely, coordinated patient care. </p>
           <ul className='common_list'>
    <li><strong>Intra Cytoplasmic Sperm Injection (ICSI)</strong><br/>An advanced fertility technique in which a single sperm is directly injected into an egg to support fertilisation.</li>
    <li><strong>Laser Assisted Hatching (LAH)</strong><br/>A specialised laser technique that helps the embryo hatch from its outer shell, supporting the implantation process.</li>
    <li><strong>Pre-implantation Genetics</strong><br/>Advanced genetic testing of embryos before transfer to help identify specific genetic conditions and support informed treatment decisions.</li>
    <li><strong>Uterine Transplant</strong><br/>A specialised surgical procedure that offers selected women with uterine factor infertility the possibility of carrying a pregnancy.</li>
</ul>
        </div>
    </div>
    {mobile && 
    <div className={style.image} data-aos="fade-right">
        <Image src="/assets/images/fertility-mobile.png" width={978} height={978} alt='Fertility treatment infrastructure at Rela Hospital'/>
    </div>
    }
</div>
</section>

{/* technology section  */}

<section className={`common_section ${style.technology_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <h2 className='common_heading'>Specialised Equipment For  <span>Complex Medical Needs</span></h2>
            <p>Rela Hospital uses specialised medical equipment to monitor vital functions, support essential organs and help doctors deliver timely treatment.</p>
          <ul className='common_list'>
    <li><strong>Innovative Ventilation And Respiratory Support</strong><br/>Ventilators, transport ventilators, high-flow nasal cannula and non-invasive ventilation systems help patients who need breathing support.</li>
    <li><strong>Monitoring And Diagnostic Equipment</strong><br/>Dedicated ICU ABG machines, ultrasound systems, bedside X-ray, echocardiogram and EEG machines help doctors assess and monitor patients.</li>
    <li><strong>Advanced Organ Support Systems</strong><br/>Specialised dialysis machines, including CRRT systems, ECMO equipment and liver assist devices support patients with complex organ-related conditions.</li>
</ul>
        </div>
        <div className={style.image} data-aos="fade-left">
            <Image src="/assets/images/tech.png" width={768} height={579} alt='Specialised Equipment For Complex Medical Needs'/>
        </div>
    </div>
</section>

{/* Transfusion section  */}
<section className={`common_section ${style.transfusion_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
<div className={`top_heading left`}>
    <h2 className='common_heading white_text'>Blood Bank And Transfusion Services</h2>
    <p className='white_text'>Rela Hospital’s blood bank supports critical care by providing essential blood components for patients who need transfusions as part of their treatment.</p>
                    <Button classname="orange_btn" link="https://appointments.relainstitute.com/" text="Book an Appointment"/>

    <ul className='common_list'>
        <li className='white_text'>Blood Component Availability</li>
        <li className='white_text'>Safe Transfusion Practices</li>
        <li className='white_text'>Continuous Patient Monitoring</li>
    </ul>
</div>
        </div>
        {mobile && 
        <div className={style.image}>
            <Image src="/assets/images/transfusion-mobile.png" width={1114} height={800} alt='Blood Bank And Transfusion Services'/>
        </div>
        }
    </div>
</section>


{/* decisions section  */}
<section className={`common_section ${style.decision_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading ${style.top_heading} center`} data-aos="fade-up">
            <h2 className='common_heading'>Infrastructure Built Around Patient Needs</h2>
            <p>From specialised ICU facilities to advanced diagnostic technology, every infrastructure feature supports timely assessment, continuous monitoring and specialised treatment.</p>
        </div>
        <div className={style.cards} data-aos="fade-up">
            {decisionsData.map((item,index)=>(
            <div className={style.card} key={index}>
                <Image src={item.icon} width={80} height={80} alt=''/>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
            </div>

            ))}
        </div>
    </div>
</section>


{/* Diagnosis section  */}
<section className={`common_section gray_bg ${style.diagnosis_section}`}>

    <div className={`container section_container column ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <div className={`top_heading left`}>
                <h2 className='common_heading'>Continuous Monitoring For Effective Clinical Management</h2>
                <p>Specialised monitoring systems provide doctors with real-time clinical information to assess patient conditions and guide timely treatment decisions.</p>
               <ul className='common_list'>
    <li>Advanced Blood Gas Analysis</li>
    <li>Point-Of-Care Coagulation Testing</li>
    <li>Advanced Haemodynamic Monitoring</li>
    <li>Continuous Neurological Function Monitoring</li>
    <li>Bedside Cerebral Oxygen Monitoring</li>
</ul>
            </div>
        </div>
        {mobile && 
        <div className={style.image} data-aos="fade-left">
            <Image src="/assets/images/diagnosis_mobile.png" width={887} height={721} alt='Continuous Monitoring For Effective Clinical Management'/>
        </div>
        }
    </div>

</section>




</>
  )
}
