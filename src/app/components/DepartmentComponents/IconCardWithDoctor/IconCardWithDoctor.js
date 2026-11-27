import React from 'react'
import style from './IconCardWithDoctor.module.css'
import Image from 'next/image'
import Button from '../../UI/Button'

export default function IconCardWithDoctor({IconCardWithDoctorData,paddingTop}) {
  return (
    <section className={`common_section ${style.optionSection}`} style={{paddingTop:paddingTop}} >
        <div className={`container section_container column ${style.container}`}>
            <div className={`top_heading center`} data-aos="fade-up">
                <h2 className='common_heading'>{IconCardWithDoctorData.title}</h2>
            </div>

            <div className={`${style.cards} ${style.twoCard}`} data-aos="fade-up">
                {IconCardWithDoctorData.cards.map((item,i)=>(
                     <div className={style.card} key={i}>
                    <div className={style.top}>
                    <Image className={style.icon} src={`/assets/images/${item.icon}`} width={80} height={80} alt=''/>
                    <div className={style.content}>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </div>
                    </div>
                    <div className={style.action}>
                        <Button type={`link`} text={`Find a Doctor`} classname={`orange_btn`} link={item.link}/>
                    </div>
                </div>
                ))}
               
            
            </div>

        </div>

    </section>
  )
}
