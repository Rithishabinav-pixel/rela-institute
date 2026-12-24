import React from 'react'
import style from './DeptCardModel.module.css'
import Button from '../../UI/Button'
import Image from 'next/image'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'


export default function DeptCardModel({bg,data}) {
  return (
    <>

    <section className={`common_section ${bg} ${style.section}`}>
        <div className={`container section_container column ${style.container}`}>
            <div className={`top_heading center`}>
            <h2 className={`common_heading`}>{data.title}</h2>
            </div>

<div className={style.cards}>
    {data.cardList.map((item,i)=>(
<div className={`${style.deptCard}`} key={i}>
        <div className={style.wrapper}>
            <div className={style.top}>
        <div className={style.icon}> <span style={{ position: 'relative', display: 'inline-block' }}><Image src={item.icon} width={80} height={80} alt={`${item.name} || ''`}/> {/* Temporary department image dimension label */} 
        <DepartmentImageDimensions sizes={[{ width: 80, height: 80 }]} /></span> </div>
        <div className={style.content}>
            <h3>{item.name}</h3>
           <p>{item.content}</p>
            </div>
            </div>

{item.link && 
            <div className={style.bottom}>
                <Button type="link" text="Read more" classname="orange_btn" link={item.link}/>
                {item.departmentLink && <Button type="link" text="Learn More" classname="orange_btn" link={item.departmentLink}/>}

            </div>
            }


        </div>
    </div>
    ))}
     
</div>

        </div>
    </section>
    
    
    </>
  )
}
