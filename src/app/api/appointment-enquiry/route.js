import { NextResponse } from 'next/server'
import { createAppointmentEnquiry } from '@/lib/enquiries'
import { validateMobileNumber } from '@/lib/phone-validation'
import { sanitizePageUrl, sanitizeReferrerUrl } from '@/lib/request-url'
import { isAllowedReportType, isAllowedReportFileCount, saveUploadedReport } from '@/lib/appointment-report-upload'
import { getDeviceTypeFromHeaders } from '@/lib/device-detection'
import { prisma } from '@/lib/prisma'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const URL_REGEX = /^https?:\/\/[^\s]+$/i
const DUPLICATE_WINDOW_MS = 60 * 1000

function parseDateOnly(value) {
  if (!value || typeof value !== 'string') return null
  const date = new Date(`${value}T00:00:00`)
  return Number.isNaN(date.getTime()) ? null : date
}

export async function POST(request) {
  const formData = await request.formData()

  const firstName = (formData.get('firstName') || '').toString().trim()
  const lastName = (formData.get('lastName') || '').toString().trim()
  const gender = (formData.get('gender') || '').toString().trim()
  const dateOfBirthRaw = (formData.get('dateOfBirth') || '').toString().trim()
  const email = (formData.get('email') || '').toString().trim()
  const phone = (formData.get('phone') || '').toString().trim()
  const country = (formData.get('country') || '').toString().trim()
  const medicalIssue = (formData.get('medicalIssue') || '').toString().trim()
  const reportMethod = (formData.get('reportMethod') || '').toString().trim()
  const reportUrl = (formData.get('reportUrl') || '').toString().trim()
  const preferredWeekRaw = (formData.get('preferredWeek') || '').toString().trim()
  const pageUrl = sanitizePageUrl((formData.get('pageUrl') || '').toString())
  const referrerUrl = sanitizeReferrerUrl((formData.get('referrerUrl') || '').toString())
  const reportFileEntries = formData.getAll('reportFiles').filter((entry) => typeof entry !== 'string')

  const errors = []
  if (!firstName) errors.push('First Name is required')
  if (!lastName) errors.push('Last Name is required')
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

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join('; ') }, { status: 400 })
  }

  const existing = await prisma.appointmentEnquiry.findFirst({
    where: { email, phone: phoneResult.e164, createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) } },
    orderBy: { createdAt: 'desc' },
  })
  if (existing) {
    return NextResponse.json({ ok: true, id: existing.id })
  }

  let savedReportFiles = []
  if (reportMethod === 'upload') {
    try {
      savedReportFiles = await Promise.all(reportFileEntries.map((file) => saveUploadedReport(file)))
    } catch (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }
  }

  try {
    const record = await createAppointmentEnquiry({
      source: 'prof-mohamed-rela',
      firstName,
      lastName,
      gender,
      dateOfBirth,
      email,
      phone: phoneResult.e164,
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

    return NextResponse.json({ ok: true, id: record.id })
  } catch (error) {
    console.error('[appointment-enquiry] failed to save enquiry:', error.message)
    return NextResponse.json({ error: 'Could not submit your appointment request. Please try again.' }, { status: 500 })
  }
}
