"use client";

import React, { useRef } from "react";
import style from "./DoctorsSlider.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import Button from "../../UI/Button";
import DoctorCard from "../../UI/DoctorCard";

export default function DoctorsSlider({ title, text, doctorsData, bg }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const paginationRef = useRef(null);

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
              link="/doctors"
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
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              pagination={{
                type: "fraction",
                el: paginationRef.current,
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
                swiper.params.pagination.el = paginationRef.current;
              }}
              onSwiper={(swiper) => {
                if (prevRef.current && nextRef.current) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.destroy();
                  swiper.navigation.init();
                  swiper.navigation.update();
                }

                if (paginationRef.current) {
                  swiper.params.pagination.el = paginationRef.current;
                  swiper.pagination.destroy();
                  swiper.pagination.init();
                  swiper.pagination.render();
                  swiper.pagination.update();
                }
              }}
              loop={true}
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

            {doctorsData.length > 5 && (
              <div className="slider_nav_container center orange">
                <button
                  ref={prevRef}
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
                  ref={paginationRef}
                  className="fraction_pagination doct_fraction_pagination"
                />

                <button
                  ref={nextRef}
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