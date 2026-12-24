---
name: department-image-sync
description: Replace images on department pages (src/app/department/<slug>/client.js) with the matching images from public/assets/department-images/<slug>/, matched by section heading. Triggers on the exact phrase "Sync Department Images".
---

# Department Image Sync

Triggered by the user typing exactly: **Sync Department Images**

## Objective

Replace image references on department pages with the corresponding images from their
department-specific asset folder — nothing else changes (not layout, not content, not CSS,
not functionality).

## Why the path strategy matters

Every component under `src/app/components/DepartmentComponents/**` hardcodes the image path
as a template literal: `` `/assets/images/${data.image}` ``. There is no subfolder support,
and these components are shared across ~90 department pages — **never edit them**.

This means a department data field cannot simply hold a bare filename that lives in
`public/assets/department-images/<slug>/`, because the component will only ever look inside
`public/assets/images/`.

**Resolution (verified working against the Next.js image optimizer, HTTP 200 with correct
bytes):** set the data field to a relative path that escapes back out of `assets/images/` and
into the department folder, e.g.:

```
image: "../department-images/spine-surgery/department-of-spine-surgery.png"
```

Which composes as `` `/assets/images/${value}` `` →
`/assets/images/../department-images/spine-surgery/department-of-spine-surgery.png`, and
Next's image optimizer / Node's `path.join` collapses the `..` to the correct real file. This
was chosen over copying files into `public/assets/images/` under namespaced filenames because
it keeps a single source of truth (the department folder), introduces zero duplicate files
across ~90 departments, and has zero collision risk between departments reusing the same
heading text (e.g. every department has a "Department Overview" section).

Do not deviate from this `../department-images/<slug>/<file>` convention without re-verifying
against a running server first (`curl` the `/_next/image?url=...` endpoint directly, as this
skill's own trial run did, rather than assuming).

## Step 0 — Filename normalisation (runs first, every time)

Before any matching, normalise every filename inside the department's image folder:

1. Lowercase the entire filename, including the extension.
2. Replace spaces with hyphens.
3. Collapse multiple consecutive spaces or hyphens into a single hyphen.
4. Preserve numeric suffixes (`-1`, `-2`, …) exactly — they distinguish desktop/mobile pairs.
5. Preserve parenthesised duplicate-style suffixes (`(2)`, `(3)`, …) exactly, including the
   parentheses — seen in neuroendocrine-tumour (`Diseases and Conditions (2).png`) as an
   alternate way of marking the second image in a desktop/mobile pair, instead of the
   hyphenated `-1`/`-2` style. Only the surrounding spaces normalise; the parentheses and
   digit inside them are left untouched (e.g. `Diseases and Conditions (2).png` →
   `diseases-and-conditions-(2).png`).
6. Leave other characters (e.g. a stray trailing `_` left over from a `?` in the original
   section heading) untouched — only spaces/hyphens/case are in scope for the rename.

Rename the file in place (`mv`, not copy) inside
`public/assets/department-images/<slug>/`. Do not touch the file's bytes, dimensions, or
format — only its name.

**Conflict rule:** if normalising two different filenames in the same folder would produce
the same resulting name, do NOT rename either one. Leave both as-is and report the conflict
in the summary ("Unmatched images" / a dedicated conflict note) instead of guessing which
should win.

**Idempotency:** if a file's name is already fully normalised, skip it silently (no-op, not
a reported change).

Examples:
- `Department of Spine Surgery.PNG` → `department-of-spine-surgery.png`
- `Department Overview.png` → `department-overview.png`
- `Recovery of Spine Surgery-1.png` → `recovery-of-spine-surgery-1.png`
- `Who Needs Spine Surgery_.png` → `who-needs-spine-surgery_.png`
- `Diseases and Conditions (2).png` → `diseases-and-conditions-(2).png`

After renaming, grep the corresponding `client.js` for the OLD filename string — if a prior
run of this skill already referenced it (shouldn't normally happen, since this skill is the
only writer of department-image references), update that reference too. In practice, since
Step 0 always runs immediately before matching in the same pass, this is already handled by
the matching/replacement step below.

## 1. Department mapping

For a department page at `src/app/department/<slug>/`, its image folder is
`public/assets/department-images/<slug>/` — the folder name is always the exact department
slug. On a full "Sync Department Images" run (not a single-department trial), enumerate every
subfolder of `public/assets/department-images/` and process each one whose slug matches an
existing `src/app/department/<slug>/` directory. Report any folder with no matching page, and
any department page with no matching folder, as informational notes (not errors).

