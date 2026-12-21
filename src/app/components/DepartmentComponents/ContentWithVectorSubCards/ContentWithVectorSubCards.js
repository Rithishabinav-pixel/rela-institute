import React from 'react'
import style from './ContentWithVectorSubCards.module.css'
import Image from 'next/image'
import Link from 'next/link'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'

export default function ContentWithVectorSubCards({reverse,ContentWithVectorSubCardsData}) {
  return (
    <section className={`common_section gray_bg no_padding_bottom ${style.isccm_section}`}>
    {/* Temporary department image dimension label - omitted here: rela_vector.svg
        is a decorative background with no fixed recommended size (auto-width,
        content-driven height), see final summary */}
    <div className={`container section_container ${reverse?style.reverse:""} ${style.container}`}>

        <div className={style.image}>
          <Image className={style.mainImg} src={`/assets/images/${ContentWithVectorSubCardsData.image}`} width={452} height={680} alt=''/>
          {/* Temporary department image dimension label */}
          <DepartmentImageDimensions sizes={[{ width: 452, height: 680 }]} />

{ContentWithVectorSubCardsData.services?.map((item, i) => {
  const content = (
    <>
      <span style={{ position: 'relative', display: 'inline-block' }}>
        <Image
          className={style.icon}
          src={`/assets/images/${item.icon}`}
          width={40}
          height={40}
          alt=""
        />
        {/* Temporary department image dimension label */}
        <DepartmentImageDimensions sizes={[{ width: 40, height: 40 }]} />
      </span>
      <h3>{item.name}</h3>
    </>
  );

  return item.link ? (
    <Link key={i} href={item.link} className={`${style.card} ${style.card+i}`}>
      {content}
    </Link>
  ) : (
    <div key={i} className={`${style.card} ${style.card+i}`}>
      {content}
    </div>
  );
})}




        </div>

         <div className={`${style.content} top_heading left`}>
            <h2 className='common_heading'>{ContentWithVectorSubCardsData.title}</h2>
            <p>{ContentWithVectorSubCardsData.text}</p>
            {/* <h3 className='orange_text'>Key features</h3> */}
            {ContentWithVectorSubCardsData.list && 
            <ul className={`common_list ${ContentWithVectorSubCardsData.listSplit?style.split:""}`}>
                {ContentWithVectorSubCardsData.list.map((item,index)=>(
                    <li key={index} dangerouslySetInnerHTML={{__html:item}}/>
                ))}
                
            </ul>
            }
        </div>

    </div>
</section>
  )
}
