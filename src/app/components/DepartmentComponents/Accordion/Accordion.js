
"use client";

import React, { useEffect, useState } from "react";
import style from "./Accordion.module.css";
import Image from "next/image";
import DepartmentImageDimensions from "../DepartmentImageDimensions/DepartmentImageDimensions";

export default function Accordion({
  type,
  reverse,
  bg,
  positionStyle,
  title,
  text,
  AccordionData = [],
  cardBg,
  padding,
  image,
}) {
  const splitIndex = Math.ceil(AccordionData.length / 2);
  const firstFaq = AccordionData.slice(0, splitIndex);
  const secondFaq = AccordionData.slice(splitIndex);

  const [activeFaq, setActiveFaq] = useState(0);

  const renderFaq = (items, startIndex = 0) =>
    items.map((item, i) => {
      const actualIndex = startIndex + i;

      return (
        <div
          className={`${style.card}  ${style[cardBg]  || ""} ${
            activeFaq === actualIndex ? style.active : ""
          }`}
          key={actualIndex}
        >
          <div
            className={style.head}
            onClick={() =>
              setActiveFaq((prev) =>
                prev === actualIndex ? null : actualIndex
              )
            }
          >
            <h3>{item.title}</h3>
            <button type="button" aria-expanded={activeFaq === actualIndex} aria-label={`${activeFaq === actualIndex ? "Collapse" : "Expand"} ${item.title}`}>
              <Image
                src="/assets/images/faq-arrow.svg"
                width={32}
                height={32}
                alt=""
              />
            </button>
          </div>

          <div className={style.body}>
            {item.content && <div>{item.content}</div>}
            {item.text && <div className={style.customHtml} dangerouslySetInnerHTML={{__html:item.text}}/>}

            {item.list &&
            <ul className="common_list">
              {item.list.map((item,i)=>(
                <li key={i}>{item}</li>
              ))}
            </ul>
            }
            
          </div>
        </div>
      );
    });



    // accordion withg image start
       if (type === "image_with_accordion") {
      return (
         <section
      className={`common_section ${bg || ""} ${reverse?style.reverse:""}  ${style.faq_section} ${type === "image_with_accordion"?style.image_with_accordion:""}`}
      style={{ padding }}
    >
      <div
        className={`container section_container ${
          positionStyle === "single" ? style.single : ""
        }  ${style.container}`}
        style={{ padding }}
      >

<div className={style.image}>
  <Image src={`/assets/images/${image || "pu-sos.png"}`} width={750} height={574} alt={title || ''}/>
  {/* Temporary department image dimension label */}
  <DepartmentImageDimensions sizes={[{ width: 750, height: 574 }]} />
</div>

<div className={style.content}>

    <div className={`top_heading ${style.top_heading} left`}>
          <div className={style.title} data-aos="fade-up">
            {title && <h2 className="common_heading">{title}</h2>}
          </div>

          {text && <p data-aos="fade-up" dangerouslySetInnerHTML={{__html:text}}/>}

           <div className={style.faq}>
         

          {positionStyle !== "single" && (
             <div className={style.cards} data-aos={reverse?"fade-right":"fade-left"}>
              {renderFaq(AccordionData,0)}
            </div>
          )}
        </div>

        
        </div>

       
        
</div>

      

      </div>
    </section>
      );
    }

// accordion withg image end










































  return (
    <section
      className={`common_section ${bg || ""} ${style.faq_section}`} 
      style={{ padding }}
    >
      <div
        className={`container section_container ${
          positionStyle === "single" ? style.single : ""
        } column ${style.container}`}
        style={{ padding }}
      >
        <div className={`top_heading ${style.top_heading} center`}>
          <div className={style.title} data-aos="fade-up">
            {title && <h2 className="common_heading">{title}</h2>}
          </div>

          {text && <p data-aos="fade-up" dangerouslySetInnerHTML={{__html:text}}/>}
        </div>

        <div className={style.faq}>
          <div className={style.cards} data-aos={`${positionStyle === "single" ?"fade-left":"fade-right"}`}>
            {positionStyle === "single"
              ? renderFaq(AccordionData)
              : renderFaq(firstFaq)}
          </div>

          {positionStyle !== "single" && (
            <div className={style.cards} data-aos="fade-left">
              {renderFaq(secondFaq, splitIndex)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
