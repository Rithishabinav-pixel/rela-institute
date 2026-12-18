'use client'

import React from 'react'
import style from '../detail.module.css'
import Image from 'next/image'
import Button from '@/app/components/UI/Button'
import Link from 'next/link'
import TestimonialSection from '@/app/components/TestimonialSection/TestimonialSection'
import AllLocationsSlider from '@/app/components/AllLocationsSlider/AllLocationsSlider'


const stats = [

    {
        count:"100+",
        text:"Hospital Beds"
    },
     {
        count:"45+",
        text:"Advanced ICU Beds"
    },
     {
        count:"24/7",
        text:"Emergency Care"
    },
]


const coeData = [
    {
        icon: "/assets/department-icons/liver-disease-transplantation.svg",
        title: "Liver Transplantation & Gastro care Services",
    },
    {
        icon: "/assets/department-icons/trauma-centre-and-care.svg",
        title: "Emergency and Trauma"
    },
    {
        icon: "/assets/department-icons/orthopaedics.svg",
        title: "Orthopaedics & Spine Surgery"
    },
    {
        icon: "/assets/department-icons/ear-nose-throat.svg",
        title: "ENT"
    },
    {
        icon: "/assets/department-icons/general-surgery.svg",
        title: "General Surgery & Minimal Access Surgery"
    },
    {
        icon: "/assets/department-icons/internal-medicine.svg",
        title: "General Medicine & Internal Medicine"
    },
    {
        icon: "/assets/department-icons/general-surgery.svg",
        title: "Plastic Surgery"
    },
    {
        icon: "/assets/department-icons/renal-sciences.svg",
        title: "Nephrology and Urology"
    },
    {
        icon: "/assets/department-icons/department-of-dermatology.svg",
        title: "Dermatology"
    },
    {
        icon: "/assets/department-icons/vascular-surgery.svg",
        title: "Vascular Surgery"
    },
    {
        icon: "/assets/department-icons/intensive-care-unit.svg",
        title: "ICU and Critical Care Services"
    },
    {
        icon: "/assets/department-icons/obstetrics-and-gynaecology.svg",
        title: "Obstetrics & Gynaecology"
    },
    {
        icon: "/assets/department-icons/psychiatry-and-psychotherapy.svg",
        title: "Psychiatry"
    },
    {
        icon: "/assets/department-icons/neurosciences.svg",
        title: "Neurology & Neurosurgery"
    },
    {
        icon: "/assets/department-icons/department-of-cardiology.svg",
        title: "Cardiology"
    },
    {
        icon: "/assets/department-icons/endocrinology-and-diabetology.svg",
        title: "Diabetology"
    },
    {
        icon: "/assets/department-icons/cancer-centre.svg",
        title: "Oncology"
    },
    {
        icon: "/assets/department-icons/general-paediatrics.svg",
        title: "Pediatrics"
    },
    {
        icon: "/assets/department-icons/pulmonary-medicine.svg",
        title: "Pulmonology"
    }
];

const whyChooseData = [
    {
        icon:"/assets/images/pharma.svg",
        title:"CT Scan",
        text:"Get detailed images of internal organs and structures to support diagnosis."
    },
    {
        icon:"/assets/images/ct.svg",
        title:"X-Ray",
        text:"Get clear images of bones and other body structures to help identify medical conditions."
    },
    {
        icon:"/assets/images/xray.svg",
        title:"ECHO (Echocardiogram)",
        text:"Assess your heart's structure and function using ultrasound imaging."
    },
    {
        icon:"/assets/images/echo.svg",
        title:"TMT (Treadmill Test)",
        text:"Evaluate how your heart responds to physical activity."
    },
    {
        icon:"/assets/images/tmt.svg",
        title:"ECG (Electrocardiogram)",
        text:"Record your heart's electrical activity to help identify irregularities."
    },
    {
        icon:"/assets/images/ecg.svg",
        title:"Cath Lab",
        text:"Access specialised procedures to diagnose and treat certain heart conditions."
    },
    {
        icon:"/assets/images/cathlab.svg",
        title:"Ultrasound Scan",
        text:"View internal organs and soft tissues using sound waves to support medical evaluation."
    },
    {
        icon:"/assets/images/uss.svg",
        title:"Pharmacy",
        text:"Access prescribed medicines conveniently within the hospital."
    },
];

const locationData = {
    address:`4/833,<br>GNT Road, Padiyanallur,<br>Redhills,<br>Chennai,<br>Tamil Nadu- 600052`,
    contact:["044-7100 7100"],
    mail:["info@rimshospitals.com"]
}

