import { NextResponse } from 'next/server'
import { readLimitedJson, protectFormSubmission, findEnquiryBySubmissionKey, cleanText, isValidPersonName, lengthErrors } from '@/lib/form-security'
import { CAPTCHA_ACTIONS } from '@/lib/form-protection-fields'
import { createContentEnquiry, findRecentDuplicateEnquiry } from '@/lib/enquiries'
import { prisma } from '@/lib/prisma'
import { validateMobileNumber } from '@/lib/phone-validation'
import { sanitizePageUrl, sanitizeReferrerUrl } from '@/lib/request-url'
import { isValidCountryState, getCountryName, getStateName } from '@/lib/geo'
import { getDeviceTypeFromHeaders } from '@/lib/device-detection'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ENQUIRY_TYPES = ["Specialities", "Symptoms", "International Patients", "Appointments", "Health Packages", "Others"]

export async function POST(request) {
  const { body, response } = await readLimitedJson(request)
  if (response) return response

  const guard = await protectFormSubmission(request, { scope: 'content-enquiry', action: CAPTCHA_ACTIONS.content, fields: body })
  if (!guard.ok) return guard.response

  const name = cleanText(body.name)
  const email = cleanText(body.email)
  const country = cleanText(body.country)
  const state = cleanText(body.state)
  const enquiryType = cleanText(body.enquiryType)
  const message = cleanText(body.message)

  const errors = []
  if (!name) errors.push('Name is required')
  else if (!isValidPersonName(name)) errors.push('Enter a valid name')
  if (!EMAIL_REGEX.test(email)) errors.push('A valid email is required')

  const phoneResult = validateMobileNumber(body.phone)
  if (!phoneResult.valid) errors.push(phoneResult.error)

  if (!isValidCountryState(country || null, state || null)) {
    errors.push('Selected state does not belong to the selected country')
  }

  if (enquiryType && !ENQUIRY_TYPES.includes(enquiryType)) errors.push('Select a valid enquiry type')
  errors.push(...lengthErrors({ Email: [email, 254], Country: [country, 10], State: [state, 10], Message: [message, 5000] }))

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join('; ') }, { status: 400 })
  }

  const existing = await findEnquiryBySubmissionKey(prisma.contentEnquiry, guard.submissionKey)
  if (existing) {
    return NextResponse.json({ ok: true, id: existing.id, duplicate: true })
  }

  // Repeat of an enquiry this visitor just sent (double click / resubmit):
  // acknowledge it without saving a second copy or calling Zoho again.
  const duplicate = await findRecentDuplicateEnquiry(prisma.contentEnquiry, { phone: phoneResult.value, email })
  if (duplicate) {
    return NextResponse.json({ ok: true, id: duplicate.id, duplicate: true })
  }

  try {
    const record = await createContentEnquiry({
      submissionKey: guard.submissionKey,
      name,
      email,
      phone: phoneResult.value,
      country: getCountryName(country) || null,
      state: getStateName(country, state) || null,
      enquiryType: enquiryType || null,
      message: message || null,
      pageUrl: sanitizePageUrl(body.pageUrl),
      source: 'website',
      deviceType: getDeviceTypeFromHeaders(request.headers),
      referrerUrl: sanitizeReferrerUrl(body.referrerUrl),
      articleTitle: cleanText(body.articleTitle).slice(0, 300) || null,
      articleSlug: cleanText(body.articleSlug).slice(0, 300) || null,
    })

    return NextResponse.json({ ok: true, id: record.id })
  } catch (error) {
    console.error('[content-enquiry] failed to save enquiry:', error.message)
    return NextResponse.json({ error: 'Could not submit your enquiry. Please try again.' }, { status: 500 })
  }
}
