"use client"

import React from 'react'
import style from './book-appointment.module.css'
import BookAppointmentForm from '../components/BookAppointmentForm/BookAppointmentForm'

export default function BookAppointmentClient() {
  return (
    <section className={`common_section gray_bg ${style.form_section}`}>
      <div className={`container section_container ${style.container}`}>
        <div className={style.content}>
          <div className="top_heading">
            <h1 className="common_heading">Compassionate care is just a <span> click away</span></h1>
            <p>Fill in your details below, and our team will reach out shortly to confirm your appointment with the right specialist for your needs.</p>
          </div>
        </div>
        <div className={style.formArea}>
          <BookAppointmentForm bgStyle="white_form" />
        </div>
      </div>
    </section>
  )
}
