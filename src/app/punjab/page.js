"use client"
import React, { useEffect, useState } from 'react'
import style from './punjab.module.css'
import Image from 'next/image';
import Link from 'next/link';
import Button from '../components/UI/Button';
import AnimatedCounter from '../components/UI/AnimatedCounter';
import useSectionInView from '../components/UI/useSectionInView';


const stats = [
  {
    icon:"/assets/images/doctor.svg",
    title:"Find a Doctor",
    link:"/doctors"
  },
    {
    icon:"/assets/images/b_app.svg",
    title:"Book an Appointment",
    link:"https://appointments.relainstitute.com:8080/"
  },
    {
    icon:"/assets/images/emer_core.svg",
    title:"Emergency care",
    link:"/"
  },
    {
    icon:"/assets/images/health_pack.svg",
    title:"Health Packages",
    link:"/health-packages"
  },
    {
    icon:"/assets/images/inter_patients.svg",
    title:"International Patients",
    link:"/international-patients"
  },
    {
    icon:"/assets/images/locat.svg",
    title:"Find a Location",
    link:"/locations"
  },

]

const coeData = [
  {
    icon:"/assets/department-icons/liver-disease-transplantation.svg",
    title:"Liver Disease & Transplantation",
    link:"/"
  },
    {
    icon:"/assets/department-icons/cardiac-sciences.svg",
    title:"Cardiology",
    link:"/doctors"
  },
   {
    icon:"/assets/department-icons/cardiothoracic-and-vascular-surgery.svg",
    title:"Cardiovascular & Thoracic Surgery",
    link:"/doctors"
  },
   {
    icon:"/assets/department-icons/hepatology-medical-gastroenterology.svg",
    title:"Gastroenterology & Hepatology",
    link:"/doctors"
  },
   {
    icon:"/assets/department-icons/medical-oncology.svg",
    title:"Oncology",
    link:"/doctors"
  },
   {
    icon:"/assets/department-icons/orthopaedics.svg",
    title:"Orthopaedics",
    link:"/doctors"
  },
  {
    icon:"/assets/department-icons/pulmonary-medicine.svg",
    title:"Pulmonary Medicine",
    link:"/doctors"
  },
];

export default function page() {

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
                <h1 className='white_text common_heading'>Expert Healthcare,<br className='desktop_break'/><span> Beyond Boundaries</span></h1>
                <p className='white_text'>Access advanced medical expertise at Rela Hospital, Chennai. From specialist consultations to complex treatments, we are here to support patients from Punjab throughout their healthcare journey.</p>
            </div>
        </div>
    </section>


    <section className={`common_section ${style.yourCare_section}`}>
  <div className={`container ${style.container}`}>
<div className={style.statsArea}>
    <div className={`${style.blurLayer}`}>
      <div className={style.right}></div>
      <div className={style.center}></div>
    </div>
    <div className={style.content} data-aos="fade-right">
      <h2 className="common_heading white_text">Your Care <span>Starts Here</span></h2>
    </div>
    <div className={style.image}>
      {mobile?<Image src="/assets/images/your-care-m.svg" width={347} height={299} alt=""/>
      :
      <Image src="/assets/images/your-care.png" width={328} height={297} alt=""/>
      }
    </div>
    <div className={style.stats} data-aos="fade-left">
      {stats.map((item,index)=>(
        <Link key={index} href={item.link} target={item.link.includes("https")?"_blank":""} className={style.card} >
          <Image src={item.icon} width={40} height={40} alt={item.title}/>
          <p className="white_text">{item.title}</p>
        </Link>
      ))}
    </div>

</div>
  </div>
</section>

<section className={`common_section no_padding_top ${style.excellenceSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container ${style.section_container}`}>
    <div className={style.left} data-aos="fade-right">
      <div className={`top_heading ${style.top_heading}`}>
        <h2 className="common_heading">Expert Care for the Conditions That Need It Most</h2>

<p>Our Center of Excellence bring together specialised expertise, advanced technology and dedicated teams to deliver focused care for complex medical conditions. </p>
<Button link="/department" classname="orange_btn" text="Explore Our Center of Excellence"/>
      </div>
    </div>

    <div className={style.right} data-aos="fade-left">

      {coeData.slice(0,10).map((item,i)=>(
        <Link href={item.link} key={i} className={style.card}>
          <div className={style.icon}>
          <Image src={item.icon} className={style.icon} width={40} height={40} alt=""/>
          </div>
          <h3 className={style.title}>{item.title}</h3>
          <button> <Image src="/assets/images/dept_arrow.svg" width={24} height={24} alt=""/> </button>
        </Link>
      ))}

    </div>
</div>
  </div>
</section>


{/* support section  */}
<section className={`common_section gray_bg ${style.support_section}`}>
    <div className={`container ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
        
                <h2 className='common_heading'>Experience <br className='desktop_break'/><span>That Inspires Trust</span></h2>
                <p>Rela Hospital brings together advanced diagnostic facilities, specialised equipment and experienced medical teams to support patients who need intensive care. From continuous monitoring and organ support to complex bedside procedures, every capability is designed to help doctors make timely decisions and provide appropriate treatment.</p>
                <Button classname="orange_btn" link="https://appointments.relainstitute.com:8080/" text="Book an Appointment"/>
     
        </div>
        <div className={style.image} ref={advancedSectionRef} data-aos="fade-left">
              <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={150} start={countersInView} /><span>+</span></h3>
<p className="">Intensive Care Beds</p>
  </div>

     <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={200} start={countersInView} /><span>+</span></h3>
<p className="">Outpatient Consultation Suites</p>
  </div>

     <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={36} start={countersInView} /><span></span></h3>
<p className=""> Acre Healthcare Campus</p>
  </div>

     <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={40} start={countersInView} /><span>+</span></h3>
<p className="">Medical Specialities</p>
  </div>
            <Image src="/assets/images/support.png" width={600} height={600} alt='The Science And Systems Behind Patient Care'/>
        </div>
    </div>
</section>
    
    </>
  )
}
