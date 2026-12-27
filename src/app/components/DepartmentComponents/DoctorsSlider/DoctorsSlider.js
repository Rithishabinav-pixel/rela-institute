"use client";

import React, { useEffect, useRef, useState } from "react";
import style from "./DoctorsSlider.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import Button from "../../UI/Button";
import DoctorCard from "../../UI/DoctorCard";

export default function DoctorsSlider({ title, text, doctorsData = [], bg, link = "/doctors" }) {
  const swiperRef = useRef(null);
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);
  const [paginationEl, setPaginationEl] = useState(null);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper) return;

    if (prevEl && nextEl) {
      swiper.params.navigation.prevEl = prevEl;
      swiper.params.navigation.nextEl = nextEl;
      swiper.navigation.destroy();
      swiper.navigation.init();
      swiper.navigation.update();
    }

    if (paginationEl) {
      swiper.params.pagination.el = paginationEl;
      swiper.pagination.destroy();
      swiper.pagination.init();
      swiper.pagination.render();
      swiper.pagination.update();
    }
  }, [prevEl, nextEl, paginationEl]);

  if (doctorsData.length === 0) {
    return null;
  }

  const canLoop = doctorsData.length > 5;

  return (
    <section className={`common_section ${bg} ${style.doctorSection}`}>
      <div className={`section_container column ${style.section_container}`}>
        <div className={`container ${style.container}`}>
          <div className={`top_heading split ${style.top_heading}`}>
            <div className="left" data-aos="fade-right">
              <h2 className="common_heading">
                {title ? title : "Advanced Medical Care In Trusted Hands"}
              </h2>
              {text && <p>{text}</p>}
            </div>

            <Button
              link={link}
              classname="orange_btn"
              text="See All Doctors"
              data-aos="fade-left"
            />
          </div>
        </div>

        <div className="padding_left_only" data-aos="fade-up">
          <div className="sliderContainer">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={30}
              speed={800}
              slidesPerView={4.5}
              navigation={{
                prevEl,
                nextEl,
              }}
              pagination={{
                type: "fraction",
                el: paginationEl,
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              loop={canLoop}
              breakpoints={{
                0: {
                  slidesPerView: 1.2,
                  spaceBetween: 20,
                },
                500: {
                  slidesPerView: 1.8,
                },
                800: {
                  slidesPerView: 2.5,
                },
                1100: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
                1366: {
                  slidesPerView: 3.5,
                },
                1600: {
                  slidesPerView: 4,
                },
                1800: {
                  slidesPerView: 4.5,
                },
              }}
            >
              {doctorsData.map((slide, i) => (
                <SwiperSlide key={i}>
                  <div className={style.slide}>
                    <DoctorCard doctor={slide} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {canLoop && (
              <div className="slider_nav_container center orange">
                <button
                  ref={setPrevEl}
                  className="slider_nav"
                  aria-label="Previous slide"
                  type="button"
                >
                  <Image
                    src="/assets/images/slider-prev-arrow.svg"
                    width={32}
                    height={32}
                    alt=""
                  />
                </button>

                <div
                  ref={setPaginationEl}
                  className="fraction_pagination doct_fraction_pagination"
                />

                <button
                  ref={setNextEl}
                  className="slider_nav"
                  aria-label="Next slide"
                  type="button"
                >
                  <Image
                    src="/assets/images/slider-next-arrow.svg"
                    width={32}
                    height={32}
                    alt=""
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}