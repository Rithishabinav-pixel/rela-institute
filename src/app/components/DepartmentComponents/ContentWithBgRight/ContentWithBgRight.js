"use client"

import React, { useEffect, useState } from 'react'
import style from './ContentWithBgRight.module.css'
import Image from 'next/image';
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions';

export default function ContentWithBgRight({bg,ContentWithBgRightData}) {

      const [mobile,setMobile] = useState(false);
        
               useEffect(()=>{
        
                 const checkDevice = () =>{
                 setMobile(window.innerWidth<1200);
                 }
        
                 checkDevice();
                 window.addEventListener("resize",checkDevice);
        
                 return(()=>{
                 window.removeEventListener("resize",checkDevice);
                 })
        
        
               },[])


  return (
<section
  className={`common_section ${bg} ${style.diagnosis_section}`}
  style={{
    "--bg-image": !mobile
      ? `url(/assets/images/${ContentWithBgRightData.image})`
      : "none"
  }}
>
    {/* Temporary department image dimension label - desktop size derived from
        the ::before container (50% width x 100% of min-height:75vh, at a
        1920x1080 desktop reference = 960x810); mobile is the real <Image> size */}
    <DepartmentImageDimensions
      sizes={[
        { width: 960, height: 810 },
        { width: 945, height: 721 },
      ]}
    />
    <div className={`container section_container column ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <div className={`top_heading ${style.top_heading} left`}>
                <h2 className='common_heading'>{ContentWithBgRightData.title}</h2>
{ContentWithBgRightData.text && <p dangerouslySetInnerHTML={{__html:ContentWithBgRightData.text}}/> }

                {ContentWithBgRightData.card && 
              <div className={style.cards}>
                {ContentWithBgRightData.card.map((item,i)=>(
  <div className={style.card} key={i}>
                    <h3>{item.title}</h3>
                    <h4>{item.subTitle}</h4>
                    <p>{item.text}</p>
                </div>
                ))}
              </div>
              }


{ContentWithBgRightData.splitList && (
  <div className={`${style.splitList} ${ContentWithBgRightData.splitType==="column"?style.column:""}`}>
    {ContentWithBgRightData.splitList.map((item, i) => (
      <div className={style.column} key={i}>
        {item.title &&  <b>{item.title}</b>}
       
        <ul className="common_list">
          {item.list.map((listItem, index) => (
            <li key={index}>{listItem}</li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)}


{ContentWithBgRightData.bottomText && 
<p>{ContentWithBgRightData.bottomText}</p>
}


            </div>
        </div>
        {mobile && 
        <div className={style.image} data-aos="fade-left">
            <Image src={`/assets/images/${ContentWithBgRightData.mobileImage}`} width={945} height={721} alt={ContentWithBgRightData.title || ''}/>
        </div>
        }
    </div>

</section>
  )
}
