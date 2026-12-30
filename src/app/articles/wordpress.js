// Public WordPress origin: the canonical source for article content and for
// WordPress media URLs (links, OG/structured-data image URLs, etc). Defaults
// to the migrated site; override with WORDPRESS_API_URL for staging/rollback.
const WP_PUBLIC_ORIGIN = (process.env.WORDPRESS_API_URL || 'https://articles.relainstitute.com').replace(/\/+$/, '')

// Optional same-server fast path for server-side REST calls only (e.g.
// http://127.0.0.1:8083), bypassing the public Nginx layer. Never used for
// media URLs, which must stay on the public origin.
const WP_INTERNAL_ORIGIN = process.env.WORDPRESS_INTERNAL_API_URL
  ? process.env.WORDPRESS_INTERNAL_API_URL.replace(/\/+$/, '')
  : null

export const WP_API = `${WP_PUBLIC_ORIGIN}/wp-json/wp/v2`
const WP_API_FETCH_BASE = WP_INTERNAL_ORIGIN ? `${WP_INTERNAL_ORIGIN}/wp-json/wp/v2` : WP_API

// Server-side only. Never sent to the browser: used solely inside fetchPage
// below and the /api/wp-media proxy route, both of which run on the server.
const WP_USERNAME = process.env.WORDPRESS_API_USERNAME || ''
const WP_PASSWORD = process.env.WORDPRESS_API_PASSWORD || ''
const WP_AUTH_HEADER = WP_USERNAME && WP_PASSWORD
  ? `Basic ${Buffer.from(`${WP_USERNAME}:${WP_PASSWORD}`).toString('base64')}`
  : null

export const WP_MEDIA_ORIGIN = WP_PUBLIC_ORIGIN
export const WP_MEDIA_NEEDS_AUTH = Boolean(WP_AUTH_HEADER)
export const WP_MEDIA_AUTH_HEADER = WP_AUTH_HEADER

export const FALLBACK_IMAGE = '/assets/images/sample-article-img.png'
const PER_PAGE = 100
const ARTICLES_CATEGORY_SLUG = 'articles'
const DEPARTMENT_FIELD = 'departments'
const DOCTOR_FIELD = 'doctors'

async function fetchPage(endpoint, params, page, perPage = PER_PAGE) {
  const query = new URLSearchParams({ ...params, per_page: perPage, page })
  const res = await fetch(`${WP_API_FETCH_BASE}/${endpoint}?${query}`, {
    next: { revalidate: 60 },
    headers: WP_AUTH_HEADER ? { Authorization: WP_AUTH_HEADER } : undefined,
  })
  if (!res.ok) throw new Error(`WordPress ${endpoint} request failed (page ${page}): ${res.status}`)
  return res
}

export async function fetchAll(endpoint, params) {
  try {
    const firstRes = await fetchPage(endpoint, params, 1)
    const totalPages = Number(firstRes.headers.get('X-WP-TotalPages')) || 1
    const firstItems = await firstRes.json()

    const remaining = await Promise.all(
      Array.from({ length: totalPages - 1 }, (_, i) =>
        fetchPage(endpoint, params, i + 2).then((res) => res.json())
      )
    )

    return [firstItems, ...remaining].flat()
  } catch (error) {
    console.error(error)
    return []
  }
}

export async function fetchFirstPage(endpoint, params, perPage) {
  try {
    const res = await fetchPage(endpoint, params, 1, perPage)
    return await res.json()
  } catch (error) {
    console.error(error)
    return []
  }
}

export function decodeEntities(text = '') {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
  return text
    .replace(/<[^>]*>/g, '')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&(\w+);/g, (match, name) => named[name] ?? match)
}

