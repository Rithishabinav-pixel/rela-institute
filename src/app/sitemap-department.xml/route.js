import { SITE_URL } from '@/lib/sitemap/config'
import { buildUrlsetXml, xmlResponse } from '@/lib/sitemap/xml'
import { listDepartmentPagePaths, departmentRelativePathToUrlPath } from '@/lib/sitemap/department-pages'

export const revalidate = 3600

export async function GET() {
  const paths = listDepartmentPagePaths()

  // No lastmod is emitted: department pages are plain static files with no
  // tracked "last modified" timestamp, and inventing one would not be
  // verifiable against the real content.
  const entries = paths.map((rel) => ({
    loc: `${SITE_URL}${departmentRelativePathToUrlPath(rel)}`,
  }))

  return xmlResponse(buildUrlsetXml(entries))
}
