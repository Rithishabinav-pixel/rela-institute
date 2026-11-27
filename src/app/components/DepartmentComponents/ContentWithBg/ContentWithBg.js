"use client"

import React, { useEffect, useState } from 'react'
import style from './ContentWithBg.module.css'
import Button from '../../UI/Button';
import Image from 'next/image';

export default function ContentWithBg({ContentWithBgData}) {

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
    

<section className={`common_section ${style.whyChoose_section}`} style={{backgroundImage:!mobile? `url('/assets/images/${ContentWithBgData.bgImage}')`:""}}>
   {mobile && 
   <Image className={style.mobileImg} data-aos="fade-up" src={`/assets/images/${ContentWithBgData.bgImage}`} width={1920} height={798} alt=''/>
    }
  <div className={`container ${style.container}`} >
   
    <div className={style.content} data-aos="fade-right">
      <div className='top_heading'>
        <h2 className='common_heading' dangerouslySetInnerHTML={{__html:ContentWithBgData.title}}/>
        <p dangerouslySetInnerHTML={{__html:ContentWithBgData.text}}/>
        <ul className={`common_list`}>
            {ContentWithBgData.list.map((item,i)=>(
                <li key={i}>{item}</li>
            ))}
        </ul>
        <Button classname={`orange_btn`} text={`Consult a Specialist`} link={ContentWithBgData.link}/>
      </div>
    </div>
  </div>
</section>

  )
}
