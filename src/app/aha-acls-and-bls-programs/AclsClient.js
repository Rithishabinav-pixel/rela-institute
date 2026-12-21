import React from 'react'
import style from './Acls.module.css'

export default function AclsClient() {
  return (
   <>
    {/* hero section  */}
         <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>Research And Technology Behind<br className='desktop_break'/><span> Every Breakthrough</span></h1>
                <p className='white_text'>Rela Hospital combines advanced medical technology, specialised equipment and experienced critical care teams to support timely diagnosis, continuous monitoring and treatment for patients with complex medical needs.</p>
            </div>
        </div>
    </section>
   
   </>
  )
}
