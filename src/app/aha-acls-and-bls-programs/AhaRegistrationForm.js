"use client";

import React, { useEffect, useState } from "react";
import formStyle from "@/app/components/UI/form.module.css";
import style from "./AhaRegistrationForm.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { validateMobileNumber } from "@/lib/phone-validation";
import { getSubmissionPageContext } from "@/lib/referrer-tracking";
import TurnstileCaptcha from "@/app/components/TurnstileCaptcha/TurnstileCaptcha";
import useTurnstile from "@/hooks/useTurnstile";
import { CAPTCHA_ACTIONS } from "@/lib/form-protection-fields";

const FORM_NAME = "aha-acls-and-bls-programs";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SCREENSHOT_TYPES = ["image/png", "image/jpeg"];
const MAX_SCREENSHOT_SIZE = 5 * 1024 * 1024;

const GENDER_OPTIONS = ["Male", "Female"];
const COURSE_OPTIONS = ["BLS", "ACLS", "Both"];


const PROFESSION_OPTIONS = ["Doctor", "Nurse", "Paramedic / EMT", "Medical Student", "Nursing Student", "Other"];

export default function AhaRegistrationForm() {
  const captcha = useTurnstile(CAPTCHA_ACTIONS.ahaRegistration);
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [phone, setPhone] = useState("");
  const [countries, setCountries] = useState([]);
  const [screenshot, setScreenshot] = useState(null);
  const [errors, setErrors] = useState({});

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

  const handleScreenshotChange = (event) => {
    setScreenshot(event.target.files?.[0] ?? null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const data = new FormData(event.currentTarget);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const gender = (data.get("gender") || "").toString().trim();
    const nationality = (data.get("nationality") || "").toString().trim();
    const dateOfBirth = (data.get("dateOfBirth") || "").toString().trim();
    const educationalQualification = (data.get("educationalQualification") || "").toString().trim();
    const profession = (data.get("profession") || "").toString().trim();
    const courseApplied = (data.get("courseApplied") || "").toString().trim();
    const addressLine1 = (data.get("addressLine1") || "").toString().trim();
    const addressLine2 = (data.get("addressLine2") || "").toString().trim();
    const city = (data.get("city") || "").toString().trim();
    const state = (data.get("state") || "").toString().trim();
    const zipCode = (data.get("zipCode") || "").toString().trim();
    const country = (data.get("country") || "").toString().trim();

    const nextErrors = {};
    if (!name) nextErrors.name = "Name is required";
    if (!gender) nextErrors.gender = "Gender is required";
    if (!email) nextErrors.email = "Email is required";
    else if (!EMAIL_REGEX.test(email)) nextErrors.email = "Enter a valid email address";

    const phoneResult = validateMobileNumber(phone);
    if (!phoneResult.valid) nextErrors.phone = phoneResult.error;

    if (!nationality) nextErrors.nationality = "Nationality is required";

    if (!dateOfBirth) nextErrors.dateOfBirth = "Date of birth is required";
    else {
      const dob = new Date(`${dateOfBirth}T00:00:00`);
      if (Number.isNaN(dob.getTime())) nextErrors.dateOfBirth = "Enter a valid date of birth";
      else if (dob.getTime() > Date.now()) nextErrors.dateOfBirth = "Date of birth cannot be in the future";
    }

    if (!educationalQualification) nextErrors.educationalQualification = "Educational Qualification is required";
    if (!profession) nextErrors.profession = "Profession is required";
    if (!courseApplied) nextErrors.courseApplied = "Please select a course";
    if (!addressLine1) nextErrors.addressLine1 = "Address Line 1 is required";
    if (!addressLine2) nextErrors.addressLine2 = "Address Line 2 is required";
    if (!city) nextErrors.city = "City is required";
    if (!state) nextErrors.state = "State is required";
    if (!zipCode) nextErrors.zipCode = "Zip Code is required";
    if (!country) nextErrors.country = "Country is required";

    if (!screenshot) nextErrors.screenshot = "UPI Payment Screenshot is required";
    else if (!ALLOWED_SCREENSHOT_TYPES.includes(screenshot.type)) nextErrors.screenshot = "Allowed file types: PNG, JPEG";
    else if (screenshot.size > MAX_SCREENSHOT_SIZE) nextErrors.screenshot = "File must be 5MB or smaller";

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
      formData.append("pageUrl", pageUrl);
      formData.append("referrerUrl", referrerUrl || "");
      formData.append("gender", gender);
      formData.append("nationality", nationality);
      formData.append("dateOfBirth", dateOfBirth);
      formData.append("educationalQualification", educationalQualification);
      formData.append("profession", profession);
      formData.append("courseApplied", courseApplied);
      formData.append("addressLine1", addressLine1);
      formData.append("addressLine2", addressLine2);
      formData.append("city", city);
      formData.append("state", state);
      formData.append("zipCode", zipCode);
      formData.append("country", country);
      if (screenshot) formData.append("attachment", screenshot);

      captcha.appendProtectionFields(formData, captchaToken);
      const res = await fetch("/api/enquiry", { method: "POST", body: formData });
      const result = await res.json();

      if (!res.ok) {
        captcha.resetCaptcha();
        setStatus({ type: "error", text: result.error || "Could not submit your registration. Please try again." });
        return;
      }

      router.push("/aha-acls-and-bls-programs/thank-you");
      return;
    } catch {
      captcha.resetCaptcha();
      setStatus({ type: "error", text: "Could not submit your registration. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`${formStyle.formContainer} ${formStyle.no_padding} ${formStyle.white_form}`}>
    <form onSubmit={handleSubmit} {...captcha.formProps} noValidate>
      {status && (
        <div className={status.type === "success" ? formStyle.formSuccessMessage : formStyle.formErrorMessage}>
          {status.text}
        </div>
      )}

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="text" name="name" placeholder="Name of the candidate" />
        </div>
        {errors.name && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.name}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <select name="gender" defaultValue="">
            <option value="">Gender</option>
            {GENDER_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        {errors.gender && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.gender}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="email" name="email" placeholder="Email Address" />
        </div>
        {errors.email && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.email}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={`${formStyle.inputCont} ${formStyle.phoneCont}`}>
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
        {errors.phone && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.phone}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="text" name="nationality" placeholder="Nationality" />
        </div>
        {errors.nationality && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.nationality}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="date" name="dateOfBirth" placeholder="Date of birth" />
        </div>
        {errors.dateOfBirth && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.dateOfBirth}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="text" name="educationalQualification" placeholder="Educational Qualification" />
        </div>
        {errors.educationalQualification && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.educationalQualification}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <select name="profession" defaultValue="">
            <option value="">Profession</option>
            {PROFESSION_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        {errors.profession && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.profession}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <select name="courseApplied" defaultValue="">
            <option value="">Courses applied for</option>
            {COURSE_OPTIONS.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        {errors.courseApplied && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.courseApplied}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <label htmlFor="upiScreenshot">
            <Image src="/assets/images/upload.svg" width={24} height={24} alt="" />
            {screenshot ? screenshot.name : "UPI Payment Screenshot"}
          </label>
          <input type="file" id="upiScreenshot" name="upiScreenshot" accept="image/png,image/jpeg" hidden onChange={handleScreenshotChange} />
        </div>
        {errors.screenshot && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.screenshot}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="text" name="addressLine1" placeholder="Address Line 1" />
        </div>
        {errors.addressLine1 && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.addressLine1}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="text" name="addressLine2" placeholder="Address Line 2" />
        </div>
        {errors.addressLine2 && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.addressLine2}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="text" name="city" placeholder="City" />
        </div>
        {errors.city && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.city}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="text" name="state" placeholder="State" />
        </div>
        {errors.state && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.state}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <input type="text" name="zipCode" placeholder="Zip Code" />
        </div>
        {errors.zipCode && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.zipCode}</p>}
      </div>

      <div className={style.fieldGroup}>
        <div className={formStyle.inputCont}>
          <select name="country" defaultValue="">
            <option value="">Country</option>
            {countries.map((c) => (
              <option key={c.isoCode} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        {errors.country && <p className={`${formStyle.fieldError} ${style.error}`}>{errors.country}</p>}
      </div>

      <div className={style.declaration}>
        <h2>Declaration by candidate</h2>
        <p>I hereby declare that all the particulars stated in the application form are correct to the best of my knowledge and belief. I will obey the rules and regulations of the institution properly. In the event of suppression or distortion of any information provided in my application form shall be liable for cancellation of my admission in the said course.</p>

        <TurnstileCaptcha {...captcha.captchaProps} />
        <button className="common_btn orange_btn" type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Register Now"}
          <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt="" />
        </button>
      </div>
    </form>
    </div>
  );
}
