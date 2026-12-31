import { NextResponse } from 'next/server'
import { createCareerEnquiry } from '@/lib/enquiries'
import { validateMobileNumber } from '@/lib/phone-validation'
import { sanitizePageUrl } from '@/lib/request-url'
import { isAllowedResumeType, saveUploadedResume, deleteStoredResume } from '@/lib/resume-upload'
import { prisma } from '@/lib/prisma'
import { checkContentLength, protectFormSubmission, findEnquiryBySubmissionKey, cleanText, isValidPersonName, lengthErrors } from '@/lib/form-security'
import { CAPTCHA_ACTIONS } from '@/lib/form-protection-fields'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_REQUEST_BYTES = 6 * 1024 * 1024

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

  const guard = await protectFormSubmission(request, { scope: 'career-apply', action: CAPTCHA_ACTIONS.career, fields })
  if (!guard.ok) return guard.response

  const name = cleanText(fields.name)
  const email = cleanText(fields.email)
  const phone = cleanText(fields.phone)
  const message = cleanText(fields.message)
  const jobIdRaw = fields.jobId
  const pageUrl = sanitizePageUrl(cleanText(fields.pageUrl))
  const resumeFile = formData.get('resume')

  const errors = []
  if (!name) errors.push('Name is required')
  else if (!isValidPersonName(name)) errors.push('Enter a valid name')
  if (!EMAIL_REGEX.test(email)) errors.push('A valid email is required')

  const phoneResult = validateMobileNumber(phone)
  if (!phoneResult.valid) errors.push(phoneResult.error)

  if (!resumeFile || typeof resumeFile === 'string') {
    errors.push('A resume file is required')
  } else if (!isAllowedResumeType(resumeFile.type)) {
    errors.push('Resume must be a PDF, DOC, or DOCX file')
  }

  errors.push(...lengthErrors({ Email: [email, 254], Message: [message, 5000] }))

  if (errors.length > 0) {
    return NextResponse.json({ error: errors.join('; ') }, { status: 400 })
  }

  const existing = await findEnquiryBySubmissionKey(prisma.careerEnquiry, guard.submissionKey)
  if (existing) {
    return NextResponse.json({ ok: true, id: existing.id, duplicate: true })
  }

  let job = null
  const jobId = Number(jobIdRaw)
  if (Number.isInteger(jobId) && jobId > 0) {
    job = await prisma.job.findUnique({
      where: { id: jobId },
      select: { id: true, slug: true, jobTitle: { select: { name: true } }, jobCategory: { select: { name: true } }, jobLocation: { select: { name: true } } },
    })
  }

  let savedResume
  try {
    savedResume = await saveUploadedResume(resumeFile)
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  try {
    const record = await createCareerEnquiry(
      {
        submissionKey: guard.submissionKey,
        name,
        email,
        phone: phoneResult.value,
        jobId: job?.id ?? null,
        jobTitleSnapshot: job?.jobTitle?.name ?? null,
        jobCategorySnapshot: job?.jobCategory?.name ?? null,
        jobLocationSnapshot: job?.jobLocation?.name ?? null,
        resumePath: savedResume.storedPath,
        resumeOriginalName: savedResume.originalName,
        message: message || null,
        pageUrl,
      },
      { origin: request.nextUrl.origin, jobSlug: job?.slug ?? null }
    )

    if (record.duplicate) await deleteStoredResume(savedResume.storedPath)
    return NextResponse.json({ ok: true, id: record.id, ...(record.duplicate ? { duplicate: true } : {}) })
  } catch (error) {
    console.error('[career-apply] failed to save enquiry:', error.message)
    await deleteStoredResume(savedResume.storedPath)
    return NextResponse.json({ error: 'Could not submit your application. Please try again.' }, { status: 500 })
  }
}
