const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const VERIFY_TIMEOUT_MS = 8000
const MAX_TOKEN_LENGTH = 2048
const ACTION_PATTERN = /^[A-Za-z0-9_-]{1,32}$/
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const IP_PATTERN = /^(?:\d{1,3}(?:\.\d{1,3}){3}|[0-9a-f:]{2,39})$/i

const TEST_SECRET_KEYS = new Set([
  '1x0000000000000000000000000000000AA',
  '2x0000000000000000000000000000000AA',
  '3x0000000000000000000000000000000AA',
])

const MESSAGES = {
  unavailable: 'Security verification is temporarily unavailable. Please try again in a few minutes.',
  missing: 'Please complete the security check and try again.',
  expired: 'Your security check has expired. Please complete it again and resubmit.',
  invalid: 'The security check could not be verified. Please try again.',
  network: 'We could not confirm the security check right now. Please try again.',
}

const loggedConfigErrors = new Set()

function logConfigErrorOnce(message) {
  if (loggedConfigErrors.has(message)) return
  loggedConfigErrors.add(message)
  console.error(`[turnstile] configuration error: ${message}`)
}

function hostnameVariants(hostname) {
  const host = hostname.toLowerCase()
  return host.startsWith('www.') ? [host, host.slice(4)] : [host, `www.${host}`]
}

// Accepts either a bare hostname ("localhost", "relainstitute.com") or a
// full origin ("http://localhost:3000") so a stray scheme/port in
// TURNSTILE_ALLOWED_HOSTNAMES doesn't silently make every entry unmatchable -
// Cloudflare's siteverify response always gives back a bare hostname.
function parseHostname(value) {
  if (!value.includes('://')) return value.replace(/:\d+$/, '')
  try {
    return new URL(value).hostname
  } catch {
    return value
  }
}

export function getAllowedHostnames() {
  const configured = (process.env.TURNSTILE_ALLOWED_HOSTNAMES || '')
    .split(',')
    .map((value) => parseHostname(value.trim().toLowerCase()))
    .filter(Boolean)
  if (configured.length > 0) return new Set(configured)

  const siteUrl = (process.env.SITE_URL || '').trim()
  if (!siteUrl) return new Set()
  try {
    return new Set(hostnameVariants(new URL(siteUrl).hostname))
  } catch {
    return new Set()
  }
}

export function getTurnstileConfig() {
  const secret = (process.env.TURNSTILE_SECRET_KEY || '').trim()
  if (!secret) return { error: 'TURNSTILE_SECRET_KEY is not set' }

  const testMode = TEST_SECRET_KEYS.has(secret)
  if (testMode && process.env.TURNSTILE_ALLOW_TEST_KEYS !== 'true') {
    return { error: 'a Cloudflare test secret key is configured but TURNSTILE_ALLOW_TEST_KEYS is not "true"' }
  }

  const hostnames = getAllowedHostnames()
  if (!testMode && hostnames.size === 0) {
    return { error: 'no trusted hostnames configured (set TURNSTILE_ALLOWED_HOSTNAMES or SITE_URL)' }
  }

  return { secret, testMode, hostnames }
}

export function isValidTurnstileAction(action) {
  return typeof action === 'string' && ACTION_PATTERN.test(action)
}

export function validateSiteverifyResult(result, { expectedAction, hostnames, testMode }) {
  if (!result || typeof result !== 'object' || result.success !== true) {
    const codes = Array.isArray(result?.['error-codes']) ? result['error-codes'] : []
    if (codes.includes('timeout-or-duplicate')) return { ok: false, reason: 'expired' }
    if (codes.includes('internal-error')) return { ok: false, reason: 'network' }
    return { ok: false, reason: 'invalid' }
  }

  if (testMode) return { ok: true }

  const hostname = typeof result.hostname === 'string' ? result.hostname.toLowerCase() : ''
  if (!hostname || !hostnames.has(hostname)) return { ok: false, reason: 'invalid', detail: 'hostname mismatch' }

  if (result.action !== expectedAction) return { ok: false, reason: 'invalid', detail: 'action mismatch' }

  return { ok: true }
}

function failure(reason, status) {
  return { ok: false, status, code: `captcha_${reason}`, message: MESSAGES[reason] }
}

export async function verifyTurnstileToken({ token, expectedAction, remoteIp, idempotencyKey }) {
  const config = getTurnstileConfig()
  if (config.error) {
    logConfigErrorOnce(config.error)
    return failure('unavailable', 503)
  }

  if (!isValidTurnstileAction(expectedAction)) {
    logConfigErrorOnce(`invalid expected action for a form endpoint`)
    return failure('unavailable', 503)
  }

  if (typeof token !== 'string' || !token.trim() || token.length > MAX_TOKEN_LENGTH) {
    return failure('missing', 400)
  }

  const body = new URLSearchParams()
  body.set('secret', config.secret)
  body.set('response', token.trim())
  if (typeof remoteIp === 'string' && IP_PATTERN.test(remoteIp)) body.set('remoteip', remoteIp)
  if (typeof idempotencyKey === 'string' && UUID_PATTERN.test(idempotencyKey)) body.set('idempotency_key', idempotencyKey)

  let response
  try {
    response = await fetch(SITEVERIFY_URL, {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
      cache: 'no-store',
    })
  } catch (error) {
    console.error(`[turnstile] siteverify request failed: ${error.name === 'TimeoutError' ? 'timed out' : error.name}`)
    return failure('network', 503)
  }

  if (!response.ok) {
    console.error(`[turnstile] siteverify returned HTTP ${response.status}`)
    return failure('network', 503)
  }

  let result
  try {
    result = await response.json()
  } catch {
    console.error('[turnstile] siteverify returned an unreadable response')
    return failure('network', 503)
  }

  const outcome = validateSiteverifyResult(result, {
    expectedAction,
    hostnames: config.hostnames,
    testMode: config.testMode,
  })

  if (outcome.ok) return { ok: true }

  if (outcome.detail) console.warn(`[turnstile] rejected token for action "${expectedAction}": ${outcome.detail}`)
  if (outcome.reason === 'network') return failure('network', 503)
  return failure(outcome.reason, 403)
}
