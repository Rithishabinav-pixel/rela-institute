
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

const FORM_NAME = "second-opinion";
const DETAIL_FIELDS = ["age", "location", "condition", "treatment", "speciality"];

export default function SecondOpinionForm({bgStyle}) {
  const captcha = useTurnstile(CAPTCHA_ACTIONS.secondOpinion);
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [phone, setPhone] = useState("");
  const [fileName, setFileName] = useState("");
  const [errors, setErrors] = useState({});

    const [resume, setResume] = useState(null);

     const handleResumeChange = (event) => {
    setResume(event.target.files?.[0] ?? null);
  };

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

    if (resume) {
      const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
      if (!allowed.includes(resume.type)) nextErrors.resume = "Allowed file types: .pdf, .doc, .docx";
      else if (resume.size > 5 * 1024 * 1024) nextErrors.resume = "File must be 5MB or smaller";
    }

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
      formData.append("pageUrl", pageUrl);
      formData.append("referrerUrl", referrerUrl || "");
      for (const key of DETAIL_FIELDS) formData.append(key, (data.get(key) || "").toString().trim());
      if (resume) formData.append("attachment", resume);
      captcha.appendProtectionFields(formData, captchaToken);
      const res = await fetch("/api/enquiry", { method: "POST", body: formData });
      const result = await res.json();

      if (!res.ok) {
        captcha.resetCaptcha();
        setStatus({ type: "error", text: result.error || "Could not submit your enquiry. Please try again." });
        return;
      }

      router.push("/second-opinion/thank-you");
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

        <div className={`${style.inputCont} ${style.selectCont}`}>
          <select name="location" defaultValue="">
            <option value="" disabled>Preferred Location</option>
            <option value="Chennai">Chennai</option>
            <option value="Other">Other</option>
          </select>
        </div>

       
          <div className={`${style.inputCont} ${style.selectCont} ${style.half_cont}`}>
            <select name="condition" defaultValue="">
              <option value="" disabled>Condition or Diagnosis</option>
              <option value="Diagnosed">Diagnosed</option>
              <option value="Not Diagnosed">Not Diagnosed</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className={`${style.inputCont} ${style.selectCont} ${style.half_cont}`}>
            <select name="treatment" defaultValue="">
              <option value="" disabled>Current treatment</option>
              <option value="Medication">Medication</option>
              <option value="Surgery">Surgery</option>
              <option value="Other">Other</option>
            </select>
          </div>
     

      
          <div className={`${style.inputCont} ${style.selectCont} ${style.half_cont}`}>
            <select name="speciality" defaultValue="">
              <option value="" disabled>Preferred speciality</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Oncology">Oncology</option>
              <option value="Other">Other</option>
            </select>
          </div>

         <div className={`${style.inputCont} ${style.half_cont}`}>
          <label htmlFor="resume"> <Image src="/assets/images/upload.svg" width={24} height={24} alt="" /> {resume ? resume.name : "Upload medical reports"}</label>
          <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" hidden onChange={handleResumeChange} />
        </div>
        
        <p className={`${style.note} note`}>(Allowed type: .pdf, .doc, .docx)</p>
        {errors.resume && <p className={style.fieldError}>{errors.resume}</p>}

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
