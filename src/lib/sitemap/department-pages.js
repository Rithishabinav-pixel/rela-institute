import fs from 'node:fs'
import path from 'node:path'

const DEPARTMENT_APP_DIR = path.join(process.cwd(), 'src', 'app', 'department')


export const SITEMAP_EXCLUDED_DEPARTMENT_PATHS = new Set([
  'institute-of-cardiac-sciences/lung-transplantation',
])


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


export function departmentRelativePathToUrlPath(rel) {
  return rel ? `/department/${rel}/` : '/department/'
}
