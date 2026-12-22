import React from 'react'
import style from './Acls.module.css'
import Image from 'next/image'
import AhaRegistrationForm from './AhaRegistrationForm'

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


    <section className={`common_section ${style.main_section}`}>
        <div className={`container ${style.container}`}>
            <div className={style.form_section}>
                <h2 className='common_heading'>(AHA) ACLS and BLS Programs - Registration Form</h2>
                <AhaRegistrationForm/>
            </div>

<div className={style.content}>

    <div className={`${style.row} ${style.contact}`}>
        <h3 className='orange_text'>For the course date, kindly contact.</h3>
        <ul>
            <li> <a href='tel:+919941415413'> <Image src="/assets/images/call-pin.svg" width={24} height={24} alt=""/> +91 9941415413</a> </li>
            <li> <a href='mailto:nurse.educator@relainstitute.com'> <Image src="/assets/images/mail-pin.svg" width={24} height={24} alt=""/> nurse.educator@relainstitute.com</a> </li>
        </ul>
    </div>

      <div className={`${style.row} ${style.detail}`} >
        <h3 className='orange_text'>Payment Information</h3>
        <p>The Registration charges for the courses are as follows:</p>
        <ul>
            <li>BLS: Rs. 3,750/-</li>
            <li>ACLS: Rs. 6,250/-</li>
        </ul>
        <p>If combined, the total charge is Rs. 10,000/-</p>
    </div>

     <div className={style.row}>
        <Image src="/assets/images/qr.png" className={style.qr} width={490} height={546} alt=''/>
     </div>
    
</div>


        </div>



    </section>
   
   </>
  )
}
