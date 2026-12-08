"use client"
import React, { useEffect, useState } from 'react'
import style from './evening.module.css'

import Image from 'next/image'
import Link from 'next/link'

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Button from '@/app/components/UI/Button'
import DoctorCard from '@/app/components/UI/DoctorCard'


const coeData = [
    {
        icon:"/assets/images/e-gp.svg",
        title:"General Paediatrics",
        link:"/"
    },
    {
        icon:"/assets/images/e-cardio.svg",
        title:"Cardiology",
        link:"/"
    },
    {
        icon:"/assets/images/e-im.svg",
        title:"Internal Medicine",
        link:"/"
    },
    {
        icon:"/assets/images/e-gs.svg",
        title:"General Surgery",
        link:"/"
    },
    {
        icon:"/assets/images/e-og.svg",
        title:"Obstetrics and Gynaecology",
        link:"/"
    },
    {
        icon:"/assets/images/e-p.svg",
        title:"Psychiatry",
        link:"/"
    },
    {
        icon:"/assets/images/e-neonatology.svg",
        title:"Neonatology",
        link:"/"
    },
    {
        icon:"/assets/images/e-pn.svg",
        title:"Paediatric Neurology",
        link:"/"
    },
    {
        icon:"/assets/images/e-pulmonology.svg",
        title:"Pulmonology",
        link:"/"
    },
    {
        icon:"/assets/images/e-urology.svg",
        title:"Urology",
        link:"/"
    },
];


const decisionsData = [
    {
        icon: "/assets/images/ecard1.svg",
        title: "Consultations Beyond Office Hours",
        text: "Meet experienced specialists after your workday, without having to take time off for medical appointments."
    },
    {
        icon: "/assets/images/ecard2.svg",
        title: "More Time With Specialists",
        text: "Get an opportunity to discuss your health concerns and seek medical guidance at a convenient hour."
    },
    {
        icon: "/assets/images/ecard3.svg",
        title: "Easier Access To Follow-Ups",
        text: "Plan review consultations and ongoing medical appointments without disrupting your regular weekday commitments."
    },
    {
        icon: "/assets/images/ecard4.svg",
        title: "Medical Attention For Busy Schedules",
        text: "Make room for important health consultations even when your daytime schedule leaves little room for appointments."
    },
]




export default function Clients({doctorsData}) {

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
                <h1 className='white_text common_heading'>Quality Care That Goes Beyond<br className='desktop_break'/><span>  Office Hours.</span></h1>
                <p className='white_text'>Whether work keeps you busy through the day or appointments are hard to fit in, our evening clinics bring healthcare beyond the nine-to-five. </p>
            </div>
        </div>
    </section>

<section className={`common_section ${style.excellenceSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container ${style.section_container}`}>
    <div className={style.left} data-aos="fade-right">
      <div className={`top_heading ${style.top_heading}`}>
<h2 className="common_heading">More Time To Address Your Medical Needs</h2>
<p>Explore a range of specialised medical services delivered by experienced doctors, with convenient evening consultations that make expert medical attention easier to fit into your schedule.</p>
      </div>
    </div>

    <div className={style.right} data-aos="fade-left">

      {coeData.map((item,i)=>(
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

  {/* decisions section  */}
<section className={`common_section dark_bg ${style.decision_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading ${style.top_heading} center`} data-aos="fade-up">
            <h2 className='common_heading white_text'>Your Schedule Shouldn't Limit Your Healthcare Choices</h2>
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


{/* doctors section  */}
<section className={`common_section ${style.doctorSection}`}>

<div className={`section_container column ${style.section_container}`}>
 <div className={`container ${style.container}`}>
      <div className={`top_heading split ${style.top_heading}`} data-aos="fade-right">
<h2 className="common_heading">Meet Our Evening Clinic Specialists</h2>

<Button link="/" classname="orange_btn" text="Explore Doctors" data-aos="fade-left"/>
      </div>
    </div>

    <div className="padding_left_only" data-aos="fade-up">
      <div className="sliderContainer">
        <Swiper
          modules={[Navigation,Pagination]}
          spaceBetween={30}
          speed={800}
          slidesPerView={4.5}
          navigation={{
            prevEl: ".prev_nav",
            nextEl: ".next_nav",
          }}
          pagination={{
          type: 'fraction',
          el: '.doct_fraction_pagination',
        }}
          className=''
          loop={true}
          breakpoints={{
            0:{
slidesPerView: 1.2,
            spaceBetween: 20,
            },
            500:{
slidesPerView: 1.8,
            },
          800: {
            slidesPerView: 2.5,
          },
          1100: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
           1366: {
            slidesPerView: 3.5,
          },
          1600: {
            slidesPerView: 4,
          },
            1800: {
            slidesPerView: 4.5,
          },

        }}
        >
          {doctorsData.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className={`${style.slide}`}>
             <DoctorCard doctor={slide}/>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

<div className="slider_nav_container center orange">
        <button className=" prev_nav slider_nav " aria-label="Previous slide">
          <Image
            src="/assets/images/slider-prev-arrow.svg"
            width={32}
            height={32}
            alt=""
          />
        </button>
      <div className="fraction_pagination doct_fraction_pagination"/>

        <button className="next_nav slider_nav" aria-label="Next slide">
          <Image
            src="/assets/images/slider-next-arrow.svg"
            width={32}
            height={32}
            alt=""
          />
        </button>
        </div>
        </div>


    </div>


  </div>
</section>

    {/* about section  */}
   <section className={`common_section gray_bg ${style.about_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.image} data-aos="fade-right">
            <Image src="/assets/images/ec-about.png" width={695} height={522} alt=''/>
        </div>
        <div className={`${style.content} top_heading left`} data-aos="fade-left">
<h2 className='common_heading'>Now, Finding Time For Care Is Easier With Convenient Clinic Hours</h2>
<div className={style.text}>
  <p>Your busy schedule shouldn't keep you from getting the medical attention you need. Rela Hospital makes evening consultations easier.</p>
  <p>Through Maalai Maruthuvam – Evening Clinics, you can consult experienced specialists across multiple departments, Monday to Saturday, from 5:30 PM to 8:30 PM. Whether it’s a routine check-up, follow-up or first consultation, expert care fits more easily into your day.</p>
  <p>With shorter waiting times, a comfortable, family-friendly setting and all specialities on one floor, evening consultations are convenient for professionals, parents and caregivers looking to make time for their health.</p>
    <Button classname="orange_btn" link="/second-opinion" text="Book An Appointment"/>
    </div>
        </div>
    </div>
   </section>




   </>
  )
}
