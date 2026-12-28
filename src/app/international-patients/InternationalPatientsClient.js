"use client"
import React, { useEffect, useState } from 'react'
import style from "./international.module.css"
import Button from '../components/UI/Button'
import Image from 'next/image'
import Link from 'next/link';
import AnimatedCounter from '../components/UI/AnimatedCounter'
import useSectionInView from '../components/UI/useSectionInView'

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,Navigation, Mousewheel, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import DepartmentCard from '../components/UI/DepartmentCard'
import TestimonialSection from '../components/TestimonialSection/TestimonialSection'
import SecondOpinionForm from '../components/SecondOpinionForm/SecondOpinionForm'
import InternationalPatientsForm from '../components/InternationalPatientsForm/InternationalPatientsForm'

const stats = [
    {
    icon:"/assets/images/medical-opinion.svg",
    title:"Medical Opinion",
  },
  {
    icon:"/assets/images/cost-estimation.svg",
    title:"Cost Estimation",
  },
  {
    icon:"/assets/images/doctor.svg",
    title:"Find a Doctor",
    link:"/doctors"
  },
    {
    icon:"/assets/images/visa.svg",
    title:"Visa & Travel",
  },
    {
    icon:"/assets/images/stay.svg",
    title:"Assistance for Stay",
  },
    {
    icon:"/assets/images/la.svg",
    title:"Language Assistance",
  },

]

const expertiseCards = [
    {
        icon:"/assets/images/in_card1.svg",
        title:"Multispeciality Expertise",
        content:"Access specialists across 50+ medical disciplines within one healthcare centre."
    },
    {
        icon:"/assets/images/in_card2.svg",
        title:"Advanced Infrastructure",
        content:"Hospital facilities include 450 beds, 130 critical care beds and 9 operation suites."
    },
    {
        icon:"/assets/images/in_card3.svg",
        title:"Dedicated Patient Support",
        content:"Our international patient team helps coordinate the practical aspects of your healthcare journey."
    },
    {
        icon:"/assets/images/in_card4.svg",
        title:"Personalised Medical Care",
        content:"Our specialists guide you towards care suited to your medical needs and treatment requirements."
    }
];

const journeyCards = [
    {
        title:"Share Your Medical Information",
        content:"Send us your medical reports and relevant healthcare details for an initial review."
    },
    {
        title:"Connect With the Right Specialist",
        content:"Our team will help identify the appropriate doctors and medical services for your needs."
    },
    {
        title:"Understand Your Treatment Options",
        content:"Discuss your condition, possible treatment options and next steps with the medical team."
    },
    {
        title:"Plan Your Visit",
        content:"Once your treatment is planned, our team can assist with travel-related and accommodation arrangements."
    },
];


const careCards = [
    {
        icon:"/assets/images/medical-assistance.svg",
        title:"Medical Assistance",
        content:"Connect with our doctors and nurses to understand your healthcare needs and find the appropriate specialists and services.",
    },
    {
        icon:"/assets/images/treatment-cost-estimates.svg",
        title:"Visa and Travel Assistance",
        content:"Get assistance with the documentation and processes involved in arranging your medical visit to India.",
    },
    {
        icon:"/assets/images/medical-assistance.svg",
        title:"Hotel and Stay Assistance",
        content:"We can help arrange suitable accommodation for you and your accompanying family members, taking your requirements and budget into consideration.",
    },
    {
        icon:"/assets/images/international-surgeries.svg",
        title:"Language Assistance",
        content:"Our language translators help international patients communicate more comfortably and understand their care.",
    },
    {
        icon:"/assets/images/language-assistance.svg",
        title:"Treatment Cost Estimates",
        content:"Receive a treatment cost estimate to understand the expected expenses and plan your healthcare journey. Our team can help you make informed financial arrangements before travelling.",
    },
    {
        icon:"/assets/images/hotel-assistance.svg",
        title:"Online Consultation",
        content:"Connect with your doctor remotely before travelling to Rela Hospital. Your doctor can also stay in touch after you return home to address concerns and provide follow-up guidance.",
    },
]



