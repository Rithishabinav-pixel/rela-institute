import React from 'react'
import style from './IconBoxGrid.module.css'
import Image from 'next/image'

export default function IconBoxGrid({bgType,cardStyle,IconBoxGridData}) {
  return (
    <section className={`common_section ${bgType} ${style.gridSection}`}>

<div className={`container section_container column ${style.container}`}>
    <div className={`top_heading center`} data-aos="fade-up">
        <h2 className='common_heading'>{IconBoxGridData.title}</h2>
        {IconBoxGridData.text && <p>{IconBoxGridData.text}</p>}
        </div>
    <div className={style.cards} data-aos="fade-up">
        {IconBoxGridData.cards.map((item,i)=>(
 <div className={`${style.card} ${cardStyle?style[cardStyle]:""} `}  key={i}>
            <Image className={style.icon} src={`/assets/images/${item.icon}`} width={80} height={80} alt=''/>
            <h3>{item.title}</h3>
            {item.text && 
            <p>{item.text}</p>
            }
        </div>
        ))}
       
    </div>
</div>

    </section>
  )
}
