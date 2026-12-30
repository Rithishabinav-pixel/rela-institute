import fs from 'node:fs'
import path from 'node:path'

// Rewrites old-domain /department/... links embedded in WordPress-sourced
// or legacy content to the equivalent local route, verifying on disk that
// the route actually exists first. Server-only (uses fs) - call this before
// handing content to a client component, never import it into one.

// A handful of old WordPress department slugs that were renamed on this
// site but are unambiguous (standard abbreviations), not guesses.
const DEPARTMENT_SLUG_ALIASES = { ent: 'ear-nose-throat' }

const OLD_DOMAIN_DEPARTMENT_URL = /https?:\/\/(?:www\.)?relainstitute\.com\/department\/?([^"'#?\s<>]*?)\/?(?=["'#?\s<>])/gi

function localDepartmentPath(rawSegment) {
  const segments = rawSegment.split('/').filter(Boolean)
  if (segments.length === 0) return null

  const aliased = [DEPARTMENT_SLUG_ALIASES[segments[0]] || segments[0], ...segments.slice(1)]
  const exists = fs.existsSync(path.join(process.cwd(), 'src', 'app', 'department', ...aliased, 'page.js'))
  return exists ? `/department/${aliased.join('/')}` : null
}

export function toLocalDepartmentLinks(html = '') {
  return html.replace(OLD_DOMAIN_DEPARTMENT_URL, (fullMatch, rawSegment) => localDepartmentPath(rawSegment) || fullMatch)
}