export function formatDate(date) {
  return new Date(`${date}Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

const LIVE_ARTICLE_URL = /https?:\/\/(?:www\.)?relainstitute\.com\/articles\/?([^"'#?\s<>]*?)\/?(?=["'#?\s<>])/gi
const MIGRATED_LIVE_ARTICLE_URL = /https?:\/\/articles\.relainstitute\.com\/articles\/?([^"'#?\s<>]*?)\/?(?=["'#?\s<>])/gi

// Matches the bare old-domain root, or a link whose path starts with one of
// STABLE_LOCAL_PREFIXES below - prefixes whose `/<prefix>/<slug>` convention
// is unchanged between the old WordPress site and this app, so stripping the
// domain is safe without per-slug verification. A slug that no longer
// exists under one of these is pre-existing broken WordPress content, not a
// routing mismatch introduced here. Department links need a filesystem
// check instead (not every old department slug survived), so they are
// handled separately by toLocalDepartmentLinks, server-side only.
const STABLE_LOCAL_PREFIXES = ['doctor', 'doctors', 'media', 'success-stories', 'wellness-network', 'second-opinion']
const OLD_DOMAIN_ROOT_OR_STABLE_PATH = new RegExp(
  `https?://(?:www\\.)?relainstitute\\.com(?:/(?:${STABLE_LOCAL_PREFIXES.join('|')})(?:/[^"'#?\\s<>]*)?)?/?(?=["'#?\\s<>])`,
  'gi'
)

function toLocalRootOrStablePath(match) {
  const path = match.replace(/^https?:\/\/(?:www\.)?relainstitute\.com\/?/i, '').replace(/\/+$/, '')
  return path ? `/${path}` : '/'
}

// Old-domain wp-content media URLs (e.g. in WordPress-generated structured
// data embedded in post content) now live at the migrated WP origin.
const OLD_DOMAIN_WP_CONTENT_URL = /https?:\/\/(?:www\.)?relainstitute\.com(\/wp-content\/[^"'#?\s<>]*)/gi

function toMigratedWpContentUrl(_, pathname) {
  return `${WP_PUBLIC_ORIGIN}${pathname}`
}

export function getArticlePath(slug) {
  return slug ? `/articles/${slug}` : '/articles'
}

export function toLocalArticleLinks(html = '') {
  return html
    .replace(LIVE_ARTICLE_URL, (_, slug) => getArticlePath(slug))
    .replace(MIGRATED_LIVE_ARTICLE_URL, (_, slug) => getArticlePath(slug))
    .replace(OLD_DOMAIN_WP_CONTENT_URL, toMigratedWpContentUrl)
    .replace(OLD_DOMAIN_ROOT_OR_STABLE_PATH, toLocalRootOrStablePath)
}

export function getFeaturedMedia(post) {
  return post._embedded?.['wp:featuredmedia']?.[0]
}

// Resolves a single WordPress media URL for use as an <img>/next/image src.
// When WordPress media requires Basic Auth, rewrites it to the server-side
// proxy (/api/wp-media/...) so browsers never need WordPress credentials.
// Otherwise (today's default) returns the public WordPress URL unchanged, so
// the public WordPress domain stays the canonical source for media URLs.
// Server-side only — never import this into a "use client" component.
export function resolveMediaUrl(url) {
  if (!url || !WP_MEDIA_NEEDS_AUTH) return url

  try {
    const parsed = new URL(url, WP_MEDIA_ORIGIN)
    if (parsed.origin !== new URL(WP_MEDIA_ORIGIN).origin) return url

    const relativePath = parsed.pathname.replace(/^\/+/, '')
    if (!relativePath.startsWith('wp-content/uploads/')) return url

    return `/api/wp-media/${relativePath}`
  } catch {
    return url
  }
}

// Rewrites WordPress media URLs (inline <img>/<a> references) embedded in
// rendered post HTML the same way resolveMediaUrl does for a single URL.
// Server-side only — apply before handing content to a client component.
export function toLocalMediaUrls(html = '') {
  if (!WP_MEDIA_NEEDS_AUTH) return html

  const mediaUrlPattern = new RegExp(
    `${WP_MEDIA_ORIGIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/wp-content/uploads/[^"'#?\\s<>]*`,
    'gi'
  )

  return html.replace(mediaUrlPattern, (match) => resolveMediaUrl(match))
}

export async function getArticlesCategoryId() {
  const [category] = await fetchAll('categories', { slug: ARTICLES_CATEGORY_SLUG, _fields: 'id' })
  return category?.id ?? null
}

function getAcfIds(post, field) {
  const value = post.acf?.[field]
  if (!value) return []

  return [value]
    .flat()
    .map((item) => Number(typeof item === 'object' ? item?.ID ?? item?.id : item))
    .filter((id) => Number.isInteger(id) && id > 0)
}

export function getDepartmentIds(post) {
  return getAcfIds(post, DEPARTMENT_FIELD)
}

export function getDoctorIds(post) {
  return getAcfIds(post, DOCTOR_FIELD)
}

export async function getDepartments(ids) {
  if (ids.length === 0) return []

  return fetchAll('department', {
    include: ids.join(','),
    status: 'publish',
    _fields: 'id,title,slug,link',
  })
}

export async function getWpDoctors(ids) {
  if (ids.length === 0) return []

  return fetchAll('doctor', {
    include: ids.join(','),
    status: 'publish',
    _fields: 'id,title,slug,link',
  })
}
