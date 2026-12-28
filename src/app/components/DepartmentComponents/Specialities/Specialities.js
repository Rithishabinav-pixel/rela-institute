"use client"

import React, { useRef } from 'react'
import style from './Specialities.module.css'
import Button from '../../UI/Button'
import Link from 'next/link'
import Image from 'next/image'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'
import useSectionScroll from '../useSectionScroll'



export default function Specialities({bg,SpecialitiesData,id}) {
  const sectionRef = useRef(null)
  useSectionScroll(id, sectionRef)
  return (
    <section ref={sectionRef} id={id} className={`common_section ${bg} ${style.excellenceSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container ${style.section_container}`}>
    <div className={style.left} data-aos="fade-right">
      <div className={`top_heading ${style.top_heading}`}>
        <h2 className="common_heading">{SpecialitiesData.title}</h2>

<p>{SpecialitiesData.text}</p>

{SpecialitiesData.buttonLink && 
<Button link="/department" classname="orange_btn" text="Explore All Specialities"/>
}
      </div>
    </div>

    <div className={style.right} data-aos="fade-left">

     {SpecialitiesData.lists.map((item, i) => {
  const CardContent = (
    <>
      <div className={style.icon}>
        <Image
          src={item.icon}
          className={style.icon}
          width={40}
          height={40}
          alt=""
        />
        {/* Temporary department image dimension label */}
        <DepartmentImageDimensions sizes={[{ width: 40, height: 40 }]} />
      </div>

      <h3 className={style.title}>{item.title}</h3>

      {item.link && (
        <button type="button">
          <Image
            src="/assets/images/dept_arrow.svg"
            width={24}
            height={24}
            alt=""
          />
        </button>
      )}
    </>
  );

  return item.link ? (
    <Link href={item.link} key={i} className={style.card}>
      {CardContent}
    </Link>
  ) : (
    <div key={i} className={style.card}>
      {CardContent}
    </div>
  );
})}

    </div>
</div>
  </div>
</section>
  )
}
