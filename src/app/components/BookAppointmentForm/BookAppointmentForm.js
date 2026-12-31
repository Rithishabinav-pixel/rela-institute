"use client";

import React, { useState } from "react";
import style from "../UI/form.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { validateMobileNumber } from "@/lib/phone-validation";
import { getSubmissionPageContext } from "@/lib/referrer-tracking";
import TurnstileCaptcha from "@/app/components/TurnstileCaptcha/TurnstileCaptcha";
import useTurnstile from "@/hooks/useTurnstile";
import { CAPTCHA_ACTIONS } from "@/lib/form-protection-fields";

const FORM_NAME = "book-an-appointment";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function BookAppointmentForm({ bgStyle }) {
  const captcha = useTurnstile(CAPTCHA_ACTIONS.bookAppointment);
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const data = new FormData(event.currentTarget);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const location = (data.get("location") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    const nextErrors = {};
    if (!name) nextErrors.name = "Name is required";
    if (!email) nextErrors.email = "Email is required";
    else if (!EMAIL_REGEX.test(email)) nextErrors.email = "Enter a valid email address";
    const phoneResult = validateMobileNumber(phone);
    if (!phoneResult.valid) nextErrors.phone = phoneResult.error;
    if (!location) nextErrors.location = "Location is required";
    if (!message) nextErrors.message = "Message is required";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const captchaToken = captcha.requireToken(event.currentTarget);
    if (!captchaToken) return;

    setSubmitting(true);
    setStatus(null);

    try {
      const { pageUrl, referrerUrl } = getSubmissionPageContext();
      const formData = new FormData();
      formData.append("formName", FORM_NAME);
      formData.append("name", name);
      formData.append("phone", phone || "");
      formData.append("email", email);
      formData.append("message", message);
      formData.append("location", location);
      formData.append("pageUrl", pageUrl);
      formData.append("referrerUrl", referrerUrl || "");
      captcha.appendProtectionFields(formData, captchaToken);
      const res = await fetch("/api/enquiry", { method: "POST", body: formData });
      const result = await res.json();

      if (!res.ok) {
        captcha.resetCaptcha();
        setStatus({ type: "error", text: result.error || "Could not submit your appointment request. Please try again." });
        return;
      }

      router.push("/book-an-appointment/thank-you");
      return;
    } catch {
      captcha.resetCaptcha();
      setStatus({ type: "error", text: "Could not submit your appointment request. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`${style.formContainer} ${style[bgStyle]}`}>
      <form onSubmit={handleSubmit} {...captcha.formProps} noValidate>
        <h2>Book an Appointment</h2>

        {status && (
          <div className={status.type === "success" ? style.formSuccessMessage : style.formErrorMessage}>
            {status.text}
          </div>
        )}

        <div className={style.inputCont}>
          <input type="text" name="name" placeholder="Full Name" />
        </div>
        {errors.name && <p className={style.fieldError}>{errors.name}</p>}

        <div className={style.inputCont}>
          <input type="email" name="email" placeholder="Email Address" />
        </div>
        {errors.email && <p className={style.fieldError}>{errors.email}</p>}

        <div className={style.inputCont}>
          <input
            type="tel"
            inputMode="numeric"
            minLength={10}
            maxLength={10}
            pattern="[0-9]{10}"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="Phone Number"
          />
        </div>
        {errors.phone && <p className={style.fieldError}>{errors.phone}</p>}

        <div className={style.inputCont}>
          <input type="text" name="location" placeholder="Location" />
        </div>
        {errors.location && <p className={style.fieldError}>{errors.location}</p>}

        <div className={style.inputCont}>
          <textarea name="message" placeholder="Message" />
        </div>
        {errors.message && <p className={style.fieldError}>{errors.message}</p>}

        <TurnstileCaptcha {...captcha.captchaProps} />
        <button className="common_btn orange_btn" type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
          <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt="" />
        </button>
      </form>
    </div>
  );
}
