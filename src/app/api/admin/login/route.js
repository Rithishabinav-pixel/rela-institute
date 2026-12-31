import { NextResponse } from 'next/server'
import { verifyCredentials, createSession } from '@/lib/admin-session'
import { checkRateLimit, recordFailedAttempt, clearAttempts, getClientIp } from '@/lib/admin-login-rate-limit'

export async function POST(request) {
  const ip = getClientIp(request)

  const rateLimit = checkRateLimit(ip)
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } },
    )
  }

  let body

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { username, password } = body ?? {}

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password are required' }, { status: 400 })
  }

  const result = verifyCredentials(username, password)
  if (!result) {
    recordFailedAttempt(ip)
    return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 })
  }

  clearAttempts(ip)
  await createSession(username, result.role)
  return NextResponse.json({ ok: true, role: result.role })
}
