import { renderEmailLayout, fieldsTable, escapeHtml } from '../layout.js'

export function adminNotificationEmail(data) {
  const html = renderEmailLayout({
    heading: 'New Prof. Mohamed Rela Appointment Request',
    bodyHtml: fieldsTable([
      ['Submitted At', new Date(data.createdAt).toLocaleString()],
      ['Name', `${data.firstName} ${data.lastName}`],
      ['Gender', data.gender],
      ['Date of Birth', new Date(data.dateOfBirth).toLocaleDateString()],
      ['Email', data.email],
      ['Mobile', data.phone],
      ['Country', data.country],
      ['Current Medical Issue', data.medicalIssue],
      ['Report Method', data.reportMethod],
      ['Report URL', data.reportUrl],
      ['Preferred Appointment Week', new Date(data.preferredWeek).toLocaleDateString()],
      ['Page URL', data.pageUrl],
    ]),
  })

  return { subject: `New Appointment Request from ${data.firstName} ${data.lastName}`, html }
}

export function thankYouEmail(data) {
  const html = renderEmailLayout({
    heading: 'Thank You for Your Appointment Request',
    bodyHtml: `<p>Dear ${escapeHtml(data.firstName)},</p>
<p>Thank you for requesting an appointment with Prof. Mohamed Rela. We have received your submission and will contact you shortly.</p>
<p>Warm regards,<br/>Rela Hospital</p>`,
  })

  return { subject: 'We Received Your Appointment Request — Rela Hospital', html }
}
