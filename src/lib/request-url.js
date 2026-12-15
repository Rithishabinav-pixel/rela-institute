export function sanitizePageUrl(value) {
  if (typeof value !== 'string') return null

  const trimmed = value.trim()
  if (!trimmed) return null
  if (!trimmed.startsWith('/')) return null
  if (trimmed.startsWith('//')) return null
  if (/[\r\n]/.test(trimmed)) return null

  return trimmed.slice(0, 500)
}

export function sanitizeReferrerUrl(value) {
  if (typeof value !== 'string') return null

  const trimmed = value.trim()
  if (!trimmed) return null
  if (/[\r\n]/.test(trimmed)) return null

  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    return null
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null

  const clean = `${parsed.origin}${parsed.pathname}`
  return clean.slice(0, 500)
}
