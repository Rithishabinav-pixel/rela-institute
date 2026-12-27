import React from 'react'
import style from './contentVectorImage.module.css'
import Button from '../../UI/Button'
import Image from 'next/image'
import commonStyle from "@/app/department/detail.module.css";
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'

export default function ContentVectorImage({bg,ContentVectorImageData}) {
  return (
    <section className={`common_section ${bg} ${style.transform_section}`}>
    {/* Temporary department image dimension label - omitted here: fill-vector.svg
        is a decorative background with no fixed recommended size (auto-width,
        content-driven height), see final summary */}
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


<Button classname="orange_btn" link={`/second-opinion`} text={`Get a Second Opinion`}/>
            
            </div>
        </div>
        <div className={style.image} data-aos="fade-left">
            <Image src={`/assets/images/${ContentVectorImageData.image}`} width={697} height={689} alt=''/>
            {/* Temporary department image dimension label */}
            <DepartmentImageDimensions sizes={[{ width: 697, height: 689 }]} />
        </div>
     
    </div>
</section>
  )
}
