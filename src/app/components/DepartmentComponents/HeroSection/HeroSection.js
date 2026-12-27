import React, { useEffect, useState } from 'react'
import style from './HeroSection.module.css'
import Button from '../../UI/Button'
import Image from 'next/image'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'

export default function HeroSection({heroSectionData,width}) {

  const [desktop,setDesktop] = useState(false);

  useEffect(()=>{
    const checkDevice = () =>{
    setDesktop(window.innerWidth>1200);
    }
    checkDevice();
    window.addEventListener("resize",checkDevice);
    return(()=>{
      window.removeEventListener("resize",checkDevice);
    })
    

  })

  return (
   
<>

 {/* hero banner section  */}
    <section className={`${style.heroSection}`}>
        <div className={`${style.container} section_container container`}>
            <div className={style.content} style={{ width: desktop && width ? `${width}%` : undefined }}>
              
                <h1 className='common_heading' dangerouslySetInnerHTML={{__html:heroSectionData.title}}/>
                <p>{heroSectionData.content}</p>
                <div className={style.buttons}>
                  {heroSectionData.expertLink && 
                  <Button classname={`orange_btn`} text={`Meet Our Experts`} link={heroSectionData.expertLink}/>
                  }
                  <Button classname={`${heroSectionData.expertLink?"white_btn orange_stroke":"orange_btn"}`} text={`Book an Appointment`} link={`https://appointments.relainstitute.com/`}/>
                </div>
             
            </div>
            <div className={style.image}>
              <Image src={`/assets/images/${heroSectionData.image}`} width={830} height={500} alt={(heroSectionData.title || '').replace(/<[^>]*>/g, '')}/>
              {/* Temporary department image dimension label */}
              <DepartmentImageDimensions sizes={[{ width: 830, height: 500 }]} />
            </div>
        </div>
    </section>
</>

    
  )
}
