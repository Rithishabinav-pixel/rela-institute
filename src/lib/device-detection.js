const TABLET_PATTERN = /iPad|Tablet|Kindle|Silk|PlayBook|Nexus 7|Nexus 9|Nexus 10|SM-T|GT-P/i
const MOBILE_PATTERN = /Mobi|iPhone|iPod|Android.*Mobile|BlackBerry|IEMobile|Opera Mini|Windows Phone/i
const ANDROID_PATTERN = /Android/i

export function detectDeviceType(userAgent, clientHints = {}) {
  const uaMobileHint = clientHints.uaMobile
  if (uaMobileHint === true) return 'mobile'

  if (typeof userAgent !== 'string' || !userAgent.trim()) return 'unknown'

  if (TABLET_PATTERN.test(userAgent)) return 'tablet'

  if (ANDROID_PATTERN.test(userAgent) && !MOBILE_PATTERN.test(userAgent)) return 'tablet'

  if (MOBILE_PATTERN.test(userAgent)) return 'mobile'

  return 'desktop'
}

export function getDeviceTypeFromHeaders(headers) {
  try {
    const userAgent = headers.get('user-agent') || ''
    const uaMobileHeader = headers.get('sec-ch-ua-mobile')
    const clientHints = {
      uaMobile: uaMobileHeader === '?1' ? true : uaMobileHeader === '?0' ? false : undefined,
    }
    return detectDeviceType(userAgent, clientHints)
  } catch {
    return 'unknown'
  }
}