## 2. Finding image-bearing sections

Read the department's `client.js` (or `page.js` if the page has no separate client component).
Find every object literal passed as a `*Data` prop to a `DepartmentComponents` component that
has an `image` and/or `bgImage` field, plus any component call that passes a bare
`image={someVariable}` prop directly (e.g. the `image_with_accordion` Accordion variant). For
each, the matching key is that section's heading/title text — usually a sibling `title` field
on the same object, or a `title=` prop passed alongside `image=` at the same call site.

**Watch for shared variables used at more than one call site** (seen in spine-surgery:
`achievementImage` was one `const` reused for both the "Achievements" and "Benefits of Spine
Surgery" Accordion sections — two different headings, one variable, so it could only ever
hold one correct image). When this happens:
- Inline the correct per-section value as a string literal directly at each JSX call site
  (`image={"../department-images/<slug>/<file>.png"}`) instead of through the shared
  variable.
- Delete the now-unused top-level `const` declaration (dead code left behind by the split).
- Do not touch anything else about those call sites.

## 3. Image matching

For each section, normalise its heading text the same way as Step 0 (lowercase, spaces →
hyphens, collapse repeats) and strip trailing punctuation artifacts (`?`, `:`) the same way
the source images already strip them (e.g. a `_` in the filename stands in for a stripped
`?`/`:` in the heading — treat `_` as a wildcard/ignorable character when comparing, not as a
literal character that must match). Match against the normalised folder filenames
case-insensitively, treating spaces, hyphens, and underscores in both the heading and the
filename as equivalent separators.

Support `.png`, `.jpg`, `.jpeg`, `.webp`, `.avif` — match the heading regardless of which
extension is present.

If no filename normalises to a confident match for a heading, or more than one filename
could plausibly match, skip that section and record it under "Unmatched images" /
"Skipped sections" in the summary. Do not guess, and do not fall back to another
department's image or to the original placeholder.

## 4. Desktop vs. mobile pairs

A pair like `recovery-of-spine-surgery-1.png` / `recovery-of-spine-surgery-2.png` maps to a
component data object with two image fields (commonly `image` for mobile and `bgImage` for
desktop, as in `FullImageRightContentData`). The second file in a pair may instead use a
parenthesised suffix like `diseases-and-conditions-(2).png` alongside a base
`diseases-and-conditions.png` — treat a base filename plus its `(2)`/`(3)`/… or `-1`/`-2`/…
variant the same way: as a candidate pair for the same heading, resolved by dimensions, never
by the suffix style itself. Never assume `-1`/no-suffix = desktop or `-2`/`(2)` = mobile.
Instead:

1. Read the actual pixel dimensions of both files (e.g. `file <path>` or an image-dimension
   library — do not guess from file size).
2. Read how the component actually uses each field — check the component source under
   `src/app/components/DepartmentComponents/<Component>/<Component>.js` for `width=`/`height=`
   on the `<Image>` that renders each field, and for any `DepartmentImageDimensions` hint
   listing expected sizes, and for which field is rendered inside a mobile-only
   (`window.innerWidth < ...`) branch vs. a desktop `backgroundImage` CSS rule.
3. Assign the wider/shorter-aspect-ratio image to the desktop-bound field and the
   narrower/taller one to the mobile-bound field, based on that evidence — confirmed in the
   spine-surgery trial by both the raw pixel dimensions (1942×798 vs 978×798) and the
   component's own `DepartmentImageDimensions` size hints and its `mobile &&` rendering
   branch lining up exactly. Confirmed again in neuroendocrine-tumour with the `(2)`-suffix
   style: `diseases-and-conditions.png` (1942×798) → `bgImage` (desktop),
   `diseases-and-conditions-(2).png` (978×798) → `image` (mobile) on `FullImageRightContentData`.
4. If dimensions and component usage don't clearly agree on which image goes where, skip the
   whole pair and report it — do not guess.

## 5. Strict rules (always apply)

- Replace only image reference values (plus the minimal, unavoidable variable-split described
  in Step 2, and the pure rename in Step 0) — never headings, copy, layout, CSS, or component
  code.
- Never resize, crop, compress, convert, or otherwise re-encode image bytes. Renaming a file
  is the only filesystem change Step 0 makes.
- Never touch a shared component file.
- Never touch another department's folder or page during a single-department run.
- Never use another department's image as a fallback.
- Never guess an ambiguous mapping — skip and report instead.
- No comments added to any code this skill edits.
- No new dependencies.

## 6. Workflow (what "Sync Department Images" actually does, every time)

