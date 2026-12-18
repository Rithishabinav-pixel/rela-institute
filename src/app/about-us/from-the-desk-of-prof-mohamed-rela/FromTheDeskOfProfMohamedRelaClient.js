"use client"
import React, { useEffect, useState } from 'react'
import style from './rela.module.css'
import Image from 'next/image'
import Button from '@/app/components/UI/Button'

const advancementsData = [
    {
        icon: "/assets/images/liver-transplantation.svg",
        title: "Surgical Innovation",
        content: "He made significant contributions to split liver and auxiliary liver transplantation, advancing techniques that have helped expand treatment options for patients."
    },
    {
        icon: "/assets/images/medical-education.svg",
        title: "Research Leadership",
        content: "With over 800 peer-reviewed publications, 30 book chapters and an H-index of 73, his work continues to contribute to medical research."
    },
    {
        icon: "/assets/images/research-innovation.svg",
        title: "Global Mentorship",
        content: "He has trained and mentored surgeons worldwide, helping establish liver transplant programmes and strengthen specialist expertise across India and neighbouring countries."
    },
    {
        icon: "/assets/images/international-contributions.svg",
        title: "Academic Leadership",
        content: "He established India's first university recognised post-doctoral fellowship in liver transplantation and surgery in 2012, strengthening specialist medical training in the field."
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
                    <h1 className='common_heading'>From the Desk of <br/><span>Prof. Mohamed Rela</span></h1>
                    <p><strong>A Few Words From Prof. Mohamed Rela</strong></p>
                </div>
                <div className={style.text}>
                    <p>Dear Friends & Colleagues,</p>
                    <p>At Rela Hospital, we believe that good healthcare goes beyond treating an illness. It is about understanding every patient, listening to their concerns and helping them feel cared for at every step. With a team of experienced doctors, skilled healthcare professionals and advanced medical facilities, we strive to provide the right care for every patient. We continuously work towards better treatment, new ideas and high standards of healthcare. While technology helps us deliver advanced medical care, we believe it is compassion, trust and a personal touch that make all the difference.</p>
                </div>

                <div className={style.detail}>
                    <h3>Prof. Mohamed Rela </h3>
                    <p className='orange_text'>Chairman, Rela Hospital</p>
                </div>
            
            </div>
            <div className={style.image} data-aos="fade-left">
                <Image src="/assets/images/md-rela.png" width={688} height={749} alt='Prof. Mohamed Rela'/>
            </div>
           
        </div>
    </div>


    {/* vision  */}
  <section className={`common_section ${style.vision_section}`}>
    <div className={`container section_container ${style.container}`}>

        {laptop && 
<div className={style.image} data-aos="fade-right">
    <Image src="/assets/images/rela-vision.png" width={885} height={721} alt='The Story Behind A Medical Pioneer'/>
</div>
}

<div className={`${style.content} top_heading left`} data-aos="fade-left">
<h2 className='common_heading'>The Story Behind A Medical Pioneer</h2>
<div className={style.text}>
    <p>Prof. Mohamed Rela’s journey began in a small village in the Thanjavur district of Tamil Nadu, where his early years shaped a deep connection to his roots and culture. His education at Kalakshetra, Chennai, exposed him to a rich blend of Indian traditions and perspectives</p>
    <p>A distinguished student, he secured the first rank in Tamil Nadu’s first state-level postgraduate entrance examination and pursued his Master’s in Surgery at Stanley Medical College. Driven to deepen his surgical expertise, he moved to the United Kingdom, where he completed his FRCS from the Royal College of Surgeons.</p>
</div>
 <div className={style.buttons}>
                    <Button classname="orange_btn" link="/doctors/prof-dr-mohamed-rela" text={`View Profile`}/>
                    <Button classname="white_btn orange_stroke" link="/prof-mohamed-rela-appointment" text={`Book an Appointment`}/>

                </div>
</div>

    </div>
  </section>

  <section className={`gray_bg ${style.behind_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <div className='top_heading left'>
                <h2 className='common_heading'>The Journey That Shaped His Legacy</h2>
                <div className={style.text}>
                    <p>His early years in the UK involved training across various surgical specialities, helping him refine his skills and broaden his understanding of medicine.In 1997, he performed a liver transplant on a five-day-old baby girl, an achievement recognised by Guinness World Records. He went on to spend close to three decades at King’s College Hospital, London, becoming Professor of Liver Surgery and Transplantation.</p>
                    <p>During this time, he played an important role in advancing auxiliary, split-liver and living-donor liver transplantation. His journey was shaped not only by surgical milestones but also by a commitment to learning, innovation and sharing knowledge with the medical community.</p>
                    <p>In 2009, Prof. Rela returned to Tamil Nadu with a vision to strengthen liver transplantation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             services in India and make specialised care accessible to more patients. He went on to establish Rela Hospital, build a successful liver transplant programme, extend specialised services to other cities and government hospitals, and nurture the next generation of specialists. These efforts reflect his enduring commitment to advancing healthcare and making specialised treatment accessible to more people.</p>
                </div>
            </div>
        </div>
        {laptop && 
        <div className={style.image} data-aos="fade-left">
            <Image src="/assets/images/behind-mobile.png" width={945} height={829} alt='The Journey That Shaped His Legacy'/>
        </div>
        }
    </div>
</section>


{/* advancements  */}
<section className={`common_section dark_bg ${style.advancement_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center ${style.top_heading}`} data-aos="fade-up">
            <h2 className='common_heading white_text'>A Legacy Of Medical Milestones</h2>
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
<Image src="/assets/images/rela-mis-vis.png" width={403} height={449} alt='His Vision'/>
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
