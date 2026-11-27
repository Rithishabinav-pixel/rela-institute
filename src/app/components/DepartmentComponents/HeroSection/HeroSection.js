import React from 'react'
import style from './HeroSection.module.css'
import Button from '../../UI/Button'
import Image from 'next/image'

export default function HeroSection({heroSectionData}) {
  return (
   
<>

 {/* hero banner section  */}
    <section className={`${style.heroSection}`}>
        <div className={`${style.container} section_container container`}>
            <div className={style.content}>
              
                <h1 className='common_heading' dangerouslySetInnerHTML={{__html:heroSectionData.title}}/>
                <p>{heroSectionData.content}</p>
                <div className={style.buttons}>
                  <Button classname={`orange_btn`} text={`Meet Our Experts`} link={heroSectionData.expertLink}/>
                  <Button classname={`white_btn orange_stroke`} text={`Book an Appointment`} link={`#`}/>
                </div>
             
            </div>
            <div className={style.image}>
              <Image src={`/assets/images/${heroSectionData.image}`} width={830} height={500} alt=''/>
            </div>
        </div>
    </section>
</>

    
  )
}
