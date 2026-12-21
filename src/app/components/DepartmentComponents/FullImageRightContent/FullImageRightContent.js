"use client"
import React, { useEffect, useState } from 'react'
import style from './FullImageRightContent.module.css'
import Image from 'next/image';
import Button from '../../UI/Button';
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions';

export default function FullImageRightContent({noPaddingMobile,FullImageRightContentData}) {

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
className={`${style.fertility_section} ${noPaddingMobile?style.noPaddingMobile:""} common_section`}
style={!mobile ? {backgroundImage: `url('/assets/images/${FullImageRightContentData.bgImage || "fertility-bg.png"}')`} : undefined}
>
{/* Temporary department image dimension label - desktop background uses
    background-size:auto 100% (native aspect ratio preserved, no fixed
    width), so no indicator is shown for it, see final summary */}
<div className={`container section_container column ${style.container}`}>
    <div className={style.content} data-aos="fade-left">
        <div className='top_heading left'>
            <h2 className='common_heading'>{FullImageRightContentData.title}</h2>
            <p dangerouslySetInnerHTML={{__html:FullImageRightContentData.text}}/>
            {FullImageRightContentData.list && 
            <ul className='common_list'>
                {FullImageRightContentData.list.map((item,i)=>(
                     <li key={i} dangerouslySetInnerHTML={{__html:item}}/>
                ))}
                </ul>
            }
            {FullImageRightContentData.text2 && <p dangerouslySetInnerHTML={{__html:FullImageRightContentData.text2}}/>}
            {FullImageRightContentData.list2 && 
            <ul className='common_list'>
                {FullImageRightContentData.list2.map((item,i)=>(
                    <li key={i} dangerouslySetInnerHTML={{__html:item}}/>
                ))}
                </ul>
            }
            {FullImageRightContentData.link && 
            <Button classname={`orange_btn`} text={`Read More`} link={FullImageRightContentData.link} />
            }
        </div>
    </div>
    {mobile && 
    <div className={style.image} data-aos="fade-right">
        <Image src={`/assets/images/${FullImageRightContentData.image || "fertility-mobile.png"}`} width={978} height={798} alt={FullImageRightContentData.title || ''}/>
        {/* Temporary department image dimension label */}
       
    </div>
    }
</div>

  <DepartmentImageDimensions
       sizes={[
        { width: 1942, height: 798 },
         { width: 978, height: 798 },
       ]}
     />

</section>
  )
}
