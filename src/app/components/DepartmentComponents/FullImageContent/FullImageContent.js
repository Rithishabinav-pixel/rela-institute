"use client"

import React, { useEffect, useState } from 'react'
import style from './FullImageContent.module.css'
import Image from 'next/image';
import Button from '../../UI/Button';
import commonStyle from "@/app/department/detail.module.css";
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions';

export default function FullImageContent({bg,FullImageContentData}) {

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
     <section
       className={`common_section ${bg} ${style.vision_section}`}
       style={{ "--bg-image": `url(/assets/images/${FullImageContentData.bgImage || "rela-vision-bg.png"})` }}
     >
    <div className={`container section_container ${style.container}`}>

        {laptop &&
<div className={style.image} data-aos="fade-right">
    <Image src={`/assets/images/${FullImageContentData.image || "rela-vision.png"}`} width={885} height={721} alt={FullImageContentData.title || ''}/>
    {/* Temporary department image dimension label - the >=1501px ::before
        background has no fixed height (section height is content-driven),
        so no indicator is shown above that breakpoint, see final summary */}
    
</div>
}

<DepartmentImageDimensions sizes={[
  { width: 885, height: 721 },
  { width: 761, height: 721 }
]} />

<div className={`${style.content} top_heading left`} data-aos="fade-left">
<h2 className='common_heading'>{FullImageContentData.title}</h2>

{FullImageContentData.text && 
<div className={style.text}>
    <p dangerouslySetInnerHTML={{__html:FullImageContentData.text}}/>
    </div>
    }

    {FullImageContentData.list && 
    <ul className='common_list'>
      {FullImageContentData.list.map((item,i)=>(
        <li key={i}>{item}</li>
      ))}
    </ul>
    }

    {FullImageContentData.bottomText &&
    <p>{FullImageContentData.bottomText}</p>
    }

    {FullImageContentData.link && 
 <div className={commonStyle.buttons}>
                    <Button classname="orange_btn" link={FullImageContentData.link} text={`${FullImageContentData.linkText?FullImageContentData.linkText:"View Profile"}`}/>

                </div>
                }
</div>

    </div>
  </section>
  )
}
