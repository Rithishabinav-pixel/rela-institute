import { prisma } from './prisma.js'
import { sendMail, getAdminEmail } from './email/mailer.js'
import * as contactTemplate from './email/templates/contact.js'
import * as careerTemplate from './email/templates/career.js'
import * as contentTemplate from './email/templates/content.js'
import * as doctorTemplate from './email/templates/doctor.js'
import * as packageTemplate from './email/templates/package.js'
import * as appointmentTemplate from './email/templates/appointment.js'
import { scheduleZohoSync } from './zoho.js'

async function dispatchEmails(model, id, data, template) {
  try {
    const adminEmail = getAdminEmail()

    const [adminSend, userSend] = await Promise.all([
      adminEmail
        ? sendMail({ ...template.adminNotificationEmail(data), to: adminEmail })
        : Promise.resolve({ sent: false, reason: 'no-admin-email' }),
      sendMail({ ...template.thankYouEmail(data), to: data.email }),
    ])

    const emailStatus = adminSend.sent && userSend.sent ? 'sent' : adminSend.sent || userSend.sent ? 'partial' : 'failed'

    await model.update({ where: { id }, data: { emailStatus } }).catch(() => {})

    return { adminSend, userSend, emailStatus }
  } catch (error) {
    console.error('[enquiries] email dispatch failed:', error.message)
    return { adminSend: { sent: false }, userSend: { sent: false }, emailStatus: 'failed' }
  }
}

export async function createContactEnquiry(input) {
  const record = await prisma.contactEnquiry.create({ data: { ...input, zohoStatus: 'pending' } })
  scheduleZohoSync('contact', record.id)
  await dispatchEmails(prisma.contactEnquiry, record.id, { ...record }, contactTemplate)
  return record
}

export async function createCareerEnquiry(input, context = {}) {
  const { origin, jobSlug } = context
  const record = await prisma.careerEnquiry.create({ data: input })

  await dispatchEmails(
    prisma.careerEnquiry,
    record.id,
    {
      ...record,
      jobPageUrl: origin && jobSlug ? `${origin}/careers/detail/${jobSlug}` : null,
      resumeAdminUrl: origin && record.resumePath ? `${origin}/api/admin/career-enquiries/${record.id}/resume` : null,
    },
    careerTemplate
  )

  return record
}

export async function createContentEnquiry(input) {
  const record = await prisma.contentEnquiry.create({ data: { ...input, zohoStatus: 'pending' } })
  scheduleZohoSync('content', record.id)
  await dispatchEmails(prisma.contentEnquiry, record.id, { ...record }, contentTemplate)
  return record
}

export async function createDoctorEnquiry(input) {
  const record = await prisma.doctorEnquiry.create({ data: { ...input, zohoStatus: 'pending' } })
  scheduleZohoSync('doctor', record.id)
  await dispatchEmails(prisma.doctorEnquiry, record.id, { ...record }, doctorTemplate)
  return record
}

export async function createPackageEnquiry(input) {
  const record = await prisma.packageEnquiry.create({ data: { ...input, zohoStatus: 'pending' } })
  scheduleZohoSync('package', record.id)
  await dispatchEmails(prisma.packageEnquiry, record.id, { ...record }, packageTemplate)
  return record
}

export async function createAppointmentEnquiry(input) {
  const { reportFiles, ...rest } = input

  const record = await prisma.appointmentEnquiry.create({
    data: {
      ...rest,
      zohoStatus: 'pending',
      reportFiles: reportFiles?.length
        ? { create: reportFiles.map((file, index) => ({ storedPath: file.storedPath, originalName: file.originalName, sortOrder: index })) }
        : undefined,
    },
    include: { reportFiles: true },
  })

  scheduleZohoSync('appointment', record.id)
  await dispatchEmails(prisma.appointmentEnquiry, record.id, { ...record }, appointmentTemplate)
  return record
}

// Enquiries from forms without a dedicated table (static landing pages under
// public/lp, Academics, International Patients, Second Opinion).
export async function createWebsiteEnquiry(input) {
  const record = await prisma.websiteEnquiry.create({ data: { ...input, zohoStatus: 'pending' } })
  scheduleZohoSync('website', record.id)
  return record
}

