"use client"
import React, { useEffect, useState } from 'react'
import style from './Accordion.module.css'
import Image from 'next/image';



export default function Accordion({bg,title,text,AccordionData,cardBg,padding}) {

const splitIndex = Math.ceil(AccordionData.length / 2);
const firstFaq = AccordionData.slice(0, splitIndex);
const secondFaq = AccordionData.slice(splitIndex);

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
    <section className={`common_section ${bg} ${style.faq_section}`} style={{padding:padding}}>
<div className={`container section_container column ${style.container}`} style={{padding:padding}}>
   
    <div className={`top_heading ${style.top_heading} center`}>
    <div className={style.title}  data-aos="fade-up">
        {title && <h2 className='common_heading'>{title}</h2>}
        
    </div>
       {text &&  <p data-aos="fade-up">{text}</p> }

    </div>
   
  <div className={style.faq}>

    <div className={style.cards} data-aos="fade-right">
        {firstFaq.map((item, i) => (
            <div
                className={`${style.card} ${style[cardBg]}  ${activeFaq === i ? style.active : ""}`}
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
                    <div>{item.content}</div>
                </div>
            </div>
        ))}
    </div>

    <div className={style.cards} data-aos="fade-left">
        {secondFaq.map((item, i) => {
            const actualIndex = i + splitIndex;

            return (
                <div
                    className={`${style.card} ${style[cardBg]} ${activeFaq === actualIndex ? style.active : ""}`}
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
                        <div>{item.content}</div>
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
