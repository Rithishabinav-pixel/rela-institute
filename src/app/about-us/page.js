"use client"

import React, { useEffect, useState } from 'react'
import style from './about.module.css'
import Button from '../components/UI/Button'
import Image from 'next/image'
import AnimatedCounter from "@/app/components/UI/AnimatedCounter";
import useSectionInView from "@/app/components/UI/useSectionInView";
import AboutAnimation from '../components/AboutAnimation/AboutAnimation'

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import DoctorCard from '../components/UI/DoctorCard'


const leadersData = [
    {
        image:"/assets/images/rela-l.png",
        name:"Prof. Mohamed Rela",
        speciality:"Liver Transplant Surgery",
        position:"Chairman & Chief Surgeon",
        link:"#"
    },
     {
        image:"/assets/images/gauthaman-l.png",
        name:"Dr. DC Gauthaman",
        speciality:"MBBS, MS (Ortho), MBA",
        position:"Medical Director",
        link:"#"
    },
     {
        image:"/assets/images/gomathy-l.png",
        name:"Dr. Gomathy Narasimhan",
        speciality:"MBBS, MS, ASTS Fellowship (USA), GMHE (IIMB)",
        position:"Chairman, Medical Advisory Board",
        link:"#"
    },
     {
        image:"/assets/images/farouk-l.png",
        name:"Mr. Mohammed Farouk",
        speciality:"",
        position:"Chief Operating Officer",
        link:"#"
    },
]


const partnerData = [
    {
        icon:"/assets/images/biher.png",
        title:"Bharath Institute of Higher Education and Research"
    },
    {
        icon:"/assets/images/sbmc.png",
        title:"Sree Balaji Medical College and Hospital"
    },
    {
        icon:"/assets/images/slni.png",
        title:"Sri Lakshmi Narayana Institute of Medical Sciences"
    },
    {
        icon:"/assets/images/bist.png",
        title:"Bharath Institute of Science and Technology"
    },
]


const awardData = [
    {
        title:"Lifetime Achievement Award to Prof. Mohamed Rela",
        year:"2020"
    },
    {
        title:"Best Emerging Hospitals Award",
        year:"2020"
    },
    {
        title:"Best Liver Transplant Unit",
        year:"2019"
    },
    {
        title:"Best Performing Live Liver Transplant Team",
        year:"2020"
    }
]



