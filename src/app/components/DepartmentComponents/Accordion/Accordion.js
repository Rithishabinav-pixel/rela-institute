
"use client";

import React, { useEffect, useState } from "react";
import style from "./Accordion.module.css";
import Image from "next/image";

export default function Accordion({
  bg,
  positionStyle,
  title,
  text,
  AccordionData = [],
  cardBg,
  padding,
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
          className={`${style.card} ${style[cardBg] || ""} ${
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
            <button type="button" aria-expanded={activeFaq === actualIndex}>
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
    });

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