const faq = [
    {
        title:"Can I consult a Rela doctor before travelling to India?",
        content:"Yes. Rela Hospital offers online consultations so that international patients can connect with doctors remotely before travelling. This allows you to discuss your medical concerns and understand the next steps in your care."
    },
    {
        title:"How can I find the right specialist for my condition?",
        content:"Rela's international patient team can understand your healthcare needs and help connect you with the appropriate doctors and medical services."
    },
    {
        title:"Can Rela Hospital help with visa arrangements?",
        content:"Yes. You can contact the International Patients Desk for assistance with the documentation and processes involved in arranging a medical visit to India."
    },
    {
        title:"Can the hospital help arrange accommodation for my family?",
        content:"Yes. Rela's team can assist with hotel bookings for patients and accompanying family members, taking their accommodation requirements and budget into consideration."
    },
    {
        title:"Will language assistance be available during my visit?",
        content:"Language translators are available to help international patients communicate more comfortably and understand their care."
    },
    {
        title:"Can I receive an estimated treatment cost before travelling?",
        content:"Rela Hospital provides treatment cost estimates to help patients understand the expected financial requirements and plan their visit."
    },
    {
        title:"Will I receive medical support after returning to my country?",
        content:"Rela Hospital offers remote consultation and follow-up communication. Your doctor can stay in touch before and after your visit to address concerns and provide guidance."
    },
    {
        title:"How can I contact the International Patients Desk?",
        content:"You can submit an enquiry through the International Patients page to connect with the hospital's dedicated team. The team can guide you on medical consultations and the practical arrangements involved in your visit."
    }
];


