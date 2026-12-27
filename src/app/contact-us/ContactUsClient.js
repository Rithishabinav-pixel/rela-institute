"use client"
import React, { useEffect, useState } from 'react'
import style from './contact.module.css'
import Image from 'next/image'
import Link from 'next/link';
import ContactForm from '../components/ContactForm/ContactForm';

const locationData = [
  {
    name: "Dr. Rela Institute & Medical Centre",
    unit: "A Unit of JR Super Speciality Ltd.",
    image: "/assets/images/rela-institute-medical-center.png",
    location: "#7, CLC Works Road, Chromepet, Chennai 600044.",
    locationLink: "https://www.google.com/maps/search/?api=1&query=Dr+Rela+Institute+Chromepet+Chennai",
    contact: ["044 66667777", "044 71111117"],
    mail: "info@relainstitute.com",
    link: "/"
  },
  {
    name: "Kumaran Hospitals & Rela Institute",
    unit: "A Unit of Kumaran Hospital Pvt Ltd.",
    image: "/assets/images/kumaran-hospital.png",
    location: "#214, E.V.R Periyar Salai, Poonamallee High Road, Kilpauk, Chennai 600 010.",
    locationLink: "https://www.google.com/maps/place/Kumaran+Hospitals/@13.0779486,80.2434399,18z/data=!4m5!3m4!1s0x3a52667774826f89:0x817da7e6bfe04b9e!8m2!3d13.0779486!4d80.2445341?hl=en-US",
    contact: ["+91 98410 04625"],
    mail: "kumaranhospitals@hotmail.com",
    link: "/locations/kumaran-hospitals-rela-institute/"
  },
  {
    name: "Rela MS Hospital – Red Hills",
    unit: "A Unit of Harsha Management",
    image: "/assets/images/rims-hospital.png",
    location: "4/833, GNT Road, Padiyanallur, Redhills, Chennai 600052.",
    locationLink: "https://www.google.com/maps?ll=13.201895,80.176599&z=14&t=m&hl=en&gl=IN&mapclient=embed&cid=12196324294935677170",
    contact: ["044-7111 1111"],
    mail: "info@rimshospitals.com",
    link: "/locations/rela-ms-hospital-red-hills/"
  },
   {
    name: "Rela Hospital – Trichy",
    unit: "",
    image: "/assets/images/trichy-hospital.png",
    location: "P.No. B7, 11th Cross W, Thillai Nagar, Tennur, Tiruchirappalli, Tamil Nadu 620018",
    locationLink: "",
    mail: "",
    link: "/locations/trichy"
  },
    {
    name: "Rela Hospital – Mirayee",
    unit: "Center for Transplant Excellence",
    image: "/assets/images/mirayee-hospital.png",
    location: "Sopanbaug, Balewadi, Pune – 411045",
    locationLink: "https://maps.app.goo.gl/WU5BV3FQNTzd7f4Z6",
    mail: "care@mirayee.in",
    link: "/locations/rela-hospital-mirayee/"
  },

  {
    name: "Rela Clinics – Nanganallur",
    unit: "A Unit of JR Super Speciality Ltd.",
    image: "/assets/images/rela-clinic-nanganallur.png",
    location: "Sri Vari Illam, No. 35, 1st Main Road, opposite Bata Showroom, Nanganallur, Chennai, Tamil Nadu 600 061.",
    locationLink: "https://www.google.com/maps/place/Rela+Clinics/@12.9829285,80.1922545,920m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a525d00423c7577:0x494bb43e123915e3!8m2!3d12.9829285!4d80.1922545!16s%2Fg%2F11mkymqbvf?entry=ttu",
    contact: ["93846 02207"],
    mail: "nanganallur@relainstitute.com",
    link: "/locations/rela-clinic-nanganallur/"
  },
  {
    name: "Rela Clinic – Adyar",
    unit: "A Unit of JR Super Speciality Ltd.",
    image: "/assets/images/rela-clinic-adyar.png",
    location: "34, 29, Second Main Road, Kasturba Nagar, Adyar, Chennai, Tamil Nadu 600 020.",
    locationLink: "https://www.google.com/maps/place/Rela+Clinic/data=!4m2!3m1!1s0x0:0x257cc233d5c0dee0?sa=X&ved=1t:2428&ictx=111",
    contact: ["93846 02201"],
    mail: "adyar@relainstitute.com",
    link: "/locations/rela-clinic-adyar/"
  },
  {
    name: "Rela Clinic – Pallikaranai",
    unit: "A Unit of JR Super Speciality Ltd.",
    image: "/assets/images/rela-clinic-pallikaranai.png",
    location: "144, 6th Street, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100.",
    locationLink: "https://maps.app.goo.gl/ucFWFd81RvVbJwUk7",
    contact: ["93846 02718"],
    mail: "",
    link: "/locations/pallikaranai/"
  }
];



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


