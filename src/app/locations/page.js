import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import style from './locations.module.css'
import Image from 'next/image';
import Button from '../components/UI/Button';

export const metadata = {
  title: "Best Hospitals in India - Rela Hospital",
  description: "Discover our multiple convenient locations for world-class healthcare services at Rela Institute. Find expert medical care near you. Visit us today!",
  alternates: { canonical: canonicalUrl('/locations') },
}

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


const cardData = [
    {
        icon:"/assets/images/me.svg",
        title:"Care Closer to You",
        text:"With hospitals and clinics across Chennai, find a Rela healthcare facility that's convenient for your location."
    },
    {
        icon:"/assets/images/ai.svg",
        title:"Hospitals and Clinics",
        text:"Choose from multispeciality hospitals and neighbourhood clinics based on your healthcare needs."
    },
    {
        icon:"/assets/images/ds.svg",
        title:"Easy Access to Care",
        text:"Find location details, contact information and directions to help plan your visit with ease."
    },
    {
        icon:"/assets/images/pc.svg",
        title:"The Care You Need, Within Reach",
        text:"Explore Rela locations to find the right facility for consultations, medical services and treatment."
    },
];

export default function page() {
  return (
   <>
   
   
   <section className={`common_section  ${style.locationSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container column`}>
  <div className={`top_heading left ${style.top_heading}`} data-aos="fade-up">
    <h1 className="common_heading">Closer to You. <span>Here When You Need Us.</span> </h1>
    <p>Explore Rela's network of hospitals and clinics to find a location that works for you. Our team is here to assist you.</p>
  </div>


   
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
      <Button type="link" link={item.link} classname={`orange_btn ${style.locationLink}`} text="View location"/>

    </div>

  </div>
  ))}

</div>



</div>




  </div>
</section>
   

   {/* decisions section  */}
<section className={`common_section gray_bg ${style.trust_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading ${style.top_heading} center`} data-aos="fade-up">
            <h2 className='common_heading'>Your Healthcare Journey Starts at a Rela Location</h2>
        </div>
        <div className={style.cards} data-aos="fade-up">
            {cardData.map((item,index)=>(
            <div className={style.card} key={index}>
                <Image src={item.icon} width={80} height={80} alt=''/>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
            </div>

            ))}
        </div>
    </div>
</section>

   </>
  )
}