1. Scan `public/assets/department-images/` for department folders.
2. For each folder (or just the one department the user named, for a scoped run): normalise
   filenames in place (Step 0), skipping already-normalised names and reporting conflicts.
3. Locate the matching `src/app/department/<slug>/client.js` (or `page.js`).
4. Walk every image-bearing section and its heading (Step 2).
5. Match each heading to a normalised filename (Step 3), resolving desktop/mobile pairs via
   actual inspection (Step 4).
6. For each confident match, check whether the field already holds the exact target relative
   path (`../department-images/<slug>/<file>`) — if so, it's already correctly assigned, skip
   it (no-op, keeps the skill idempotent). Otherwise update it.
7. Verify every updated path resolves to a file that actually exists on disk before finishing.
8. Review the diff for the department's `client.js`/`page.js` to confirm only image-reference
   lines (and any required variable-split lines) changed.
9. Report the execution summary (Step 7 below).

Running the skill again with no new/changed images should produce zero file changes and zero
code changes — everything reports as "already correctly assigned".

## 7. Execution summary format

After every run, report:

- Departments detected
- Departments updated
- Total images replaced
- Desktop images replaced / mobile images replaced
- Images already correctly assigned
- Unmatched images
- Unused image assets (files present in the department folder that no heading matched)
- Skipped sections and reasons
- Filename conflicts (Step 0) and reasons
- Modified files

### Special Image Matching Rules: ImageContent Component

For the `<ImageContent ImageContentData={ImageContentData}/>` component, identify the corresponding image using the `title` property in `ImageContentData`.

Example:

const ImageContentData = {
    image: "cardiac-overview.png",
    title: "Department Overview",
    text: "..."
}

Apply the following matching priority:

1. Exact match with the title.
2. Exact match after filename normalisation.
3. If the title is "Department Overview", match filenames
   containing the keyword "overview".

Valid filename examples:

- Department Overview.png
- department-overview.png
- Overview.png
- overview.png
- Cardiac Overview.png
- cardiothoracic-overview.webp

All matching must be case-insensitive and independent of
the image file extension.

Prioritise exact title matches over keyword-based matches.

If multiple images match the keyword "overview" and the
correct image cannot be confidently identified, skip the
replacement and report it in the execution summary.

For other ImageContent sections, match the image filename
with the corresponding section title.

Only replace the `image` property. Do not modify the title,
text, component, layout, CSS or functionality.

Apply this rule automatically during every future
"Sync Department Images" execution.

### Execution Summary

After every execution, report only missing or unmatched
images, including:

- Department name
- Section heading
- Expected image filename
- Reason for skipping, if applicable

Do not report successfully replaced images, renamed files,
processed departments, modified files, image counts or
other execution details.

If there are no missing or unmatched images, simply display:

"All department images synced successfully. No missing images."

Keep the summary concise and apply this rule to every
future "Sync Department Images" execution.

This instruction overrides all previous execution summary rules.

### Recheck Missing Images

Whenever I enter the command "Recheck":

1. Retrieve the missing, unmatched or skipped images
   from the previous execution summary.
2. Recheck only those departments and sections.
3. Scan the corresponding department image folders
   for newly added or renamed images.
4. Apply the existing filename normalisation and
   image matching rules.
5. Replace only confidently matched image references.
6. Verify that all updated image paths are valid.

Do not reprocess successfully synced images or unrelated
departments.

Maintain a persistent record of unresolved images within
the skill directory so that "Recheck" works across
different Claude Code sessions.

After each recheck, update the unresolved image record
and display only the remaining missing images.

If no missing images remain, display:

"All department images synced successfully. No missing images."

All existing restrictions regarding layout, CSS, content,
components and functionality remain applicable.

### Nested Department Route Mapping

If a department image folder name contains four consecutive
hyphens (----), treat them as a nested route separator (/).

Example:

Image folder:
assets/department-images/institute-of-advanced-paediatrics----neonatology/

Corresponding page:
department/institute-of-advanced-paediatrics/neonatology/

Rules:

- Replace only the four-hyphen separator (----) with "/" 
  when resolving the page route.
- Preserve all single hyphens within department slugs.
- Do not rename or restructure department folders.
- Exclude department folder names from filename normalisation.
- Support multiple nested route levels.
- Retain the original folder name in image asset paths.
- If the corresponding page does not exist, skip it and
  report it in the missing images summary.

Apply this mapping automatically during both
"Sync Department Images" and "Recheck" executions.

All existing skill rules remain unchanged.