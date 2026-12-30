import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import style from './career.module.css'
import Button from '../components/UI/Button'
import Image from 'next/image'
import { listJobsPublic } from '@/lib/jobs'
import CareersTableClient from './CareersTableClient'

export const metadata = {
  title: "Hospital Jobs in Chennai | Careers at Rela Hospital",
  description: "Explore careers at Rela Hospital in Chromepet, Chennai. View current openings for medical, nursing and support roles and submit your application.",
  alternates: { canonical: canonicalUrl('/careers') },
}


export const revalidate = 3600

const careerCards = [
    {
        icon:"/assets/images/clinical-excellence.svg",
        title:"Meaningful Work",
        content:"Use your professional knowledge and expertise to make a positive difference in patient care across specialities."
    },
    {
        icon:"/assets/images/multidisciplinary-collaboration.svg",
        title:"Team Collaboration",
        content:"Work alongside multi-disciplinary teams that value knowledge sharing, mutual respect and a shared commitment to better patient care."
    },
    {
        icon:"/assets/images/advanced-healthcare.svg",
        title:"Advanced Technology",
        content:"Be part of a modern healthcare environment supported by advanced facilities and technology."
    },
    {
        icon:"/assets/images/continuous-learning.svg",
        title:"Career Growth",
        content:"Strengthen your professional skills through continuous learning, hands-on experience and opportunities for development."
    }
];

export default async function page() {
  const jobs = await listJobsPublic().catch((error) => {
    console.error('[careers] failed to load jobs:', error.message)
    return []
  })

  return (
    <>
    
    <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className='top_heading center' data-aos="fade-up">
                <h1 className='white_text common_heading'>Advance Your Career And  <span>Shape Healthcare With Rela</span></h1>
                <p className='white_text'>Work alongside diverse medical teams, applying your expertise to strengthen clinical practice and contribute to better patient outcomes.</p>
                <div className={style.buttons}>
                    <a href='#explore' className='common_btn orange_btn'>Explore Opportunities <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt=''/></a>
                    {/* <Button classname="white_btn orange_stroke" text="Submit Your Profile" link=""/> */}



                </div>
            </div>
        </div>
    </section>


    <section className={`common_section ${style.careerAbout_section}`} >
        <div className={`container ${style.container} section_container column`}>
            <div className='top_heading center' data-aos="fade-up">
                <h2 className='common_heading'>Build Your Career And Contribute To Better Healthcare</h2>
                <p>Be part of a multidisciplinary team committed to compassionate care, collaborative practice and continuous learning. Explore career opportunities at Rela that align with your skills and expertise, and take the next step in your professional journey.</p>
            </div>

<div className={style.cards} data-aos="fade-up">
    {careerCards.map((card,i)=>(
        <div className={style.card} key={i}>
            <Image className={style.icon} src={card.icon} width={80} height={80} alt={card.title}/>
            <h3>{card.title}</h3>
            <p>{card.content}</p>
        </div>
    ))}
</div>

        </div>
    </section>




     <section className={`common_section no_padding_top ${style.careersList_section}`} id='explore'>
        <div className={`container ${style.container} section_container column`}>
            <div className='top_heading center' data-aos="fade-up">
                <h2 className='common_heading'>Explore Current Job Openings </h2>
                <p>Discover opportunities across departments and identify a role that matches your qualifications, experience and career aspirations.</p>
            </div>
<CareersTableClient jobs={jobs} />

        </div>
    </section>
    
    </>
  )
}
