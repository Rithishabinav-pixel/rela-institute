
import React from 'react'
import style from './ContentWithSubCards.module.css'
import Image from 'next/image'
import Link from 'next/link'



export default function ContentWithSubCards({ContentWithSubCardsData}) {
  return (
    <section className={`common_section no_padding_bottom ${style.semi_section}`}>
      <div className={`container section_container ${style.container}`}>
        <div className={`${style.content} top_heading left`} data-aos="fade-right">
          <h2 className="common_heading">{ContentWithSubCardsData.title}</h2>
          {ContentWithSubCardsData.text && 
          <p dangerouslySetInnerHTML={{__html:ContentWithSubCardsData.text}}/>
          }
          <ul className="common_list">
            {ContentWithSubCardsData.list.map((item, index) => (
              <li key={index}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={style.image} data-aos="fade-left">
          <Image
            className={style.mainImg}
            src={`/assets/images/${ContentWithSubCardsData.image}`}
            width={656}
            height={597}
            alt=""
          />

          {ContentWithSubCardsData.departments.map((department, index) => {
            const content = (
              <>
                <Image
                  className={style.icon}
                  src={`/assets/images/${department.icon}`}
                  width={80}
                  height={80}
                  alt=""
                />
                <h3>{department.name}</h3>
              </>
            )

            return department.link ? (
              <Link href={department.link} className={`${style.deptcard} ${style.deptcard+(index+1)}`} key={index}>
                {content}
              </Link>
            ) : (
              <div className={`${style.deptcard} ${style.deptcard+(index+1)}`} key={index}>
                {content}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
