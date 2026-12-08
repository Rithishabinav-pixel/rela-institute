import React from 'react'
import style from './contentVectorImage.module.css'
import Button from '../../UI/Button'
import Image from 'next/image'
import commonStyle from "@/app/department/detail.module.css";

export default function ContentVectorImage({bg,ContentVectorImageData}) {
  return (
    <section className={`common_section ${bg} ${style.transform_section}`}>
    <div className={`container section_container ${style.container} `}>

           <div className={`${style.content} top_heading left`} data-aos="fade-right">
            <h2 className="common_heading">{ContentVectorImageData.title}</h2>
            <div className={commonStyle.text}>
               {ContentVectorImageData.text && <p dangerouslySetInnerHTML={{__html:ContentVectorImageData.text}}/>}

                 {ContentVectorImageData.list && 
                 <ul className='common_list'>
                  {ContentVectorImageData.list.map((item,i)=>(
                    <li key={i} dangerouslySetInnerHTML={{__html:item}}/>
                  ))}
                 </ul>
                 }


<Button classname="orange_btn" link={`#`} text={`Get a Second Opinion`}/>
            
            </div>
        </div>
        <div className={style.image} data-aos="fade-left">
            <Image src={`/assets/images/${ContentVectorImageData.image}`} width={697} height={689} alt=''/>
        </div>
     
    </div>
</section>
  )
}
