"use client"
import React, { useEffect, useState } from 'react'
import style from './BgImageFixedSection.module.css'
import Button from '../../UI/Button'
import Image from 'next/image';

export default function BgImageFixedSection({BgImageFixedSectionData}) {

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
    <section className={`common_section ${style.transfusion_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
<div className={`top_heading left`}>
    <h2 className='common_heading white_text'>{BgImageFixedSectionData.title}</h2>
    <p className='white_text'>{BgImageFixedSectionData.text}</p>
     <p className={`white_text ${style.bold}`}><b>{BgImageFixedSectionData.boldText}</b></p>
                    <Button classname="orange_btn" link="https://appointments.relainstitute.com:8080/" text="Book an Appointment"/>

{BgImageFixedSectionData.list && 
<ul className='common_list'>
    {BgImageFixedSectionData.list.map((item,i)=>(
<li key={i} className='white_text' dangerouslySetInnerHTML={{__html:item}}/>
    ))}
        
        
    </ul>
}
    
</div>
        </div>
        {mobile && 
        <div className={style.image}>
            <Image src={`/assets/images/${BgImageFixedSectionData.image || "transfusion-mobile.png"}`} width={1114} height={800} alt={BgImageFixedSectionData.title || ''}/>
        </div>
        }
    </div>
</section>
  )
}