export default function InternationalPatientsClient({deptData, allTestimonials, featuredTestimonials}) {

     const [advancedSectionRef, countersInView] = useSectionInView();

       const [mobile,setMobile] = useState(false);
    const [strictMobile,setStrictMobile] = useState(false);
         const [activeFaq,setActiveFaq] = useState(0);
    
           useEffect(()=>{
         
             const checkDevice = () =>{
             setMobile(window.innerWidth<1200);
    setStrictMobile(window.innerWidth<767);
             }
         
             checkDevice();
             window.addEventListener("resize",checkDevice);
         
             return(()=>{
             window.removeEventListener("resize",checkDevice);
             })
         
         
           },[])


        const scrollToServices = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
};


  return (
    <>
    
  <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading}`} data-aos="fade-right">
                <h1 className='white_text common_heading'>Travelling for Treatment? <br className=''/><span>Let Us Guide You.</span></h1>
                <p className='white_text'>Access specialised medical care in India with a dedicated team to guide you through treatment planning, travel arrangements and more.</p>
                <div className={style.buttons}>
                    <button type="button" className='common_btn orange_btn' onClick={(e) => scrollToServices(e, "services")}>Explore International Patient Services</button>
                </div>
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
      <Image src="/assets/images/your-care.svg" width={700} height={679} alt=""/>
      }
    </div>
    <div className={style.stats} data-aos="fade-left">
      {stats.map((item, index) => (
    item.link ? (
        <Link key={index} href={item.link} className={style.card}>
            <Image src={item.icon} width={40} height={40} alt={item.title} />
            <p className="white_text">{item.title}</p>
        </Link>
    ) : (
        <button key={index} type="button" className={style.card} onClick={(e) => scrollToServices(e, "book")}>
            <Image src={item.icon} width={40} height={40} alt={item.title} />
            <p className="white_text">{item.title}</p>
        </button>
    )
))}
    </div>

</div>
  </div>
</section>


<section className={`common_section no_padding_top ${style.countersSection}`} ref={advancedSectionRef}>

    <div className={`container ${style.container} section_container`}>
        <div className={style.content}>
            <div className={`top_heading`} data-aos="fade-right">
                <h2 className='common_heading'>Medical Expertise, With Support That Goes Beyond Borders</h2>
                <div className={style.para}>
                <p>Travelling abroad for medical treatment involves important decisions, from choosing the right specialist to planning your visit. At Rela Hospital, our dedicated international patient team helps you navigate each step by connecting you with the right doctors and medical services, understanding your healthcare needs, and providing guidance and practical assistance throughout your treatment journey.</p>
                    </div>
                   
                    <button type="button" className="common_btn orange_btn" onClick={(e) => scrollToServices(e, "book")}>
    Request a Medical Opinion
    <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt="" />
</button>  

            </div>
        </div>

        <div className={style.counterContainer}>
            <Image className={style.map} src="/assets/images/dotted-map.svg" width={881} height={486} alt=''/>

            <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={24} start={countersInView} /><span>/7</span></h3>
<p className="">Support System</p>
  </div>

   <div className={style.counter} data-aos="zoom-in" >
    <h3 className="orange_text"><AnimatedCounter target={100} start={countersInView} /><span>+</span></h3>
<p className="">Surgeries</p>
  </div>

   <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={15} start={countersInView} /><span>+</span></h3>
<p className="">Language Translators</p>
  </div>

  <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={130} start={countersInView} /><span>+</span></h3>
<p className="">Specialists</p>
  </div>

        </div>


    </div>

</section>

     <section className={`common_section gray_bg ${style.expertise_section}`} id='services' >
        <div className={`container ${style.container} section_container column`}>
            <div className='top_heading center' data-aos="fade-up">
                <h2 className='common_heading'>What Makes Rela a Preferred Healthcare Destination?</h2>
                <p>Choosing a hospital abroad is an important decision. At Rela Hospital, medical expertise, advanced infrastructure and personalised attention come together to support your care.</p>
            </div>

<div className={style.cards} data-aos="fade-up">
    {expertiseCards.map((card,i)=>(
        <div className={style.card} key={i}>
            <Image className={style.icon} src={card.icon} width={80} height={80} alt={card.title}/>
            <h3>{card.title}</h3>
            <p>{card.content}</p>
        </div>
    ))}
</div>

        </div>
    </section>


    <section className={`common_section ${style.journey_section}`}>
        <div className={`container ${style.container} section_container column`}>
            <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
                <h2 className='common_heading'>Begin Your Care Journey from Wherever You Are</h2>
                <p>You don't have to wait until you arrive in India to begin planning your treatment. Connect with our team to understand your options and prepare for your visit.</p>
                {/* <Button classname="orange_btn" text="Request a Medical Opinion" link=""/> */}
            </div>

            <div className={style.journeyContainer}>
                <div className={style.cards} data-aos="fade-right" style={{ order: mobile ? 2 : "unset" }}>
                    {journeyCards.map((item,index)=>(
                        
                       (index === 0 || (mobile ? index === 1 : index === 3))&& (
<div className={style.card} key={index}>
                        <h3 className={style.count}>0{index + 1}</h3>
                        <h4 className={style.title}>{item.title}</h4>
                        <p>{item.content}</p>
                    </div>
                        )
                    ))}
                </div>

<div className={style.image} data-aos="fade-up" style={{ order: mobile ? 1 : "unset" }}>
    <Image src="/assets/images/journey_img.png" width={749} height={561} alt='Begin Your Care Journey from Wherever You Are'/>
</div>

                   <div className={style.cards} data-aos="fade-left" style={{ order: mobile ? 3 : "unset" }}>
                    {journeyCards.map((item,index)=>(
                        ((mobile ? index === 2 : index === 1) || (mobile ? index === 3 : index === 2)) && (
<div className={style.card} key={index}>
                        <h3 className={style.count}>0{index + 1}</h3>
                        <h4 className={style.title}>{item.title}</h4>
                        <p>{item.content}</p>
                    </div>
                        )
                    ))}
                </div>

            </div>


        </div>
    </section>
    

    <section className={`common_section gray_bg ${style.expertise_section} ${style.care_section}`} >
        <div className={`container ${style.container} section_container column`}>
            <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
                <h2 className='common_heading'>Support Beyond Medical Care</h2>
                <p>Planning treatment in another country involves more than medical decisions. Our international patient team can help you and your family with essential arrangements for your visit.</p>
            </div>

<div className={style.cards} data-aos="fade-up">
    {careCards.map((card,i)=>(
        <div className={style.card} key={i}>
            <Image className={style.icon} src={card.icon} width={80} height={80} alt={card.title}/>
            <h3>{card.title}</h3>
            <p>{card.content}</p>
<button type="button" className="link_btn orange_btn" onClick={(e) => scrollToServices(e, "book")}>
    Enquire Now
    <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt="" />
</button>        </div>
    ))}
</div>

        </div>
    </section>

    <section className={`common_section ${style.deptSection}`}>

<div className={`section_container column ${style.section_container}`}>
 <div className={`container ${style.container}`}>
      <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
<h2 className="common_heading">Explore Your Treatment Options at Rela</h2>
<p>Rela Hospital brings together specialists across multiple medical disciplines, allowing patients to explore treatment options within a multispeciality healthcare setting.</p>
<Button link="/department" classname="orange_btn" text="Explore Specialities"/>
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
            prevEl: ".slide_prev",
            nextEl: ".slide_next",
          }}
          pagination={{
          type: 'fraction',
          el: '.dept_fraction_pagination',
        }}
          className=''
          loop={true}
          breakpoints={{
            0:{
slidesPerView: 1,
            spaceBetween: 20,
            },
            500:{
slidesPerView: 1.5,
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
          {deptData.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className={`${style.slide}`}>
             <DepartmentCard dept={slide}/>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

<div className="slider_nav_container center orange">
        <button className="slide_prev slider_nav " aria-label="Previous slide">
          <Image
            src="/assets/images/slider-prev-arrow.svg"
            width={32}
            height={32}
            alt=""
          />
        </button>
      <div className="fraction_pagination dept_fraction_pagination"/>

        <button className="slide_next slider_nav" aria-label="Next slide">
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


<section className={`common_section ${style.whyChoose_section}`}>
   {mobile && 
   <Image className={style.mobileImg} src="/assets/images/int-why-choose-m.png" width={1030} height={760} alt='Specialised Care That Brings Patients to Rela'/>
    }
  <div className={`container ${style.container}`}>
   
    <div className={style.content}>
      <div className='top_heading'>
        <h2 className='common_heading'>Specialised Care That Brings Patients to Rela</h2>
        <p>Patients from across the world travel to Rela Hospital for specialised medical care and treatment. Our Centre of Excellence bring together experienced specialists, advanced medical technology and multidisciplinary expertise to address a wide range of healthcare needs. Explore the areas of care where our teams offer focused expertise:</p>
        <ul className='common_list'>
    <li>Liver Disease & Transplantation</li>
    <li>Advanced Paediatrics</li>
    <li>Cardiac Sciences</li>
    <li>Gastro Sciences</li>
    <li>Neuro Sciences</li>
    <li>Cancer Care</li>
    <li>Orthopaedics</li>
    <li>Anaesthesia & Critical Care</li>
</ul>
      </div>
    </div>
  </div>
</section>


<TestimonialSection allTestimonials={allTestimonials} featuredTestimonials={featuredTestimonials}/>

<section className={`common_section gray_bg ${style.form_section}`} id='book'>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content}>
            <div className={`top_heading`}>
                <h2 className='common_heading'>Begin Your Care Journey with Rela</h2>
                <p>Whether you are exploring treatment options, seeking a specialist consultation or planning a visit to India, share your details with us. Our International Patient Services team will get in touch to guide you through the next steps.</p>
            </div>
        </div>
        <div className={style.formArea}>
            <InternationalPatientsForm bgStyle={`white_form`}/>
        </div>
    </div>
</section>


<section className={`common_section  ${style.faq_section}`}>
<div className={`container ${style.container}`}>
    <div className={style.title}  data-aos="fade-right">
        <h2 className='common_heading'>Common Questions About International Patients </h2>
    </div>
    <div className={style.faq} data-aos="fade-left">
        {faq.map((item,i)=>(
 <div className={`${style.card} ${activeFaq===i?style.active:""}`} key={i}>
            <div className={style.head} onClick={()=>{setActiveFaq((prev)=>prev===i?null:i)}}>
                <h3>{item.title}</h3>
                <button> <Image src="/assets/images/faq-arrow.svg" width={32} height={32} alt=''/> </button>
            </div>
            <div className={style.body}>
              <div>
                {item.content}
                </div>
            </div>
        </div>
        ))}
       
    </div>
</div>
</section>
    
    </>
  )
}
