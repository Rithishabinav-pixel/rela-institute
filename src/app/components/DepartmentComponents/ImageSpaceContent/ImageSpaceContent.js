import React from 'react'
import style from './ImageSpaceContent.module.css'
import Image from 'next/image'
import Button from '../../UI/Button'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'


export default function ImageSpaceContent({bg,reverse,ImageSpaceContentData}) {
  return (
    <section className={`common_section ${bg}`}>
        <div className={`container section_container ${reverse?style.reverse:""} ${style.container}`}>
            <div className={style.image} data-aos={reverse?"fade-left":"fade-right"}>
                <Image src={`/assets/images/${ImageSpaceContentData.image}`} width={750} height={574} alt={ImageSpaceContentData.title || ''}/>
                {/* Temporary department image dimension label */}
                <DepartmentImageDimensions sizes={[{ width: 750, height: 574 }]} />
            </div>
            <div className={`${style.content} ${style.right}`} data-aos={reverse?"fade-right":"fade-left"}>
                <div className='top_heading left'>
                <h2 className="common_heading">{ImageSpaceContentData.title}</h2>
                {ImageSpaceContentData.text && 
                <p dangerouslySetInnerHTML={{__html:ImageSpaceContentData.text}}/>
                }

                {ImageSpaceContentData.list && 
                <ul className='common_list'>
                    {ImageSpaceContentData.list.map((item,k)=>(
                        <li key={k} dangerouslySetInnerHTML={{__html:item}}></li>
                    ))}
                   
                </ul>
                }

                {ImageSpaceContentData.bottomText && 
                <p>{ImageSpaceContentData.bottomText}</p>
                }
                {ImageSpaceContentData.link && 
                <Button classname={`orange_btn`} text={"Book an Appointment"} link={ImageSpaceContentData.link}/>
                }
                </div>
            </div>
        </div>
    </section>
  )
}
