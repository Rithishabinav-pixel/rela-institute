import { prisma } from './prisma.js'
import { sendMail, getAdminEmail } from './email/mailer.js'
import { getSiteUrl } from './site-url.js'
import * as contactTemplate from './email/templates/contact.js'
import * as careerTemplate from './email/templates/career.js'
import * as contentTemplate from './email/templates/content.js'
import * as doctorTemplate from './email/templates/doctor.js'
import * as packageTemplate from './email/templates/package.js'
import * as appointmentTemplate from './email/templates/appointment.js'
import { scheduleZohoSync } from './zoho.js'
import { isUniqueConstraintError } from './form-security.js'

const EMAIL_STALE_PROCESSING_MS = 10 * 60 * 1000

const EMAIL_TYPES = {
  contact: { model: () => prisma.contactEnquiry, template: contactTemplate },
  career: { model: () => prisma.careerEnquiry, template: careerTemplate },
  content: { model: () => prisma.contentEnquiry, template: contentTemplate },
  doctor: { model: () => prisma.doctorEnquiry, template: doctorTemplate },
  package: { model: () => prisma.packageEnquiry, template: packageTemplate },
  appointment: { model: () => prisma.appointmentEnquiry, template: appointmentTemplate, include: { reportFiles: true } },
}

export const EMAIL_ENQUIRY_TYPES = Object.keys(EMAIL_TYPES)

const MAIL_FAILURE_REASONS = {
  'no-recipient': 'recipient address is not configured',
  'no-admin-email': 'ADMIN_EMAIL is not configured',
  'not-configured': 'SMTP is not configured',
  'invalid-recipient': 'recipient address is invalid',
  rejected: 'rejected by the mail server',
}

function describeMailFailure(label, result) {
  const reason = MAIL_FAILURE_REASONS[result.reason] || `mail server error${result.code ? ` (${result.code})` : ''}`
  return `${label}: ${reason}`
}

async function careerEmailExtras(record, context) {
  let origin = context.origin
  if (!origin) {
    try {
      origin = getSiteUrl()
    } catch {
      origin = null
    }
  }

  let jobSlug = context.jobSlug
  if (!jobSlug && record.jobId) {
    const job = await prisma.job.findUnique({ where: { id: record.jobId }, select: { slug: true } }).catch(() => null)
    jobSlug = job?.slug || null
  }

  return {
    jobPageUrl: origin && jobSlug ? `${origin}/careers/detail/${jobSlug}` : null,
    resumeAdminUrl: origin && record.resumePath ? `${origin}/api/admin/career-enquiries/${record.id}/resume` : null,
  }
}

function emailClaimWhere(id) {
  return {
    id,
    OR: [
      { emailStatus: { in: ['pending', 'failed'] } },
      { emailStatus: 'processing', emailLastAttemptAt: { lt: new Date(Date.now() - EMAIL_STALE_PROCESSING_MS) } },
    ],
  }
}

export async function deliverEnquiryEmails(type, id, context = {}) {
  const config = EMAIL_TYPES[type]
  if (!config) return { ok: false, error: 'Unknown enquiry type' }

  const model = config.model()
  const claimedAt = new Date()
  const claim = await model.updateMany({
    where: emailClaimWhere(id),
    data: { emailStatus: 'processing', emailLastAttemptAt: claimedAt, emailAttempts: { increment: 1 } },
  })
  if (claim.count === 0) return { ok: false, skipped: true }

  try {
    const record = await model.findUnique({ where: { id }, include: config.include })
    const data = type === 'career' ? { ...record, ...(await careerEmailExtras(record, context)) } : { ...record }
    const adminEmail = getAdminEmail()

    const [adminSend, userSend] = await Promise.all([
      record.adminEmailSentAt
        ? Promise.resolve({ sent: true, already: true })
        : adminEmail
          ? sendMail({ ...config.template.adminNotificationEmail(data), to: adminEmail, replyTo: record.email })
          : Promise.resolve({ sent: false, reason: 'no-admin-email' }),
      record.userEmailSentAt
        ? Promise.resolve({ sent: true, already: true })
        : sendMail({ ...config.template.thankYouEmail(data), to: record.email }),
    ])

    const now = new Date()
    const allSent = adminSend.sent && userSend.sent
    const failures = []
    if (!adminSend.sent) failures.push(describeMailFailure('Admin notification', adminSend))
    if (!userSend.sent) failures.push(describeMailFailure('Visitor confirmation', userSend))

    await model.update({
      where: { id },
      data: {
        emailStatus: allSent ? 'sent' : 'failed',
        emailSentAt: allSent ? now : null,
        emailError: allSent ? null : failures.join('; ').slice(0, 500),
        ...(adminSend.sent && !adminSend.already ? { adminEmailSentAt: now } : {}),
        ...(userSend.sent && !userSend.already ? { userEmailSentAt: now } : {}),
      },
    })

    return { ok: allSent }
  } catch (error) {
    console.error(`[enquiries] email delivery failed for ${type} #${id}:`, error.message)
    await model
      .update({ where: { id }, data: { emailStatus: 'failed', emailError: 'Email delivery could not be completed' } })
      .catch(() => {})
    return { ok: false }
  }
}

