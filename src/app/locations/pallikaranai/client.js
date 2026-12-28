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
        icon:"/assets/department-icons/internal-medicine.svg",
        title:"General Medicine"
    },
    {
        icon:"/assets/department-icons/dental-surgery.svg",
        title:"Dental Care"
    },
    {
        icon:"/assets/department-icons/general-surgery.svg",
        title:"General Surgery"
    },
    {
        icon:"/assets/department-icons/general-paediatrics.svg",
        title:"Child Care"
    },
    {
        icon:"/assets/department-icons/women-s-health.svg",
        title:"Women Care"
    },
    {
        icon:"/assets/department-icons/hepatology-medical-gastroenterology.svg",
        title:"Liver & Gastro Care"
    },
    {
        icon:"/assets/department-icons/neurosciences.svg",
        title:"Neuro Care"
    },
    {
        icon:"/assets/department-icons/orthopaedics.svg",
        title:"Ortho Care"
    },
    {
        icon:"/assets/department-icons/pulmonary-medicine.svg",
        title:"Lung Care"
    },
    {
        icon:"/assets/department-icons/rehabilitation-specialist.svg",
        title:"Physiotherapy"
    },
    {
        icon:"/assets/department-icons/clinical-laboratory.svg",
        title:"Laboratory Services"
    }
];

const whyChooseData = [
    {
        icon:"/assets/images/pharma.svg",
        title:"Pharmacy",
        text:"Access prescribed medicines conveniently within the hospital."
    },
    {
        icon:"/assets/images/ct.svg",
        title:"Radiology",
        text:"Essential imaging services to support diagnosis and treatment."
    },
    {
        icon:"/assets/images/xray.svg",
        title:"Pathology",
        text:"Laboratory investigations to support clinical evaluation."
    },
    {
        icon:"/assets/images/echo.svg",
        title:"Endoscopy",
        text:"Diagnostic procedures to help doctors assess digestive health."
    },
    {
        icon:"/assets/images/tmt.svg",
        title:"Hepatology",
        text:"Specialised medical expertise in liver-related conditions."
    },
    {
        icon:"/assets/images/ecg.svg",
        title:"Rehabilitation",
        text:"Support to help patients through their recovery journey."
    },
    {
        icon:"/assets/images/cathlab.svg",
        title:"Counselling",
        text:"Guidance to help patients and families understand treatment."
    },
    {
        icon:"/assets/images/uss.svg",
        title:"Monitoring",
        text:"Close observation to support patients throughout treatment."
    },
];

const locationData = {
    address:`144, 6th St, Kamakoti Nagar,<br>Pallikaranai,<br>Chennai-600100`,
    contact:["93846 02718"],
}

export default function Client({ allTestimonials, featuredTestimonials }) {
  return (
  <>
   {/* hero section  */}
         <section className={`${style.bannerSection}`} style={{backgroundImage:`url(/assets/images/pallikaranai-bg.png)`}}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <p className={`${style.locationName} white_text`}>Rela Clinic, Pallikaranai</p>
                <h1 className='white_text common_heading'>Advanced Treartment, Right Around The<br className='desktop_break'/><span>  Corner</span></h1>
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
                <p>Bringing essential healthcare services closer to your neighbourhood. Located in Pallikaranai, Rela Clinic offers consultations across multiple specialities, essential diagnostic services and access to experienced doctors, making healthcare more convenient for you and your family.</p>
                <p>We focus on understanding your health needs, offering clear medical guidance and helping you make informed decisions. From routine consultations to specialist advice, we're here to support your health.</p>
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
            <Image src="/assets/images/pallikaranai-feature-img.png" width={750} height={574} alt='Rela Clinic, Pallikaranai'/>
        </div>

    </div>
  </section>



<section className={`common_section gray_bg ${style.excellenceSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container ${style.section_container}`}>
    <div className={style.left} data-aos="fade-right">
      <div className={`top_heading ${style.top_heading}`}>
<h2 className="common_heading">The Right Care for Every Health Concern</h2>
<p>Rela Clinic – Pallikaranai offers consultations across key medical specialities, along with diagnostic services and expert guidance to help you get the right care at every step.</p>
<Button link="https://appointments.relainstitute.com/" classname="orange_btn" text="Book an Appointment"/>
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
            <h2 className='common_heading'>Why Choose Rela Clinic, Pallikaranai for Your Healthcare Needs?</h2>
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
                <h2 className='common_heading'>Your Neighbourhood Clinic For Quality Treatment.</h2>
                <p>Located in Kamakoti Nagar, Rela Clinic, Pallikaranai, brings medical services closer to residents in and around the neighbourhood. Its convenient location makes visiting for consultations easier and more accessible.</p>
                <strong>Dr. Rela Institute & MS Hospital</strong>
                <ul>
                    <li>
                    <div className={style.icon}> <Image src="/assets/images/location.svg" width={32} height={32} alt=''/> </div>
                    <div className={style.detail}>
                   <p dangerouslySetInnerHTML={{ __html: locationData.address }} />
                    </div>
                    </li>
                    {locationData.contact &&
                 <li>
                    <div className={style.icon}> <Image src="/assets/images/call.svg" width={32} height={32} alt=''/> </div>
                     <div className={style.detail}>
                        {locationData.contact.map((mobile,i)=>(
                            <a key={i} href={`tel:${mobile.replaceAll(" ","")}`}>{mobile}</a>
                        ))}
                    </div>
                    </li>
                    }
                    {locationData.mail &&
                    <li>
                    <div className={style.icon}> <Image src="/assets/images/mail-pin.svg" width={32} height={32} alt=''/> </div>
                     <div className={style.detail}>
                        {locationData.mail.map((mail,i)=>(
                            <a key={i} href={`mailto:${mail}`}>{mail}</a>
                        ))}
                    </div>
                    </li>
                    }

                </ul>
            </div>
        </div>
    </div>

<iframe className={style.mapFrame} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.4559336860016!2d80.21102909999999!3d12.9426511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d002418156f%3A0x9087a2ebaecaf5bf!2sRela%20Clinic%20Pallikaranai!5e0!3m2!1sen!2sin!4v1798380287101!5m2!1sen!2sin" allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>

</section>



{/* all locations  */}

<AllLocationsSlider title="Find a Rela Clinic Near You" />

  </>


  )
}
