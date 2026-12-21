"use client"
import React, { useEffect, useState } from 'react'
import style from './Cta.module.css'
import Link from 'next/link';
import Image from 'next/image';
import Button from '../../UI/Button';
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions';


export default function Cta({bg,CtaData,paddingTop,paddingBottom}) {

      const [mobile,setMobile] = useState(false);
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
    <section className={`common_section ${bg} ${style.yourCare_section}`} style={{paddingTop:paddingTop,paddingBottom:paddingBottom}}>
  <div className={`container ${style.container}`}>
<div className={style.statsArea}>
    <div className={`${style.blurLayer}`}>
      <div className={style.right}></div>
      <div className={style.center}></div>
    </div>
    <div className={style.content} data-aos="fade-right">
      <h2 className="common_heading white_text" dangerouslySetInnerHTML={{__html:CtaData.title}}/>
    </div>
    <div className={style.image}>
      {mobile?<Image src={`/assets/images/${CtaData.mobileImage}`} width={347} height={299} alt={(CtaData.title || '').replace(/<[^>]*>/g, '')}/>
      :
      <Image src={`/assets/images/${CtaData.desktopImage}`} width={700} height={679} alt={(CtaData.title || '').replace(/<[^>]*>/g, '')}/>
      }
      {/* Temporary department image dimension label - shown regardless of
          which image is currently mounted, so both sizes are always visible */}
      <DepartmentImageDimensions
        sizes={[
          { width: 700, height: 679 },
          { width: 347, height: 299 },
        ]}
      />
    </div>
    <div className={style.stats} data-aos="fade-left">
      <p className='white_text' dangerouslySetInnerHTML={{__html:CtaData.content}}/>
<Button classname={`orange_btn`} text={CtaData.linkText} link={CtaData.link}/>
    </div>

</div>
  </div>
</section>
  )
}
