import { after } from 'next/server'
import { parsePhoneNumber } from 'libphonenumber-js'
import { prisma } from './prisma.js'

// Zoho Healthcare CRM: every new patient enquiry is pushed to the
// `createwebsiteenquiry` Deluge function. The endpoint and its API key are
// read from server-only environment variables (never NEXT_PUBLIC_*), so the
// key is never sent to the browser. Browsers post to our own API routes;
// only this module talks to Zoho.
//
// Reliability: the enquiry is always saved first with zohoStatus 'pending'.
// The Zoho call runs after the HTTP response (next/server `after`), with a
// few quick retries. If Zoho is still unavailable the row is marked 'failed'
// with the error, and is retried later by retryFailedZohoEnquiries(), which
// runs after every new submission and can also be triggered from the admin
// API (POST /api/admin/enquiries/zoho-retry). A database enquiry is never lost
// because Zoho failed.

const ZOHO_SOURCE = 'Website'
const REQUEST_TIMEOUT_MS = 10_000
const INLINE_RETRY_DELAYS_MS = [0, 2_000, 5_000]
const MAX_TOTAL_ATTEMPTS = 10
const RETRY_SWEEP_MIN_AGE_MS = 5 * 60 * 1000
const RETRY_SWEEP_BATCH = 10

// Enquiry types that are synced to Zoho, and how to read name/mobile/email
// from each table. Career applications are deliberately not sent to the
// patient CRM.
const ZOHO_TYPES = {
  contact: { model: () => prisma.contactEnquiry, map: (r) => ({ name: r.name, phone: r.phone, email: r.email }) },
  content: { model: () => prisma.contentEnquiry, map: (r) => ({ name: r.name, phone: r.phone, email: r.email }) },
  doctor: { model: () => prisma.doctorEnquiry, map: (r) => ({ name: r.name, phone: r.phone, email: r.email }) },
  package: { model: () => prisma.packageEnquiry, map: (r) => ({ name: r.name, phone: r.phone, email: r.email }) },
  appointment: {
    model: () => prisma.appointmentEnquiry,
    map: (r) => ({ name: `${r.firstName} ${r.lastName}`.trim(), phone: r.phone, email: r.email }),
  },
  website: { model: () => prisma.websiteEnquiry, map: (r) => ({ name: r.name, phone: r.phone, email: r.email }) },
}

export const ZOHO_ENQUIRY_TYPES = Object.keys(ZOHO_TYPES)

function getZohoEndpoint() {
  const baseUrl = (process.env.ZOHO_ENQUIRY_API_URL || '').trim()
  const apiKey = (process.env.ZOHO_ENQUIRY_API_KEY || '').trim()
  if (!baseUrl) return null

  let url
  try {
    url = new URL(baseUrl)
  } catch {
    return null
  }

  // HTTPS only, except a local mock endpoint used for testing.
  const isLocalhost = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && isLocalhost)) {
    return null
  }

  if (apiKey) {
    url.searchParams.set('auth_type', 'apikey')
    url.searchParams.set('zapikey', apiKey)
  }

  if (!url.searchParams.get('zapikey')) return null
  return url.toString()
}

// Zoho expects a plain mobile number. Indian numbers are sent as their 10
// national digits (as in Zoho's example); other countries keep their
// international +<code> form so the country is not lost.
export function formatMobileForZoho(phone) {
  const value = (phone || '').trim()
  if (!value) return ''

  try {
    const parsed = parsePhoneNumber(value)
    if (parsed) return parsed.countryCallingCode === '91' ? parsed.nationalNumber : parsed.number
  } catch {
    // fall through to a digits-only fallback
  }

  return value.replace(/[^\d+]/g, '')
}

