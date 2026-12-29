# Update Department Icons

Triggered by requests such as: **Update department icons**, **Replace department icons**,
**Add department-specific icons**.

## Objective

Replace placeholder icon references on a department page's sub-card/grid sections with the
corresponding icons from that department's icon asset folder — nothing else changes (not
headings, text, section order, layout, CSS, component structure, responsiveness, icon
dimensions, or any other asset).

## Why the path strategy matters

Every icon-bearing component under `src/app/components/DepartmentComponents/**`
(`IconBoxGrid`, `IconCardWithDoctor`, `ContentWithSubCards`, `ContentWithVectorSubCards`, and
any other component found to follow the same pattern) hardcodes the icon path as a template
literal: `` `/assets/images/${item.icon}` ``. There is no subfolder support, and these
components are shared across every department page — **never edit them**.

This means a data field cannot simply hold a bare filename living in
`public/assets/department-icons/<folder>/`, because the component only ever looks inside
`public/assets/images/`.

**Resolution (same trick used by the `department-image-sync` skill, re-verified here against
the running dev server for an icon filename containing spaces — HTTP 200, `Content-Type:
image/svg+xml`, byte-identical to the source file):** set the data field to a relative path
that escapes back out of `assets/images/` and into the department icon folder, e.g.:

```
icon: "../department-icons/nuclear-medicine/Diagnostic Molecular Imaging.svg"
```

Which composes as `` `/assets/images/${value}` `` →
`/assets/images/../department-icons/nuclear-medicine/Diagnostic Molecular Imaging.svg`, and
Next's image optimizer collapses the `..` to the real file at
`/assets/department-icons/nuclear-medicine/Diagnostic Molecular Imaging.svg`. Spaces in the
filename need no manual encoding — Next's `<Image>` and image optimizer handle that.

Do not deviate from this `../department-icons/<folder>/<file>` convention without
re-verifying against a running server first.

## 1. Folder mapping

All department icons live under `public/assets/department-icons/`.

- **Main department page** (`/department/<slug>`): folder is
  `public/assets/department-icons/<slug>/`.
- **Nested department page** (`/department/<parent-slug>/<child-slug>`, and deeper): replace
  each `/` between department slugs with four hyphens (`----`), e.g.
  `/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit` →
  `public/assets/department-icons/institute-of-advanced-paediatrics----paediatric-intensive-care-unit/`.
  - Only the slash *between department slugs* becomes `----`. A sub-route that isn't itself a
    department slug (e.g. `/team`, `/infrastructure-and-technology`) is not part of this
    mapping — icon sections live on the department's own `client.js`/`page.js`, not on those
    sub-pages.
  - Support multiple nesting levels the same way.
- If the icon folder does not exist for the requested page, or the requested page does not
  exist for a given icon folder, report it — do not guess or fall back to another folder.

## 2. Never rename, move or delete assets

Unlike `department-image-sync`'s Step 0, this skill does **not** normalise or rename icon
filenames. Icon files keep their exact original name (including spaces, case and
punctuation) permanently. Reference them by their exact existing filename in the relative
path.

## 3. Finding icon-bearing sections

Read the department's `client.js` (or `page.js` if there is no separate client component).

- If the user names a specific section (by heading/title text), locate the data object whose
  `title` matches that section and edit only its `icon` fields.
- If no section is named, inspect every icon-bearing section on the page — look for data
  objects passed to `IconBoxGrid`, `IconCardWithDoctor`, `ContentWithSubCards`,
  `ContentWithVectorSubCards`, or any other component whose source (under
  `src/app/components/DepartmentComponents/<Component>/<Component>.js`) renders
  `` `/assets/images/${<field>.icon}` `` (or equivalently-named icon field) — and update only
  the sections where every item inside confidently matches (Section 4). Leave the rest
  untouched and report them.
- Each section's cards/items are matched individually by their own `title` (or equivalent
  per-item heading field) against the icon folder, not the section's own top-level title.

## 4. Icon matching

For each card/item, normalise both its title and every filename in the icon folder the same
way: lowercase, strip the extension, and ignore spaces, hyphens, underscores and other
special characters when comparing (i.e. compare only the alphanumeric content). Match
case-insensitively and extension-independently.

- Prefer an exact normalised match.
- Verify the match makes semantic sense (the icon's filename describes the same concept as
  the card's title) — do not assign on normalised-string coincidence alone if the meaning
  clearly differs.
- If a title has no confidently matching filename in the folder, or more than one filename
  could plausibly match it, leave that card's existing `icon` value unchanged and report it
  under "Missing or unmatched icons".
- Never assign icons by folder/array order — always by matched meaning.
- Never use an icon from a different department's folder, and never reuse one icon folder
  file for two different cards unless the two cards are genuinely duplicate content.

## 5. Strict rules (always apply)

- Replace only the `icon` property of each matched card/item. Never change titles, text,
  descriptions, section order, component choice, layout, CSS, responsiveness, or icon
  `width`/`height`.
- Never rename, move, delete, resize, crop, compress, convert, or otherwise re-encode any
  existing asset.
- Never touch a shared component file under `src/app/components/DepartmentComponents/**`.
- Never touch another department's page or icon folder during a single-department run.
- Never overwrite a card's icon that is already correctly assigned (i.e. already points to
  the matched file in that department's icon folder) — idempotent no-op, not reported as a
  change.
- Never guess an ambiguous mapping — skip and report instead.
- No comments added to any code this skill edits.
- No new dependencies.
- Do not make unrelated changes to the page.

## 6. Workflow

1. Resolve the department icon folder from the page path (Section 1).
2. Read the folder's filenames.
3. Locate the relevant `client.js`/`page.js` and the section(s) in scope (Section 3).
4. For each card/item in scope, normalise and match its title against the folder's filenames
   (Section 4).
5. For each confident match, check whether the `icon` field already holds the exact target
   relative path — if so, skip (already correct). Otherwise replace it with
   `../department-icons/<folder>/<exact-filename>` (keep the original extension and exact
   filename, spaces included).
6. Verify every updated path resolves to a file that actually exists on disk.
7. Review the diff for each edited file to confirm only `icon` lines changed.
8. Report the execution summary (Section 7).

Running the skill again with no new/changed icons and the same request should produce zero
file changes — everything reports as already correctly assigned.

## 7. Execution summary format

After every run, report:

- Pages and sections updated
- Total icons successfully replaced
- Icons already correctly assigned
- Missing or unmatched icons (page, section, card title, reason)
- Modified files
