"use client"
import React, { useEffect, useState } from 'react'
import style from './Treatment.module.css'
import Image from 'next/image';
import Link from 'next/link';



export default function Treatment({bg,title,text,treatmentData}) {

const splitIndex = Math.ceil(treatmentData.length / 2);
const firstFaq = treatmentData.slice(0, splitIndex);
const secondFaq = treatmentData.slice(splitIndex);

         const [mobile,setMobile] = useState(false);
         const [activeFaq,setActiveFaq] = useState(0);
    
           useEffect(()=>{
    
             const checkDevice = () =>{
             setMobile(window.innerWidth<767);
             }
    
             checkDevice();
             window.addEventListener("resize",checkDevice);
    
             return(()=>{
             window.removeEventListener("resize",checkDevice);
             })
    
    
           },[])

  return (
    <section className={`common_section ${bg} ${style.faq_section}`}>
<div className={`container section_container column ${style.container}`}>
    <div className={`top_heading ${style.top_heading} center`}>
    <div className={style.title}  data-aos="fade-up">
        <h2 className='common_heading'>{title}</h2>
       {text &&  <p>{text}</p> }
    </div>
    </div>
  <div className={style.faq} data-aos="fade-left">

    <div className={style.cards} data-aos="fade-right">
        {firstFaq.map((item, i) => (
            <div
                className={`${style.card} ${activeFaq === i ? style.active : ""}`}
                key={i}
            >
                <div
                    className={style.head}
                    onClick={() => setActiveFaq(prev => prev === i ? null : i)}
                >
                    <h3>{item.title}</h3>
                    <button>
                        <Image
                            src="/assets/images/faq-arrow.svg"
                            width={32}
                            height={32}
                            alt=""
                        />
                    </button>
                </div>

                  <div className={style.body}>
                        {item.list && <ul className='common_list'>
                            {item.list.map((item,i)=>(
                                <li key={i}> <Link href={item.link}>{item.name}</Link> </li>
                            ))}
                            </ul>}
                        {item.content && <div>{item.content}</div>}
                        
                    </div>
            </div>
        ))}
    </div>

    <div className={style.cards} data-aos="fade-left">
        {secondFaq.map((item, i) => {
            const actualIndex = i + splitIndex;

            return (
                <div
                    className={`${style.card} ${activeFaq === actualIndex ? style.active : ""}`}
                    key={actualIndex}
                >
                    <div
                        className={style.head}
                        onClick={() => setActiveFaq(prev => prev === actualIndex ? null : actualIndex)}
                    >
                        <h3>{item.title}</h3>
                        <button>
                            <Image
                                src="/assets/images/faq-arrow.svg"
                                width={32}
                                height={32}
                                alt=""
                            />
                        </button>
                    </div>

                    <div className={style.body}>
                        {item.list && <ul className='common_list'>
                            {item.list.map((item,i)=>(
                                <li key={i}> <Link href={item.link}>{item.name}</Link> </li>
                            ))}
                            </ul>}
                        {item.content && <div>{item.content}</div>}
                        
                    </div>
                </div>
            );
        })}
    </div>

</div>
</div>
</section>
  )
}
