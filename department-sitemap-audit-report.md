# Department Sitemap Audit Report (Strict / Exact-Match Pass)

Source of truth: https://www.relainstitute.com/department-sitemap.xml (fetched fresh for this task, not reused from the previous audit)

## 1. Counts

- Official raw `<loc>` entries: **377**
- Official unique URLs: **375** (the sitemap itself contains 2 duplicate `<loc>` entries — `spine-surgery/` and `treatments-and-procedures/` — each appearing twice; this is a defect in the external/official sitemap, not in this project)
- Local generated department sitemap URL count (`/sitemap-department.xml`): **375**
- Missing URLs (official has, local lacks): **0**
- Extra URLs in the generated sitemap: **0**
- Duplicate URLs in the generated sitemap: **0**
- Route mismatches found and corrected: **1** (see §3)
- Broken routes found: **0**
- Routes corrected in this pass: **1** page.js rewritten (see §3); 1 route newly excluded from sitemap generation only (see §3)

**Result: the local generated department sitemap now contains exactly the same 375 URLs as the official sitemap — zero missing, zero extra, zero duplicates.**

## 2. What was inspected before changing anything

- `src/app/department/` — all 377 existing route folders (245 pre-existing from earlier tasks, 130 placeholder pages added by the previous audit pass, confirmed none were duplicated or broken).
- `src/lib/sitemap/{config,xml,handlers,static-pages,dynamic-sources}.js` and every `src/app/sitemap*.xml/route.js` — the existing sitemap architecture. **Finding: there was no department sitemap at all.** `STATIC_PAGES` only lists the bare `/department` listing page; no child sitemap enumerated individual department routes. This gap is why §3 "Make the generated sitemap match" required building new functionality rather than just fixing data.
- The previous `department-sitemap-audit.csv` / `.md` — read for context only, per instructions not relied upon for this pass's conclusions; every finding below was re-derived from a fresh live fetch and a fresh file-system scan.

## 3. Mismatches found and how each was resolved

### A. `endocrine-surgery/infrastucture-and-technology` vs `endocrine-surgery/infrastructure-and-technology`

