"use client"
import React, { useEffect, useRef, useState } from 'react'
import style from './Treatment.module.css'
import Image from 'next/image';
import Link from 'next/link';
import useSectionScroll from '../useSectionScroll'



export default function Treatment({treatmentType,order,paddingTop,cardBg,bg,title,text,treatmentData,id}) {

const splitIndex = Math.ceil(treatmentData.length / 2);
const firstFaq = treatmentData.slice(0, splitIndex);
const secondFaq = treatmentData.slice(splitIndex);

         const sectionRef = useRef(null);
         useSectionScroll(id, sectionRef);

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
    <section ref={sectionRef} id={id} className={`common_section ${paddingTop} ${bg}  ${style.faq_section}`}>
<div className={`container section_container column ${style.container}`}>
    <div className={`top_heading ${style.top_heading} center`} data-aos="fade-up">
   
        <h2 className='common_heading'>{title}</h2>
       {text &&  <p>{text}</p> }

    </div>
  <div className={style.faq} >

    {treatmentType === "with_links" ? 
<>
    <div className={style.cards} data-aos="fade-right">
        {firstFaq.map((item, i) => (
            <div
                className={`${style.card} ${cardBg} ${activeFaq === i ? style.active : ""}`}
                key={i}
            >
                {item.title && 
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
                }

                 <div className={`${style.body} ${item.order==='textFirst'?style.textFirst:""}`} >
  {item.list && (
    <ul className="common_list">
      {item.list.map((listItem, i) => (
        <li key={i}>
          {typeof listItem === "string" ? (
            listItem
          ) : listItem.link ? (
            <Link href={listItem.link}>{listItem.name}</Link>
          ) : (
            listItem.name
          )}
        </li>
      ))}
    </ul>
  )}

  {item.text && <p dangerouslySetInnerHTML={{__html:item.text}}/>}

  {item.html && (
    <div dangerouslySetInnerHTML={{ __html: item.html }} />
  )}

  {item.content && <div>{item.content}</div>}
</div>
            </div>
        ))}
    </div>

    <div className={`${style.cards} `} data-aos="fade-left">
        {secondFaq.map((item, i) => {
            const actualIndex = i + splitIndex;

            return (
                <div
                    className={`${style.card} ${cardBg} ${activeFaq === actualIndex ? style.active : ""}`}
                    key={actualIndex}
                >
                   

                    {item.title && 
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
                }

                     <div className={`${style.body} ${item.order==='textFirst'?style.textFirst:""}`} >
  {item.list && (
    <ul className="common_list">
      {item.list.map((listItem, i) => (
        <li key={i}>
          {typeof listItem === "string" ? (
            listItem
          ) : listItem.link ? (
            <Link href={listItem.link}>{listItem.name}</Link>
          ) : (
            listItem.name
          )}
        </li>
      ))}
    </ul>
  )}

  {item.text && <p>{item.text}</p>}

  {item.html && (
    <div className={style.htmlSection} dangerouslySetInnerHTML={{ __html: item.html }} />
  )}

  {item.content && <div>{item.content}</div>}
</div>
                </div>
            );
        })}
    </div>
    </>

    :

    <>
 <ul className={`${style.listOnly} common_list`} data-aos="fade-up">
  {treatmentData[0].list.map((item, i) => (
    <li key={i}>
      {item.link ? (
        <Link href={item.link}>{item.title}</Link>
      ) : (
        item.title || item
      )}
    </li>
  ))}
</ul>
    </>
    }

</div>
</div>
</section>
  )
}
