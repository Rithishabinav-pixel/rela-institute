// Reusable verification: confirms the locally generated department sitemap
// (driven by src/lib/sitemap/department-pages.js, which walks the real
// src/app/department file tree) matches the official, live
// https://www.relainstitute.com/department-sitemap.xml exactly.
//
// Run: node scripts/verify-department-sitemap.js
// Optional: set LOCAL_SITE_URL (default http://localhost:3000) to also
// smoke-test that every official URL actually resolves (200, no redirect
// loop) against a running local dev/prod server. That step is best-effort:
// if the local server isn't reachable, it's skipped and reported, not
// treated as a hard failure of the URL-set comparison.
//
// Exits with code 1 if the URL sets don't match exactly, or if any checked
// route fails to resolve.

const OFFICIAL_SITEMAP_URL = 'https://www.relainstitute.com/department-sitemap.xml'
const LOCAL_SITE_URL = (process.env.LOCAL_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
const CHECK_ROUTES = process.env.SKIP_ROUTE_CHECK !== '1'

function parseLocs(xml) {
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
}

// Normalizes to {protocol, host, path} without silently merging genuinely
// different paths - only trailing-slash and encoding noise is normalized.
function normalizeUrl(rawUrl) {
  const u = new URL(rawUrl)
  const pathNoTrailingSlash = u.pathname.replace(/\/+$/, '')
  return {
    protocol: u.protocol.replace(':', ''),
    host: u.host,
    path: pathNoTrailingSlash === '' ? '/' : pathNoTrailingSlash + '/',
  }
}

function findDuplicates(list) {
  const seen = new Map()
  for (const item of list) seen.set(item, (seen.get(item) || 0) + 1)
  return [...seen.entries()].filter(([, count]) => count > 1).map(([item]) => item)
}

async function main() {
  console.log(`Fetching official sitemap: ${OFFICIAL_SITEMAP_URL}`)
  const res = await fetch(OFFICIAL_SITEMAP_URL, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  if (!res.ok) throw new Error(`Official sitemap fetch failed: HTTP ${res.status}`)
  const officialXml = await res.text()
  const officialRawLocs = parseLocs(officialXml)
  const officialDuplicates = findDuplicates(officialRawLocs)
  const officialUniqueLocs = [...new Set(officialRawLocs)]

  console.log(`Official raw <loc> entries: ${officialRawLocs.length}`)
  console.log(`Official unique URLs: ${officialUniqueLocs.length}`)
  console.log(`Official duplicate URLs: ${officialDuplicates.length}${officialDuplicates.length ? ' -> ' + officialDuplicates.join(', ') : ''}`)

  const officialEntries = officialUniqueLocs.map((loc) => ({ raw: loc, norm: normalizeUrl(loc) }))
  const wrongDomainOrProtocol = officialEntries.filter(
    (e) => e.norm.host !== 'www.relainstitute.com' || e.norm.protocol !== 'https'
  )
  if (wrongDomainOrProtocol.length > 0) {
    console.log(`WARNING: ${wrongDomainOrProtocol.length} official URLs use an unexpected domain/protocol:`)
    wrongDomainOrProtocol.forEach((e) => console.log(`  - ${e.raw}`))
  }

  // Dynamic import: this script is CommonJS (no "type": "module" in
  // package.json), but src/lib/sitemap/* are ESM - dynamic import() works
  // from a CJS caller regardless, so the real shared logic is reused as-is
  // instead of being duplicated here.
  const { listDepartmentPagePaths, departmentRelativePathToUrlPath } = await import(
    '../src/lib/sitemap/department-pages.js'
  )
  const { SITE_URL } = await import('../src/lib/sitemap/config.js')

  const localPaths = listDepartmentPagePaths()
  const localDuplicates = findDuplicates(localPaths)
  console.log(`\nLocal department routes (src/app/department, after documented exclusions): ${localPaths.length}`)
  console.log(`Local duplicate relative paths: ${localDuplicates.length}${localDuplicates.length ? ' -> ' + localDuplicates.join(', ') : ''}`)

  const localUrlSet = new Set(localPaths.map((rel) => `https://www.relainstitute.com${departmentRelativePathToUrlPath(rel)}`))
  const officialPathSet = new Set(officialEntries.map((e) => `https://www.relainstitute.com${e.norm.path}`))

  const missingLocally = [...officialPathSet].filter((u) => !localUrlSet.has(u))
  const extraLocally = [...localUrlSet].filter((u) => !officialPathSet.has(u))

  console.log(`\nMissing locally (official has it, local does not): ${missingLocally.length}`)
  missingLocally.forEach((u) => console.log(`  - ${u}`))
  console.log(`Extra locally (local has it, official does not): ${extraLocally.length}`)
  extraLocally.forEach((u) => console.log(`  - ${u}`))

  let routeFailures = []
  if (CHECK_ROUTES) {
    console.log(`\nChecking that every official URL resolves locally against ${LOCAL_SITE_URL} ...`)
    let serverReachable = true
    try {
      const probe = await fetch(`${LOCAL_SITE_URL}/department/`, { redirect: 'manual' })
      serverReachable = probe.status > 0
    } catch {
      serverReachable = false
    }

    if (!serverReachable) {
      console.log(`  Local server not reachable at ${LOCAL_SITE_URL} - route resolution check skipped (URL-set comparison above is unaffected).`)
    } else {
      const toCheck = officialEntries.map((e) => e.norm.path)
      const concurrency = 10
      let index = 0
      async function worker() {
        while (index < toCheck.length) {
          const i = index++
          const p = toCheck[i]
          try {
            const r = await fetch(`${LOCAL_SITE_URL}${p}`, { redirect: 'follow' })
            if (r.status !== 200) routeFailures.push({ path: p, status: r.status })
          } catch (err) {
            routeFailures.push({ path: p, status: `error: ${err.message}` })
          }
        }
      }
      await Promise.all(Array.from({ length: concurrency }, worker))
      console.log(`  Checked ${toCheck.length} routes, ${routeFailures.length} did not return HTTP 200.`)
      routeFailures.forEach((f) => console.log(`    - ${f.path} -> ${f.status}`))
    }
  } else {
    console.log('\nRoute resolution check skipped (SKIP_ROUTE_CHECK=1).')
  }

  // Official-sitemap duplicates are a quality issue in the external source
  // (already deduped above into officialUniqueLocs before any comparison),
  // not something this project's own output can be faulted for - reported,
  // but not a pass/fail gate. Our own generated output's duplicate count
  // (localDuplicates) is what must be zero.
  if (officialDuplicates.length > 0) {
    console.log(`\nNote: the ${officialDuplicates.length} duplicate(s) above are in the OFFICIAL sitemap itself (external source), not in this project's output. Already deduped before comparison.`)
  }

  const pass =
    missingLocally.length === 0 &&
    extraLocally.length === 0 &&
    localDuplicates.length === 0 &&
    wrongDomainOrProtocol.length === 0 &&
    routeFailures.length === 0

  console.log(`\n${'='.repeat(60)}`)
  console.log(pass ? 'PASS: local department sitemap matches the official sitemap exactly.' : 'FAIL: see mismatches above.')
  console.log(`${'='.repeat(60)}`)

  process.exitCode = pass ? 0 : 1
}

main().catch((error) => {
  console.error('Verification script crashed:', error)
  process.exitCode = 1
})