export async function retryEnquiryEmail(type, id) {
  const config = EMAIL_TYPES[type]
  if (!config) return { ok: false, status: 400, error: 'Email delivery is not applicable to this enquiry type' }

  const record = await config
    .model()
    .findUnique({ where: { id }, select: { emailStatus: true, emailLastAttemptAt: true, submissionKey: true } })
  if (!record) return { ok: false, status: 404, error: 'Enquiry not found' }
  if (!record.submissionKey && !record.emailLastAttemptAt) {
    return { ok: false, status: 409, error: 'Enquiries submitted before delivery tracking cannot be retried' }
  }

  const staleProcessing =
    record.emailStatus === 'processing' &&
    record.emailLastAttemptAt &&
    record.emailLastAttemptAt.getTime() < Date.now() - EMAIL_STALE_PROCESSING_MS
  if (record.emailStatus !== 'failed' && !staleProcessing) {
    return { ok: false, status: 409, error: 'Only failed email deliveries can be retried' }
  }

  const result = await deliverEnquiryEmails(type, id)
  if (result.skipped) return { ok: false, status: 409, error: 'A delivery attempt is already in progress' }
  return { ok: true, delivered: result.ok }
}

async function createWithSubmissionKey(model, data, include) {
  try {
    return { record: await model.create({ data, include }), duplicate: false }
  } catch (error) {
    if (data.submissionKey && isUniqueConstraintError(error)) {
      const existing = await model.findUnique({ where: { submissionKey: data.submissionKey }, include })
      if (existing) return { record: existing, duplicate: true }
    }
    throw error
  }
}

async function createEmailAndZohoEnquiry(type, input) {
  const config = EMAIL_TYPES[type]
  const { record, duplicate } = await createWithSubmissionKey(config.model(), { ...input, zohoStatus: 'pending' })
  if (duplicate) return { ...record, duplicate: true }
  scheduleZohoSync(type, record.id)
  await deliverEnquiryEmails(type, record.id)
  return record
}

export async function createContactEnquiry(input) {
  return createEmailAndZohoEnquiry('contact', input)
}

export async function createCareerEnquiry(input, context = {}) {
  const { record, duplicate } = await createWithSubmissionKey(prisma.careerEnquiry, input)
  if (duplicate) return { ...record, duplicate: true }
  await deliverEnquiryEmails('career', record.id, context)
  return record
}

export async function createContentEnquiry(input) {
  return createEmailAndZohoEnquiry('content', input)
}

export async function createDoctorEnquiry(input) {
  return createEmailAndZohoEnquiry('doctor', input)
}

export async function createPackageEnquiry(input) {
  return createEmailAndZohoEnquiry('package', input)
}

export async function createAppointmentEnquiry(input) {
  const { reportFiles, ...rest } = input

  const { record, duplicate } = await createWithSubmissionKey(
    prisma.appointmentEnquiry,
    {
      ...rest,
      zohoStatus: 'pending',
      reportFiles: reportFiles?.length
        ? { create: reportFiles.map((file, index) => ({ storedPath: file.storedPath, originalName: file.originalName, sortOrder: index })) }
        : undefined,
    },
    { reportFiles: true }
  )
  if (duplicate) return { ...record, duplicate: true }

  scheduleZohoSync('appointment', record.id)
  await deliverEnquiryEmails('appointment', record.id)
  return record
}

