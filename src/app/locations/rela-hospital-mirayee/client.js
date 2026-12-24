
'use client'

import React from 'react'
import style from '../detail.module.css'
import Image from 'next/image'
import Button from '@/app/components/UI/Button'
import Link from 'next/link'
import TestimonialSection from '@/app/components/TestimonialSection/TestimonialSection'
import AllLocationsSlider from '@/app/components/AllLocationsSlider/AllLocationsSlider'

const stats = [
    {
        count: "76",
        text: "Bed State-of-the-Art Hospital"
    },
    {
        count: "6",
        text: "Organ Types"
    },
    {
        count: "24/7",
        text: "Emergency"
    }
];

const coeData = [
    {
        icon: "/assets/department-icons/liver-disease-transplantation.svg",
        title: "Liver Transplant"
    },
    {
        icon: "/assets/department-icons/heart-and-lung-transplantation.svg",
        title: "Lung Transplant"
    },
    {
        icon: "/assets/department-icons/heart-and-lung-transplantation.svg",
        title: "Heart Transplant"
    },
    {
        icon: "/assets/department-icons/renal-transplantation.svg",
        title: "Kidney Transplant"
    },
    {
        icon: "/assets/department-icons/pancreatic-transplantation.svg",
        title: "Pancreas Transplant"
    },
    {
        icon: "/assets/department-icons/paediatric-haematology-oncology-bone-marrow-transplantation.svg",
        title: "Bone Marrow Transplant"
    }
];

const whyChooseData = [
    {
        icon: "/assets/images/pharma.svg",
        title: "Robotic-First Surgery",
        text: "Da Vinci Xi platform for the most precise, least invasive procedures."
    },
    {
        icon: "/assets/images/ct.svg",
        title: "World-Class Surgeons",
        text: "Led by globally recognised transplant experts and a multidisciplinary team."
    },
    {
        icon: "/assets/images/xray.svg",
        title: "Dedicated Transplant ICU",
        text: "Specialist-led critical care with 24/7 ECMO and HEPA-filtered isolation."
    },
    {
        icon: "/assets/images/echo.svg",
        title: "India’s Multi-Organ Centre",
        text: "All major organ transplants delivered under one roof in Pune."
    },
    {
        icon: "/assets/images/tmt.svg",
        title: "End-to-End Support",
        text: "Travel desk, financial counselling and lifelong follow-up care."
    },
    {
        icon: "/assets/images/ecg.svg",
        title: "International Patients",
        text: "Seamless coordination for patients travelling from across the world."
    },
    {
        icon: "/assets/images/cathlab.svg",
        title: "Global Clinical Excellence",
        text: "International Standards of Safety & Clinical Excellence."
    },
    {
        icon: "/assets/images/uss.svg",
        title: "Autonomous Patient Care",
        text: "Our robotic nurses provide telemedicine, medication delivery, and round-the-clock support."
    }
];

const locationData = {
    address: `No. 2, Sopanbaug,<br>Balewadi, Pune – 411045`,
    contact: [],
    mail: []
};