// Duplicate-submission guard shared by the public enquiry routes: the same
// mobile number submitting the same form again within this window is treated
// as a repeat (double click, resubmit) of the earlier enquiry, so no second
// row is created and Zoho is not called twice.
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
  contact: { model: prisma.contactEnquiry, searchFields: ['name', 'email', 'phone', 'preferredLocation'] },
  career: { model: prisma.careerEnquiry, searchFields: ['name', 'email', 'phone', 'jobTitleSnapshot'] },
  content: { model: prisma.contentEnquiry, searchFields: ['name', 'email', 'phone', 'enquiryType', 'country', 'state'] },
  doctor: { model: prisma.doctorEnquiry, searchFields: ['name', 'email', 'phone', 'enquiryType', 'country', 'state'] },
  package: { model: prisma.packageEnquiry, searchFields: ['name', 'email', 'phone', 'packageNameSnapshot', 'preferredLocation'] },
  appointment: {
    model: prisma.appointmentEnquiry,
    searchFields: ['firstName', 'lastName', 'email', 'phone', 'country'],
    include: { reportFiles: true },
  },
  website: { model: prisma.websiteEnquiry, searchFields: ['name', 'email', 'phone', 'formName', 'pageUrl'] },
}

export function getEnquiryTypeKeys() {
  return Object.keys(ENQUIRY_MODEL_CONFIG)
}

function requireEnquiryConfig(typeKey) {
  const config = ENQUIRY_MODEL_CONFIG[typeKey]
  if (!config) throw new Error(`Unknown enquiry type: ${typeKey}`)
  return config
}

async function listEnquiriesAdminGeneric(typeKey, { page = 1, search = '', dateFrom = '', dateTo = '' } = {}) {
  const { model, searchFields, include } = requireEnquiryConfig(typeKey)
  const where = combineWhere(buildSearchWhere(search, searchFields), buildDateRangeWhere(dateFrom, dateTo))

  const [total, items] = await Promise.all([
    model.count({ where }),
    model.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE, include }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

// Fetches every record matching the current search/date filters, with no
// pagination - used by CSV export, which must cover all matching records
// regardless of which page the admin is currently viewing.
export async function listEnquiriesForExport(typeKey, { search = '', dateFrom = '', dateTo = '' } = {}) {
  const { model, searchFields, include } = requireEnquiryConfig(typeKey)
  const where = combineWhere(buildSearchWhere(search, searchFields), buildDateRangeWhere(dateFrom, dateTo))
  return model.findMany({ where, orderBy: { createdAt: 'desc' }, include })
}

// Lead count for one category within an optional date range, ignoring
// search - used by the cross-category PDF report.
export async function countEnquiriesByType(typeKey, { dateFrom = '', dateTo = '' } = {}) {
  const { model } = requireEnquiryConfig(typeKey)
  return model.count({ where: buildDateRangeWhere(dateFrom, dateTo) })
}

export async function listContactEnquiriesAdmin({ page = 1, search = '', dateFrom = '', dateTo = '' } = {}) {
  return listEnquiriesAdminGeneric('contact', { page, search, dateFrom, dateTo })
}

export async function listCareerEnquiriesAdmin({ page = 1, search = '', dateFrom = '', dateTo = '' } = {}) {
  return listEnquiriesAdminGeneric('career', { page, search, dateFrom, dateTo })
}

export async function listContentEnquiriesAdmin({ page = 1, search = '', dateFrom = '', dateTo = '' } = {}) {
  return listEnquiriesAdminGeneric('content', { page, search, dateFrom, dateTo })
}

export async function listDoctorEnquiriesAdmin({ page = 1, search = '', dateFrom = '', dateTo = '' } = {}) {
  return listEnquiriesAdminGeneric('doctor', { page, search, dateFrom, dateTo })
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

export async function listPackageEnquiriesAdmin({ page = 1, search = '', dateFrom = '', dateTo = '' } = {}) {
  return listEnquiriesAdminGeneric('package', { page, search, dateFrom, dateTo })
}

export async function getPackageEnquiryByIdAdmin(id) {
  return prisma.packageEnquiry.findUnique({ where: { id } })
}

export async function listAppointmentEnquiriesAdmin({ page = 1, search = '', dateFrom = '', dateTo = '' } = {}) {
  return listEnquiriesAdminGeneric('appointment', { page, search, dateFrom, dateTo })
}

export async function getAppointmentEnquiryByIdAdmin(id) {
  return prisma.appointmentEnquiry.findUnique({ where: { id }, include: { reportFiles: true } })
}

export async function listWebsiteEnquiriesAdmin({ page = 1, search = '', dateFrom = '', dateTo = '' } = {}) {
  return listEnquiriesAdminGeneric('website', { page, search, dateFrom, dateTo })
}

export async function getWebsiteEnquiryByIdAdmin(id) {
  return prisma.websiteEnquiry.findUnique({ where: { id } })
}
