import { NextResponse } from 'next/server'
import { createWebsiteEnquiry, findRecentDuplicateEnquiry } from '@/lib/enquiries'
import { validateMobileNumber } from '@/lib/phone-validation'
import { sanitizePageUrl, sanitizeReferrerUrl } from '@/lib/request-url'
import { isAllowedResumeType, saveUploadedResume, deleteStoredResume } from '@/lib/resume-upload'
import { getDeviceTypeFromHeaders } from '@/lib/device-detection'
import { prisma } from '@/lib/prisma'
import { checkContentLength, protectFormSubmission, findEnquiryBySubmissionKey, isValidPersonName, cleanText, JSON_BODY_LIMIT_BYTES } from '@/lib/form-security'
import { captchaActionForWebsiteForm } from '@/lib/form-protection-fields'

// Single submission endpoint for every form that has no dedicated enquiry
// table: the 11 static landing pages in public/lp and the Academics,
// International Patients and Second Opinion forms. Each form is whitelisted
// below with its own required fields; anything not listed is ignored.
// Saved rows appear under "Website & Landing Page Enquiries" in
// /admin/enquiries and are pushed to Zoho (see src/lib/zoho.js).

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_TEXT = 2000
const MAX_MULTIPART_BYTES = 6 * 1024 * 1024

const STANDARD_LANDING_PAGE = { requireMessage: true, requireConsent: true }

const FORMS = {
  'lp-advanced-paediatrics': STANDARD_LANDING_PAGE,
  'lp-cardiologist-in-chennai': STANDARD_LANDING_PAGE,
  'lp-heart-specialist-chennai': STANDARD_LANDING_PAGE,
  'lp-ivf-treatment': STANDARD_LANDING_PAGE,
  'lp-liver-hospital-rela': STANDARD_LANDING_PAGE,
  'lp-liver-transplant': STANDARD_LANDING_PAGE,
  'lp-obstetrics-and-gynaecology': STANDARD_LANDING_PAGE,
  'lp-orthosurgery': STANDARD_LANDING_PAGE,
  'lp-rela-hospital': STANDARD_LANDING_PAGE,
  'lp-specialities-liver-transplation': {
    requireConsent: true,
    details: {
      enquiryType: { options: ['Appointment', 'Second Opinion', 'Video Consultation'] },
      preferredDateTime: {},
    },
  },
  'lp-neighborhood-community-activity': {
    splitName: true,
    requireConsent: true,
    details: {
      dateOfBirth: { date: true },
      gender: { options: ['Female', 'Male', 'Other'] },
      community: {},
      address: {},
    },
  },
  academics: {
    details: {
      age: { age: true },
      programme: {
        options: [
          'BIHER Fellowship Programmes',
          'National Board of Examinations in Medical Sciences (NBEMS)',
          'Liver Transplant Society of India (LTSI)',
          'Intensive Care Fellowship Programme – ISCCM',
          'Society for Emergency Medicine India (SEMI)',
          'M.Sc. Physician Associate in Clinical Neuroscience',
          'Fellowship in Endovascular and Non-Vascular Interventional Radiology',
          'Fellowship in Neonatology',
          'Fellowship in Infection Prevention & Control',
          'Fellowship in Infectious Diseases',
          'Fellowship in Transfusion Medicine',
        ],
      },
    },
  },
  'international-patients': {
    requireEmail: true,
    allowAttachment: true,
    details: {
      country: {},
      speciality: {},
      visaAssistance: { boolean: true },
      accommodationAssistance: { boolean: true },
    },
  },
  'second-opinion': {
    allowAttachment: true,
    details: {
      age: { age: true },
      location: { options: ['Chennai', 'Other'] },
      condition: { options: ['Diagnosed', 'Not Diagnosed', 'Other'] },
      treatment: { options: ['Medication', 'Surgery', 'Other'] },
      speciality: { options: ['Cardiology', 'Neurology', 'Oncology', 'Other'] },
    },
  },
  'book-an-appointment': {
    requireEmail: true,
    requireMessage: true,
    details: {
      location: { required: true, label: 'Location' },
    },
  },
  'aha-acls-and-bls-programs': {
    requireEmail: true,
    allowAttachment: true,
    requireAttachment: true,
    attachmentLabel: 'UPI Payment Screenshot',
    attachmentTypes: 'PNG or JPEG image',
    // Stored separately from the shared resumes/attachments directory used
    // by career-apply, international-patients and second-opinion.
    attachmentSubdir: 'aha-acls-and-bls-programs-uploads',
    details: {
      gender: { options: ['Male', 'Female'], required: true, label: 'Gender' },
      nationality: { required: true, label: 'Nationality' },
      dateOfBirth: { date: true, required: true, label: 'Date of birth' },
      educationalQualification: { required: true, label: 'Educational Qualification' },
      profession: { required: true, label: 'Profession' },
      courseApplied: { options: ['BLS', 'ACLS', 'Both'], required: true, label: 'Courses applied for' },
      addressLine1: { required: true, label: 'Address Line 1' },
      addressLine2: { required: true, label: 'Address Line 2' },
      city: { required: true, label: 'City' },
      state: { required: true, label: 'State' },
      zipCode: { required: true, label: 'Zip Code' },
      country: { required: true, label: 'Country' },
    },
  },
}

