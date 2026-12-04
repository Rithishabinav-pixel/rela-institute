"use client"
import React, { useEffect, useState } from 'react'
import style from './rela.module.css'
import Image from 'next/image'
import Button from '@/app/components/UI/Button'

const advancementsData = [
    {
        icon:"/assets/images/liver-transplantation.svg",
        title:"Liver Transplantation",
        content:"A pioneer in liver transplantation, Prof. Rela has advanced complex surgical techniques and improved transplant care, giving patients renewed hope."
    },
     {
        icon:"/assets/images/medical-education.svg",
        title:"Medical Education",
        content:"Dedicated to nurturing future surgeons, Prof. Rela has trained and mentored medical professionals, sharing his expertise in advanced surgical care."
    },
     {
        icon:"/assets/images/research-innovation.svg",
        title:"Research & Innovation",
        content:"Through clinical research and surgical innovation, Prof. Rela continues to explore new techniques that enhance transplant outcomes and patient care."
    },
     {
        icon:"/assets/images/international-contributions.svg",
        title:"International Contributions",
        content:"Prof. Rela's global contributions to liver transplantation have helped advance surgical expertise and strengthen international medical collaboration."
    }
]

export default function page() {

      const [mobile, setMobile] = useState(false);
      const [laptop,setLaptop] = useState(false);
    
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
    <div className={`${style.about_section} gray_bg common_section no_padding_bottom ${style.rela}`}>
        <div className={`container section_container ${style.container}`}>
             <div className={`${style.content} top_heading left`} data-aos="fade-right">
                <div className={`${style.details} ${style.text}`}>
                    <h2 className='common_heading'>From the Desk of <br/><span>Prof. Mohamed Rela</span></h2>
                    <p><strong>A Few Words From Prof. Mohamed Rela</strong></p>
                </div>
                <div className={style.text}>
                    <p>Dear Friends & Colleagues,</p>
                    <p>At Rela Hospital, we believe that good healthcare goes beyond treating an illness. It is about understanding every patient, listening to their concerns and helping them feel cared for at every step. With a team of experienced doctors, skilled healthcare professionals and advanced medical facilities, we strive to provide the right care for every patient. We continuously work towards better treatment, new ideas and high standards of healthcare. While technology helps us deliver advanced medical care, we believe it is compassion, trust and a personal touch that make all the difference.</p>
                </div>

                <div className={style.detail}>
                    <h3>Prof. Mohamed Rela </h3>
                    <p className='orange_text'>Chairman and Managing Director, Rela Hospital</p>
                </div>
            
            </div>
            <div className={style.image} data-aos="fade-left">
                <Image src="/assets/images/md-rela.png" width={688} height={749} alt=''/>
            </div>
           
        </div>
    </div>


    {/* vision  */}
  <section className={`common_section ${style.vision_section}`}>
    <div className={`container section_container ${style.container}`}>

        {laptop && 
<div className={style.image} data-aos="fade-right">
    <Image src="/assets/images/rela-vision.png" width={885} height={721} alt=''/>
</div>
}

<div className={`${style.content} top_heading left`} data-aos="fade-left">
<h2 className='common_heading'>The Story Behind A Medical Pioneer</h2>
<div className={style.text}>
    <p>Prof. Mohamed Rela completed his MBBS and Master of Surgery at the University of Madras before pursuing surgical training in the UK, where he earned his FRCS from the Royal College of Surgeons of Edinburgh. After working in the UK for over 20 years, he became Professor of Liver Surgery and Transplantation at King’s College Hospital, London, in 2005. During his career, he contributed to advances in auxiliary, split-liver and living-donor transplantation. He also performed a successful liver transplant on a five-day-old baby.</p>
    <p>In 2009, Prof. Rela returned to India and established a liver transplant programme at Global Hospital, Chennai, which went on to perform over 1,500 transplants. He has trained and mentored surgeons, helped establish transplant programmes and contributed to medical education and research. His academic contributions include over 800 peer-reviewed publications, an H-index of 73 and 30 book chapters. In 2013, he was recognised as one of the 20 Most Innovative Paediatric Surgeons Alive Today. He has also received three honorary Doctor of Science degrees. In 2018, he established Dr. Rela Institute & Medical Centre in Chennai, where he serves as Chairman and Managing Director.</p>
</div>
 <div className={style.buttons}>
                    <Button classname="orange_btn" link="/doctors/prof-dr-mohamed-rela" text={`View Profile`}/>
                    <Button classname="white_btn orange_stroke" link="/prof-mohamed-rela-appointment" text={`Book an Appointment`}/>

                </div>
</div>

    </div>
  </section>


{/* advancements  */}
<section className={`common_section dark_bg ${style.advancement_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
            <h2 className='common_heading white_text'>Lorem ipsum dolor sit amet, consectetur </h2>
        </div>

<div className={style.cards} >
    {advancementsData.map((card,i)=>(
        <div className={style.card} key={i}  data-aos="fade-up">
            <Image src={card.icon} width={80} height={80} alt=''/>
            <h3>{card.title}</h3>
            <p>{card.content}</p>
        </div>
    ))}
</div>

    </div>
</section>

{/* philosopy  */}

<section className={`common_section  ${style.philosopy_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
            <h2 className='common_heading'>The Principles That Guide His Work</h2>
            <p>Bringing together medical expertise, compassion and opportunity to make a difference in people's lives.</p>
        </div>

<div className={style.cards}>
    <div className={`${style.card} ${style.vision}`} data-aos="fade-right">
        <div className={style.innerCard}>
        <h3 className="common_heading"><span className='black_text'>His Vision</span></h3>
        <p>Prof. Mohamed Rela believes that quality healthcare should be accessible to everyone. His vision is to bring international standards of medical care within reach of all, with a strong focus on patient well-being, clinical excellence and treatment across every level of care, from primary healthcare to complex medical conditions.</p>
    </div>
    </div>

{!mobile && 
   <div className={style.image} data-aos="fade-up" data-aos-delay="1000">
<Image src="/assets/images/rela-mis-vis.png" width={403} height={449} alt=''/>
   </div>
}

        <div className={`${style.card} ${style.mission}`} data-aos="fade-left">
            <div className={style.innerCard}>
        <h3 className="common_heading"><span className='black_text'>His Mission</span></h3>
       <ul className='common_list'>
    <li>To provide complete, ethical and affordable healthcare with compassion, respect and kindness.</li>
    <li>To bring experienced and highly qualified medical professionals together to provide specialised medical care.</li>
    <li>To make primary, secondary and tertiary healthcare accessible to all sections of society, including international patients.</li>
    <li>To create a supportive work environment that encourages teamwork, new ideas and better patient outcomes.</li>
    <li>To strengthen healthcare through medical education, academic development and research.</li>
</ul>
    </div>
    </div>

</div>

    </div>
</section>

  </>
  )
}