const faq = [
    {
        title:"What documents should I bring for my hospital appointment?",
        content:"Please bring any previous medical reports, prescriptions, scan results and relevant health records, along with a valid ID."
    },
    {
        title:"Does Rela Hospital provide follow-up consultations after treatment?",
        content:"Yes, follow-up consultations help doctors monitor recovery, review treatment progress and guide patients on further care."
    },
    {
        title:"Are international patients assisted with travel and treatment arrangements?",
        content:"Yes, the hospital's international patient services team can assist with treatment coordination and relevant arrangements for patients travelling from abroad."
    },
    {
        title:"What medical specialities are available at Rela Hospital?",
        content:"Rela Hospital offers care across multiple medical specialities, including gastroenterology, neurology, oncology, orthopaedics and more."
    },
    {
        title:"Does Rela Hospital offer treatment for children?",
        content:"Yes, the hospital provides specialised paediatric services, including consultations and treatment for various conditions."
    }
];


export default function page() {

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
    <div className='static_page'>

<section className={style.contactSection}>
<div className={`container ${style.container}`}>

    <div className={style.contentArea}>

        <div className={style.topSection} data-aos="fade-right">
        <h1 className='common_heading'>Connect With Us For The  <span>Right Guidance</span></h1>
        <p>Have questions or need assistance? Reach out to our team for appointments, enquiries and guidance. We're here to make things easier!</p>

        <div className={`${style.emergency} top_heading`}>
            <h2>Access Emergency Medical Support 24/7</h2>
            <p>Need immediate medical assistance? Contact our emergency number urgently.</p>
        </div>
        </div>

        <div className={`${style.topbarCta}`}>
                <ul>
                    <li data-aos="fade-up" data-aos-delay="100"> 
                        <a href='tel:+914466667788'>
                            <div className={style.icon}> <Image src="/assets/images/ambulance.svg" width={40} height={40} alt=''/></div>
                            <div className={style.content}>
                                <p className={style.label}>Ambulance:</p>
                                <p className={style.text}>+91 44 66667788</p>
                                </div>
                        </a>
                         </li>
                         <li data-aos="fade-up" data-aos-delay="200"> 
                        <a href='tel:+914466667788'>
                            <div className={style.icon}> <Image src="/assets/images/emergency.svg" width={40} height={40} alt=''/></div>
                            <div className={style.content}>
                                <p className={style.label}>24/7 Emergency:</p>
                                <p className={style.text}>+91 44 66667788</p>
                                </div>            
                        </a>
                         </li>
                         <li data-aos="fade-up" data-aos-delay="300"> 
                        <a href='tel:+914466667777'>
                            <div className={style.icon}> <Image src="/assets/images/apointment.svg" width={40} height={40} alt=''/></div>
                            <div className={style.content}>
                                <p className={style.label}>Appointment:</p>
                                <p className={style.text}>+91 44 6666 7777</p>
                                </div>
                        </a>
                         </li>
                </ul>
            </div>

            <div className={`${style.locationContainer} top_heading`} data-aos="fade-right">
<h2>Locate A Rela Centre Near You</h2>
<p>With multiple locations to serve you, we make accessing consultations and medical services more convenient.</p>

<div className={style.locationCards} data-aos="fade-up">

  {locationData && locationData.map((item,i)=>(
<div className={style.card} key={i}>

    <div className={style.top}>
      <div className={style.image}>
        <Image src={item.image} width={360} height={375} alt={item.name} />
      </div>
      <div className={style.content}>
        <h3 className="white_text">{item.name}</h3>
        <p className="white_text">{item.unit}</p>
      </div>
    </div>

    <div className={style.detail}>
      <ul>
        <li>
           <div className={style.icon}> <Image src="/assets/images/map-pin.svg" width={32} height={32} alt=""/></div>
          <div className={style.link}><a href={item.locationLink} target="_blank" rel="noopener noreferrer">{item.location}</a></div>

          </li>
          {item.contact && 
          <li>
            <div className={style.icon}> <Image src="/assets/images/call-pin.svg" width={32} height={32} alt=""/></div>
          <div className={style.link}>
            {item.contact && item.contact.map((tel,i)=>(
              <React.Fragment key={i}>
<a href={`tel:${tel.replaceAll(" ","")}`}>{tel}</a>
              </React.Fragment>
            ))}

            </div>
          </li>
          }
          {item.mail && 
           <li>
           <div className={style.icon}> <Image src="/assets/images/mail-pin.svg" width={32} height={32} alt=""/></div>
          <div className={style.link}><a href={`mailto:${item.mail}`}>{item.mail}</a></div>

          </li>
          }
      </ul>
    </div>

  </div>
  ))}

</div>

            </div>


            
            
    </div>

    <div className={style.formArea} data-aos="fade-left">
      <ContactForm/>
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

<section className={`common_section no_padding_top ${style.faq_section}`}>
<div className={`container ${style.container}`}>
    <div className={style.title}  data-aos="fade-right">
        <h2 className='common_heading'>Common Questions About Rela Hospital</h2>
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

    </div>
  )
}