function text(value) {
  return cleanText(value).slice(0, MAX_TEXT)
}

async function readBody(request) {
  const contentType = request.headers.get('content-type') || ''
  const isMultipart = contentType.includes('multipart/form-data')
  const sizeError = checkContentLength(request, isMultipart ? MAX_MULTIPART_BYTES : JSON_BODY_LIMIT_BYTES)
  if (sizeError) return { sizeError }

  if (isMultipart) {
    const formData = await request.formData()
    const fields = {}
    for (const [key, value] of formData.entries()) {
      if (typeof value === 'string') fields[key] = value
    }
    const file = formData.get('attachment')
    return { fields, attachment: file && typeof file !== 'string' && file.size > 0 ? file : null }
  }

  const json = await request.json()
  if (!json || typeof json !== 'object' || Array.isArray(json)) throw new Error('Invalid body')
  const { details, ...rest } = json
  const fields = { ...rest }
  if (details && typeof details === 'object') {
    for (const [key, value] of Object.entries(details)) fields[key] = value
  }
  return { fields, attachment: null }
}

export async function POST(request) {
  let fields
  let attachment
  try {
    const result = await readBody(request)
    if (result.sizeError) return result.sizeError
    ;({ fields, attachment } = result)
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const formName = text(fields.formName)
  const form = FORMS[formName]
  const captchaAction = captchaActionForWebsiteForm(formName)
  if (!form || !captchaAction) {
    return NextResponse.json({ error: 'Unknown form' }, { status: 400 })
  }

  const guard = await protectFormSubmission(request, { scope: 'enquiry', action: captchaAction, fields })
  if (!guard.ok) return guard.response

  const errors = []

  let name
  const details = {}
  if (form.splitName) {
    const firstName = text(fields.firstName)
    const lastName = text(fields.lastName)
    if (!firstName) errors.push('First name is required')
    else if (!isValidPersonName(firstName)) errors.push('Enter a valid first name')
    if (!lastName) errors.push('Last name is required')
    else if (!isValidPersonName(lastName)) errors.push('Enter a valid last name')
    name = `${firstName} ${lastName}`.trim()
    details.firstName = firstName
    details.lastName = lastName
  } else {
    name = text(fields.name)
    if (!name) errors.push('Name is required')
    else if (!isValidPersonName(name)) errors.push('Enter a valid name')
  }

  const email = text(fields.email)
  if (form.requireEmail && !email) errors.push('Email is required')
  if (email && !EMAIL_REGEX.test(email)) errors.push('Enter a valid email address')

  const phoneResult = validateMobileNumber(text(fields.phone))
  if (!phoneResult.valid) errors.push(phoneResult.error)

  const message = text(fields.message)
  if (form.requireMessage && !message) errors.push('Please enter your query')

  if (form.requireConsent) {
    const consent = fields.consent === true || fields.consent === 'true'
    if (!consent) errors.push('Please accept the Terms and Conditions and Privacy Policy')
    else details.consent = 'Agreed to Terms and Conditions and Privacy Policy'
  }

  for (const [key, rule] of Object.entries(form.details || {})) {
    if (rule.boolean) {
      details[key] = fields[key] === 'true' || fields[key] === true ? 'Yes' : 'No'
      continue
    }

    const value = text(fields[key])
    if (!value) {
      if (rule.required) errors.push(`${rule.label || key} is required`)
      continue
    }

    if (rule.options && !rule.options.includes(value)) {
      errors.push(`Invalid value for ${key}`)
    } else if (rule.age && !(/^\d{1,3}$/.test(value) && Number(value) >= 1 && Number(value) <= 120)) {
      errors.push('Enter a valid age')
    } else if (rule.date) {
      const date = new Date(`${value}T00:00:00`)
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(date.getTime())) errors.push('Enter a valid date of birth')
      else if (date.getTime() > Date.now()) errors.push('Date of birth cannot be in the future')
      else details[key] = value
      continue
    } else {
      details[key] = value
    }
  }

  const attachmentLabel = form.attachmentLabel || 'Medical reports'
  if (!attachment && form.requireAttachment) {
    errors.push(`${attachmentLabel} is required`)
  } else if (attachment) {
    if (!form.allowAttachment) errors.push('Attachments are not accepted for this form')
    else if (!isAllowedResumeType(attachment.type)) errors.push(`${attachmentLabel} must be a ${form.attachmentTypes || 'PDF, DOC, or DOCX'} file`)
    else if (attachment.size > 5 * 1024 * 1024) errors.push(`${form.attachmentLabel ? attachmentLabel : 'Medical report'} exceeds the 5MB limit`)
  }

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join('; ') }, { status: 400 })
  }

  // Repeat of an enquiry this visitor just sent (double click / resubmit):
  // acknowledge it without saving a second copy or calling Zoho again.
  const existing = await findEnquiryBySubmissionKey(prisma.websiteEnquiry, guard.submissionKey)
  if (existing) {
    return NextResponse.json({ ok: true, id: existing.id, duplicate: true })
  }

  const duplicate = await findRecentDuplicateEnquiry(prisma.websiteEnquiry, { phone: phoneResult.value, formName })
  if (duplicate) {
    return NextResponse.json({ ok: true, id: duplicate.id, duplicate: true })
  }

  const attachmentSubdir = form.attachmentSubdir
  let savedAttachment = null
  if (attachment) {
    try {
      savedAttachment = await saveUploadedResume(attachment, attachmentSubdir ? { subdir: attachmentSubdir } : undefined)
    } catch (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
  }

  try {
    const record = await createWebsiteEnquiry({
      submissionKey: guard.submissionKey,
      formName,
      name,
      phone: phoneResult.value,
      email: email || null,
      message: message || null,
      details: Object.keys(details).length > 0 ? details : undefined,
      attachmentPath: savedAttachment?.storedPath ?? null,
      attachmentOriginalName: savedAttachment?.originalName ?? null,
      pageUrl: sanitizePageUrl(text(fields.pageUrl)),
      source: 'website',
      deviceType: getDeviceTypeFromHeaders(request.headers),
      referrerUrl: sanitizeReferrerUrl(text(fields.referrerUrl)),
    })

    if (record.duplicate && savedAttachment) {
      await deleteStoredResume(savedAttachment.storedPath, attachmentSubdir ? { subdir: attachmentSubdir } : undefined)
    }
    return NextResponse.json({ ok: true, id: record.id, ...(record.duplicate ? { duplicate: true } : {}) })
  } catch (error) {
    console.error('[enquiry] failed to save enquiry:', error.message)
    // The enquiry row never got created, so the file we just wrote has no
    // record pointing at it - remove it rather than leaving it orphaned.
    if (savedAttachment) {
      await deleteStoredResume(savedAttachment.storedPath, attachmentSubdir ? { subdir: attachmentSubdir } : undefined)
    }
    return NextResponse.json({ error: 'Could not submit your enquiry. Please try again.' }, { status: 500 })
  }
}
