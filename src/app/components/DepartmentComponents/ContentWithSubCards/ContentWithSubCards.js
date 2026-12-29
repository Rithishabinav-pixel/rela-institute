
import React from 'react'
import style from './ContentWithSubCards.module.css'
import Image from 'next/image'
import Link from 'next/link'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'



export default function ContentWithSubCards({reverse,ContentWithSubCardsData}) {
  return (
    <section className={`common_section no_padding_bottom  ${style.semi_section}`}>
      <div className={`container section_container ${reverse?style.reverse:""} ${style.container}`}>
        <div className={`${style.content} top_heading left`} data-aos={reverse?"fade-left":"fade-right"}>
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

{ContentWithSubCardsData.contactDetail && 
          <div className={style.contactDetail}>
            <h3>{ContentWithSubCardsData.contactDetail.title}</h3>
            <ul>
              {ContentWithSubCardsData.contactDetail.mobile && 
              <li> <a href={`tel:${(ContentWithSubCardsData.contactDetail.mobile).replaceAll(" ","")}`}> <Image src="/assets/images/call.svg" width={24} height={24} alt=''/>{ContentWithSubCardsData.contactDetail.mobile} </a> </li>
              }
               {ContentWithSubCardsData.contactDetail.email && 
               <li> <a href={`mailto:${(ContentWithSubCardsData.contactDetail.email)}`}> <Image src="/assets/images/mail-pin.svg" width={24} height={24} alt=''/>{ContentWithSubCardsData.contactDetail.email} </a> </li>
              }

            </ul>
          </div>
          }


        </div>

        <div className={style.image} data-aos={reverse?"fade-right":"fade-left"}>
          <Image
            className={style.mainImg}
            src={`/assets/images/${ContentWithSubCardsData.image}`}
            width={656}
            height={597}
            alt={ContentWithSubCardsData.title || ''}
          />
          {/* Temporary department image dimension label */}
          <DepartmentImageDimensions sizes={[{ width: 656, height: 597 }]} />

          {ContentWithSubCardsData.departments.map((department, index) => {
            const content = (
              <>
                <span style={{ position: 'relative', display: 'inline-block' }}>
                  <Image
                    className={style.icon}
                    src={`/assets/department-icons/${department.icon}`}
                    width={80}
                    height={80}
                    alt=""
                  />
                  {/* Temporary department image dimension label */}
                  <DepartmentImageDimensions sizes={[{ width: 80, height: 80 }]} />
                </span>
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
