"use client"

import React, { useEffect, useRef, useState } from 'react'
import style from './leader.module.css'
import Image from 'next/image'
import Button from '../components/UI/Button'
import DoctorCard from '../components/UI/DoctorCard'

const faq = [
    {
        title:"What areas of expertise does Rela Hospital's leadership team bring together?",
        content:"Rela Hospital's leadership brings together experience in liver and multi-organ transplantation, hepatobiliary surgery, orthopaedics, healthcare administration, medical affairs, hospital operations and business development."
    },
    {
        title:"What makes Rela Hospital's leadership team multidisciplinary?",
        content:"The leadership team brings together professionals from different areas of healthcare, including clinical practice, medical administration, healthcare operations and research. Their varied backgrounds contribute to the hospital's clinical and organisational development."
    },
    {
        title:"How does the leadership team contribute to maintaining quality in healthcare?",
        content:"The leadership team brings experience in quality improvement, process reengineering, accountability and attention to detail. These areas of expertise support the hospital's efforts to improve healthcare services and patient experience."
    },
    {
        title:"Does Rela Hospital's leadership contribute to medical education and research?",
        content:"Yes. Academic development and research form an important part of the leadership's contributions. These include medical publications, academic initiatives, specialised training and participation in professional healthcare organisations."
    },
    {
        title:"What experience does Rela Hospital's leadership bring to hospital management?",
        content:"The leadership team includes professionals with extensive experience in healthcare administration, medical affairs, finance, operational management, institutional growth and international healthcare collaborations. This experience supports the hospital's administrative functions and organisational development."
    }
];


const doctorsData = [
     {
        image:"/assets/images/gauthaman-l.png",
        name:"Dr. DC Gauthaman",
        speciality:"MBBS, MS (Ortho), MBA",
        position:"Medical Director",
        link:"#",
        text:"Lorem ipsum dolor sit amet consectetur. Mauris fermentum consectetur dictum felis dolor imperdiet libero amet. Eget egestas rhoncus nec dignissim at ipsum id nulla. Pellentesque bibendum justo aliquam metus. Pretium gravida lorem morbi viverra pretium dis ultrices. Egestas facilisi potenti ullamcorper feugiat at. Amet habitant et dignissim malesuada mi ut imperdiet arcu dolor."
    },
     {
        image:"/assets/images/gomathy-l.png",
        name:"Dr. Gomathy Narasimhan",
        speciality:"MBBS, MS, ASTS Fellowship (USA), GMHE (IIMB)",
        position:"Chairman, Medical Advisory Board",
        link:"#",
        text:"Lorem ipsum dolor sit amet consectetur. Mauris fermentum consectetur dictum felis dolor imperdiet libero amet. Eget egestas rhoncus nec dignissim at ipsum id nulla. Pellentesque bibendum justo aliquam metus. Pretium gravida lorem morbi viverra pretium dis ultrices. Egestas facilisi potenti ullamcorper feugiat at. Amet habitant et dignissim malesuada mi ut imperdiet arcu dolor."
    },
     {
        image:"/assets/images/farouk-l.png",
        name:"Mr. Mohammed Farouk",
        speciality:"",
        position:"Chief Operating Officer",
        link:"#",
        text:"Lorem ipsum dolor sit amet consectetur. Mauris fermentum consectetur dictum felis dolor imperdiet libero amet. Eget egestas rhoncus nec dignissim at ipsum id nulla. Pellentesque bibendum justo aliquam metus. Pretium gravida lorem morbi viverra pretium dis ultrices. Egestas facilisi potenti ullamcorper feugiat at. Amet habitant et dignissim malesuada mi ut imperdiet arcu dolor."
    },
]

