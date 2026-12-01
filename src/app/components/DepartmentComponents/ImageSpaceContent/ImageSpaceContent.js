import React from 'react'
import style from './ImageSpaceContent.module.css'
import Image from 'next/image'

export default function ImageSpaceContent({ImageSpaceContentData}) {
  return (
    <section className={`common_section`}>
        <div className={`container section_container ${style.container}`}>
            <div className={style.image} data-aos="fade-right">
                <Image src={`/assets/images/${ImageSpaceContentData.image}`} width={750} height={574} alt=''/>
            </div>
            <div className={`${style.content} ${style.right}`} data-aos="fade-left">
                <div className='top_heading left'>
                <h2 className="common_heading">{ImageSpaceContentData.title}</h2>
                <p>{ImageSpaceContentData.text}</p>

                {ImageSpaceContentData.list && 
                <ul className='common_list'>
                    {ImageSpaceContentData.list.map((item,k)=>(
                        <li key={k}>{item}</li>
                    ))}
                   
                </ul>
                }

                {ImageSpaceContentData.bottomText && 
                <p>{ImageSpaceContentData.bottomText}</p>
                }
                </div>
            </div>
        </div>
    </section>
  )
}