// Builds exactly the JSON Zoho specifies. Optional fields are omitted
// entirely when empty, never sent as "".
export function buildZohoPayload({ name, phone, alternatePhone, email }) {
  const payload = {
    name: (name || '').trim(),
    mobile: formatMobileForZoho(phone),
  }

  const alternateMobile = formatMobileForZoho(alternatePhone)
  if (alternateMobile) payload.alternate_mobile = alternateMobile

  const trimmedEmail = (email || '').trim()
  if (trimmedEmail) payload.email = trimmedEmail

  payload.source = ZOHO_SOURCE
  return payload
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function postToZoho(payload) {
  const endpoint = getZohoEndpoint()
  if (!endpoint) {
    return { ok: false, error: 'Zoho is not configured (ZOHO_ENQUIRY_API_URL / ZOHO_ENQUIRY_API_KEY missing or invalid)' }
  }

  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      cache: 'no-store',
    })
  } catch (error) {
    // Never include the endpoint in the message: it contains the API key.
    return { ok: false, retryable: true, error: `Network error: ${error.name === 'TimeoutError' ? 'request timed out' : error.message}` }
  }

  const text = await response.text().catch(() => '')
  let body = null
  try {
    body = text ? JSON.parse(text) : null
  } catch {
    body = null
  }

  if (response.ok && body?.code === 'success') {
    return { ok: true, status: response.status, body }
  }

  const detail = body?.message || body?.code || text.slice(0, 300) || 'empty response'
  return {
    ok: false,
    status: response.status,
    retryable: response.status >= 500 || response.status === 429,
    error: `HTTP ${response.status}: ${detail}`,
  }
}

const ZOHO_STALE_PROCESSING_MS = 10 * 60 * 1000
const RECORD_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/

function pickRecordId(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  if (typeof value === 'string' && RECORD_ID_PATTERN.test(value)) return value
  return null
}

export function extractZohoRecordId(body) {
  if (!body || typeof body !== 'object') return null
  const direct = pickRecordId(body.id) || pickRecordId(body.details?.id) || pickRecordId(body.data?.[0]?.details?.id)
  if (direct) return direct

  const output = body.details?.output
  if (typeof output === 'string' && output.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(output)
      return pickRecordId(parsed?.id) || pickRecordId(parsed?.record_id) || pickRecordId(parsed?.data?.[0]?.details?.id)
    } catch {
      return null
    }
  }
  return null
}

function zohoClaimWhere(id) {
  return {
    id,
    OR: [
      { zohoStatus: { in: ['pending', 'failed'] } },
      { zohoStatus: 'processing', zohoLastAttemptAt: { lt: new Date(Date.now() - ZOHO_STALE_PROCESSING_MS) } },
    ],
  }
}

export async function syncEnquiryToZoho(type, id, { inlineRetries = true } = {}) {
  const config = ZOHO_TYPES[type]
  if (!config) return { ok: false, error: `Unknown enquiry type: ${type}` }

  const model = config.model()
  const claim = await model.updateMany({
    where: zohoClaimWhere(id),
    data: { zohoStatus: 'processing', zohoLastAttemptAt: new Date() },
  })
  if (claim.count === 0) {
    const current = await model.findUnique({ where: { id }, select: { zohoStatus: true } })
    return { ok: current?.zohoStatus === 'sent', skipped: true }
  }

  const record = await model.findUnique({ where: { id } })
  const payload = buildZohoPayload(config.map(record))
  if (!payload.name || !payload.mobile) {
    await model.update({ where: { id }, data: { zohoStatus: 'failed', zohoError: 'Missing name or mobile' } }).catch(() => {})
    return { ok: false, error: 'Missing name or mobile' }
  }

  const delays = inlineRetries ? INLINE_RETRY_DELAYS_MS : [0]
  let attempts = record.zohoAttempts
  let result

  for (const delay of delays) {
    if (delay) await sleep(delay)
    attempts += 1
    result = await postToZoho(payload)
    if (result.ok || !result.retryable) break
  }

  await model
    .update({
      where: { id },
      data: result.ok
        ? {
            zohoStatus: 'sent',
            zohoAttempts: attempts,
            zohoError: null,
            zohoSyncedAt: new Date(),
            zohoLastAttemptAt: new Date(),
            zohoRecordId: extractZohoRecordId(result.body),
          }
        : {
            zohoStatus: 'failed',
            zohoAttempts: attempts,
            zohoError: (result.error || 'Unknown error').slice(0, 1000),
            zohoLastAttemptAt: new Date(),
          },
    })
    .catch((error) => console.error(`[zoho] could not record sync status for ${type} #${id}:`, error.message))

  if (!result.ok) console.error(`[zoho] ${type} enquiry #${id} not sent:`, result.error)
  return result
}

