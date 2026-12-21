"use client"

import React, { useEffect, useState } from 'react'
import style from './ContentWithBg.module.css'
import Button from '../../UI/Button';
import Image from 'next/image';
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions';

export default function ContentWithBg({ContentWithBgData}) {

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
    

<section className={`common_section ${style.whyChoose_section}`} style={{backgroundImage:!mobile? `url('/assets/images/${ContentWithBgData.bgImage}')`:""}}>
   {/* Temporary department image dimension label - same source file is used
       for the desktop background and the mobile <Image>, so only one size
       is shown */}
   <DepartmentImageDimensions sizes={[{ width: 1920, height: 798 }]} />
   {mobile &&
   <Image className={style.mobileImg} data-aos="fade-up" src={`/assets/images/${ContentWithBgData.bgImage}`} width={1920} height={798} alt={(ContentWithBgData.title || '').replace(/<[^>]*>/g, '')}/>
    }
  <div className={`container ${style.container}`} >
   
    <div className={style.content} data-aos="fade-right">
      <div className='top_heading'>
        <h2 className='common_heading' dangerouslySetInnerHTML={{__html:ContentWithBgData.title}}/>
        {ContentWithBgData.text && 
        <p dangerouslySetInnerHTML={{__html:ContentWithBgData.text}}/>
        }
        {ContentWithBgData.list1Title && <p><b>{ContentWithBgData.list1Title}</b></p>}
        {ContentWithBgData.list && 
        <ul className={`common_list`}>
            {ContentWithBgData.list.map((item,i)=>(
                <li key={i}>{item}</li>
            ))}
        </ul>
        }

        {ContentWithBgData.list2Title && <p><b>{ContentWithBgData.list2Title}</b></p>}
        {ContentWithBgData.list2 && 
        <ul className={`common_list`}>
            {ContentWithBgData.list2.map((item,i)=>(
                <li key={i}>{item}</li>
            ))}
        </ul>
        }



        {ContentWithBgData.bottomText && 
        <p>{ContentWithBgData.bottomText}</p>
        }
        {ContentWithBgData.link && 
        <Button classname={`orange_btn`} text={`Consult a Specialist`} link={ContentWithBgData.link}/>
        }
      </div>

      {ContentWithBgData.stats && 
<div className={style.statCards}>
  {ContentWithBgData.stats.map((item,i)=>(
    <div className={style.statCard} key={i}>
      <h3>{item.count}</h3>
      <p>{item.text}</p>
    </div>
  ))}
</div>
}

    </div>
  </div>
</section>

  )
}
