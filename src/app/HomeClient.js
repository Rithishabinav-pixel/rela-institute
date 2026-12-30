"use client"

import Image from "next/image";
import style from "./page.module.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination,Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Button from "./components/UI/Button";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import DepartmentCard from "./components/UI/DepartmentCard";
import DoctorCard from "./components/UI/DoctorCard";
import AnimatedCounter from "./components/UI/AnimatedCounter";
import useSectionInView from "./components/UI/useSectionInView";
import TestimonialSection from "./components/TestimonialSection/TestimonialSection";
import AllLocationsSlider from "./components/AllLocationsSlider/AllLocationsSlider";
import HeartBeat from "./components/UI/HeartBeat";
import Accordion from "./components/DepartmentComponents/Accordion/Accordion";


const stats = [
  {
    icon:"/assets/images/doctor.svg",
    title:"Find a Doctor",
    link:"/doctors"
  },
    {
    icon:"/assets/images/b_app.svg",
    title:"Book an Appointment",
    link:"https://appointments.relainstitute.com/"
  },
    {
    icon:"/assets/images/emer_core.svg",
    title:"Emergency care",
    link:"/department/emergency-medicine"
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

const internationalPatients = [
  {
    image:"/assets/images/ali-alshhimy.png",
    name:"Ali Alshhimy",
    location:"Sri Lanka"
  },
  {
    image:"/assets/images/nathaniel.png",
    name:"Nathaniel",
    location:"Sri Lanka"
  },
  {
    image:"/assets/images/noorul-haseena.png",
    name:"Noorul Haseena",
    location:""
  },
  {
    image:"/assets/images/mohammad-zahir.png",
    name:"Mohammad Zahir-Ul-Islam-Khan",
    location:"Sri Lanka"
  },
  {
    image:"/assets/images/jaleel.png",
    name:"A.M Jaleel",
    location:"Bangladesh"
  },
  {
    image:"/assets/images/indrachapa.png",
    name:"M.N Indrachapa Fernando",
    location:"Sudan"
  },
  {
    image:"/assets/images/siheli.png",
    name:"Baby Siheli Rehansa",
    location:"Afghanistan"
  },
  {
    image:"/assets/images/raini.png",
    name:"Raini Umariya",
    location:"Sultanate of Oman"
  },
 
];


const faqData = [
    {
        title: "Why choose Rela Hospital for multispeciality medical care?",
        content: "Dr. Rela Institute & Medical Centre offers comprehensive multispeciality and quaternary care supported by experienced specialists, advanced medical technology and multidisciplinary teams. With more than 50+ medical specialities, the hospital provides integrated care ranging from preventive health assessments and specialist consultations to complex surgeries and critical care."
    },
    {
        title: "How can I book an appointment with a specialist at Rela Hospital?",
        content: (
            <>
                Patients can schedule an appointment through the <Link href="https://appointments.relainstitute.com/">Rela Hospital online appointment portal</Link> or by contacting the hospital's appointment desk. Appointments can be booked based on the required speciality and preferred consultant.
            </>
        )
    },
    {
        title: "Does Rela Hospital provide liver transplant surgery for paediatric and adult patients?",
        content: "Yes. Rela Hospital specialises in the management of liver diseases, complex hepatobiliary surgery and liver transplantation for paediatric and adult patients. The liver transplant programme includes pre-transplant evaluation, surgical care, post-transplant monitoring and long-term follow-up."
    },
    {
        title: "Does Rela Hospital offer robotic-assisted and minimally invasive surgery?",
        content: "Yes. Rela Hospital offers robotic-assisted, laparoscopic and other minimally invasive surgical procedures across multiple specialities. The most appropriate surgical approach is determined by the patient's clinical condition, the requirements of the procedure and the treating specialist's assessment."
    },
    {
        title: "Does Rela Hospital provide 24/7 emergency and trauma care?",
        content: (
            <>
                Yes. Rela Hospital provides 24/7 emergency and trauma care for medical, surgical and trauma emergencies. The emergency department is supported by specialist medical teams, advanced diagnostic facilities and critical care infrastructure. For emergency assistance, call <Link href="tel:+914466667788">+91 44 6666 7788</Link>
            </>
        )
    },
    {
        title: "What diagnostic and critical care facilities are available at Rela Hospital?",
        content: "Rela Hospital provides advanced diagnostic imaging, specialised laboratories, modern operating theatres and intensive care units. These facilities support complex surgical procedures, organ transplantation and the multidisciplinary management of critically ill patients."
    },
    {
        title: "What cardiac treatment options are available at Rela Hospital?",
        content: "Cardiac services include interventional cardiology, cardiovascular and thoracic surgery, electrophysiological cardiology and paediatric cardiology. The department also provides heart and lung transplantation and ECMO services."
    },
    {
        title: "How does Rela Hospital treat patients with acute stroke?",
        content: "Rela Hospital provides rapid triage for acute ischaemic stroke, with IV thrombolysis (clot-dissolving medicine) and a 24/7 pathway for mechanical thrombectomy (clot removal). A dedicated neurocritical care unit manages serious cases."
    },
    {
        title: "What specialised cancer care services are provided at Rela Hospital?",
        content: (
            <>
                Cancer treatment is planned according to the patient's diagnosis, cancer type and stage. Available treatment approaches include chemotherapy, targeted therapy, immunotherapy, surgery (including robotic-assisted procedures) and radiation therapy, with specialists coordinating care throughout the treatment journey. Patients can explore the <Link href="/department/institute-of-cancer-centre/">Cancer Care Services</Link> for more information.
            </>
        )
    }
];

export default function HomeClient({ coeData, deptData, doctorsData, heroBanners, healthPackages, allTestimonials, featuredTestimonials }) {

  const [mobile,setMobile] = useState(false);
  const [strictMobile,setStrictMobile] = useState(false);
  const [advancedSectionRef, countersInView] = useSectionInView();
  const [yourCareSectionRef, yourCareInView] = useSectionInView();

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





  return (
   <>


   <section className={`${style.heroSection}`}>

     <Swiper
          modules={[Navigation,Pagination]}
          spaceBetween={0}
          speed={800}
          slidesPerView="auto"
          navigation={{
            prevEl: ".slide_prev",
            nextEl: ".slide_next",
          }}
          pagination={{
          type: 'fraction',
          el: '.hero_fraction_pagination',
        }}
          className=''
          loop={true}
        >
          {heroBanners.map((slide, i) => {
            const HeadingTag = i === 0 ? 'h1' : 'h2'

            if (slide.type === 'image') {
              return (
                <SwiperSlide key={slide.id}>
                  <Link href={slide.link || "/"} className={`${style.slide} ${style.imageSlide}`} style={{'--slide-bg':`url(${slide.image})`,'--slide-bg-mobile':`url(${slide.mobileImage || slide.image})`}}>
                  <div className={`container ${style.container}`}>

                  </div>
                  </Link>
                </SwiperSlide>
              )
            }

            return (
              <SwiperSlide key={slide.id}>
                <div className={`${style.slide}`} style={{'--slide-bg':`url(${slide.image})`,'--slide-bg-mobile':`url(${slide.mobileImage || slide.image})`}}>
                <div className={`container ${style.container}`}>
<div className={style.content}>
  <div className={`${style.title} common_heading`}>
    <HeadingTag>{slide.title} <span>{slide.fancyText}</span></HeadingTag>
  </div>
  <p className="white_text">{slide.description}</p>
  <Button {...(slide.buttonType === 'call' ? { type: 'call' } : {})} classname="white_btn" text={slide.buttonText} link={slide.buttonLink}/>
</div>
                </div>
                </div>
              </SwiperSlide>
            )
          })}
        </Swiper>

        <div className={`container ${style.navContainer} `}>
<div className="slider_nav_container white">
        <button className="slide_prev slider_nav " aria-label="Previous slide">
          <Image
            src="/assets/images/slider-prev-arrow.svg"
            width={32}
            height={32}
            alt=""
          />
        </button>
      <div className="fraction_pagination hero_fraction_pagination"/>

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

   </section>


<section ref={yourCareSectionRef} className={`common_section ${style.yourCare_section} ${ yourCareInView ? style.active : "" }`} >
  <div className={`container ${style.container}`}>
<div className={style.statsArea}>
    <div className={`${style.blurLayer}`}>
      <div className={style.right}></div>
      <div className={style.center}></div>
    </div>
    <div className={style.content} data-aos="fade-right">
      <h2 className="common_heading white_text">Your Care <span>Starts Here</span></h2>
    </div>

<div className={style.beat}>
  {yourCareInView && <HeartBeat/>}
</div>

    {/* <div className={style.image}>
      {mobile?<Image src="/assets/images/your-care-m.svg" width={347} height={299} alt=""/>
      :
      <Image src="/assets/images/your-care.png" width={328} height={297} alt=""/>
      }
    </div> */}
    <div className={style.stats} data-aos="fade-left">
      {stats.map((item,index)=>(
        <Link key={index} href={item.link} target={item.link.includes("https")?"_blank":""} className={style.card} >
          <Image src={item.icon} width={40} height={40} alt=""/>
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

<p>Our Centre of Excellence bring together specialised expertise, advanced technology and dedicated teams to deliver focused care for complex medical conditions. </p>
<Button link="/department" classname="orange_btn" text="Explore Our Centre of Excellence"/>
      </div>
    </div>

    <div className={style.right} data-aos="fade-left">

      {coeData.slice(0,10).map((item,i)=>(
        <Link href={item.link} key={i} className={style.card}>
          <div className={style.icon}>
          <Image src={item.icon} className={style.icon} width={40} height={40} alt=""/>
          </div>
          <h3 className={style.title}>{item.title}</h3>
          <button aria-hidden="true" tabIndex={-1}> <Image src="/assets/images/dept_arrow.svg" width={24} height={24} alt=""/> </button>
        </Link>
      ))}

    </div>
</div>
  </div>
</section>


<section className={`gray_bg ${style.deskSection}`}>

<div className={`section_container column ${style.section_container}`}>
 <div className={`container ${style.container}`}>

  <div className={style.left} data-aos="fade-right">
      <div className={`top_heading column ${style.top_heading}`}>
<h2 className="common_heading">A Vision for <br className="desktop_break"/><span>Better Healthcare</span></h2>
<Button text={<>Read More<span className={style.srOnly}> from the desk of Prof. Mohamed Rela</span></>} classname={`orange_btn`} link={`/about-us/from-the-desk-of-prof-mohamed-rela`}/>
      </div>
      </div>

      <div className={style.center} data-aos="fade-up">
        <Image src="/assets/images/mohd-rela.png" width={560} height={593} alt="Prof. Mohamed Rela"/>
      </div>

<div className={style.right} data-aos="fade-left">
  <strong>From the desk of Prof. Mohamed Rela</strong>
<p>Dear Friends and Colleagues,</p>
<p>Rela Hospital was established with a vision to provide outstanding clinical care by bringing together highly qualified medical professionals and state-of-the-art infrastructure.</p>
<p>We remain committed to transforming the health of the people we serve through innovation, high standards of patient care and the dedication of our doctors and employees.</p>
<p>We believe technology can bridge therapeutic gaps. Above all, we believe that compassion cures.</p>
<p><strong>Prof. Mohamed Rela</strong><br/>Chairman<br/>Rela Hospital</p>
</div>


    </div>



  </div>
</section>

<section className={`common_section ${style.doctorSection}`}>

<div className={`section_container column ${style.section_container}`}>
 <div className={`container ${style.container}`}>
      <div className={`top_heading split ${style.top_heading}`} data-aos="fade-right">
        <div className="left">
<h2 className="common_heading">Advanced Medical Care In Trusted Hands</h2>
<p>Meet our experienced specialists across medical disciplines, dedicated to guiding your care with expertise and attention.
</p>
</div>

<Button link="/doctors" classname="orange_btn" text="View All" data-aos="fade-left"/>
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

<section className={`common_section gray_bg ${style.advancedSection}`} ref={advancedSectionRef}>

<div className={`section_container column ${style.section_container}`}>
 <div className={`container ${style.container}`}>

  <div className={style.left} data-aos="fade-right">
      <div className={`top_heading column ${style.top_heading}`}>
<h2 className="common_heading">At the Heart<br className="desktop_break" />of Everything We Do</h2>
<Button link="/about-us" classname="orange_btn" text="Discover Rela Hospital"/>
      </div>
      {!mobile &&
      <p>Rela Hospital brings together highly qualified medical professionals, advanced infrastructure and modern technology to provide comprehensive healthcare across more than 50 disciplines. With a focus on clinical excellence, innovation and compassionate care, our teams work together to support patients with dedicated attention throughout their care journey. We put patient needs at the centre of care.</p>
   }
      </div>

<div className={style.center} data-aos="zoom-in" data-aos-delay="500">
<div className="" data-aos="zoom-in" data-aos-delay="500">
<h3 className="white_text"><AnimatedCounter target={80} start={countersInView} /><span>+</span></h3>
<p className="white_text">Centres of Excellence and Specialised Departments</p>
</div>
</div>

<div className={style.right}>
  <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={200} start={countersInView} /><span>+</span></h3>
<p className="">Specialist Doctors</p>
  </div>

   <div className={style.counter} data-aos="zoom-in" >
    <h3 className="orange_text"><AnimatedCounter target={6000} start={countersInView} /><span>+</span></h3>
<p className="">Liver Transplants</p>
  </div>

   <div className={style.counter} data-aos="zoom-in">
    <h3 className="orange_text"><AnimatedCounter target={98} start={countersInView} /><span>%</span></h3>
<p className="">Patient Satisfaction</p>
  </div>
</div>


  {mobile &&
      <p data-aos="fade-up">Rela Hospital brings together highly qualified medical professionals, advanced infrastructure and modern technology to provide comprehensive healthcare across more than 50 disciplines. With a focus on clinical excellence, innovation and compassionate care, our teams work together to support patients with dedicated attention throughout their care journey. We put patient needs at the centre of care.</p>
   }

    </div>



  </div>
</section>

<section className={` ${style.packageSection}`}>
<div className={`container ${style.container}`}>
  <div className={style.content}>
    <div className={`top_heading`} data-aos="fade-right">
      <h2 className="common_heading">
        A Healthier Tomorrow <span>Starts Today</span>
      </h2>
      <p>Take a proactive approach to your health with preventive screening packages designed to help you stay informed.</p>
      <Button classname="orange_btn" link="/health-packages" text="Book a Health Check"/>
    </div>
    <div className={style.image} data-aos="fade-up">
      <span>Comprehensive<br/>Screening Packages</span>
      <span>Seamless Follow-Up Care</span>
      <span>Specialist-Led Health <br/>Assessments</span>
      <span>Advanced Diagnostic<br/>Technology</span>

      <Image src="/assets/images/happy-doctor.png" width={430} height={405} alt="Doctor with a patient"/>
    </div>
  </div>


{mobile &&
<div className={style.packages} data-aos="fade-up">


      <div className="sliderContainer">
        <Swiper
          modules={[Navigation,Pagination]}
          spaceBetween={20}
          speed={800}
          slidesPerView={4.5}
          navigation={{
            prevEl: ".slide_prev",
            nextEl: ".slide_next",
          }}
          pagination={{
          type: 'fraction',
          el: '.package_fraction_pagination',
        }}
          className=''
          loop={true}
          breakpoints={{
            0:{
slidesPerView: 1.5,
            },
          700: {
            slidesPerView: 2,
          },
          1000: {
            slidesPerView: 3,
          }

        }}
        >
          {healthPackages.map((packageItem, i) => (
            <SwiperSlide key={i}>
              <div className={style.card} key={i}>
  <div className={style.pricing}>
    <span className={`${style.offerPrice} orange_text`}>₹ {packageItem.offerPrice}</span> 
    {packageItem.actualPrice && 
    <del className={style.actualprice}>₹ {packageItem.actualPrice}</del>
    }
  </div>
  <h3 className={style.packageName}>{packageItem.packageName}</h3>
  <p className={style.test}>{packageItem.tests}</p>
  <Button type="link" classname="orange_btn" text="Book Now" link={packageItem.link}/>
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
      <div className="fraction_pagination package_fraction_pagination"/>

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
}


{!mobile &&
<div className={style.packages} data-aos="fade-left">



{ healthPackages.filter((item)=>item.special===false).slice(1,7).map((packageItem,index)=>(
<div className={style.card} key={index}>
  <div className={style.pricing}>
    <span className={`${style.offerPrice} orange_text`}>₹ {packageItem.offerPrice}</span> 
    {packageItem.actualPrice && 
    <del className={style.actualprice}>₹ {packageItem.actualPrice}</del>
    }
  </div>
  <h3 className={style.packageName}>{packageItem.packageName}</h3>
  <p className={style.test}>{packageItem.tests}</p>
  <Button type="link" classname="orange_btn" text="Book Now" link={packageItem.link}/>
</div>
)
)}

{/* {healthPackages.filter((item)=>item.special===true).slice(0,1).map((packageItem,index)=>(
<div className={`${style.card} ${style.fullCard}`} key={index}>
  <div className={style.detail}>
  <div className={style.pricing}>
    <span className={`${style.offerPrice} orange_text`}>₹ {packageItem.offerPrice}</span> <del className={style.actualprice}>₹ {packageItem.actualPrice}</del>
  </div>
  <h3 className={style.packageName}>{packageItem.packageName}</h3>
  </div>
  <Button type="link" classname="orange_btn" text="Book Now" link={packageItem.link}/>
</div>
)
)} */}

{healthPackages.filter((item)=>item.special===false).slice(0,1).map((packageItem,index)=>(
<div className={`${style.card} ${style.fullCard}`} key={index}>
  <div className={style.detail}>
  <div className={style.pricing}>
    <span className={`${style.offerPrice} orange_text`}>₹ {packageItem.offerPrice}</span> 
    {packageItem.actualPrice && 
    <del className={style.actualprice}>₹ {packageItem.actualPrice}</del>
    }
  </div>
  <h3 className={style.packageName}>{packageItem.packageName}</h3>
  </div>
  <Button type="link" classname="orange_btn" text="Book Now" link={packageItem.link}/>
</div>
)
)}


</div>
}

</div>
</section>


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

<div className={style.right}>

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


<section className={`common_section gray_bg ${style.roboticSection}`}>
<div className={`container section_container column ${style.container}`}>
  <div className={`top_heading ${style.content}`} data-aos="fade-left">
<h2 className="common_heading">Robotic Surgery for <br className="desktop_break"/>More Precise Care</h2>
<Button link="/department/robotic-surgery" classname="orange_btn" text="Explore Robotic Surgery"/>
<p>Discover how robotic technology and surgical expertise come together at Rela Hospital. Using the Da Vinci Robotic System, our specialists perform complex procedures with enhanced precision, control and a minimally invasive approach. This technology supports delicate surgical movements while keeping patient safety at the centre of care, with the aim of supporting recovery and treatment experiences.</p>
  </div>
  {mobile &&
  <Image className={style.roboticImage} data-aos="fade-right" src="/assets/images/robotic-img.png" width={945} height={625} alt="Robotic surgery system"/>
  }
</div>
</section>



<TestimonialSection allTestimonials={allTestimonials} featuredTestimonials={featuredTestimonials}/>






<AllLocationsSlider />

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} cardBg={`gray`} />

   </>
  );
}
