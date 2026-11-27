"use client"

import React, { useEffect, useState } from 'react'
import style from './ContentWithBgRight.module.css'
import Image from 'next/image';

export default function ContentWithBgRight({ContentWithBgRightData}) {

      const [mobile,setMobile] = useState(false);
        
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


  return (
   <section className={`common_section ${style.diagnosis_section}`} style={{backgroundImage:!mobile?`url(/assets/images/${ContentWithBgRightData.image})`:""}}>

    <div className={`container section_container column ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <div className={`top_heading ${style.top_heading} left`}>
                <h2 className='common_heading'>{ContentWithBgRightData.title}</h2>
              <div className={style.cards}>
                {ContentWithBgRightData.card.map((item,i)=>(
  <div className={style.card} key={i}>
                    <h3>{item.title}</h3>
                    <h4>{item.subTitle}</h4>
                    <p>{item.text}</p>
                </div>
                ))}
              

              </div>
            </div>
        </div>
        {mobile && 
        <div className={style.image} data-aos="fade-left">
            <Image src={`/assets/images/${ContentWithBgRightData.mobileImage}`} width={945} height={721} alt=''/>
        </div>
        }
    </div>

</section>
  )
}