export async function createWebsiteEnquiry(input) {
  const { record, duplicate } = await createWithSubmissionKey(prisma.websiteEnquiry, { ...input, zohoStatus: 'pending' })
  if (duplicate) return { ...record, duplicate: true }
  scheduleZohoSync('website', record.id)
  return record
}

export const DUPLICATE_WINDOW_MS = 60 * 1000

export async function findRecentDuplicateEnquiry(model, where) {
  return model.findFirst({
    where: { ...where, createdAt: { gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) } },
    orderBy: { createdAt: 'desc' },
    select: { id: true },
  })
}

const PAGE_SIZE = 20

// Shared by every admin listing/export/report query below: turns a search
// term into a Prisma OR-across-fields clause, and a date range into a
// createdAt filter, then combines whichever of those are actually present.
function buildSearchWhere(search, fields) {
  const trimmed = (search || '').trim()
  if (!trimmed || !fields || fields.length === 0) return undefined
  return { OR: fields.map((field) => ({ [field]: { contains: trimmed, mode: 'insensitive' } })) }
}

function buildDateRangeWhere(dateFrom, dateTo, field = 'createdAt') {
  const range = {}
  if (dateFrom) {
    const from = new Date(`${dateFrom}T00:00:00`)
    if (!Number.isNaN(from.getTime())) range.gte = from
  }
  if (dateTo) {
    const to = new Date(`${dateTo}T23:59:59.999`)
    if (!Number.isNaN(to.getTime())) range.lte = to
  }
  return Object.keys(range).length > 0 ? { [field]: range } : undefined
}

const DELIVERY_FILTERS = new Set(['pending', 'processing', 'sent', 'failed', 'not_recorded'])

function buildDeliveryWhere(channel, value, channels) {
  if (!value || !DELIVERY_FILTERS.has(value) || !channels.includes(channel)) return undefined
  const status = `${channel}Status`
  const lastAttemptAt = `${channel}LastAttemptAt`
  const tracked = { OR: [{ submissionKey: { not: null } }, { [lastAttemptAt]: { not: null } }] }

  if (value === 'not_recorded') {
    return {
      AND: [
        { submissionKey: null },
        { [lastAttemptAt]: null },
        { OR: [{ [status]: null }, { [status]: { notIn: ['sent', 'failed', 'partial'] } }] },
      ],
    }
  }
  if (value === 'sent') return { [status]: 'sent' }
  if (value === 'failed') return { [status]: { in: ['failed', 'partial'] } }
  return { AND: [{ [status]: value }, tracked] }
}

function buildEnquiryWhere(typeKey, { search = '', dateFrom = '', dateTo = '', emailStatus = '', zohoStatus = '' } = {}) {
  const { searchFields, channels } = requireEnquiryConfig(typeKey)
  return combineWhere(
    buildSearchWhere(search, searchFields),
    buildDateRangeWhere(dateFrom, dateTo),
    buildDeliveryWhere('email', emailStatus, channels),
    buildDeliveryWhere('zoho', zohoStatus, channels)
  )
}

function combineWhere(...clauses) {
  const valid = clauses.filter(Boolean)
  if (valid.length === 0) return undefined
  if (valid.length === 1) return valid[0]
  return { AND: valid }
}

