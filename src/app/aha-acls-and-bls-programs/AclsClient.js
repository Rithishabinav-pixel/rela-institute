import React from 'react'
import style from './Acls.module.css'

export default function AclsClient() {
  return (
   <>
    {/* hero section  */}
         <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>AHA ACLS & BLS<br className='desktop_break'/><span> Certification Programmes</span></h1>
                <p className='white_text'>Equip yourself with essential emergency response and life support skills at Rela Hospital, an AHA-authorised training centre.</p>
            </div>
        </div>
    </section>


    <section className={`common_section`}>
        <div className={`container`}>
            <div className={style.form_section}>
                <h2 className='common_heading'>(AHA) ACLS and BLS Programs - Registration Form</h2>
            </div>
        </div>
    </section>
   
   </>
  )
}
