import fs from 'node:fs'
import path from 'node:path'

const DEPARTMENT_APP_DIR = path.join(process.cwd(), 'src', 'app', 'department')

// Pages that exist locally and work correctly, but are deliberately excluded
// from the generated department sitemap because they are not present in the
// official https://www.relainstitute.com/department-sitemap.xml. Each entry
// must be documented with why it's excluded — never add to this list silently.
//
// - 'institute-of-cardiac-sciences/lung-transplantation': the official site
//   only lists lung transplantation under heart-and-lung-transplantation/
//   (which also exists locally); this older institute-of-cardiac-sciences
//   copy is not in the official sitemap, though the page itself still works
//   and is intentionally left in place (not deleted).
// - 'endocrine-surgery/infrastructure-and-technology': the official sitemap
//   only lists the misspelled 'endocrine-surgery/infrastucture-and-technology'
//   (which exists locally too, and redirects here). This correctly-spelled
//   canonical content page is the one that's actually "extra" relative to
//   the official sitemap, even though it's the real/intended page.
export const SITEMAP_EXCLUDED_DEPARTMENT_PATHS = new Set([
  'institute-of-cardiac-sciences/lung-transplantation',
  'endocrine-surgery/infrastructure-and-technology',
])

// Walks src/app/department on disk and returns the relative path (no leading
// or trailing slash, '' for the department root itself) for every route that
// has a working page.js/page.jsx, excluding the list above. This is the
// single source of truth for the department sitemap: since department pages
// are plain file-system routes (no Department DB table drives their URLs),
// the file tree itself is the only accurate way to know what's live.
export function listDepartmentPagePaths() {
  const results = []

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    const hasPage = entries.some((e) => e.isFile() && (e.name === 'page.js' || e.name === 'page.jsx'))

    if (hasPage) {
      const rel = path.relative(DEPARTMENT_APP_DIR, dir).split(path.sep).filter(Boolean).join('/')
      if (!SITEMAP_EXCLUDED_DEPARTMENT_PATHS.has(rel)) results.push(rel)
    }

    for (const entry of entries) {
      if (entry.isDirectory()) walk(path.join(dir, entry.name))
    }
  }

  walk(DEPARTMENT_APP_DIR)
  return results.sort()
}

// Builds the full canonical path (e.g. '/department/urology/kidney-stones/')
// for a relative path as returned by listDepartmentPagePaths().
export function departmentRelativePathToUrlPath(rel) {
  return rel ? `/department/${rel}/` : '/department/'
}
