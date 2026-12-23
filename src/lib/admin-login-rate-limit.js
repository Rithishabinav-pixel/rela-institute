const WINDOW_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 5

const attemptsByIp = new Map()

function prune(now) {
  for (const [ip, entry] of attemptsByIp) {
    if (now - entry.windowStart > WINDOW_MS) attemptsByIp.delete(ip)
  }
}

export function checkRateLimit(ip) {
  const now = Date.now()
  prune(now)

  const entry = attemptsByIp.get(ip)
  if (!entry || now - entry.windowStart > WINDOW_MS) {
    return { allowed: true }
  }

  if (entry.count >= MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.ceil((entry.windowStart + WINDOW_MS - now) / 1000)
    return { allowed: false, retryAfterSeconds }
  }

  return { allowed: true }
}

export function recordFailedAttempt(ip) {
  const now = Date.now()
  const entry = attemptsByIp.get(ip)

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    attemptsByIp.set(ip, { count: 1, windowStart: now })
    return
  }

  entry.count += 1
}

export function clearAttempts(ip) {
  attemptsByIp.delete(ip)
}

export function getClientIp(request) {
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) return forwardedFor.split(',')[0].trim()
  return request.headers.get('x-real-ip') ?? 'unknown'
}
