
"use client";

import React, { useEffect, useState } from "react";
import style from "../UI/form.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { validateMobileNumber } from "@/lib/phone-validation";
import { getSubmissionPageContext } from "@/lib/referrer-tracking";
import TurnstileCaptcha from "@/app/components/TurnstileCaptcha/TurnstileCaptcha";
import useTurnstile from "@/hooks/useTurnstile";
import { CAPTCHA_ACTIONS } from "@/lib/form-protection-fields";

const FORM_NAME = "international-patients";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_REPORT_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

export default function InternationalPatientsForm({bgStyle}) {
  const captcha = useTurnstile(CAPTCHA_ACTIONS.internationalPatients);
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [phone, setPhone] = useState("");
  const [countries, setCountries] = useState([]);
  const [country, setCountry] = useState("");
  const [visaAssistance, setVisaAssistance] = useState(false);
  const [accommodationAssistance, setAccommodationAssistance] = useState(false);
  const [errors, setErrors] = useState({});

  const [report, setReport] = useState(null);

  const handleReportChange = (event) => {
    setReport(event.target.files?.[0] ?? null);
  };

  // Reuses the same /api/geo/countries endpoint as CountryStateFields
  // (src/app/components/UI/CountryStateFields.js), without the paired State
  // field that component always renders — this form only needs Country.
  useEffect(() => {
    let cancelled = false;

    fetch("/api/geo/countries")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setCountries(data.countries || []);
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const data = new FormData(event.currentTarget);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const speciality = (data.get("speciality") || "").toString().trim();
    const message = (data.get("additionalInformation") || "").toString().trim();

    const nextErrors = {};
    if (!name) nextErrors.name = "Name is required";
    if (!email) nextErrors.email = "Email is required";
    else if (!EMAIL_REGEX.test(email)) nextErrors.email = "Enter a valid email address";
    const phoneResult = validateMobileNumber(phone);
    if (!phoneResult.valid) nextErrors.phone = phoneResult.error;

    if (report) {
      if (!ALLOWED_REPORT_TYPES.includes(report.type)) nextErrors.report = "Allowed file types: .pdf, .doc, .docx";
      else if (report.size > 5 * 1024 * 1024) nextErrors.report = "File must be 5MB or smaller";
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
      formData.append("country", country || "");
      formData.append("speciality", speciality);
      formData.append("visaAssistance", String(visaAssistance));
      formData.append("accommodationAssistance", String(accommodationAssistance));
      if (report) formData.append("attachment", report);

      captcha.appendProtectionFields(formData, captchaToken);
      const res = await fetch("/api/enquiry", { method: "POST", body: formData });
      const result = await res.json();

      if (!res.ok) {
        captcha.resetCaptcha();
        setStatus({ type: "error", text: result.error || "Could not submit your enquiry. Please try again." });
        return;
      }

      router.push("/international-patients/thank-you");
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
          <input type="text" name="name" placeholder="Patient Name" />
        </div>
        {errors.name && <p className={style.fieldError}>{errors.name}</p>}

        <div className={style.inputCont}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
          />
        </div>
        {errors.email && <p className={style.fieldError}>{errors.email}</p>}

        <div className={style.inputCont}>
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">Country</option>
            {countries.map((c) => (
              <option key={c.isoCode} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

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
            type="text"
            name="speciality"
            placeholder="Department / Speciality"
          />
        </div>

        <div className={`${style.inputCont} ${style.textareaCont}`}>
          <textarea
            name="additionalInformation"
            placeholder="Briefly describe your medical condition"
          />
        </div>

        <div className={`${style.inputCont} ${style.half_cont}`}>
          <label htmlFor="report"> <Image src="/assets/images/upload.svg" width={24} height={24} alt="" /> {report ? report.name : "Upload medical reports"}</label>
          <input type="file" id="report" name="report" accept=".pdf,.doc,.docx" hidden onChange={handleReportChange} />
        </div>

        <p className={`${style.note} note`}>(Allowed type: .pdf, .doc, .docx)</p>
        {errors.report && <p className={style.fieldError}>{errors.report}</p>}

        <div className={style.agreeCont}>
          <label>
            <input type="checkbox" checked={visaAssistance} onChange={(e) => setVisaAssistance(e.target.checked)} />
            <span>Do you require visa assistance?</span>
          </label>
        </div>

        <div className={style.agreeCont}>
          <label>
            <input type="checkbox" checked={accommodationAssistance} onChange={(e) => setAccommodationAssistance(e.target.checked)} />
            <span>Do you require accommodation assistance?</span>
          </label>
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
