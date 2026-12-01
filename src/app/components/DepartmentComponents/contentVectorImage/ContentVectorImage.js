import React from 'react'
import style from './contentVectorImage.module.css'
import Button from '../../UI/Button'
import Image from 'next/image'
import commonStyle from "@/app/department/detail.module.css";

export default function ContentVectorImage() {
  return (
    <section className={`common_section gray_bg ${style.transform_section}`}>
    <div className={`container section_container ${style.container} `}>

           <div className={`${style.content} top_heading left`} data-aos="fade-right">
            <h2 className="common_heading">A Better Understanding of Your Diagnosis and Treatment Options</h2>
            <div className={commonStyle.text}>
                <p>When faced with a medical diagnosis or a major treatment decision, you may want another specialist's perspective before deciding how to proceed.</p>
                <p>At Rela Hospital, our specialists use advanced tools and collaborate closely to explore available treatment options and help you make informed decisions about your health.</p>
                <p>Whether you're dealing with a complex condition or seeking reassurance, a second opinion can offer another perspective on your healthcare journey.</p>
<Button classname="orange_btn" link={`#`} text={`Get a Second Opinion`}/>
            
            </div>
        </div>
        <div className={style.image} data-aos="fade-left">
            <Image src="/assets/images/so-about-img.png" width={697} height={689} alt=''/>
        </div>
     
    </div>
</section>
  )
}