export default function page() {

    const [mobile,setMobile] = useState(false);
    const [laptop,setLaptop] = useState(false);

      const [strictMobile,setStrictMobile] = useState(false);
      const [advancedSectionRef, countersInView] = useSectionInView();
    
      useEffect(()=>{
    
        const checkDevice = () =>{
        setMobile(window.innerWidth<1200);
        setStrictMobile(window.innerWidth<767);
        setLaptop(window.innerWidth<1600)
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
                <h1 className='white_text common_heading'>The People, The Purpose & The<br className='desktop_break'/><span> Promise of Rela. </span></h1>
                <p className='white_text'>Discover the journey behind Rela Hospital, established to bring together medical expertise, advanced infrastructure and compassionate care.</p>

            </div>
        </div>
    </section>


    {/* Transforming section  */}
<section className={`common_section ${style.transform_section}`}>
    <div className={`container section_container ${style.container} `}>
        <div className={style.image} data-aos="fade-right">
            <Image src="/assets/images/advance-healthcare.png" width={827} height={714} alt=''/>
        </div>
        <div className={style.content} data-aos="fade-left">
            <h2 className="common_heading">A Stronger Foundation for  Better  <br className='desktop_break'/><span>Patient Care.</span></h2>
            <p>At Rela Hospital, your health is at the centre of everything we do. Established under the leadership of Prof. Mohamed Rela, our quaternary-care multispeciality hospital in Chromepet, Chennai, brings together experienced medical professionals, advanced infrastructure and specialised expertise across disciplines. From primary and secondary care to complex treatments and multi-organ transplantation, our teams work collaboratively to understand individual needs and guide patients through every stage of care. We combine clinical knowledge, modern technology and coordinated medical services to support diagnosis and treatment. Alongside patient care, we value education, research and progress in medicine. Guided by compassion and a commitment to clinical excellence, we strive to make comprehensive healthcare more accessible while treating every patient with attention, dignity and respect.</p>
        </div>
    </div>
</section>



    {/* advance section  */}

<section className={`common_section gray_bg ${style.advancedSection}`} ref={advancedSectionRef}>

<div className={`section_container column ${style.section_container}`}>
 <div className={`container ${style.container}`}>

  <div className={style.left} data-aos="fade-right">
      <div className={`top_heading column ${style.top_heading}`}>
<h2 className="common_heading">The Scale, Strength and Reach of Rela Hospital</h2>
<Button link="/" classname="orange_btn" text="Discover Rela Hospital"/>
      </div>
      {!mobile &&
      <p>Rela Hospital brings together dedicated facilities to support patients through diagnosis, treatment and follow-up care. Its outpatient infrastructure includes 72 dedicated consultation suites, a preventive health check lounge and integrated services such as laboratory investigations, radiology and specialist consultations, helping patients access essential healthcare services in one place.
</p>
   }
      </div>

<div className={style.center} data-aos="zoom-in" data-aos-delay="500">
<div className="" data-aos="zoom-in" data-aos-delay="500">
<h3 className="white_text"><AnimatedCounter target={200} start={countersInView} /><span>+</span></h3>
<p className="white_text">Doctors</p>
</div>
</div>

<div className={style.right}>
  <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={14} start={countersInView} /><span>+</span></h3>
<p className="">Operating Rooms</p>
  </div>

   <div className={style.counter} data-aos="zoom-in" >
    <h3 className="orange_text"><AnimatedCounter target={450} start={countersInView} /><span>+</span></h3>
<p className="">Hospital Beds</p>
  </div>

   <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={130} start={countersInView} /><span>+</span></h3>
<p className="">Critical Care Beds</p>
  </div>
</div>


  {mobile &&
      <p data-aos="fade-up">Rela Hospital brings together dedicated facilities to support patients through diagnosis, treatment and follow-up care. Its outpatient infrastructure includes 72 dedicated consultation suites, a preventive health check lounge and integrated services such as laboratory investigations, radiology and specialist consultations, helping patients access essential healthcare services in one place.
</p>
   }

    </div>



  </div>
</section>


{/* mission/vision */}
<section className={`common_section ${style.misvis_section}`}>
    <div className={`container section_container column ${style.container}`}>
<div className='top_heading' data-aos="fade-up">
    <h2 className='common_heading'>A Commitment to Your Health, Every Step of the Way</h2>
</div>

<div className={style.boxContainer}>
 {!mobile &&  <Image data-aos="fade-up" data-aos-delay="500" className={style.doctor} src="/assets/images/doctor-women.png" width={443} height={504} alt=''/> }  
    <div className={style.left} data-aos="fade-right">
        <div className={style.motto}>
            <div>
            <h3 className='common_heading'><span>Our Motto</span></h3>
            <p className='white_text'>Transforming Healthcare with Compassion and Innovation</p>
            </div>
        </div>
         <div className={style.vision}>
            <div>
            <h3 className='common_heading'><span className='black_text'>Our Vision</span></h3>
            <p className=''>We envision a healthcare environment where clinical excellence and compassionate care go hand in hand. At Rela Hospital, we are committed to making quality healthcare more accessible through international standards of care and the dedication of our doctors and staff, always keeping patients and their well-being at the heart of everything we do.</p>
        </div>
        </div>
    </div>

    <div className={style.right} data-aos="fade-left">
        <div>
            <h3 className='common_heading'><span className='black_text'>Mission</span></h3>
           <ul className='common_list'>
    <li><b>Cure and preserve health</b> through comprehensive, ethical and affordable care delivered with kindness.</li>
    <li><b>Bring expertise closer to patients</b> by bringing together highly qualified medical professionals and pioneers in their fields.</li>
    <li><b>Make healthcare accessible</b> by providing primary, secondary and tertiary care to all sections of society, including international patients.</li>
    <li><b>Foster innovation and collaboration</b> through a supportive team focused on positive outcomes.</li>
    <li><b>Advance knowledge</b> through academics, research and continuous learning.</li>
</ul>
       </div>
    </div>
</div>

    </div>
</section>


{/* spirit section  */}
<section className={`common_section gray_bg ${style.sprit_section}`}>
    <div className='section_container column'>
    <div className={`container  ${style.container}`}>
        <div className={`top_heading ${style.top_heading} center`} data-aos="fade-up">
            <h2 className='common_heading'>The Values That Shape Our Approach to Better Healthcare</h2>
        </div>
        </div>

<div className={style.animatesContainer}>
    <AboutAnimation/>
    {mobile && 
    <Image className={style.mobileImg} src="/assets/images/rela-text-mobile.svg" width={1916} height={598} alt=''/>
    }
</div>


    </div>
</section>



{/* better care  */}

<section className={`common_section ${style.better_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <h2 className='common_heading'>Meet the Surgeon Behind a Legacy of Liver<span>  Transplantation
</span></h2>
            <div className={style.text}>
                <p>Prof. Mohamed Rela is a pioneering liver transplant surgeon whose work has helped shape the field of liver transplantation. With over 28 years of experience, he has dedicated his career to advancing surgical care for adults and children with complex liver conditions.</p>
<p>In 1997, a team led by Prof. Rela performed a liver transplant on a five-day-old girl, marking a significant milestone in paediatric liver transplantation. In 2009, he established the Institute of Liver Disease and Transplantation at Gleneagles Global Health City, creating a dedicated centre for specialised liver care.</p>
<p> His contribution to the field is reflected in the scale of his work, with over 1,500 liver transplants performed by the programme and more than 4,000 transplants performed by Prof. Rela himself. Beyond his surgical achievements, he continues to contribute to the advancement of liver transplantation through clinical expertise, specialised care and a commitment to improving possibilities for patients with complex liver conditions.</p>
            </div>
        </div>


<div className={style.image} data-aos="fade-left">
    <Image src="/assets/images/mohd-rela-circle.png" width={653} height={718} alt=''/>
</div>

    </div>
</section>


{/* leadership section  */}

<section className={`common_section gray_bg ${style.leader_section}`}>
    <div className={`container section_container column ${style.container}`}>
<div className={`top_heading ${style.top_heading} center`} data-aos="fade-up">
    <h2 className='common_heading'>Leadership That Continues to Shape the Future of Rela</h2>
    <p>Established under the guidance of Prof. Dr. Mohamed Rela, Rela Hospital brings together experienced medical professionals committed to advancing healthcare through clinical expertise, innovation and compassionate care.</p>
</div>

      <div className="sliderContainer" data-aos="fade-up">
        <Swiper
          modules={[Navigation,Pagination]}
          spaceBetween={20}
          speed={800}
          slidesPerView={4}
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
slidesPerView: 1,
            spaceBetween: 20,
            },
            650:{
slidesPerView: 2,
            },
          1100: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1600: {
            slidesPerView: 4,
          },

        }}
        >
          {leadersData.map((slide, i) => (
            <SwiperSlide key={i}>
              
             <DoctorCard doctor={slide}/>
          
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
</section>


{/* behind rela */}

<section className={`${style.behind_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <div className='top_heading left'>
                <h2 className='common_heading'>A Legacy of Excellence in Transplant Care</h2>
                <div className={style.text}>
                    <p>Prof. Dr. Mohamed Rela is a globally recognised liver transplant surgeon with over three decades of experience in liver transplantation and complex hepatobiliary surgery. His contributions to the field have helped advance transplant care, particularly in the areas of paediatric liver transplantation, living donor transplantation and complex surgical techniques.</p>
                    <p>In 2009, he established the Institute of Liver Disease and Transplantation at Gleneagles Global Health City, Chennai. Under his leadership, the programme grew into one of India's leading liver transplant programmes. In 2018, he founded Rela Hospital with a vision to bring advanced, internationally benchmarked healthcare within reach of patients through high-quality and affordable treatment, including complex multi-organ transplantation.</p>
                    <p>Having performed over 6,000 liver transplants, Prof. Rela has made significant contributions to the evolution of transplant surgery. His pioneering work includes split liver transplantation, a technique in which a single donor liver is divided to help two recipients. His achievements also include leading the surgical team that successfully performed a liver transplant on a five-day-old girl in December 1997, an achievement recognised by Guinness World Records in 2000.</p>
                    <p>Beyond his surgical practice, Prof. Rela has contributed extensively to medical research, education and the development of transplant care. His work reflects a continuing commitment to advancing medical capabilities while making specialised treatment more accessible to patients who need it.</p>
                </div>
            </div>
        </div>
        {laptop && 
        <div className={style.image} data-aos="fade-left">
            <Image src="/assets/images/behind-mobile.png" width={945} height={829} alt=''/>
        </div>
        }
    </div>
</section>


{/* partner section  */}
<section className={`common_section gray_bg ${style.partner_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
            <h2 className='common_heading'>Academic Partnerships That Support Learning and Research</h2>
        </div>

<div className={style.cards} data-aos="fade-up">
    {partnerData.map((item,i)=>(
        <div className={style.card} key={i}>
            <Image src={item.icon} width={120} height={120} alt=''/>
            <h3>{item.title}</h3>
            <p>Academic affiliation.</p>
        </div>
    ))}
</div>

    </div>
</section>



{/* Recognitions section  */}
<section className={`common_section gray_bg no_padding_top ${style.recognition_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
            <h2 className='common_heading'>Recognitions That Reflect Our Commitment</h2>
            <Button classname="orange_btn" link="/about-us/awards-honors" text="View more awards"/>
        </div>

<div className={style.cards} data-aos="fade-up">
    {awardData.map((item,i)=>(
        <div className={style.card} key={i}>
            <Image src='/assets/images/award-icon.svg' width={160} height={160} alt=''/>
            <h3>{item.title}</h3>
            <p>{item.year}</p>
        </div>
    ))}
</div>

    </div>
</section>


    </>
  )
}
