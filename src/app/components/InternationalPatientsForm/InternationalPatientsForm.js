
"use client";

import React, { useState } from "react";
import style from "../UI/form.module.css";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import Image from "next/image";

export default function InternationalPatientsForm({bgStyle}) {
  const [phone, setPhone] = useState("");
  const [fileName, setFileName] = useState("");
  const [errors, setErrors] = useState({});

    const [resume, setResume] = useState(null);

     const handleResumeChange = (event) => {
    setResume(event.target.files?.[0] ?? null);
  };

  return (
    <div className={`${style.formContainer} ${style[bgStyle]}`} >
      <form>
        <h2>Make an Enquire</h2>

        <div className={style.inputCont}>
          <input type="text" name="name" placeholder="Full Name" />
        </div>

        <div className={style.inputCont}>
          <input type="number" name="age" placeholder="Age" />
        </div>

        <div className={`${style.inputCont} ${style.phoneCont}`}>
          <PhoneInput
            international
            defaultCountry="IN"
            value={phone}
            onChange={setPhone}
            placeholder="Mobile No."
          />
        </div>

        <div className={style.inputCont}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
          />
        </div>

         <div className={style.inputCont}>
          <input
            type="text"
            name="location"
            placeholder="Preferred Location"
          />
        </div>


       


        <div className={`${style.inputCont} ${style.textareaCont}`}>
          <textarea
            name="additionalInformation"
            placeholder="Additional information"
          />
        </div>

        <button className="common_btn orange_btn" type="submit">
          Submit
          <Image
            src="/assets/images/btn-arrow.svg"
            width={24}
            height={24}
            alt=""
          />
        </button>
      </form>
    </div>
  );
}
