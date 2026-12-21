import React from 'react'
import style from './Awards.module.css'
import Image from 'next/image'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'

export default function Awards({awardData}) {
  return (
    <section className={`common_section gray_bg ${style.awardSection}`}>
    <div className={`container ${style.container}`}>
        <div className={`top_heading center`} data-aos="fade-up">
            <h2 className='common_heading'>A Journey of Progress, Innovation and Better Care.</h2>
        </div>
        <div className={style.cards} data-aos="fade-up">
            {awardData.map((item,i)=>(
 <div className={style.card} key={i}>
{/* Temporary department image dimension label */}
<span style={{ position: 'relative', display: 'inline-block' }}>
<Image src='/assets/images/award-icon.svg' width={160} height={160} alt=''/>
<DepartmentImageDimensions sizes={[{ width: 160, height: 160 }]} />
</span>
{item.tag && <h3 className='orange_text'>{item.tag}</h3>}
{item.title && <h4>{item.title}</h4>}
{item.text && <p>{item.text}</p>}

            </div>
            ))}
           
        </div>
    </div>
</section>
  )
}
