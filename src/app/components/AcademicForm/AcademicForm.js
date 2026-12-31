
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

const FORM_NAME = "academics";
const DETAIL_FIELDS = ["age", "programme"];
const PROGRAMME_OPTIONS = [
  "BIHER Fellowship Programmes",
  "National Board of Examinations in Medical Sciences (NBEMS)",
  "Liver Transplant Society of India (LTSI)",
  "Intensive Care Fellowship Programme – ISCCM",
  "Society for Emergency Medicine India (SEMI)",
  "M.Sc. Physician Associate in Clinical Neuroscience",
  "Fellowship in Endovascular and Non-Vascular Interventional Radiology",
  "Fellowship in Neonatology",
  "Fellowship in Infection Prevention & Control",
  "Fellowship in Infectious Diseases",
  "Fellowship in Transfusion Medicine",
];

export default function AcademicForm({bgStyle}) {
  const captcha = useTurnstile(CAPTCHA_ACTIONS.academics);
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
    const age = (data.get("age") || "").toString().trim();
    const message = (data.get("additionalInformation") || "").toString().trim();

    const nextErrors = {};
    if (!name) nextErrors.name = "Name is required";
    if (age && !(/^\d{1,3}$/.test(age) && Number(age) >= 1 && Number(age) <= 120)) nextErrors.age = "Enter a valid age";
    const phoneResult = validateMobileNumber(phone);
    if (!phoneResult.valid) nextErrors.phone = phoneResult.error;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const captchaToken = captcha.requireToken(event.currentTarget);
    if (!captchaToken) return;

    setSubmitting(true);
    setStatus(null);

    try {
      const { pageUrl, referrerUrl } = getSubmissionPageContext();
      const details = {};
      for (const key of DETAIL_FIELDS) details[key] = (data.get(key) || "").toString().trim();
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...captcha.protectionFields(captchaToken), formName: FORM_NAME, name, phone, email, message, details, pageUrl, referrerUrl }),
      });
      const result = await res.json();

      if (!res.ok) {
        captcha.resetCaptcha();
        setStatus({ type: "error", text: result.error || "Could not submit your enquiry. Please try again." });
        return;
      }

      router.push("/academics/thank-you");
      return;
    } catch {
      captcha.resetCaptcha();
      setStatus({ type: "error", text: "Could not submit your enquiry. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`${style.formContainer} ${style[bgStyle]}`} >
      <form onSubmit={handleSubmit} {...captcha.formProps} noValidate>
        <h2>Make an Enquire</h2>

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
          <input type="number" name="age" placeholder="Age" />
        </div>
        {errors.age && <p className={style.fieldError}>{errors.age}</p>}

        <div className={`${style.inputCont} ${style.phoneCont}`}>
          <input
            type="tel"
            inputMode="numeric"
            minLength={10}
            maxLength={10}
            pattern="[0-9]{10}"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="Mobile No."
          />
        </div>
        {errors.phone && <p className={style.fieldError}>{errors.phone}</p>}

        <div className={style.inputCont}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
          />
        </div>
        {errors.email && <p className={style.fieldError}>{errors.email}</p>}

         <div className={style.inputCont}>
          <select name="programme" defaultValue="">
            <option value="">Select programme</option>
            {PROGRAMME_OPTIONS.map((programme) => (
              <option key={programme} value={programme}>
                {programme}
              </option>
            ))}
          </select>
        </div>


       


        <div className={`${style.inputCont} ${style.textareaCont}`}>
          <textarea
            name="additionalInformation"
            placeholder="Additional information"
          />
        </div>

        <TurnstileCaptcha {...captcha.captchaProps} />
        <button className="common_btn orange_btn" type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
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
