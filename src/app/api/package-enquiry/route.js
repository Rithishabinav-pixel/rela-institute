import { NextResponse } from 'next/server'
import { readLimitedJson, protectFormSubmission, findEnquiryBySubmissionKey, cleanText, isValidPersonName, lengthErrors } from '@/lib/form-security'
import { CAPTCHA_ACTIONS } from '@/lib/form-protection-fields'
import { createPackageEnquiry, findRecentDuplicateEnquiry } from '@/lib/enquiries'
import { prisma } from '@/lib/prisma'
import { validateMobileNumber } from '@/lib/phone-validation'
import { sanitizePageUrl, sanitizeReferrerUrl } from '@/lib/request-url'
import { getDeviceTypeFromHeaders } from '@/lib/device-detection'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PREFERRED_LOCATIONS = ["Chennai", "Kilpauk", "Nanganallur", "Red Hills"]

export async function POST(request) {
  const { body, response } = await readLimitedJson(request)
  if (response) return response

  const guard = await protectFormSubmission(request, { scope: 'package-enquiry', action: CAPTCHA_ACTIONS.package, fields: body })
  if (!guard.ok) return guard.response

  const name = cleanText(body.name)
  const email = cleanText(body.email)
  const preferredLocation = cleanText(body.preferredLocation)
  const message = cleanText(body.message)
  const packageId = Number.isFinite(Number(body.packageId)) && body.packageId ? Number(body.packageId) : null
  const packageName = cleanText(body.packageName)
  const packageSlug = cleanText(body.packageSlug)

  const errors = []
  if (!name) errors.push('Name is required')
  else if (!isValidPersonName(name)) errors.push('Enter a valid name')
  if (!EMAIL_REGEX.test(email)) errors.push('A valid email is required')

  const phoneResult = validateMobileNumber(body.phone)
  if (!phoneResult.valid) errors.push(phoneResult.error)

  if (preferredLocation && !PREFERRED_LOCATIONS.includes(preferredLocation)) errors.push('Select a valid preferred location')
  errors.push(...lengthErrors({ Email: [email, 254], Message: [message, 5000], 'Package name': [packageName, 300], 'Package slug': [packageSlug, 300] }))

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join('; ') }, { status: 400 })
  }

  const existing = await findEnquiryBySubmissionKey(prisma.packageEnquiry, guard.submissionKey)
  if (existing) {
    return NextResponse.json({ ok: true, id: existing.id, duplicate: true })
  }

  // Repeat of an enquiry this visitor just sent (double click / resubmit):
  // acknowledge it without saving a second copy or calling Zoho again.
  const duplicate = await findRecentDuplicateEnquiry(prisma.packageEnquiry, { phone: phoneResult.value, email })
  if (duplicate) {
    return NextResponse.json({ ok: true, id: duplicate.id, duplicate: true })
  }

  try {
    const record = await createPackageEnquiry({
      submissionKey: guard.submissionKey,
      name,
      email,
      phone: phoneResult.value,
      preferredLocation: preferredLocation || null,
      message: message || null,
      packageId,
      packageNameSnapshot: packageName || null,
      packageSlugSnapshot: packageSlug || null,
      pageUrl: sanitizePageUrl(body.pageUrl),
      source: 'website',
      deviceType: getDeviceTypeFromHeaders(request.headers),
      referrerUrl: sanitizeReferrerUrl(body.referrerUrl),
    })

    return NextResponse.json({ ok: true, id: record.id })
  } catch (error) {
    console.error('[package-enquiry] failed to save enquiry:', error.message)
    return NextResponse.json({ error: 'Could not submit your enquiry. Please try again.' }, { status: 500 })
  }
}
