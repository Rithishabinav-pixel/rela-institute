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

export async function listContactEnquiriesAdmin(page = 1) {
  const [total, items] = await Promise.all([
    prisma.contactEnquiry.count(),
    prisma.contactEnquiry.findMany({ orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

export async function listCareerEnquiriesAdmin(page = 1) {
  const [total, items] = await Promise.all([
    prisma.careerEnquiry.count(),
    prisma.careerEnquiry.findMany({ orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

export async function listContentEnquiriesAdmin(page = 1) {
  const [total, items] = await Promise.all([
    prisma.contentEnquiry.count(),
    prisma.contentEnquiry.findMany({ orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

export async function listDoctorEnquiriesAdmin(page = 1) {
  const [total, items] = await Promise.all([
    prisma.doctorEnquiry.count(),
    prisma.doctorEnquiry.findMany({ orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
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

export async function listPackageEnquiriesAdmin(page = 1) {
  const [total, items] = await Promise.all([
    prisma.packageEnquiry.count(),
    prisma.packageEnquiry.findMany({ orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

export async function getPackageEnquiryByIdAdmin(id) {
  return prisma.packageEnquiry.findUnique({ where: { id } })
}

export async function listAppointmentEnquiriesAdmin(page = 1, search = '') {
  const trimmedSearch = (search || '').trim()
  const where = trimmedSearch
    ? {
        OR: [
          { firstName: { contains: trimmedSearch, mode: 'insensitive' } },
          { lastName: { contains: trimmedSearch, mode: 'insensitive' } },
          { email: { contains: trimmedSearch, mode: 'insensitive' } },
          { phone: { contains: trimmedSearch, mode: 'insensitive' } },
          { country: { contains: trimmedSearch, mode: 'insensitive' } },
        ],
      }
    : undefined

  const [total, items] = await Promise.all([
    prisma.appointmentEnquiry.count({ where }),
    prisma.appointmentEnquiry.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { reportFiles: true },
    }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

export async function getAppointmentEnquiryByIdAdmin(id) {
  return prisma.appointmentEnquiry.findUnique({ where: { id }, include: { reportFiles: true } })
}

export async function listWebsiteEnquiriesAdmin(page = 1, search = '') {
  const trimmedSearch = (search || '').trim()
  const where = trimmedSearch
    ? {
        OR: [
          { name: { contains: trimmedSearch, mode: 'insensitive' } },
          { email: { contains: trimmedSearch, mode: 'insensitive' } },
          { phone: { contains: trimmedSearch, mode: 'insensitive' } },
          { formName: { contains: trimmedSearch, mode: 'insensitive' } },
          { pageUrl: { contains: trimmedSearch, mode: 'insensitive' } },
        ],
      }
    : undefined

  const [total, items] = await Promise.all([
    prisma.websiteEnquiry.count({ where }),
    prisma.websiteEnquiry.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
  ])
  return { items, total, page, pageSize: PAGE_SIZE, totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)) }
}

export async function getWebsiteEnquiryByIdAdmin(id) {
  return prisma.websiteEnquiry.findUnique({ where: { id } })
}
