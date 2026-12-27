import crypto from 'node:crypto'
import { prisma } from './prisma.js'

const DEFAULTS = {
  perIpMax: 10,
  globalMax: 300,
  windowSeconds: 600,
}

const CLEANUP_PROBABILITY = 0.02
let loggedUnknownIp = false

function readIntEnv(name, fallback, min, max) {
  const value = Number.parseInt(process.env[name] || '', 10)
  if (!Number.isFinite(value)) return fallback
  return Math.min(Math.max(value, min), max)
}

export function getFormRateLimitConfig() {
  return {
    perIpMax: readIntEnv('FORM_RATE_LIMIT_MAX', DEFAULTS.perIpMax, 1, 1000),
    globalMax: readIntEnv('FORM_RATE_LIMIT_GLOBAL_MAX', DEFAULTS.globalMax, 10, 100000),
    windowSeconds: readIntEnv('FORM_RATE_LIMIT_WINDOW_SECONDS', DEFAULTS.windowSeconds, 30, 86400),
  }
}

const IPV4 = /^\d{1,3}(?:\.\d{1,3}){3}$/
const IPV6 = /^[0-9a-f:]{2,39}$/i

function normaliseIp(value) {
  if (typeof value !== 'string') return null
  let ip = value.trim()
  if (ip.startsWith('::ffff:') && IPV4.test(ip.slice(7))) ip = ip.slice(7)
  if (IPV4.test(ip) || (ip.includes(':') && IPV6.test(ip))) return ip.toLowerCase()
  return null
}

export function getTrustedClientIp(request) {
  const hops = readIntEnv('TRUSTED_PROXY_HOPS', 1, 0, 5)
  if (hops > 0) {
    const forwarded = (request.headers.get('x-forwarded-for') || '')
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
    if (forwarded.length >= hops) {
      const ip = normaliseIp(forwarded[forwarded.length - hops])
      if (ip) return ip
    }
    if (process.env.TRUST_X_REAL_IP === 'true') {
      const ip = normaliseIp(request.headers.get('x-real-ip'))
      if (ip) return ip
    }
  }

  if (!loggedUnknownIp) {
    loggedUnknownIp = true
    console.warn('[rate-limit] client IP could not be determined; only the per-form global limit applies. Check TRUSTED_PROXY_HOPS and the reverse proxy X-Forwarded-For header.')
  }
  return null
}

function bucketKey(scope, identity) {
  return crypto.createHash('sha256').update(`${scope}|${identity}`).digest('hex').slice(0, 48)
}

async function hitBucket(key, windowSeconds) {
  const rows = await prisma.$queryRaw`
    INSERT INTO "form_rate_limits" ("key", "count", "windowStart")
    VALUES (${key}, 1, (now() AT TIME ZONE 'UTC'))
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE
        WHEN "form_rate_limits"."windowStart" <= (now() AT TIME ZONE 'UTC') - make_interval(secs => ${windowSeconds}::int)
        THEN 1 ELSE "form_rate_limits"."count" + 1 END,
      "windowStart" = CASE
        WHEN "form_rate_limits"."windowStart" <= (now() AT TIME ZONE 'UTC') - make_interval(secs => ${windowSeconds}::int)
        THEN (now() AT TIME ZONE 'UTC') ELSE "form_rate_limits"."windowStart" END
    RETURNING "count",
      GREATEST(1, CEIL(EXTRACT(EPOCH FROM ("windowStart" + make_interval(secs => ${windowSeconds}::int) - (now() AT TIME ZONE 'UTC')))))::int AS "retryAfter"
  `
  return rows[0]
}

async function cleanupExpiredBuckets() {
  await prisma.$executeRaw`
    DELETE FROM "form_rate_limits" WHERE "windowStart" < (now() AT TIME ZONE 'UTC') - interval '1 day'
  `
}

export async function checkFormRateLimit(request, scope) {
  const config = getFormRateLimitConfig()
  const ip = getTrustedClientIp(request)

  try {
    const checks = [{ key: bucketKey(scope, 'all'), max: config.globalMax }]
    if (ip) checks.unshift({ key: bucketKey(scope, ip), max: config.perIpMax })

    for (const check of checks) {
      const bucket = await hitBucket(check.key, config.windowSeconds)
      if (bucket && bucket.count > check.max) {
        return { allowed: false, retryAfterSeconds: Math.max(1, Number(bucket.retryAfter) || config.windowSeconds), ip }
      }
    }

    if (Math.random() < CLEANUP_PROBABILITY) cleanupExpiredBuckets().catch(() => {})
    return { allowed: true, ip }
  } catch (error) {
    console.error('[rate-limit] could not check the submission rate limit:', error.message)
    return { allowed: true, ip }
  }
}
