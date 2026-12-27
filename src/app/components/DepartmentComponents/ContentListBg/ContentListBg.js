
"use client";

import React, { useEffect, useState } from "react";
import style from "./ContentListBg.module.css";
import Image from "next/image";
import Button from "../../UI/Button";
import commonStyle from "@/app/department/detail.module.css";
import DepartmentImageDimensions from "../DepartmentImageDimensions/DepartmentImageDimensions";

export default function ContentListBg({ data,listWrap }) {
  const {
    title,
    bgImage,
    image,
    text,
    listData,
    imageWidth
  } = data;

  const [laptop, setLaptop] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setLaptop(window.innerWidth < 1400);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    return () => {
      window.removeEventListener("resize", checkDevice);
    };
  }, []);

  return (
    <section
      className={`common_section ${style.returnSection}`}
      style={{
        backgroundImage: `url(/assets/images/${bgImage})`,
      }}
    >
      {/* Temporary department image dimension label - background size derived
          from the locked CSS aspect-ratio (1920:711); family image overlay
          (shown only >=1400px) stacked below it */}
      <DepartmentImageDimensions
        sizes={[
          { width: 1920, height: 711 },
          { width: 719, height: 423 },
        ]}
      />
      <div className={`container section_container ${style.container}`}>
        <div className={style.content}>
          <div className="top_heading left" data-aos="fade-right">
            <h2
              className="common_heading white_text"
              dangerouslySetInnerHTML={{ __html: title }}
            />

            <div className={commonStyle.text}>
              {text.map((item, i) => (
                <p className="white_text" key={i}>
                  {item}
                </p>
              ))}

              <div className={commonStyle.buttons}>
                <Button
                  classname="orange_btn"
                  text="Book an Appointment"
                  link="https://appointments.relainstitute.com/"
                />

                <Button
                  classname="white_btn orange_stroke"
                  text="Request a Second Opinion"
                  link="/second-opinion"
                />
              </div>
            </div>
          </div>
        </div>

        <div className={`${style.lists} ${style[listWrap]}`} data-aos="fade-left">
          <h3>{listData.title}</h3>

          <ul className="common_list">
            {listData.list.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          {listData.text && <p>{listData.text}</p>}
        </div>
      </div>

    {!laptop && image && (
  <Image
    style={{ width: `${imageWidth}%` }}
    className={style.familyImg}
    src={`/assets/images/${image}`}
    width={719}
    height={423}
    alt={(title || '').replace(/<[^>]*>/g, '')}
  />
)}
    </section>
  );
}