export default function Client({ allTestimonials, featuredTestimonials }) {
  return (
  <>
   {/* hero section  */}
         <section className={`${style.bannerSection}`} style={{backgroundImage:`url(/assets/images/adyar-bg.png)`}}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <p className={`${style.locationName} white_text`}>Rela MS Hospital, Red Hills</p>
                <h1 className='white_text common_heading'>Care For Every Age, Through Childhood<br className='desktop_break'/><span> To Adulthood.
</span></h1>
                <Image className={style.ratingImg} src="/assets/images/rating-img-adyar.svg" width={231} height={76} alt='Patient rating'/>
            </div>
        </div>
    </section>

    {/* about location  */}
  <section className={`common_section ${style.about_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <div className='top_heading left'>
            <h2 className='common_heading'>Bringing Trusted Healthcare Closer to You</h2>
            <div className={style.text}>
              <p>Rela MS Hospital brings advanced medical care and specialised expertise to Red Hills and neighbouring regions. Established through the collaboration of Rela Institute and MS Hospital, it offers comprehensive care across multiple specialties, from routine consultations to complex multi-organ transplants.</p>
              <p>With a focus on clinical quality and timely treatment, the hospital also provides 24/7 Emergency and Trauma Care.
</p>
            </div>
            <div className={style.stats}>
{stats.map((item,i)=>(
    <div className={style.card} key={i}>
        <h2 className={`${style.count} orange_text`}>{item.count}</h2>
        <p>{item.text}</p>
    </div>
))}
            </div>
            </div>
        </div>

        <div className={style.image} data-aos="fade-left">
            <Image src="/assets/images/adyar-feature-img.png" width={750} height={574} alt='Rela MS Hospital, Red Hills'/>
        </div>

    </div>
  </section>



<section className={`common_section gray_bg ${style.excellenceSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container ${style.section_container}`}>
    <div className={style.left} data-aos="fade-right">
      <div className={`top_heading ${style.top_heading}`}>
<h2 className="common_heading">Specialised Care for Your Health Needs</h2>
<p>Rela MS Hospital- Red Hills offers patient consultations across key medical specialties, supported by diagnostic services and specialist guidance.</p>
<Button link="https://appointments.relainstitute.com:8080/" classname="orange_btn" text="Book an Appointment"/>
      </div>
    </div>

    <div className={style.right} data-aos="fade-left">

      {coeData.map((item,i)=>(
        <div key={i} className={style.card}>
          <div className={style.icon}>
          <Image src={item.icon} className={style.icon} width={40} height={40} alt=""/>
          </div>
          <h3 className={style.title}>{item.title}</h3>
        </div>
      ))}

    </div>
</div>
  </div>
</section>


<section className={`common_section ${style.why_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center`} data-aos="fade-up">
            <h2 className='common_heading'>Why Choose Us For Your Healthcare Needs?</h2>
        </div>
        <div className={style.cards} data-aos="fade-up">
            {whyChooseData.map((item,i)=>(
                <div className={style.card} key={i}>
                    <Image src={item.icon} width={80} height={80} alt=''/>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                </div>
            ))}
        </div>
    </div>
</section>

<TestimonialSection bg="gray" allTestimonials={allTestimonials} featuredTestimonials={featuredTestimonials}/>


<section className={`common_section ${style.map_section}`}>

<div className={`container ${style.container}`} data-aos="fade-up">
        <div className={style.content} >
            <div className="top_heading left">
                <h2 className='common_heading'>Your Route to Rela MS Hospital, Red Hills</h2>
                <p>Conveniently located on GNT Road, Rela MS Hospital, Red Hills provides multispeciality and emergency healthcare services for patients across North Chennai and surrounding areas.</p>
                <strong>Dr. Rela Institute & MS Hospital</strong>
                <ul>
                    <li>
                    <div className={style.icon}> <Image src="/assets/images/location.svg" width={32} height={32} alt=''/> </div>
                    <div className={style.detail}>
                   <p dangerouslySetInnerHTML={{ __html: locationData.address }} />
                    </div>
                    </li>
                 <li>
                    <div className={style.icon}> <Image src="/assets/images/call.svg" width={32} height={32} alt=''/> </div>
                     <div className={style.detail}>
                        {locationData.contact.map((mobile,i)=>(
                            <a key={i} href={`tel:${mobile.replaceAll(" ","")}`}>{mobile}</a>
                        ))}
                    </div>
                    </li>
                    <li>
                    <div className={style.icon}> <Image src="/assets/images/location.svg" width={32} height={32} alt=''/> </div>
                     <div className={style.detail}>
                        {locationData.mail.map((mail,i)=>(
                            <a key={i} href={`mailto:${mail}`}>{mail}</a>
                        ))}
                    </div>
                    </li>

                </ul>
            </div>
        </div>
    </div>

    <iframe className={style.mapFrame} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.468916575973!2d80.24594998417403!3d13.00578368143212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526783c8fb58db%3A0x257cc233d5c0dee0!2sRela%20Clinic!5e0!3m2!1sen!2sin!4v1793792751511!5m2!1sen!2sin" allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>


</section>

{/* all locations  */}

<AllLocationsSlider title="Find a Rela Clinic Near You" />

  </>


  )
}
