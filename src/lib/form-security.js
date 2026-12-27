import { NextResponse } from 'next/server'
import { verifyTurnstileToken } from './turnstile.js'
import { checkFormRateLimit } from './form-rate-limit.js'
import { HONEYPOT_FIELD, CAPTCHA_TOKEN_FIELD, SUBMISSION_KEY_FIELD } from './form-protection-fields.js'

export const JSON_BODY_LIMIT_BYTES = 64 * 1024
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const GENERIC_REJECTION = 'Could not submit your enquiry. Please try again.'

export function jsonError(message, status, extra = {}) {
  return NextResponse.json({ error: message, ...extra }, { status })
}

export function checkContentLength(request, maxBytes) {
  const header = request.headers.get('content-length')
  if (header === null) return jsonError('Request size could not be determined. Please try again.', 411)
  const length = Number(header)
  if (!Number.isFinite(length) || length < 0) return jsonError('Invalid request.', 400)
  if (length > maxBytes) return jsonError('The submission is too large. Please reduce attachment sizes and try again.', 413)
  return null
}

export async function readLimitedJson(request, maxBytes = JSON_BODY_LIMIT_BYTES) {
  const header = request.headers.get('content-length')
  if (header !== null && Number(header) > maxBytes) {
    return { response: jsonError('The submission is too large.', 413) }
  }

  let raw
  try {
    raw = await request.text()
  } catch {
    return { response: jsonError('Invalid request body', 400) }
  }
  if (Buffer.byteLength(raw, 'utf8') > maxBytes) return { response: jsonError('The submission is too large.', 413) }

  try {
    const body = JSON.parse(raw)
    if (!body || typeof body !== 'object' || Array.isArray(body)) return { response: jsonError('Invalid request body', 400) }
    return { body }
  } catch {
    return { response: jsonError('Invalid request body', 400) }
  }
}

export function readSubmissionKey(value) {
  return typeof value === 'string' && UUID_PATTERN.test(value.trim()) ? value.trim().toLowerCase() : null
}

export async function protectFormSubmission(request, { scope, action, fields }) {
  const honeypot = fields?.[HONEYPOT_FIELD]
  if (typeof honeypot === 'string' && honeypot.trim() !== '') {
    console.warn(`[form-security] honeypot triggered on ${scope}`)
    return { ok: false, response: jsonError(GENERIC_REJECTION, 400) }
  }

  const rate = await checkFormRateLimit(request, scope)
  if (!rate.allowed) {
    const response = jsonError('Too many submissions from your network. Please wait a few minutes and try again.', 429)
    response.headers.set('Retry-After', String(rate.retryAfterSeconds))
    return { ok: false, response }
  }

  const submissionKey = readSubmissionKey(fields?.[SUBMISSION_KEY_FIELD])

  const verification = await verifyTurnstileToken({
    token: fields?.[CAPTCHA_TOKEN_FIELD],
    expectedAction: action,
    remoteIp: rate.ip,
    idempotencyKey: submissionKey,
  })
  if (!verification.ok) {
    return { ok: false, response: jsonError(verification.message, verification.status, { code: verification.code }) }
  }

  return { ok: true, submissionKey }
}

export function isUniqueConstraintError(error) {
  return error?.code === 'P2002'
}

export async function findEnquiryBySubmissionKey(model, submissionKey) {
  if (!submissionKey) return null
  return model.findUnique({ where: { submissionKey }, select: { id: true } })
}

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’()\-,]*$/u

export function cleanText(value) {
  if (typeof value !== 'string') return ''
  return value.replace(CONTROL_CHARS, '').trim()
}

export function isValidPersonName(value) {
  return typeof value === 'string' && value.length <= 120 && NAME_PATTERN.test(value)
}

export function lengthErrors(limits) {
  const errors = []
  for (const [label, [value, max]] of Object.entries(limits)) {
    if (typeof value === 'string' && value.length > max) errors.push(`${label} must be ${max} characters or fewer`)
  }
  return errors
}

export function sanitizeOriginalFileName(name) {
  const base = String(name || 'file')
    .replace(/^.*[\\/]/, '')
    .replace(CONTROL_CHARS, '')
    .replace(/[<>:"|?*]/g, '_')
    .trim()
  return (base || 'file').slice(0, 200)
}
