import nodemailer from 'nodemailer'

let cachedTransporter = null
let loggedMissingConfigWarning = false

export function isMailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_USER && process.env.SMTP_PASS)
}

function getTransporter() {
  if (cachedTransporter) return cachedTransporter
  if (!isMailConfigured()) return null

  cachedTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 15000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  })

  return cachedTransporter
}

export function getAdminEmail() {
  return process.env.ADMIN_EMAIL || ''
}

const SINGLE_ADDRESS = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/

function headerSafe(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim()
}

function safeAddress(value) {
  const address = headerSafe(value)
  return SINGLE_ADDRESS.test(address) && address.length <= 254 ? address : null
}

export async function sendMail({ to, subject, html, replyTo }) {
  if (!to) return { sent: false, reason: 'no-recipient' }
  const recipients = String(to).split(',').map((address) => safeAddress(address))
  if (recipients.some((address) => !address)) return { sent: false, reason: 'invalid-recipient' }

  const transporter = getTransporter()
  if (!transporter) {
    if (!loggedMissingConfigWarning) {
      loggedMissingConfigWarning = true
      console.warn('[mailer] SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS are not fully configured — emails will be skipped.')
    }
    return { sent: false, reason: 'not-configured' }
  }

  try {
    const message = {
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: recipients,
      subject: headerSafe(subject),
      html,
    }
    const safeReplyTo = replyTo ? safeAddress(replyTo) : null
    if (safeReplyTo) message.replyTo = safeReplyTo

    const info = await transporter.sendMail(message)
    const accepted = Array.isArray(info?.accepted) ? info.accepted.length : 0
    if (accepted === 0) return { sent: false, reason: 'rejected' }
    return { sent: true }
  } catch (error) {
    console.error('[mailer] failed to send email:', error.code || error.name)
    return { sent: false, reason: 'send-error', code: typeof error.code === 'string' ? error.code : null }
  }
}
