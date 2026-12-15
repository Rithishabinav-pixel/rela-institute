const STORAGE_KEY = 'initialReferrerUrl'

export function captureInitialReferrer() {
  if (typeof window === 'undefined') return

  try {
    if (sessionStorage.getItem(STORAGE_KEY) !== null) return

    const referrer = document.referrer || ''
    const isInternal = referrer && new URL(referrer).origin === window.location.origin

    sessionStorage.setItem(STORAGE_KEY, isInternal ? '' : referrer)
  } catch {
    // sessionStorage unavailable (private mode, disabled storage) — skip silently
  }
}

export function getInitialReferrer() {
  if (typeof window === 'undefined') return ''

  try {
    return sessionStorage.getItem(STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function getSubmissionPageContext() {
  if (typeof window === 'undefined') {
    return { pageUrl: '', referrerUrl: '' }
  }

  return {
    pageUrl: window.location.pathname + window.location.search,
    referrerUrl: getInitialReferrer(),
  }
}