export async function retryEnquiryZoho(type, id) {
  const config = ZOHO_TYPES[type]
  if (!config) return { ok: false, status: 400, error: 'Zoho sync is not applicable to this enquiry type' }

  const record = await config
    .model()
    .findUnique({ where: { id }, select: { zohoStatus: true, zohoLastAttemptAt: true, submissionKey: true } })
  if (!record) return { ok: false, status: 404, error: 'Enquiry not found' }
  if (!record.submissionKey && !record.zohoLastAttemptAt) {
    return { ok: false, status: 409, error: 'Enquiries submitted before delivery tracking cannot be retried' }
  }

  const staleProcessing =
    record.zohoStatus === 'processing' &&
    record.zohoLastAttemptAt &&
    record.zohoLastAttemptAt.getTime() < Date.now() - ZOHO_STALE_PROCESSING_MS
  if (record.zohoStatus !== 'failed' && !staleProcessing) {
    return { ok: false, status: 409, error: 'Only failed Zoho deliveries can be retried' }
  }

  const result = await syncEnquiryToZoho(type, id, { inlineRetries: false })
  if (result.skipped) return { ok: false, status: 409, error: 'A delivery attempt is already in progress' }
  return { ok: true, delivered: Boolean(result.ok) }
}

export async function retryFailedZohoEnquiries({ limit = RETRY_SWEEP_BATCH, minAgeMs = RETRY_SWEEP_MIN_AGE_MS } = {}) {
  const cutoff = new Date(Date.now() - minAgeMs)
  const staleCutoff = new Date(Date.now() - ZOHO_STALE_PROCESSING_MS)
  const summary = { attempted: 0, sent: 0, failed: 0 }

  for (const type of ZOHO_ENQUIRY_TYPES) {
    const rows = await ZOHO_TYPES[type]
      .model()
      .findMany({
        where: {
          zohoAttempts: { lt: MAX_TOTAL_ATTEMPTS },
          createdAt: { lte: cutoff },
          OR: [{ submissionKey: { not: null } }, { zohoLastAttemptAt: { not: null } }],
          AND: [
            {
              OR: [
                { zohoStatus: { in: ['pending', 'failed'] } },
                { zohoStatus: 'processing', zohoLastAttemptAt: { lt: staleCutoff } },
              ],
            },
          ],
        },
        orderBy: { createdAt: 'asc' },
        take: limit,
        select: { id: true },
      })
      .catch(() => [])

    for (const row of rows) {
      summary.attempted += 1
      const result = await syncEnquiryToZoho(type, row.id, { inlineRetries: false })
      if (result.ok) summary.sent += 1
      else summary.failed += 1
    }
  }

  return summary
}

// Call from a route handler right after a new enquiry is saved. The Zoho
// request runs after the response is sent, so the visitor never waits on it,
// then any earlier failed enquiries are retried.
export function scheduleZohoSync(type, id) {
  try {
    after(async () => {
      try {
        await syncEnquiryToZoho(type, id)
        await retryFailedZohoEnquiries()
      } catch (error) {
        console.error(`[zoho] background sync failed for ${type} #${id}:`, error.message)
      }
    })
  } catch (error) {
    // Outside a request scope (e.g. a script): run it now instead.
    console.warn('[zoho] after() unavailable, syncing inline:', error.message)
    return syncEnquiryToZoho(type, id).catch(() => {})
  }
}
