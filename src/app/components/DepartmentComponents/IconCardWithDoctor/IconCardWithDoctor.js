import React from 'react'
import style from './IconCardWithDoctor.module.css'
import Image from 'next/image'
import Button from '../../UI/Button'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'

export default function IconCardWithDoctor({cardStyle,IconCardWithDoctorData,paddingTop,bg}) {
  return (
    <section className={`common_section ${bg} ${style.optionSection}`} style={{paddingTop:paddingTop}} >
        <div className={`container section_container column ${style.container}`}>
            <div className={`top_heading center`} data-aos="fade-up">
                <h2 className='common_heading'>{IconCardWithDoctorData.title}</h2>
                {IconCardWithDoctorData.text && <p>{IconCardWithDoctorData.text}</p>}
            </div>

            <div className={`${style.cards} ${style[cardStyle]} ${style.twoCard}`} data-aos="fade-up">
                {IconCardWithDoctorData.cards.map((item,i)=>(
                     <div className={style.card} key={i}>
                    <div className={style.top}>
                    <span style={{ position: 'relative', display: 'inline-block', alignSelf: 'flex-start' }}>
                      <Image className={style.icon} src={`/assets/images/${item.icon}`} width={80} height={80} alt=''/>
                      {/* Temporary department image dimension label */}
                      <DepartmentImageDimensions sizes={[{ width: 80, height: 80 }]} />
                    </span>
                    <div className={style.content}>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </div>
                    </div>
                    {item.link && 
                    <div className={style.action}>
                        <Button type={`link`} text={`Find a Doctor`} classname={`orange_btn`} link={item.link}/>
                    </div>
                    }
                </div>
                ))}
               
            
            </div>

            {IconCardWithDoctorData.bottomText && <p className=''><em>{IconCardWithDoctorData.bottomText}</em></p>}

        </div>

    </section>
  )
}
