import { SITE_URL } from './sitemap/config.js'

// Builds an absolute canonical URL on the production domain, regardless of
// the app's metadataBase (which may point at a staging domain). `path` must
// start with '/' ('' or '/' for the homepage).
export function canonicalUrl(path = '') {
  const normalized = path === '' || path === '/' ? '/' : `/${path.replace(/^\/+/, '').replace(/\/+$/, '')}`
  return `${SITE_URL}${normalized}`
}

// Derives a fallback meta description from an HTML content field (strips
// tags/entities, collapses whitespace, truncates at a word boundary) for
// content models that have no dedicated summary/description field.
export function excerptFromHtml(html = '', maxLength = 160) {
  const text = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (text.length <= maxLength) return text || undefined
  const truncated = text.slice(0, maxLength)
  const lastSpace = truncated.lastIndexOf(' ')
  return `${truncated.slice(0, lastSpace > 0 ? lastSpace : maxLength)}…`
}