export default function Client({ allTestimonials, featuredTestimonials }) {
    return (
        <>

            {/* Hero Section */}
            <section
                className={`${style.bannerSection}`}
                style={{ backgroundImage: `url(/assets/images/mirayee-bg.png)` }}
            >
                <div className={`${style.container} container`}>
                    <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                        <p className={`${style.locationName} white_text`}>
                            Mirayee Centre for Transplant Excellence by Rela Hospital, Pune
                        </p>

                        <h1 className="white_text common_heading">
                            Multi-Organ Transplant
                            <br className="desktop_break" />
                            <span> Centre for Transplant Excellence</span>
                        </h1>
                    </div>
                </div>
            </section>

            {/* About Location */}
            <section className={`common_section ${style.about_section}`}>
                <div className={`container section_container ${style.container}`}>

                    <div className={style.content} data-aos="fade-right">
                        <div className="top_heading left">

                            <h2 className="common_heading">
                                Mirayee Centre for Transplant Excellence
                            </h2>

                            <div className={style.text}>
                                <p>
                                    Located in Balewadi, Pune, Mirayee Centre for Transplant Excellence by Rela Hospital is a state-of-the-art Multi-Organ Transplant Hospital dedicated to delivering world-class transplant care through advanced technology, clinical excellence, and compassionate patient care.
                                </p>

                                <p>
                                    Managed in collaboration with Rela Hospital and guided by the clinical leadership of Prof. Mohamed Rela, Mirayee offers internationally recognized expertise in Liver, Kidney, Heart, Lung, Pancreas, and Bone Marrow Transplantation (BMT).
                                </p>

                                <p>
                                    Our 76-bed hospital features dedicated transplant ICUs, robotic-assisted surgery, AI-enabled healthcare, modern operating theatres, and advanced diagnostic technology to deliver comprehensive transplant care under one roof.
                                </p>
                            </div>

                            <div className={style.stats}>
                                {stats.map((item, i) => (
                                    <div className={style.card} key={i}>
                                        <h2 className={`${style.count} orange_text`}>
                                            {item.count}
                                        </h2>
                                        <p>{item.text}</p>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>

                    <div className={style.image} data-aos="fade-left">
                        <Image
                            src="/assets/images/adyar-feature-img.png"
                            width={750}
                            height={574}
                            alt=""
                        />
                    </div>

                </div>
            </section>

            {/* Multi-Organ Transplant */}
            <section className={`common_section gray_bg ${style.excellenceSection}`}>
                <div className={`container ${style.container}`}>

                    <div className={`section_container ${style.section_container}`}>

                        <div className={style.left} data-aos="fade-right">
                            <div className={`top_heading ${style.top_heading}`}>

                                <h2 className="common_heading">
                                    Multi-Organ Transplant
                                </h2>

                                <p>
                                    India’s first hospital offering all major organ transplants
                                </p>

                                <Button
                                    link="https://appointments.relainstitute.com:8080/"
                                    classname="orange_btn"
                                    text="Book an Appointment"
                                />

                            </div>
                        </div>

                        <div className={style.right} data-aos="fade-left">

                            {coeData.map((item, i) => (
                                <div key={i} className={style.card}>

                                    <div className={style.icon}>
                                        <Image
                                            src={item.icon}
                                            className={style.icon}
                                            width={40}
                                            height={40}
                                            alt=""
                                        />
                                    </div>

                                    <h3 className={style.title}>
                                        {item.title}
                                    </h3>

                                </div>
                            ))}

                        </div>

                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className={`common_section ${style.why_section}`}>
                <div className={`container section_container column ${style.container}`}>

                    <div className="top_heading center" data-aos="fade-up">
                        <h2 className="common_heading">
                            Why Choose Us For Your Healthcare Needs?
                        </h2>
                    </div>

                    <div className={style.cards} data-aos="fade-up">

                        {whyChooseData.map((item, i) => (
                            <div className={style.card} key={i}>

                                <Image
                                    src={item.icon}
                                    width={80}
                                    height={80}
                                    alt=""
                                />

                                <h3>{item.title}</h3>

                                <p>{item.text}</p>

                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* Testimonials */}
            <TestimonialSection
                bg="gray"
                allTestimonials={allTestimonials}
                featuredTestimonials={featuredTestimonials}
            />

            {/* Location and Map */}
            <section className={`common_section ${style.map_section}`}>

                <div className={`container ${style.container}`} data-aos="fade-up">

                    <div className={style.content}>

                        <div className="top_heading left">

                            <h2 className="common_heading">
                                Your Route to Mirayee Centre for Transplant Excellence, Pune
                            </h2>

                            <p>
                                Located in Balewadi, Pune.
                            </p>

                            <strong>
                                Mirayee Centre for Transplant Excellence by Rela Hospital
                            </strong>

                            <ul>

                                <li>
                                    <div className={style.icon}>
                                        <Image
                                            src="/assets/images/location.svg"
                                            width={32}
                                            height={32}
                                            alt=""
                                        />
                                    </div>

                                    <div className={style.detail}>
                                        <p dangerouslySetInnerHTML={{ __html: locationData.address }} />
                                    </div>
                                </li>

                                {locationData.contact.length > 0 && (
                                    <li>
                                        <div className={style.icon}>
                                            <Image
                                                src="/assets/images/call.svg"
                                                width={32}
                                                height={32}
                                                alt=""
                                            />
                                        </div>

                                        <div className={style.detail}>
                                            {locationData.contact.map((mobile, i) => (
                                                <a
                                                    key={i}
                                                    href={`tel:${mobile.replaceAll(" ", "")}`}
                                                >
                                                    {mobile}
                                                </a>
                                            ))}
                                        </div>
                                    </li>
                                )}

                                {locationData.mail.length > 0 && (
                                    <li>
                                        <div className={style.icon}>
                                            <Image
                                                src="/assets/images/location.svg"
                                                width={32}
                                                height={32}
                                                alt=""
                                            />
                                        </div>

                                        <div className={style.detail}>
                                            {locationData.mail.map((mail, i) => (
                                                <a key={i} href={`mailto:${mail}`}>
                                                    {mail}
                                                </a>
                                            ))}
                                        </div>
                                    </li>
                                )}

                            </ul>

                        </div>

                    </div>

                </div>

                <iframe
                    className={style.mapFrame}
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.7128047115125!2d80.25127157572337!3d12.990211914468503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52678d459e150f%3A0xd3ec98736b92a73c!2sMIRA%20HEALTHCARE%20-%20Piles%20Fistula%20Hernia%20Constipation%20Pilonidal%20Sinus!5e0!3m2!1sen!2sin!4v1797333846447!5m2!1sen!2sin"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>

            </section>

            {/* All Locations */}
            <AllLocationsSlider title="Find a Rela Clinic Near You" />

        </>
    )
}