The official sitemap lists the **misspelled** `.../infrastucture-and-technology/` (confirmed again on this fresh fetch — this is genuinely how the live site's URL is spelled, not a stale artifact). The previous audit pass had already created a placeholder stub at that exact misspelled path (since no exact match existed then), while the project's real canonical content page uses the correct spelling, `infrastructure-and-technology` (per an explicit earlier instruction in this project's history: never create a misspelled *application* route, only source content from the misspelled URL).

**Resolution (this task):**
- Rewrote `src/app/department/endocrine-surgery/infrastucture-and-technology/page.js` from a plain H1 placeholder into a real `redirect()` (Next.js `next/navigation`) to the correct canonical page. The official misspelled URL now resolves with a 307 to the real content instead of showing a meaningless placeholder. Removed the now-orphaned `client.js` that the placeholder no longer used.
- The canonical, correctly-spelled page (`endocrine-surgery/infrastructure-and-technology`) was **not** renamed, moved, or deleted — it keeps working exactly as before, and is directly linked to from elsewhere in the site. It is deliberately **excluded only from the generated `sitemap-department.xml`** (see `SITEMAP_EXCLUDED_DEPARTMENT_PATHS` in `src/lib/sitemap/department-pages.js`), since the official sitemap doesn't list it a second time under its correct spelling.

### B. `institute-of-cardiac-sciences/lung-transplantation`

This page exists locally (built in an earlier task) and works correctly, but the fresh official sitemap fetch confirms it is **not** listed — the official sitemap only has lung transplantation under `heart-and-lung-transplantation/lung-transplantation/` (which also exists locally and *is* in the official sitemap). By contrast, `institute-of-cardiac-sciences/heart-transplantation/` and `institute-of-cardiac-sciences/ecmo/` genuinely *are* both in the official sitemap alongside their `heart-and-lung-transplantation/` counterparts — so this isn't a blanket duplicate-parent issue, just this one specific page.

**Resolution:** page preserved exactly as-is (not deleted, not modified) — still returns HTTP 200 — but excluded only from the generated sitemap output, for the same reason as above.

### C. The `/department/paediatric-liver-transplantation/` vs `institute-of-liver-disease-transplantation/paediatric-liver-transplantation/` question (re-verified)

Re-checked against the fresh fetch: the official sitemap lists **only** the top-level `/department/paediatric-liver-transplantation/`. The previous audit's placeholder page at that exact top-level path is confirmed present and correctly resolving. The project's older, nested `institute-of-liver-disease-transplantation/paediatric-liver-transplantation/` page (with real content) also still exists and works — it is simply not the path the official sitemap expects, and was left untouched. No further action was needed here; the previous audit's placeholder already satisfies the exact official path.

## 4. Suspicious / unusual URLs — rechecked against the fresh official XML

All of the following were confirmed **still present** in the live official sitemap on this fresh fetch (not assumed invalid), and all resolve locally with HTTP 200:

| URL | Still in official sitemap? | Local route status |
|---|---|---|
| `/department/paediatric-hepatology__trashed/team/` | Yes | 200 (placeholder; slug still contains a WordPress `__trashed` marker on the live site itself) |
| `/department/team/` | Yes | 200 (placeholder; generic bare slug, likely an orphaned WordPress page) |
| `/department/achievements/` | Yes | 200 (placeholder, same reason) |
| `/department/treatments-and-procedures/` | Yes (appears twice — see duplicate note in §1) | 200 (placeholder, same reason) |
| `/department/infrastructure-and-technology/` | Yes | 200 (placeholder, same reason) |
| `/department/treatment/` | Yes | 200 (placeholder, same reason) |
| `/department/irns/` | Yes | 200 (placeholder; unclear abbreviation) |
| `/department/aasai/` | Yes | 200 (placeholder; unclear abbreviation) |

None of these were removed or reinterpreted — every one is accounted for in the CSV with its original reasoning preserved, and all resolve correctly.

## 5. The generated department sitemap — how it works now

- **New route:** `src/app/sitemap-department.xml/route.js`, registered in `CHILD_SITEMAPS` (`src/lib/sitemap/config.js`) so `/sitemap.xml` references it alongside the existing pages/doctors/articles/etc. child sitemaps.
- **New underlying data source:** `src/lib/sitemap/department-pages.js`, exporting `listDepartmentPagePaths()`. This is **not a hardcoded URL list** — it recursively walks the real `src/app/department` file tree at request time and returns every route that has a working `page.js`/`page.jsx`, which is the actual, single source of truth for this project (department pages are plain file-system routes; there is no `Department` DB table driving them). A small, explicitly documented 2-entry exclusion set (the two cases in §3A/§3B) is applied so the *generated sitemap* matches the official one exactly, without deleting or hiding the pages themselves anywhere else in the app.
- **No `lastmod`** is emitted for department entries: these are static files with no tracked "last modified" timestamp anywhere, and inventing one would not be verifiable against real content, per the explicit instruction not to fabricate metadata. (`changefreq`/`priority` were likewise not present on the official department URLs and were not invented either.)
- Confirmed via `buildUrlsetXml` (existing shared helper) that output is deduplicated and valid XML with the correct content type.

## 6. Verification script

`scripts/verify-department-sitemap.js` (plain `.js`, CommonJS — this project has no `"type": "module"` in `package.json`; the script uses a dynamic `import()` at runtime to reuse the real ESM `listDepartmentPagePaths()`/`SITE_URL` logic directly, rather than duplicating it).

What it does, every run:
1. Fetches the live official sitemap (no caching, no stored snapshot).
2. Reports raw count, unique count, and any duplicate `<loc>` entries found **in the official sitemap** (informational — an external-source issue, not scored against this project).
3. Calls the real `listDepartmentPagePaths()` to get the current local route set (not a hardcoded list) and reports any duplicates found there (this **is** scored — must be zero).
4. Computes the exact URL-set diff both ways (missing / extra), with no silent normalization that could hide a genuine path difference — only trailing slashes are normalized.
5. Flags any official URL using an unexpected domain/protocol.
6. Best-effort: if a local server is reachable at `LOCAL_SITE_URL` (default `http://localhost:3000`), fetches every one of the 375 official paths against it and reports any that don't return exactly HTTP 200 (set `SKIP_ROUTE_CHECK=1` to skip this step, e.g. in an environment with no running server).
7. Prints a clear `PASS`/`FAIL` banner and exits `1` on any real mismatch.

**It is not a rubber-stamp script** — verified by temporarily emptying the exclusion list and re-running: it correctly reported "Extra locally: 2" and exited with code 1, then the file was restored and re-verified to `PASS` again.

### Actual latest run output

```
Fetching official sitemap: https://www.relainstitute.com/department-sitemap.xml
Official raw <loc> entries: 377
Official unique URLs: 375
Official duplicate URLs: 2 -> https://www.relainstitute.com/department/spine-surgery/, https://www.relainstitute.com/department/treatments-and-procedures/

Local department routes (src/app/department, after documented exclusions): 375
Local duplicate relative paths: 0

Missing locally (official has it, local does not): 0
Extra locally (local has it, official does not): 0

Checking that every official URL resolves locally against http://localhost:3000 ...
  Checked 375 routes, 0 did not return HTTP 200.

Note: the 2 duplicate(s) above are in the OFFICIAL sitemap itself (external source), not in this project's output. Already deduped before comparison.

============================================================
PASS: local department sitemap matches the official sitemap exactly.
============================================================
```

Run it yourself: `node scripts/verify-department-sitemap.js` (needs network access to fetch the official sitemap; the local dev server should be running for the route-resolution step, otherwise that step is skipped and reported as such, not treated as a failure).

## 7. Files modified / created in this pass

| File | Change |
|---|---|
| `src/app/department/endocrine-surgery/infrastucture-and-technology/page.js` | Rewritten: placeholder H1 → real `redirect()` to the canonical correctly-spelled page |
| `src/app/department/endocrine-surgery/infrastucture-and-technology/client.js` | Deleted (orphaned once the page no longer renders a Client component) |
| `src/lib/sitemap/department-pages.js` | **New** — file-system-driven department route lister + documented 2-entry sitemap exclusion set |
| `src/app/sitemap-department.xml/route.js` | **New** — the department child sitemap route |
| `src/lib/sitemap/config.js` | Added `'department'` to `CHILD_SITEMAPS` |
| `scripts/verify-department-sitemap.js` | **New** — reusable automated verification script |
| `department-sitemap-audit.csv` | Regenerated from a fresh live fetch + fresh file-system scan (377 rows: 375 official URLs + 2 local-only excluded pages, documented) |
| `department-sitemap-audit-report.md` | This file |

No existing department page content, Admin, Prisma, API, or global layout/CSS was touched. No existing working route was removed, renamed, or had its content replaced.

## 8. Limitations

- The route-resolution check in §6 was run against the local `next dev` server, not the live production domain (no deployment access from this environment). The URL-set comparison itself is against the live official XML, so the "same 375 URLs" conclusion does not depend on this limitation — only the literal "every URL returns 200" smoke test is local-only.
- A full production build (`npm run build`) was not attempted for this pass, consistent with the environment's previously documented memory limitation during the full static-generation phase; verification instead relied on `next dev` + the automated script above, which is a stronger check for this specific task (exact URL-set + per-route HTTP status) than a build would provide anyway.
