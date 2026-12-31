import { NextResponse } from 'next/server'
import { parseSessionToken, SESSION_COOKIE_NAME, ROLES } from '@/lib/admin-session'

// Keep in sync with SUPPORTED_LANGUAGES in src/app/components/Header/Header.js.
const SUPPORTED_LOCALES = ['ta', 'hi', 'te', 'bn', 'ar']

const LOGIN_PAGE = '/admin/login'
const LOGIN_API = '/api/admin/login'
const LOGOUT_API = '/api/admin/logout'
const ENQUIRIES_PAGE_PREFIX = '/admin/enquiries'

// Read-only enquiry data lives under these API prefixes. The SEO role may
// only GET from them (the write endpoints, e.g. the Zoho/email retry
// routes under /api/admin/enquiries/[type]/[id]/retry, are POST-only and
// are therefore blocked below regardless of prefix).
const ENQUIRY_API_PREFIXES = [
  '/api/admin/enquiries',
  '/api/admin/appointment-enquiries',
  '/api/admin/career-enquiries',
  '/api/admin/website-enquiries',
]

function adminAccessControl(request) {
  const { pathname } = request.nextUrl

  if (pathname === LOGIN_PAGE || pathname === LOGIN_API || pathname === LOGOUT_API) {
    return NextResponse.next()
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value
  const session = parseSessionToken(token)
  const isApi = pathname.startsWith('/api/admin')

  if (!session) {
    if (isApi) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    return NextResponse.redirect(new URL(LOGIN_PAGE, request.url))
  }

  if (session.role === ROLES.ADMIN) {
    return NextResponse.next()
  }

  // From here on, role === SEO: restricted to the Enquiries module (read-only).
  if (isApi) {
    const underEnquiriesApi = ENQUIRY_API_PREFIXES.some((prefix) => pathname.startsWith(prefix))
    if (underEnquiriesApi && request.method === 'GET') return NextResponse.next()
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  if (pathname === ENQUIRIES_PAGE_PREFIX || pathname.startsWith(`${ENQUIRIES_PAGE_PREFIX}/`)) {
    return NextResponse.next()
  }

  return NextResponse.redirect(new URL(ENQUIRIES_PAGE_PREFIX, request.url))
}

// Every locale prefix rewrites to the same underlying (unprefixed) route, so
// locale-prefixed URLs (e.g. /hi/doctors) resolve instead of 404ing. The
// GTranslate widget (see src/app/layout.js and Header.js) then translates the
// rendered page client-side based on the same locale.
function localeRewrite(request) {
  const { pathname } = request.nextUrl
  const segments = pathname.split('/').filter(Boolean)
  const [first, ...rest] = segments

  if (!SUPPORTED_LOCALES.includes(first)) {
    return NextResponse.next()
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${rest.join('/')}`

  return NextResponse.rewrite(url)
}

export function proxy(request) {
  const { pathname } = request.nextUrl

  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    const response = adminAccessControl(request)
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet')
    return response
  }

  return localeRewrite(request)
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
    '/ta', '/ta/:path*', '/hi', '/hi/:path*', '/te', '/te/:path*',
    '/bn', '/bn/:path*', '/ar', '/ar/:path*',
  ],
}
