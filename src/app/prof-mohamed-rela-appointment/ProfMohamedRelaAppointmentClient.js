"use client"
import React, { useEffect, useState } from 'react'
import style from './appointment.module.css'
import Image from 'next/image'
import Button from '@/app/components/UI/Button'
import AnimatedCounter from '../components/UI/AnimatedCounter'
import useSectionInView from '../components/UI/useSectionInView'


export default function page() {

      const [mobile, setMobile] = useState(false);
      const [laptop,setLaptop] = useState(false);
      const [advancedSectionRef, countersInView] = useSectionInView();
    
      useEffect(() => {
        const checkDevice = () => {
          setMobile(window.innerWidth < 1200);setLaptop(window.innerWidth<1500);
        }
    
        checkDevice()
        window.addEventListener('resize', checkDevice)
    
        return () => {
          window.removeEventListener('resize', checkDevice)
        }
      }, [])

  return (
  <>
  
  {/* hero section  */}
    <div className={`${style.about_section} gray_bg  ${style.rela}`} ref={advancedSectionRef}>
        <div className={`container section_container ${style.container}`}>
             <div className={`${style.content} top_heading left`} data-aos="fade-right">
                <div className={`${style.details} ${style.text}`}>
                    <h1 className='common_heading'>Take Charge Of Your Health With<br className='desktop_break'/> <span>Prof. Mohamed Rela</span></h1>
                    <p>Make informed decisions about your health with Prof. Mohamed Rela. Discuss your concerns, explore appropriate treatment options and benefit from the experience and guidance of a specialist throughout your healthcare journey. </p>
                </div>
                                    <h3 className='orange_text'>Guinness World Record Holder for a transplant on a five day old baby</h3>

            <div className={style.stats}>
                <div className={style.card}>
                    <h3 className="orange_text"><AnimatedCounter target={800} start={countersInView} /><span>+</span></h3>
                    <p>Peer-Reviewed Publications</p>
                </div>
                 <div className={style.card}>
                    <h3 className="orange_text"><AnimatedCounter target={6000} start={countersInView} /><span>+</span></h3>
                    <p>Liver Transplant</p>
                </div>
            </div>

            <div className={style.buttons}>
                <Button classname="orange_btn" link="/about-us/from-the-desk-of-prof-mohamed-rela" text="View Profile"/>
                <Button classname="white_btn orange_stroke" link="/prof-mohamed-rela-appointment-book" text="Book an Appointment"/>
            </div>

        
            
            </div>
            <div className={style.image} data-aos="fade-left">
                <Image src="/assets/images/rela-app.png" width={667} height={777} alt='Prof. Mohamed Rela'/>
            </div>
           
        </div>
    </div>

  </>
  )
}
