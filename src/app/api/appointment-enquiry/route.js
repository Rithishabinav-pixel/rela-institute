import { NextResponse } from 'next/server'
import { createAppointmentEnquiry } from '@/lib/enquiries'
import { validateMobileNumber } from '@/lib/phone-validation'
import { sanitizePageUrl, sanitizeReferrerUrl } from '@/lib/request-url'
import { isAllowedReportType, isAllowedReportFileCount, saveUploadedReport, deleteStoredReport } from '@/lib/appointment-report-upload'
import { getDeviceTypeFromHeaders } from '@/lib/device-detection'
import { prisma } from '@/lib/prisma'
import { checkContentLength, protectFormSubmission, findEnquiryBySubmissionKey, cleanText, isValidPersonName, lengthErrors } from '@/lib/form-security'
import { CAPTCHA_ACTIONS } from '@/lib/form-protection-fields'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_REGEX = /^https?:\/\/[^\s]+$/i
const DUPLICATE_WINDOW_MS = 60 * 1000
const MAX_REQUEST_BYTES = 27 * 1024 * 1024

function parseDateOnly(value) {
  if (!value || typeof value !== 'string') return null
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime()) ? null : date
}

async function removeSavedReports(files) {
  await Promise.all(files.map((file) => deleteStoredReport(file.storedPath)))
}

export async function POST(request) {
  const sizeError = checkContentLength(request, MAX_REQUEST_BYTES)
  if (sizeError) return sizeError

  let formData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const fields = {}
  for (const [key, value] of formData.entries()) {
    if (typeof value === 'string') fields[key] = value
  }

  const guard = await protectFormSubmission(request, { scope: 'appointment-enquiry', action: CAPTCHA_ACTIONS.appointment, fields })
  if (!guard.ok) return guard.response

  const firstName = cleanText(fields.firstName)
  const lastName = cleanText(fields.lastName)
  const gender = cleanText(fields.gender)
  const dateOfBirthRaw = cleanText(fields.dateOfBirth)
  const email = cleanText(fields.email)
  const phone = cleanText(fields.phone)
  const country = cleanText(fields.country)
  const medicalIssue = cleanText(fields.medicalIssue)
  const reportMethod = cleanText(fields.reportMethod)
  const reportUrl = cleanText(fields.reportUrl)
  const preferredWeekRaw = cleanText(fields.preferredWeek)
  const pageUrl = sanitizePageUrl(cleanText(fields.pageUrl))
  const referrerUrl = sanitizeReferrerUrl(cleanText(fields.referrerUrl))
  const reportFileEntries = formData.getAll('reportFiles').filter((entry) => typeof entry !== 'string')

  const errors = []
  if (!firstName) errors.push('First Name is required')
  else if (!isValidPersonName(firstName)) errors.push('Enter a valid First Name')
  if (!lastName) errors.push('Last Name is required')
  else if (!isValidPersonName(lastName)) errors.push('Enter a valid Last Name')
  if (!['Male', 'Female', 'Other'].includes(gender)) errors.push('Gender is required')
  if (!EMAIL_REGEX.test(email)) errors.push('A valid email is required')
  if (!country) errors.push('Country is required')
  if (!medicalIssue) errors.push('Current Medical Issue is required')

  const phoneResult = validateMobileNumber(phone)
  if (!phoneResult.valid) errors.push(phoneResult.error)

  const dateOfBirth = parseDateOnly(dateOfBirthRaw)
  if (!dateOfBirth) errors.push('A valid Date of Birth is required')
  else if (dateOfBirth.getTime() > Date.now()) errors.push('Date of Birth cannot be in the future')

  const preferredWeek = parseDateOnly(preferredWeekRaw)
  const today = new Date(new Date().toDateString())
  if (!preferredWeek) errors.push('A valid Preferred Appointment Week is required')
  else if (preferredWeek.getTime() < today.getTime()) errors.push('Preferred Appointment Week cannot be in the past')

  if (!['upload', 'url'].includes(reportMethod)) {
    errors.push('Please choose a report submission method')
  } else if (reportMethod === 'url') {
    if (!reportUrl) errors.push('Report URL is required')
    else if (!URL_REGEX.test(reportUrl)) errors.push('Enter a valid report URL')
  } else if (reportMethod === 'upload') {
    if (!isAllowedReportFileCount(reportFileEntries.length)) {
      errors.push('Please upload between 1 and 5 report files')
    } else {
      for (const file of reportFileEntries) {
        if (!isAllowedReportType(file.type)) errors.push(`${file.name}: only PDF, JPG, and PNG files are allowed`)
        else if (file.size > 5 * 1024 * 1024) errors.push(`${file.name}: file exceeds the 5MB limit`)
      }
    }
  }

  errors.push(...lengthErrors({ Email: [email, 254], Country: [country, 100], 'Current Medical Issue': [medicalIssue, 5000], 'Report URL': [reportUrl, 1000] }))

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join('; ') }, { status: 400 })
  }

  const existingByKey = await findEnquiryBySubmissionKey(prisma.appointmentEnquiry, guard.submissionKey)
  if (existingByKey) {
    return NextResponse.json({ ok: true, id: existingByKey.id, duplicate: true })
  }

  const existing = await prisma.appointmentEnquiry.findFirst({
    where: { email, phone: phoneResult.value, createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) } },
    orderBy: { createdAt: 'desc' },
  })
  if (existing) {
    return NextResponse.json({ ok: true, id: existing.id })
  }

  let savedReportFiles = []
  if (reportMethod === 'upload') {
    try {
      for (const file of reportFileEntries) {
        savedReportFiles.push(await saveUploadedReport(file))
      }
    } catch (error) {
      await removeSavedReports(savedReportFiles)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
  }

  try {
    const record = await createAppointmentEnquiry({
      submissionKey: guard.submissionKey,
      source: 'prof-mohamed-rela',
      firstName,
      lastName,
      gender,
      dateOfBirth,
      email,
      phone: phoneResult.value,
      country,
      medicalIssue,
      reportMethod,
      reportUrl: reportMethod === 'url' ? reportUrl : null,
      reportFiles: savedReportFiles,
      preferredWeek,
      pageUrl,
      deviceType: getDeviceTypeFromHeaders(request.headers),
      referrerUrl,
    })

    if (record.duplicate) await removeSavedReports(savedReportFiles)
    return NextResponse.json({ ok: true, id: record.id, ...(record.duplicate ? { duplicate: true } : {}) })
  } catch (error) {
    console.error('[appointment-enquiry] failed to save enquiry:', error.message)
    await removeSavedReports(savedReportFiles)
    return NextResponse.json({ error: 'Could not submit your appointment request. Please try again.' }, { status: 500 })
  }
}
