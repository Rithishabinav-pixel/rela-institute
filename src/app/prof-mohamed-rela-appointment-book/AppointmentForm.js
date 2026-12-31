
"use client"
import React, { useState } from 'react'
import style from "@/app/components/UI/form.module.css";
import Image from 'next/image';
import { useRouter } from "next/navigation";
import { validateMobileNumber } from "@/lib/phone-validation";
import { getSubmissionPageContext } from "@/lib/referrer-tracking";
import TurnstileCaptcha from "@/app/components/TurnstileCaptcha/TurnstileCaptcha";
import useTurnstile from "@/hooks/useTurnstile";
import { CAPTCHA_ACTIONS } from "@/lib/form-protection-fields";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_REGEX = /^https?:\/\/[^\s]+$/i
const MAX_REPORT_FILES = 5
const MAX_REPORT_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_REPORT_TYPES = ["application/pdf", "image/jpeg", "image/png"]
const ERROR_BORDER_STYLE = { borderColor: "#c0392b" }

export default function AppointmentForm({ bgStyle, padding, step, setStep, setMaxStepReached }) {
    const captcha = useTurnstile(CAPTCHA_ACTIONS.appointment);
    const router = useRouter();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [gender, setGender] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [country, setCountry] = useState("");

    const [medicalIssue, setMedicalIssue] = useState("");
    const [reportMethod, setReportMethod] = useState("");
    const [reportFiles, setReportFiles] = useState([]);
    const [reportUrl, setReportUrl] = useState("");

    const [preferredWeek, setPreferredWeek] = useState("");

    const [invalidFields, setInvalidFields] = useState(new Set());
    const [formMessage, setFormMessage] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const fieldBorder = (field) => (invalidFields.has(field) ? ERROR_BORDER_STYLE : undefined);

    const clearFieldError = (field) => {
        setInvalidFields((prev) => {
            if (!prev.has(field)) return prev;
            const next = new Set(prev);
            next.delete(field);
            if (next.size === 0) setFormMessage(null);
            return next;
        });
    };

    const applyValidation = (invalid, message) => {
        setInvalidFields(invalid);
        setFormMessage(message ? { type: "error", text: message } : null);
        return message === null;
    };

    const validateStep1 = () => {
        const invalid = new Set();
        if (!firstName.trim()) invalid.add("firstName");
        if (!lastName.trim()) invalid.add("lastName");
        if (!gender) invalid.add("gender");
        if (!dateOfBirth) invalid.add("dateOfBirth");
        if (!email.trim()) invalid.add("email");
        if (!phone) invalid.add("phone");
        if (!country) invalid.add("country");

        if (invalid.size > 0) {
            return applyValidation(invalid, "Please fill in all required fields.");
        }

        const dob = new Date(dateOfBirth);
        if (Number.isNaN(dob.getTime()) || dob.getTime() > Date.now()) {
            return applyValidation(new Set(["dateOfBirth"]), "Date of Birth cannot be in the future.");
        }

        if (!EMAIL_REGEX.test(email.trim())) {
            return applyValidation(new Set(["email"]), "Please enter a valid email address.");
        }

        const phoneResult = validateMobileNumber(phone);
        if (!phoneResult.valid) {
            return applyValidation(new Set(["phone"]), "Please provide a valid phone number.");
        }

        return applyValidation(new Set(), null);
    };

    const validateStep2 = () => {
        const invalid = new Set();
        if (!medicalIssue.trim()) invalid.add("medicalIssue");
        if (!reportMethod) invalid.add("reportMethod");

        if (invalid.size > 0) {
            return applyValidation(invalid, "Please fill in all required fields.");
        }

        if (reportMethod === "upload") {
            const hasInvalidFile = reportFiles.some((file) => !ALLOWED_REPORT_TYPES.includes(file.type) || file.size > MAX_REPORT_FILE_SIZE);
            if (reportFiles.length === 0 || reportFiles.length > MAX_REPORT_FILES || hasInvalidFile) {
                return applyValidation(new Set(["reportFiles"]), "Please upload valid reports or provide a valid report URL.");
            }
        } else if (reportMethod === "url") {
            if (!reportUrl.trim() || !URL_REGEX.test(reportUrl.trim())) {
                return applyValidation(new Set(["reportUrl"]), "Please upload valid reports or provide a valid report URL.");
            }
        }

        return applyValidation(new Set(), null);
    };

    const validateStep3 = () => {
        if (!preferredWeek) {
            return applyValidation(new Set(["preferredWeek"]), "Please fill in all required fields.");
        }

        const selected = new Date(preferredWeek);
        const today = new Date(new Date().toDateString());
        if (Number.isNaN(selected.getTime()) || selected.getTime() < today.getTime()) {
            return applyValidation(new Set(["preferredWeek"]), "Preferred Appointment Week cannot be in the past.");
        }

        return applyValidation(new Set(), null);
    };

    const handleNext = () => {
        let valid = false;
        if (step === 0) valid = validateStep1();
        else if (step === 1) valid = validateStep2();
        else if (step === 2) valid = validateStep3();

        if (!valid) return;

        const nextStep = step + 1;
        setStep(nextStep);
        setMaxStepReached((prev) => Math.max(prev, nextStep));
    };

    const handlePrevious = () => {
        setInvalidFields(new Set());
        setFormMessage(null);
        setStep((prev) => Math.max(0, prev - 1));
    };

    const handleReportFilesChange = (event) => {
        setReportFiles(Array.from(event.target.files || []));
        clearFieldError("reportFiles");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (submitting || submitted) return;

        if (!validateStep1() || !validateStep2() || !validateStep3()) return;

        const captchaToken = captcha.requireToken(event.currentTarget);
        if (!captchaToken) return;

        setSubmitting(true);
        setFormMessage(null);

        try {
            const { pageUrl, referrerUrl } = getSubmissionPageContext();
            const formData = new FormData();
            formData.append("firstName", firstName);
            formData.append("lastName", lastName);
            formData.append("gender", gender);
            formData.append("dateOfBirth", dateOfBirth);
            formData.append("email", email);
            formData.append("phone", phone);
            formData.append("country", country);
            formData.append("medicalIssue", medicalIssue);
            formData.append("reportMethod", reportMethod);
            if (reportMethod === "url") {
                formData.append("reportUrl", reportUrl);
            } else {
                reportFiles.forEach((file) => formData.append("reportFiles", file));
            }
            formData.append("preferredWeek", preferredWeek);
            formData.append("pageUrl", pageUrl);
            formData.append("referrerUrl", referrerUrl || "");

            captcha.appendProtectionFields(formData, captchaToken);
            const res = await fetch("/api/appointment-enquiry", { method: "POST", body: formData });
            const data = await res.json();

            if (!res.ok) {
                captcha.resetCaptcha();
                setFormMessage({ type: "error", text: data.error || "Could not submit your appointment request. Please try again." });
                return;
            }

            setSubmitted(true);
            setFormMessage({ type: "success", text: "Your appointment request has been submitted successfully. We will contact you shortly!" });
            router.push("/prof-mohamed-rela-appointment-book/thank-you");
            return;
        } catch {
            captcha.resetCaptcha();
            setFormMessage({ type: "error", text: "Could not submit your appointment request. Please try again." });
        } finally {
            setSubmitting(false);
        }
    };

    return (


        <div className={`${style.formContainer} ${style[padding]} ${style[bgStyle]}`}>
            <form onSubmit={handleSubmit} {...captcha.formProps}>

                {/* step one start */}
                {step === 0 && (
                    <>
                        <div className={`${style.inputCont} ${style.col30}`} style={fieldBorder("firstName")}>
                            <input type="text" name="firstName" placeholder="First Name *" value={firstName} onChange={(e) => { setFirstName(e.target.value); clearFieldError("firstName"); }} />
                        </div>

                        <div className={`${style.inputCont} ${style.col30}`} style={fieldBorder("lastName")}>
                            <input type="text" name="lastName" placeholder="Last Name *" value={lastName} onChange={(e) => { setLastName(e.target.value); clearFieldError("lastName"); }} />
                        </div>

                        <div className={`${style.inputCont} ${style.col20}`} style={fieldBorder("gender")}>
                            <select name="gender" value={gender} onChange={(e) => { setGender(e.target.value); clearFieldError("gender"); }}>
                                <option value="">Gender *</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className={`${style.inputCont} ${style.col20}`} style={fieldBorder("dateOfBirth")}>
                            <input
                                type={dateOfBirth ? "date" : "text"}
                                name="dateOfBirth"
                                placeholder="Date of Birth"
                                value={dateOfBirth}
                                max={new Date().toISOString().slice(0, 10)}
                                onFocus={(e) => e.target.type = "date"}
                                onBlur={(e) => {
                                    if (!e.target.value) e.target.type = "text";
                                }}
                                onChange={(e) => { setDateOfBirth(e.target.value); clearFieldError("dateOfBirth"); }}
                            />
                        </div>

                        <div className={`${style.inputCont} ${style.col30}`} style={fieldBorder("email")}>
                            <input type="email" name="email" placeholder="Email Address *" value={email} onChange={(e) => { setEmail(e.target.value); clearFieldError("email"); }} />
                        </div>

                        <div className={`${style.inputCont} ${style.col30}`} style={fieldBorder("phone")}>
                            <input
                                type="tel"
                                inputMode="numeric"
                                minLength={10}
                                maxLength={10}
                                pattern="[0-9]{10}"
                                value={phone}
                                onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); clearFieldError("phone"); }}
                                placeholder="Phone Number *"
                            />
                        </div>

                        <div className={`${style.inputCont} ${style.col30} ${style.mobileFull}`} style={fieldBorder("country")}>
                            <select name="country" value={country} onChange={(e) => { setCountry(e.target.value); clearFieldError("country"); }}>
                                <option value="">Country *</option>
                                <option value="India">India</option>
                                <option value="United States">United States</option>
                                <option value="United Kingdom">United Kingdom</option>
                            </select>
                        </div>
                    </>
                )}
                {/* step one end */}

                {/* step two start */}
                {step === 1 && (
                    <>
                        <div className={`${style.inputCont}`} style={fieldBorder("medicalIssue")}>
                            <textarea
                                placeholder='What is the patient’s current health condition? Please describe in detail. *'
                                value={medicalIssue}
                                onChange={(e) => { setMedicalIssue(e.target.value); clearFieldError("medicalIssue"); }}
                            />
                        </div>

                        <div className={style.uploadReport} style={fieldBorder("reportMethod")}>
                            <p>Please upload any available reports of the patient (PET CT report, CTScan, any radiology and blood test report, discharge summary from other hospital etc) as an attachment or as a drive link by choosing the respective option.
                            </p>
                            <button
                                type="button"
                                className={style.upload}
                                onClick={() => { setReportMethod("upload"); clearFieldError("reportMethod"); }}
                            >
                                <Image src="/assets/images/upload.svg" width={24} height={24} alt="" />
                            </button>
                            <button
                                type="button"
                                className={style.link}
                                onClick={() => { setReportMethod("url"); clearFieldError("reportMethod"); }}
                            >
                                <Image src="/assets/images/url-icon.svg" width={24} height={24} alt="" />
                            </button>
                        </div>

                        {reportMethod === "upload" && (
                            <>
                                <div className={style.inputCont} style={fieldBorder("reportFiles")}>
                                    <label htmlFor="resume">
                                        <Image src="/assets/images/upload.svg" width={24} height={24} alt="" />
                                        {reportFiles.length > 0 ? reportFiles.map((f) => f.name).join(", ") : "Upload Report"}
                                    </label>
                                    <input type="file" id="resume" name="resume" accept=".pdf,.jpg,.jpeg,.png" multiple hidden onChange={handleReportFilesChange} />
                                </div>
                                <p className={style.note}>You can upload upto 5 files (in PDF or JPG or PNG formats). Maximum file size allowed is 5MB per file.</p>
                            </>
                        )}

                        {reportMethod === "url" && (
                            <div className={`${style.inputCont}`} style={fieldBorder("reportUrl")}>
                                <input type="text" name="url" placeholder="URL here*" value={reportUrl} onChange={(e) => { setReportUrl(e.target.value); clearFieldError("reportUrl"); }} />
                            </div>
                        )}
                    </>
                )}
                {/* step two end */}

                {/* step three start */}
                {step === 2 && (
                    <div className={`${style.inputCont} `} style={fieldBorder("preferredWeek")}>
                        <input
                            type={preferredWeek ? "date" : "text"}
                            name="preferredWeek"
                            placeholder="Preferred Appointment Week"
                            value={preferredWeek}
                            min={new Date().toISOString().slice(0, 10)}
                            onFocus={(e) => e.target.type = "date"}
                            onBlur={(e) => {
                                if (!e.target.value) e.target.type = "text";
                            }}
                            onChange={(e) => { setPreferredWeek(e.target.value); clearFieldError("preferredWeek"); }}
                        />
                    </div>
                )}
                {/* step three end */}

                {/* step 4 - review  */}
                {step === 3 && (
                    <>
                        <div className={style.detail}>
                            <label>Name:</label> <p>{firstName} {lastName}</p>
                        </div>
                        <div className={style.detail}>
                            <label>Gender:</label> <p>{gender}</p>
                        </div>
                        <div className={style.detail}>
                            <label>DOB:</label> <p>{dateOfBirth}</p>
                        </div>
                        <div className={style.detail}>
                            <label>Email ID:</label> <p>{email}</p>
                        </div>
                        <div className={style.detail}>
                            <label>Phone Number:</label> <p>{phone}</p>
                        </div>
                        <div className={style.detail}>
                            <label>Country:</label> <p>{country}</p>
                        </div>
                        <div className={style.detail}>
                            <label>Current Medical Issue:</label> <p>{medicalIssue}</p>
                        </div>
                        <div className={style.detail}>
                            <label>Medical Report Submission Method:</label> <p>{reportMethod === "upload" ? "File Upload" : "Report URL"}</p>
                        </div>
                        <div className={style.detail}>
                            <label>{reportMethod === "upload" ? "Uploaded Reports:" : "Report URL:"}</label>
                            <p>{reportMethod === "upload" ? reportFiles.map((f) => f.name).join(", ") : reportUrl}</p>
                        </div>
                        <div className={style.detail}>
                            <label>Preferred Appointment Week:</label> <p>{preferredWeek}</p>
                        </div>
                        <p className={style.detailConfirm}>Please confirm if the information provided by you is accurate, and we will contact you shortly!</p>
                    </>
                )}
                {/* step 4 - end */}


                {step > 0 && (
                    <button type="button" className="common_btn white_btn stroked" onClick={handlePrevious} disabled={submitting}>
                        Previous
                    </button>
                )}

                {step < 3 && (
                    <button type="button" className="common_btn orange_btn" onClick={handleNext}>
                        Save and Continue <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt='' />
                    </button>
                )}

                {step === 3 && <TurnstileCaptcha {...captcha.captchaProps} />}
                {step === 3 && (
                    <button className="common_btn orange_btn" type="submit" disabled={submitting || submitted}>
                        {submitting ? "Submitting…" : submitted ? "Request Submitted" : "Submit Appointment Request"} <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt='' />
                    </button>
                )}

                {formMessage && (
                    <div className={formMessage.type === "success" ? style.formSuccessMessage : style.formErrorMessage}>
                        {formMessage.text}
                    </div>
                )}
            </form>
        </div>
    )
}
