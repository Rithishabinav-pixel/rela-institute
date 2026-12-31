import crypto from 'node:crypto'
import { cookies } from 'next/headers'

export const SESSION_COOKIE_NAME = 'admin_session'
export const ROLES = { ADMIN: 'ADMIN', SEO: 'SEO' }
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000 // 8 hours

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret) throw new Error('ADMIN_SESSION_SECRET environment variable is not set')
  return secret
}

function sign(payload) {
  return crypto.createHmac('sha256', getSecret()).update(payload).digest('hex')
}

function createSessionToken(username, role) {
  const expiresAt = Date.now() + SESSION_DURATION_MS
  const payload = JSON.stringify({ u: username, r: role, e: expiresAt })
  const signature = sign(payload)
  return `${Buffer.from(payload).toString('base64url')}.${signature}`
}

// Pure function (no cookie access) so it can also be used from proxy.js,
// which reads the cookie off the NextRequest instead of next/headers.
export function parseSessionToken(token) {
  if (!token || typeof token !== 'string') return null

  const dotIndex = token.indexOf('.')
  if (dotIndex === -1) return null

  const encodedPayload = token.slice(0, dotIndex)
  const signature = token.slice(dotIndex + 1)
  if (!encodedPayload || !signature) return null

  let payloadStr
  try {
    payloadStr = Buffer.from(encodedPayload, 'base64url').toString('utf8')
  } catch {
    return null
  }

  const expectedSignature = sign(payloadStr)
  const signatureBuffer = Buffer.from(signature)
  const expectedBuffer = Buffer.from(expectedSignature)
  if (signatureBuffer.length !== expectedBuffer.length) return null
  if (!crypto.timingSafeEqual(signatureBuffer, expectedBuffer)) return null

  let data
  try {
    data = JSON.parse(payloadStr)
  } catch {
    return null
  }

  if (!data || typeof data.u !== 'string' || !data.u) return null
  if (data.r !== ROLES.ADMIN && data.r !== ROLES.SEO) return null
  if (!Number.isFinite(data.e) || Date.now() > data.e) return null

  return { username: data.u, role: data.r }
}

function timingSafeStringEqual(value, expected) {
  const valueBuffer = Buffer.from(String(value ?? ''))
  const expectedBuffer = Buffer.from(String(expected ?? ''))
  return valueBuffer.length === expectedBuffer.length && crypto.timingSafeEqual(valueBuffer, expectedBuffer)
}

function verifyEnvCredentials(username, password, expectedUsername, expectedPassword) {
  if (!expectedUsername || !expectedPassword) return false
  if (!username || !password) return false
  return timingSafeStringEqual(username, expectedUsername) && timingSafeStringEqual(password, expectedPassword)
}

// Both the super-admin and the restricted SEO role authenticate purely
// against env vars (ADMIN_USERNAME/ADMIN_PASSWORD, SEO_ADMIN_USERNAME/
// SEO_ADMIN_PASSWORD). No database lookup. If the SEO env vars are unset
// or empty, verifyEnvCredentials always returns false, so SEO login is
// disabled automatically.
export function verifyCredentials(username, password) {
  if (!username || !password) return null

  if (verifyEnvCredentials(username, password, process.env.ADMIN_USERNAME, process.env.ADMIN_PASSWORD)) {
    return { role: ROLES.ADMIN }
  }

  if (verifyEnvCredentials(username, password, process.env.SEO_ADMIN_USERNAME, process.env.SEO_ADMIN_PASSWORD)) {
    return { role: ROLES.SEO }
  }

  return null
}

export async function createSession(username, role) {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, createSessionToken(username, role), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DURATION_MS / 1000,
  })
}

export async function destroySession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE_NAME)
}

export async function getCurrentSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
  return parseSessionToken(token)
}

// Full administrator access — matches this function's original meaning
// exactly (there was only ever one role before), so every existing call
// site keeps working unchanged and automatically rejects the SEO role.
export async function isAuthenticated() {
  const session = await getCurrentSession()
  return !!session && session.role === ROLES.ADMIN
}

// True for any valid session allowed to view the Enquiries module
// (full admins and the restricted SEO role).
export async function isEnquiriesViewer() {
  const session = await getCurrentSession()
  return !!session && (session.role === ROLES.ADMIN || session.role === ROLES.SEO)
}