export default function page() {

    const [mobile,setMobile] = useState(false);
     const [activeFaq,setActiveFaq] = useState(0);
     const [activeProfile,setActiveProfile] = useState(null);
     const profileTriggerRef = useRef(null);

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

    const openProfile = (index, e) => {
        profileTriggerRef.current = e.currentTarget;
        setActiveProfile(index);
    }

    const closeProfile = () => {
        setActiveProfile(null);
        profileTriggerRef.current?.focus();
    }

    useEffect(()=>{
        if(activeProfile===null) return;

        const handleKeyDown = (e) => {
            if(e.key==="Escape") closeProfile();
        }

        const { overflow } = document.body.style;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);

        return (()=>{
            document.body.style.overflow = overflow;
            document.removeEventListener("keydown", handleKeyDown);
        })
    },[activeProfile])


  return (
   <>
   
    {/* hero section  */}
         <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>The Leaders Guiding Your Journey Towards <br className='desktop_break'/><span>Better Healthcare</span></h1>
                <p className='white_text'>Meet the leaders whose experience and vision guide our clinical standards, medical expertise and commitment to patient care.</p>
            </div>
        </div>
    </section>


    <div className={`${style.about_section} common_section no_padding_bottom ${style.rela}`}>
        <div className={`container section_container ${style.container}`}>
            <div className={style.image}>
                <Image src="/assets/images/md-rela.png" width={688} height={749} alt='Prof. Mohamed Rela'/>
            </div>
            <div className={`${style.content} top_heading left`}>
                <div className={`${style.details} ${style.text}`}>
                    <h2 className='common_heading'>Prof. Mohamed Rela</h2>
                    <p>MS, FRCS, DSc</p>
                    <p className='orange_text'>Chairman, Dr. Rela Institute & Medical Centre</p>
                </div>
                <div className={style.text}>
                    <p>Prof. Mohamed Rela is an internationally recognised liver transplant surgeon with over 25 years of experience. He has served as a Consultant Surgeon and Professor of Liver Surgery at King's College Hospital, London, since 1993, and has been working in India since 2009. His contributions include over 400 peer-reviewed publications, founding the annual Master Class in Liver Disease in 2011, and serving as a council member of the ILTS and Past-chair of its Pediatric Committee. His transplant programme performs over 200 liver transplants annually.
</p>

                </div>
           
                <div className={style.buttons}>
                    <Button classname="orange_btn" link="/prof-mohamed-rela-appointment" text={`View Profile`}/>
                    <Button classname="white_btn orange_stroke" link="https://appointments.relainstitute.com:8080/" text={`Book an Appointment`}/>

                </div>
            </div>
        </div>
    </div>


      <div className={`${style.about_section} gray_bg common_section no_padding_bottom ${style.gomathy}`}>
        <div className={`container section_container ${style.container}`}>
         
            <div className={`${style.content} top_heading left`}>
                <div className={`${style.details} ${style.text}`}>
                    <h2 className='common_heading'>Prof. Mohamed Rela </h2>
                    <p>MS, FRCS, DSc</p>
                    <p className='orange_text'>Chairman, Dr. Rela Institute & Medical Centre</p>
                </div>
                <div className={style.text}>
                    <p>Lorem ipsum dolor sit amet consectetur. Mauris fermentum consectetur dictum felis dolor imperdiet libero amet. Eget egestas rhoncus nec dignissim at ipsum id nulla. Pellentesque bibendum justo aliquam metus. Pretium gravida lorem morbi viverra pretium dis ultrices. Egestas facilisi potenti ullamcorper feugiat at. Amet habitant et dignissim malesuada mi ut imperdiet arcu dolor.</p>
                    <p>Pellentesque elementum placerat varius convallis. Vulputate magna massa suspendisse tristique hac orci pellentesque cras. Quis nisi consectetur cursus risus dignissim quisque odio semper. Commodo nulla volutpat commodo enim pharetra quis felis nunc facilisis. Nibh dignissim lacus non potenti. Aliquet habitant praesent id aliquam tempor in egestas pulvinar libero.</p>
                </div>
                <div className={style.buttons}>
                    <Button classname="orange_btn" link="#" text={`View Profile`}/>
                    <Button classname="white_btn orange_stroke" link="https://appointments.relainstitute.com:8080/" text={`Book an Appointment`}/>

                </div>
            </div>
               <div className={style.image}>
                <Image src="/assets/images/gomathy.png" width={618} height={765} alt=''/>
            </div>
        </div>
    </div>

    {/* doctors  */}
   <section className={`common_section ${style.doctors_section}`}>
    <div className={`container ${style.container}`}>
        <div className={style.doctorsCards}>
            {doctorsData.map((item,i)=>(
            <DoctorCard key={i} doctor={item} type="popup" cardStyle="doctorGridCard_4" onClick={(e)=>openProfile(i,e)}/>
            ))}
        </div>
    </div>
   </section>

{activeProfile!==null &&
<div className={style.profilePopup}>
    <div className={style.overlay} onClick={closeProfile}></div>
    <div className={style.container} role="dialog" aria-modal="true" aria-label={`${doctorsData[activeProfile].name}'s profile`}>
        <button className={style.closeBtn} onClick={closeProfile}> <Image src="/assets/images/close.svg" width={24} height={24} alt="Close" /> </button>

        <div className={style.card}>
            <div className={style.image}>
                <Image src={doctorsData[activeProfile].image} width={361} height={423} alt={doctorsData[activeProfile].name || ''}/>
            </div>
            <div className={style.content}>
                <h3 className="notranslate">{doctorsData[activeProfile].name}</h3>
                {doctorsData[activeProfile].speciality &&
                <p className={style.speciality}>{doctorsData[activeProfile].speciality}</p>
                }
                <p className={style.position}>{doctorsData[activeProfile].position}</p>
                <p className={style.description}>{doctorsData[activeProfile].text}</p>
            </div>
        </div>
    </div>
</div>
}

<section className={`common_section gray_bg  ${style.faq_section}`}>
<div className={`container ${style.container}`}>
    <div className={style.title}  data-aos="fade-right">
        <h2 className='common_heading'>Your Questions About Rela, Answered</h2>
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
