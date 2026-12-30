"use client"
import React, { useEffect, useState } from 'react'
import style from './academic.module.css'
import Button from '../components/UI/Button'
import Image from 'next/image'
import Link from 'next/link'
import AcademicForm from '../components/AcademicForm/AcademicForm'

const courseData = [
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "BIHER Fellowship Programmes",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "National Board of Examinations in Medical Sciences (NBEMS)",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Liver Transplant Society of India (LTSI)",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Intensive Care Fellowship Programme – ISCCM",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Society for Emergency Medicine India (SEMI)",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "M.Sc. Physician Associate in Clinical Neuroscience",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Fellowship in Endovascular and Non-Vascular Interventional Radiology",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Fellowship in Neonatology",
        link: "/academics/fellowship#neonatology-fellowship",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Fellowship in Infection Prevention & Control",
        link: "/academics/fellowship#ipc-fellowship",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Fellowship in Infectious Diseases",
        link: "/academics/fellowship#id-fellowship",
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Fellowship in Transfusion Medicine",
    },
];


export default function page() {

      const [mobile,setMobile] = useState(false);

       const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  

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

      useEffect(()=>{
          const scrollToForm = () =>{
              if(window.location.hash!=="#book") return;
              const section = document.getElementById("book");
              if(!section) return;
              const header = document.querySelector("header");
              const offset = header ? header.offsetHeight : 0;
              const top = section.getBoundingClientRect().top + window.scrollY - offset;
              window.scrollTo({ top: Math.max(top - window.innerHeight / 2, 0), behavior: "instant" });
              requestAnimationFrame(()=>{
                  window.scrollTo({ top, behavior: "smooth" });
              })
          }

          const timer = setTimeout(scrollToForm, 400);
          window.addEventListener("hashchange",scrollToForm);

          return(()=>{
              clearTimeout(timer);
              window.removeEventListener("hashchange",scrollToForm);
          })
      },[])

  return (
   <>
   
    {/* hero section  */}
         <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>Learning Today To Lead Tomorrow's Healthcare: <br className='desktop_break'/><span>Fellowships at Rela Hospital
</span></h1>
                <p className='white_text'>Explore structured fellowship and postgraduate programmes designed to strengthen clinical skills, build specialised expertise and support the next generation of healthcare professionals.
</p>
       
           <button onClick={() => scrollToSection("Programme")} className='common_btn orange_btn'>Explore Our Programmes <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt='' /></button>
            </div>
        </div>
    </section>


    {/* about section  */}
   <section className={`common_section ${style.about_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.image} data-aos="fade-right">
            <Image src="/assets/images/academic-about.png" width={1920} height={500} alt='Advance Your Practice Through Specialised Medical Training'/>
        </div>
        <div className={`${style.content} top_heading left`} data-aos="fade-left">
<h2 className='common_heading'>Advance Your Practice Through Specialised Medical Training</h2>
<div className={style.text}>
  <p>Advance your clinical knowledge, strengthen your practical skills and explore new areas of medical expertise at Rela Institute & Medical Centre. Our Academic Department offers postgraduate and fellowship programmes designed to help medical professionals deepen their specialisation through structured learning, hands-on clinical experience and research-driven education.</p>
  <p>Through collaborations with institutions and professional bodies such as Bharath Institute of Higher Education and Research (BIHER), Liver Transplant Society of India (LTSI), Society for Emergency Medicine India (SEMI) and the Indian Diploma in Critical Care Medicine (IDCCM), we offer specialised training opportunities across various medical disciplines.</p>
  <p>Rela Institute is also a recognised centre for the National Board of Examinations in Medical Sciences (NBEMS), offering Diplomate of National Board (DNB), Doctorate of National Board (DrNB) and Fellowship of National Board (FNB) programmes across multiple specialities.</p>
  <p>With experienced faculty, interdisciplinary learning and opportunities for hands-on clinical exposure, our programmes aim to equip aspiring specialists with the knowledge and practical capabilities to take their medical careers further.</p>
</div>
        </div>
    </div>
   </section>

{/* overview section  */}
<section className={`common_section no_padding_bottom ${style.overview_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading ${style.top_heading} left`} data-aos="fade-right">
            <h2 className='common_heading white_text'>Your Guide to Fellowship Programmes at Rela</h2>
        </div>

<div className={style.cards}>
    <div className={`${style.card} ${style.card1} top_heading left`} data-aos="fade-right">
<h3 className='orange_text'>Overview</h3>
<div className={style.text}>
    <p className='white_text'>As medical knowledge and clinical practices continue to advance, specialised training plays an important role in developing expertise across different disciplines. Rela Hospital, in association with Bharath Institute of Higher Education and Research (BIHER), offers Post-Doctoral Fellowship Programmes across various specialities and subspecialities.</p>
    <p className='white_text'>Designed for medical professionals seeking to deepen their expertise, these programmes emphasise focused clinical exposure and practical skill development. Through intensive hands-on training and periodic evaluations by experienced teaching faculty, candidates have the opportunity to strengthen their clinical knowledge, refine their skills and gain valuable experience in their chosen fields.</p>
</div>
    </div>

<div className={style.image} data-aos="fade-up">
    {mobile?
    <Image src="/assets/images/academic-overview-bg-m.png" width={393} height={439} alt='Your Guide to Fellowship Programmes at Rela'/>:
    <Image src="/assets/images/academic-overview.png" width={628} height={543} alt='Your Guide to Fellowship Programmes at Rela'/>}
</div>

   <div className={`${style.card} ${style.card2} top_heading left`} data-aos="fade-left">
<h3 className='orange_text'>Who Can Apply?</h3>
<div className={style.text}>
    <p className='white_text'>Candidates who have completed postgraduate medical degree programmes recognised by the Medical Council of India are eligible to apply for the Post-Doctoral Fellowship Programmes. Eligible qualifications include MD, MS, DM, MCh and DNB in the relevant speciality.</p>
    <p className='white_text'>Medical professionals who have completed their postgraduate medical education outside India may also apply. Candidates holding qualifications such as postgraduate medical degrees, diplomas in clinical disciplines, FRCS, MRCP, MRCS, FRACS, AB or other equivalent speciality qualifications recognised in their respective countries are eligible for admission to the relevant fellowship programmes.</p>
    <Button text={`Read More`} classname={`orange_btn`} link={`/eligibility-for-admission`}/>
</div>
    </div>

</div>

    </div>
</section>




<section className={`common_section ${style.excellenceSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container ${style.section_container}`} id='Programme'>
    <div className={style.left} data-aos="fade-right">
      <div className={`top_heading ${style.top_heading}`}>
<h2 className="common_heading">Academic & Training Programmes</h2>
<p>Dr. Rela Institute & Medical Centre offers a wide range of academic and training programmes for doctors and healthcare professionals. Run in association with leading universities, national boards and professional societies, these programmes combine hands-on clinical experience in a quaternary care setting with structured learning, mentorship from experienced specialists and exposure to complex, high-volume cases.</p>
      
      <Button link="/academics/fellowship" text={`View Programmes`} classname={`orange_btn`}/>
      </div>
    </div>

    <div className={style.right} data-aos="fade-left">

      {courseData.map((item,i)=>(
        <div className={style.card} key={i}>
          <div className={style.icon}>
          <Image src={item.icon} className={style.icon} width={40} height={40} alt=""/>
          </div>
          <h3 className={style.title}>{item.title}</h3>
          <button> <Image src="/assets/images/dept_arrow.svg" width={24} height={24} alt=""/> </button>
        </div>
      ))}

    </div>
</div>
  </div>
</section>




<section className={`common_section  gray_bg ${style.form_section}`} id='book'>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content}>
            <div className={`top_heading`}>
                <h2 className='common_heading'>Apply for an Academic Programme</h2>
                <p>Interested in advancing your medical career at Rela Hospital? Share your details and academic interests with us. Our academic team will get in touch to guide you through the available programmes and application process.
</p>
            </div>
        </div>
        <div className={style.formArea}>
            <AcademicForm bgStyle={`white_form`}/>
        </div>
    </div>
</section>


   </>
  )
}
