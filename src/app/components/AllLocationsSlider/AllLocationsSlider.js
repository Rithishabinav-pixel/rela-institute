"use client"
import Image from "next/image";
import React from "react";
import style from "./allLocationsSlider.module.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Button from "../UI/Button";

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

export default function AllLocationsSlider({title}) {
  return (
<section className={`common_section gray_bg ${style.locationSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container column`}>
  <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
    <h2 className="common_heading">{title?title:"We're Here When You Need Us"}</h2>
    <Button link="/locations" classname="orange_btn" text="Get Directions"/>
  </div>



<div className={style.locationCards} data-aos="fade-up">


      <div className="sliderContainer">
        <Swiper
          modules={[Navigation,Pagination]}
          spaceBetween={20}
          speed={800}
          slidesPerView={2}
          navigation={{
            prevEl: ".slide_prev",
            nextEl: ".slide_next",
          }}
          pagination={{
          type: 'fraction',
          el: '.location_fraction_pagination',
        }}
          className=''
          loop={true}
          breakpoints={{
            0:{
slidesPerView: 1.1,
            },
          700: {
            slidesPerView: 1.9,
          },
          1200:{
            slidesPerView: 3,
          },
          1600:{
            slidesPerView: 4,
          }

        }}
        >
          {locationData.map((item, i) => (
            <SwiperSlide key={i}>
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
            </SwiperSlide>
          ))}
        </Swiper>

<div className="slider_nav_container center strict_center orange">
        <button className="slide_prev slider_nav " aria-label="Previous slide">
          <Image
            src="/assets/images/slider-prev-arrow.svg"
            width={32}
            height={32}
            alt=""
          />
        </button>
      <div className="location_fraction_pagination fraction_pagination"/>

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




  </div>
</section>
  );
}
