import { NextResponse } from 'next/server'
import { readLimitedJson, protectFormSubmission, findEnquiryBySubmissionKey, cleanText, isValidPersonName, lengthErrors } from '@/lib/form-security'
import { CAPTCHA_ACTIONS } from '@/lib/form-protection-fields'
import { createContactEnquiry, findRecentDuplicateEnquiry } from '@/lib/enquiries'
import { prisma } from '@/lib/prisma'
import { validateMobileNumber } from '@/lib/phone-validation'
import { sanitizePageUrl, sanitizeReferrerUrl } from '@/lib/request-url'
import { getDeviceTypeFromHeaders } from '@/lib/device-detection'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PREFERRED_LOCATIONS = ["Chrompet", "Kilpauk", "Red Hills", "Nanganallur", "Trichy", "Pune"]

export async function POST(request) {
  const { body, response } = await readLimitedJson(request)
  if (response) return response

  const guard = await protectFormSubmission(request, { scope: 'contact', action: CAPTCHA_ACTIONS.contact, fields: body })
  if (!guard.ok) return guard.response

  const name = cleanText(body.name)
  const email = cleanText(body.email)
  const preferredLocation = cleanText(body.preferredLocation)
  const lookingFor = cleanText(body.lookingFor)
  const message = cleanText(body.message)

  const errors = []
  if (!name) errors.push('Name is required')
  else if (!isValidPersonName(name)) errors.push('Enter a valid name')
  if (!EMAIL_REGEX.test(email)) errors.push('A valid email is required')

  const phoneResult = validateMobileNumber(body.phone)
  if (!phoneResult.valid) errors.push(phoneResult.error)

  if (preferredLocation && !PREFERRED_LOCATIONS.includes(preferredLocation)) errors.push('Select a valid preferred location')
  errors.push(...lengthErrors({ Email: [email, 254], 'Looking for': [lookingFor, 255], Message: [message, 5000] }))

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join('; ') }, { status: 400 })
  }

  const existing = await findEnquiryBySubmissionKey(prisma.contactEnquiry, guard.submissionKey)
  if (existing) {
    return NextResponse.json({ ok: true, id: existing.id, duplicate: true })
  }

  // Repeat of an enquiry this visitor just sent (double click / resubmit):
  // acknowledge it without saving a second copy or calling Zoho again.
  const duplicate = await findRecentDuplicateEnquiry(prisma.contactEnquiry, { phone: phoneResult.value, email })
  if (duplicate) {
    return NextResponse.json({ ok: true, id: duplicate.id, duplicate: true })
  }

  try {
    const record = await createContactEnquiry({
      submissionKey: guard.submissionKey,
      name,
      email,
      phone: phoneResult.value,
      preferredLocation: preferredLocation || null,
      lookingFor: lookingFor || null,
      message: message || null,
      pageUrl: sanitizePageUrl(body.pageUrl),
      source: 'website',
      deviceType: getDeviceTypeFromHeaders(request.headers),
      referrerUrl: sanitizeReferrerUrl(body.referrerUrl),
    })

    return NextResponse.json({ ok: true, id: record.id })
  } catch (error) {
    console.error('[contact] failed to save enquiry:', error.message)
    return NextResponse.json({ error: 'Could not submit your enquiry. Please try again.' }, { status: 500 })
  }
}