// Single source of truth for which Prisma model and which fields are
// searchable for each of the 7 enquiry categories shown in /admin/enquiries.
// Reused by the paginated admin listing, the "export all matching" CSV
// endpoint, and the cross-category PDF report's lead counts.
const ENQUIRY_MODEL_CONFIG = {
  contact: { model: prisma.contactEnquiry, searchFields: ['name', 'email', 'phone', 'preferredLocation'], channels: ['email', 'zoho'] },
  career: { model: prisma.careerEnquiry, searchFields: ['name', 'email', 'phone', 'jobTitleSnapshot'], channels: ['email'] },
  content: {
    model: prisma.contentEnquiry,
    searchFields: ['name', 'email', 'phone', 'enquiryType', 'country', 'state'],
    channels: ['email', 'zoho'],
  },
  doctor: {
    model: prisma.doctorEnquiry,
    searchFields: ['name', 'email', 'phone', 'enquiryType', 'country', 'state'],
    channels: ['email', 'zoho'],
  },
  package: {
    model: prisma.packageEnquiry,
    searchFields: ['name', 'email', 'phone', 'packageNameSnapshot', 'preferredLocation'],
    channels: ['email', 'zoho'],
  },
  appointment: {
    model: prisma.appointmentEnquiry,
    searchFields: ['firstName', 'lastName', 'email', 'phone', 'country'],
    include: { reportFiles: true },
    channels: ['email', 'zoho'],
  },
  website: { model: prisma.websiteEnquiry, searchFields: ['name', 'email', 'phone', 'formName', 'pageUrl'], channels: ['zoho'] },
}

export function getEnquiryTypeKeys() {
  return Object.keys(ENQUIRY_MODEL_CONFIG)
}

function requireEnquiryConfig(typeKey) {
  const config = ENQUIRY_MODEL_CONFIG[typeKey]
  if (!config) throw new Error(`Unknown enquiry type: ${typeKey}`)
  return config
}

async function listEnquiriesAdminGeneric(typeKey, { page = 1, ...filters } = {}) {
  const { model, include } = requireEnquiryConfig(typeKey)
  const where = buildEnquiryWhere(typeKey, filters)

  const [total, items] = await Promise.all([
    model.count({ where }),
    model.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, include }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

// Fetches every record matching the current search/date filters, with no
// pagination - used by CSV export, which must cover all matching records
// regardless of which page the admin is currently viewing.
export async function listEnquiriesForExport(typeKey, filters = {}) {
  const { model, include } = requireEnquiryConfig(typeKey)
  const where = buildEnquiryWhere(typeKey, filters)
  return model.findMany({ where, orderBy: { createdAt: 'desc' }, include })
}

// Lead count for one category within an optional date range, ignoring
// search - used by the cross-category PDF report.
export async function countEnquiriesByType(typeKey, { dateFrom = '', dateTo = '' } = {}) {
  const { model } = requireEnquiryConfig(typeKey)
  return model.count({ where: buildDateRangeWhere(dateFrom, dateTo) })
}

export async function listContactEnquiriesAdmin(options = {}) {
  return listEnquiriesAdminGeneric('contact', options)
}

export async function listCareerEnquiriesAdmin(options = {}) {
  return listEnquiriesAdminGeneric('career', options)
}

export async function listContentEnquiriesAdmin(options = {}) {
  return listEnquiriesAdminGeneric('content', options)
}

export async function listDoctorEnquiriesAdmin(options = {}) {
  return listEnquiriesAdminGeneric('doctor', options)
}

export async function getContactEnquiryByIdAdmin(id) {
  return prisma.contactEnquiry.findUnique({ where: { id } })
}

export async function getCareerEnquiryByIdAdmin(id) {
  return prisma.careerEnquiry.findUnique({ where: { id } })
}

export async function getContentEnquiryByIdAdmin(id) {
  return prisma.contentEnquiry.findUnique({ where: { id } })
}

export async function getDoctorEnquiryByIdAdmin(id) {
  return prisma.doctorEnquiry.findUnique({ where: { id } })
}

export async function listPackageEnquiriesAdmin(options = {}) {
  return listEnquiriesAdminGeneric('package', options)
}

export async function getPackageEnquiryByIdAdmin(id) {
  return prisma.packageEnquiry.findUnique({ where: { id } })
}

export async function listAppointmentEnquiriesAdmin(options = {}) {
  return listEnquiriesAdminGeneric('appointment', options)
}

export async function getAppointmentEnquiryByIdAdmin(id) {
  return prisma.appointmentEnquiry.findUnique({ where: { id }, include: { reportFiles: true } })
}

export async function listWebsiteEnquiriesAdmin(options = {}) {
  return listEnquiriesAdminGeneric('website', options)
}

export async function getWebsiteEnquiryByIdAdmin(id) {
  return prisma.websiteEnquiry.findUnique({ where: { id } })
}
