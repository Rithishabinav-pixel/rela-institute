import React from 'react'
import style from './locations.module.css'
import Image from 'next/image';
import Button from '../components/UI/Button';
import { canonicalUrl } from '@/lib/seo';

export const metadata = {
  title: "Rela Clinics in Chennai | Adyar, Nanganallur and More",
  description: "Find Rela Clinics in Chennai, including Adyar, Nanganallur and Pallikaranai, for doctor consultations close to home.",
  alternates: { canonical: canonicalUrl('/rela-clinics') },
};

const locationData = [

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
    <p>Explore Rela's network of clinics to find a location that works for you. Our team is here to assist you.</p>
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
          {item.contact  && 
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
   

   </>
  )
}
