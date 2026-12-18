"use client"

import React, { useState } from 'react'
import style from './awards.module.css'
import Image from 'next/image'
import Button from '@/app/components/UI/Button'

const awardsDatas = [
    {
        image:"/assets/images/award1.png",
        title:"Lifetime Achievement Award To Prof. Mohamed Rela (2020)",
        content:"Prof. Mohamed Rela, Chairman of Rela Hospital, received the Lifetime Achievement Award for his exemplary contributions to liver transplantation. Presented by Dr. C. Vijayabaskar, then Honourable Tamil Nadu Minister for Health & Family Welfare, at the Times Healthcare Achievers Awards, the honour recognised Prof. Rela's work in the field. Dr. Gomathy Narasimhan received the award on his behalf, marking a significant recognition of his contribution to specialised liver care."
    },
    {
        image:"/assets/images/award2.png",
        title:"Best Emerging Hospitals (2020)",
        content:"Rela Hospital received the Prestigious Achiever Award in the Emerging Hospitals category at the Times Healthcare Achievers Awards. The recognition marked an important milestone for the hospital, acknowledging its place among emerging healthcare institutions. It celebrated the hospital's progress and the dedication of its teams in building its presence in healthcare. The award recognised Rela Hospital's growing contribution to the healthcare sector."
    },
    {
        image:"/assets/images/award3.png",
        title:"Best Liver Transplant Unit (2018–2019)",
        content:"Rela Hospital was honoured with the Best Liver Transplant Unit award for 2018–2019 in recognition of the performance and contributions of its liver transplant team. The award celebrated the team's work in liver transplant surgery and was received by Dr. Gomathy Narasimhan and Dr. Dinesh Jothimani on behalf of Prof. Mohamed Rela and the team. The honour was presented during the Organ Donation Awareness Week Celebration organised by the Transplant Authority of Tamil Nadu."
    },
    {
        image:"/assets/images/award4.png",
        title:"Best Performing Live Liver Transplant Team (2019–2020)",
        content:"Led by Prof. Mohamed Rela, Rela Hospital's liver transplant programme received the Best Performing Live Liver Transplant Team award for 2019–2020 from the Transplant Authority of Tamil Nadu (TRANSTAN). Presented on the occasion of the 11th National Organ Donation Day, the award recognised the team's contribution to live liver transplantation. Dr. Dinesh Jothimani, Director of Hepatology, and Dr. Naresh Shanmugam, Director of Pediatric Hepatology, received it on behalf of the team."
    }
];

export default function page() {


    const [popup,setPopup] = useState(false);
    const [activePopup,setActivePopup] = useState(null)

  return (
    <>
    
     {/* hero section  */}
         <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>Recognised for the Care We <span>Believe In</span></h1>
                <p className='white_text'>Every recognition reflects the commitment of our teams to quality, safety and better patient care. Explore the awards and achievements that mark our journey at Rela Hospital.</p>
            </div>
        </div>
    </section>


    {/* awards section  */}
<section className={`common_section ${style.awards_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading left ${style.top_heading}`}>
            <h2 className='common_heading'>Recognising the People and Work Behind Every Milestone</h2>
            <p>From individual honours to recognition for our transplant teams, each award celebrates the expertise, dedication and contributions of the people who make a difference at Rela Hospital.</p>
        </div>

<div className={style.cards}>
    {awardsDatas.map((item,i)=>(
  <div className={style.card} key={i}>
        <div className={style.image}>
            <Image src={item.image} width={360} height={423} alt={item.title || ''}/>
        </div>
        <div className={style.content}>
            <h3>{item.title}</h3>
            <p>{item.content.length > 300 ? item.content.slice(0, 300) + "..." : item.content}</p>
            {item.content.length > 300 && 
            <button className={`orange_btn link_btn`} onClick={()=>{setActivePopup(i);setPopup(true)}} >Read more <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt=''/> </button>
            }
        </div>
    </div>
    ))}
  
</div>

    </div>
</section>


{popup && 
<div className={style.popup}>
    <div className={style.overlay} onClick={()=>setPopup(false)}></div>
    <div className={style.container}>
                <button className={style.closeBtn} onClick={()=>setPopup(false)}> <Image src="/assets/images/close.svg" width={24} height={24} alt="Close" /> </button>

        <div className={style.card}>
            
            <div className={style.image}>
                <Image src={awardsDatas[activePopup].image} width={360} height={423} alt={awardsDatas[activePopup].title || ''}/>
            </div>
              <div className={style.content}>
                    <h3>{awardsDatas[activePopup].title}</h3>
                    <p>{awardsDatas[activePopup].content}</p>
                </div>
        </div>
    </div>
</div>
}
    </>
  )
}
