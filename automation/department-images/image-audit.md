# Phase 1 Image Automation Audit — Rela Hospital Department Pages

Generated: 2026-12-15. Refined: 2026-12-15 (see Section M). Sections A–L describe the original read-only Phase 1 audit (no project files were changed, only the three automation files were created). Section M documents a subsequent, explicitly authorised refinement pass that converted 4 hardcoded shared components to parent-driven props and corrected 3 component dimension specs — the only project source files changed across both passes are the 5 shared components and 21 department pages listed in Section M.1/M.5. No images were generated, downloaded, or modified in either pass, and no Magnific API calls were made.

---

## A. Overall Summary

| Metric | Count |
|---|---|
| Main department pages scanned (in scope) | 80 |
| Directories under `src/app/department/` that lack their own main `page.js` (excluded entirely — see Section B) | 2 |
| Child/nested page.js files excluded (infrastructure-and-technology, team, treatments-and-procedures, diseases-and-conditions, services, achievements, topic-specific detail subpages, and nested subdepartments) | 374 |
| Raster image instances catalogued (eligible + manual_review, excludes protected) | 295 |
| — classified **eligible** (approvedForGeneration always `false` in Phase 1) | 277 |
| — classified **manual_review** | 18 |
| Protected raster instances (doctor photos, patient testimonial photos) | 59 |
| Unresolved image references remaining after full extraction | 0 |
| SVG / icon instances identified and explicitly excluded per the raster-only scope rule | 84 |
| Unique shared placeholder raster files (reused by >1 department for the same component slot) | 14 |
| Unique raster asset files referenced in total | 32 |
| Missing/non-existent referenced asset files found | 0 (all referenced raster files exist on disk) |
| Declared-vs-actual pixel dimension mismatches found | 3 (see Section F) |

Reconciliation: 295 catalogued + 59 protected + 0 unresolved = 354 total raster image instances identified across all 80 in-scope pages.

---

## B. Included Department Pages (80)

Every directory directly under `src/app/department/` that has its own `page.js` at that exact depth (single path segment). Two directories — `medical-gastroenterology` and `spine-surgery` — exist under `src/app/department/` but have **no page.js of their own** (only nested child pages such as `medical-gastroenterology/treatments-and-procedures`); they were excluded entirely since there is no main landing page to audit.

| # | Department | Route | Client file | Components used (image-relevant) | Raster instances | Eligible | Manual review | Protected |
|---|---|---|---|---|---|---|---|---|
| 1 | AASAI - Rela’s Fertility Unit - Rela Hospital | `/department/aasai/` | `src/app/department/aasai/client.js` | HeroSection, ImageContent, ContentWithBg, ImageSpaceContent, FullImageRightContent, Accordion | 6 | 6 | 0 | 0 |
| 2 | Abdominal Trauma Treatment Near Me / Rela Hospital, Chennai | `/department/abdominal-trauma/` | `src/app/department/abdominal-trauma/client.js` | HeroSection, ImageContent, ContentWithBg, ImageSpaceContent, ContentWithBgRight | 6 | 6 | 0 | 0 |
| 3 | Anaesthesia and Intensive Care - Rela Hospital | `/department/anaesthesia-intensive-care/` | `src/app/department/anaesthesia-intensive-care/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 4 | Arthroplasty (Joint Replacement) - Rela Hospital | `/department/arthroplasty-joint-replacement/` | `src/app/department/arthroplasty-joint-replacement/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 5 | Arthroscopy: Purpose, Procedure, Recovery | `/department/arthroscopy-sports-medicine/` | `src/app/department/arthroscopy-sports-medicine/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 6 | Bariatric & Metabolic Surgery - Rela Hospital | `/department/bariatric-metabolic-surgery/` | `src/app/department/bariatric-metabolic-surgery/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 7 | Department of Cardiology - Rela Hospital | `/department/cardiology/` | `src/app/department/cardiology/client.js` | HeroSection, ImageContent, ImageSpaceContent, ContentVectorImage | 4 | 4 | 0 | 0 |
| 8 | Best Cardiac anesthesia Doctors in Chennai Dr. Rela Hospital | `/department/cardiothoracic-anaesthesia/` | `src/app/department/cardiothoracic-anaesthesia/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 9 | Cardiothoracic And Heart & Lung Transplant Intensive Care Unit - Rela Hospital | `/department/cardiothoracic-and-heart-lung-transplant-intensive-care-unit/` | `src/app/department/cardiothoracic-and-heart-lung-transplant-intensive-care-unit/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 10 | Cardiothoracic and Vascular Surgery - Rela Hospital | `/department/cardiothoracic-and-vascular-surgery/` | `src/app/department/cardiothoracic-and-vascular-surgery/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 11 | Centre for Hearing, Communication & Swallow Sciences / Rela Hospital | `/department/centre-for-hearing-communication-swallow-sciences/` | `src/app/department/centre-for-hearing-communication-swallow-sciences/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 0 |
| 12 | Department of Clinical Haematology, BMT and Cellular Therapy - Rela Hospital | `/department/clinical-haematology-bmt-and-cellular-therapy/` | `src/app/department/clinical-haematology-bmt-and-cellular-therapy/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 13 | Clinical Laboratory - Rela Hospital | `/department/clinical-laboratory/` | `src/app/department/clinical-laboratory/client.js` | HeroSection, ImageContent, ImageSpaceContent, FullImageRightContent | 4 | 4 | 0 | 1 |
| 14 | Dental Surgery - Rela Hospital | `/department/dental-surgery/` | `src/app/department/dental-surgery/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 15 | Department of Clinical Nutrition | `/department/department-of-clinical-nutrition/` | `src/app/department/department-of-clinical-nutrition/Client.js` | Image (raw, bespoke page) | 6 | 0 | 6 | 0 |
| 16 | Department of Geriatric Medicine - Rela Hospital | `/department/department-of-geriatric-medicine/` | `src/app/department/department-of-geriatric-medicine/client.js` | HeroSection, ImageContent, Accordion | 3 | 3 | 0 | 0 |
| 17 | Department of Physical Medicine & Rehabilitation - Rela Hospital | `/department/department-of-physical-medicine-rehabilitation/` | `src/app/department/department-of-physical-medicine-rehabilitation/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 0 |
| 18 | Department of Dermatology - Rela Hospital | `/department/dermatology/` | `src/app/department/dermatology/client.js` | HeroSection, ImageContent, ImageSpaceContent, ContentVectorImage, ContentWithBgRight, Accordion | 10 | 10 | 0 | 1 |
| 19 | Ear, Nose & Throat - Rela Hospital | `/department/ear-nose-throat/` | `src/app/department/ear-nose-throat/client.js` | HeroSection, ImageContent, ContentWithBgRight | 4 | 4 | 0 | 1 |
| 20 | Emergency Medicine - Rela Hospital | `/department/emergency-medicine/` | `src/app/department/emergency-medicine/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 0 |
| 21 | Endocrine Surgery - Rela Hospital | `/department/endocrine-surgery/` | `src/app/department/endocrine-surgery/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 22 | Endocrinology and Diabetology - Rela Hospital | `/department/endocrinology-and-diabetology/` | `src/app/department/endocrinology-and-diabetology/client.js` | HeroSection, ImageContent, ContentWithBg | 3 | 3 | 0 | 1 |
| 23 | Evening Clinic - Rela Hospital | `/department/evening-clinic/` | `src/app/department/evening-clinic/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 24 | Fetal Medicine - Rela Hospital | `/department/fetal-medicine/` | `src/app/department/fetal-medicine/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 0 |
| 25 | General Surgery - Rela Hospital | `/department/general-surgery/` | `src/app/department/general-surgery/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 26 | Heart and Lung Transplantation - Rela Hospital | `/department/heart-and-lung-transplantation/` | `src/app/department/heart-and-lung-transplantation/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 27 | The best Hepatologist near me- Chennai- Dr. Rela Institute | `/department/hepatology-medical-gastroenterology/` | `src/app/department/hepatology-medical-gastroenterology/client.js` | HeroSection, ImageContent, ImageSpaceContent, Accordion, ContentWithBgRight, FullImageRightContent | 8 | 8 | 0 | 1 |
| 28 | HPB Surgery & Liver Transplantation - Rela Hospital | `/department/hpb-surgery-liver-transplantation/` | `src/app/department/hpb-surgery-liver-transplantation/client.js` | HeroSection, ImageContent, Accordion, ImageSpaceContent | 4 | 4 | 0 | 1 |
| 29 | Infectious Disease - Rela Hospital | `/department/infectious-disease/` | `src/app/department/infectious-disease/client.js` | HeroSection, ImageContent, Accordion, ImageSpaceContent, ContentVectorImage | 5 | 5 | 0 | 1 |
| 30 | Advanced Paediatrics - Rela Hospital | `/department/institute-of-advanced-paediatrics/` | `src/app/department/institute-of-advanced-paediatrics/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 0 |
| 31 | Expert Specialists in Anesthesia and Critical Care, Dr. Rela Institute Chennai | `/department/institute-of-anesthesia-and-critical-care/` | `src/app/department/institute-of-anesthesia-and-critical-care/client.js` | HeroSection, ImageContent, ImageSpaceContent, FullImageRightContent | 4 | 4 | 0 | 1 |
| 32 | Best Cancer Treatment Centre in Chennai / Rela Hospital | `/department/institute-of-cancer-centre/` | `src/app/department/institute-of-cancer-centre/client.js` | HeroSection, ImageContent, FullImageRightContent, ImageSpaceContent | 4 | 4 | 0 | 1 |
| 33 | Best Cardiologist Treatment In India / Dr. Rela Institute | `/department/institute-of-cardiac-sciences/` | `src/app/department/institute-of-cardiac-sciences/client.js` | HeroSection, ImageContent, ContentWithBg, ImageSpaceContent | 4 | 4 | 0 | 1 |
| 34 | Liver Diseases and Transplantation in India / Expert Liver Specialists | `/department/institute-of-liver-disease-transplantation/` | `src/app/department/institute-of-liver-disease-transplantation/Clients.js` | HeroSection, ImageContent, ContentWithBg, ContentWithBgRight, ContentListBg, Image (raw, bespoke page) | 11 | 5 | 6 | 2 |
| 35 | Neurosciences - Rela Hospital | `/department/institute-of-neuro-sciences/` | `src/app/department/institute-of-neuro-sciences/client.js` | HeroSection, ImageContent, ContentWithBg | 3 | 3 | 0 | 1 |
| 36 | Orthopaedics - Rela Hospital | `/department/institute-of-orthopaedics/` | `src/app/department/institute-of-orthopaedics/client.js` | HeroSection, ImageContent, Accordion | 3 | 3 | 0 | 1 |
| 37 | Renal Sciences - Rela Hospital | `/department/institute-of-renal-sciences/` | `src/app/department/institute-of-renal-sciences/client.js` | HeroSection, ImageContent, ImageSpaceContent, FullImageContent | 4 | 4 | 0 | 1 |
| 38 | Reproductive Medicine - Rela Hospital | `/department/institute-of-reproductive-medicine/` | `src/app/department/institute-of-reproductive-medicine/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 0 |
| 39 | Best Trauma Hospital & Surgeon India (Trauma Centre & Care) | `/department/institute-of-trauma-centre-and-care/` | `src/app/department/institute-of-trauma-centre-and-care/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 40 | Women's Health - Rela Hospital | `/department/institute-of-womens-health/` | `src/app/department/institute-of-womens-health/client.js` | HeroSection, ImageContent, ImageSpaceContent | 7 | 6 | 1 | 1 |
| 41 | Intensive Care Unit - Rela Hospital | `/department/intensive-care-unit/` | `src/app/department/intensive-care-unit/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 42 | Internal Medicine - Rela Hospital | `/department/internal-medicine/` | `src/app/department/internal-medicine/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 43 | Interventional Radiology and Imaging Services - Rela Hospital | `/department/interventional-radiology-and-imaging-services/` | `src/app/department/interventional-radiology-and-imaging-services/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 44 | Intestine Rehabilitation Unit - Rela Hospital | `/department/intestine-rehabilitation-unit/` | `src/app/department/intestine-rehabilitation-unit/client.js` | HeroSection, ImageContent, ContentWithBg, ImageSpaceContent, ContentWithBgRight | 7 | 7 | 0 | 1 |
| 45 | Centre of Excellence for Intestinal Rehabilitation and Nutrition Support (IRNS) - Rela Hospital | `/department/irns/` | `src/app/department/irns/client.js` | HeroSection, ImageContent, ContentWithBg, ImageSpaceContent | 5 | 5 | 0 | 0 |
| 46 | Liver Anaesthesia and Intensive Care - Rela Hospital | `/department/liver-anaesthesia-and-intensive-care/` | `src/app/department/liver-anaesthesia-and-intensive-care/client.js` | HeroSection, ImageContent, Accordion, FullImageContent, ImageSpaceContent | 5 | 5 | 0 | 1 |
| 47 | Medical Oncology - Rela Hospital | `/department/medical-oncology/` | `src/app/department/medical-oncology/client.js` | HeroSection, ImageContent, Accordion | 3 | 3 | 0 | 1 |
| 48 | Multidisciplinary Intensive Care Unit - Rela Hospital | `/department/multidisciplinary-intensive-care-unit/` | `src/app/department/multidisciplinary-intensive-care-unit/client.js` | HeroSection, ImageContent, ImageSpaceContent, ContentWithBgRight | 5 | 5 | 0 | 1 |
| 49 | Department of Nephrology - Rela Hospital | `/department/nephrology/` | `src/app/department/nephrology/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 50 | Department Of Neuro Spine - Rela Hospital | `/department/neuro-spine/` | `src/app/department/neuro-spine/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 51 | Neuroendocrine Tumour - Rela Hospital | `/department/neuroendocrine-tumour/` | `src/app/department/neuroendocrine-tumour/client.js` | HeroSection, ImageContent, FullImageRightContent | 3 | 3 | 0 | 0 |
| 52 | Department of Neurology - Rela Hospital | `/department/neurology/` | `src/app/department/neurology/client.js` | HeroSection, ImageContent, ContentWithBgRight, ContentWithSubCards, ImageSpaceContent, FullImageContent, ContentVectorImage | 9 | 9 | 0 | 0 |
| 53 | Best Neurology and Neurosurgery Hospital | `/department/neurosurgery/` | `src/app/department/neurosurgery/client.js` | HeroSection, ImageContent, Accordion | 3 | 3 | 0 | 0 |
| 54 | Nuclear Medicine & Theranostics Centre in Chennai / Rela Hospital | `/department/nuclear-medicine/` | `src/app/department/nuclear-medicine/client.js` | HeroSection, ImageContent, FullImageRightContent, ImageSpaceContent, ContentWithBgRight, ContentVectorImage, BgImageFixedSection, ContentWithSubCards, FullImageContent | 11 | 11 | 0 | 0 |
| 55 | Obstetrics and Gynaecology - Rela Hospital | `/department/obstetrics-and-gynaecology/` | `src/app/department/obstetrics-and-gynaecology/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 56 | Department Of Ophthalmology - Rela Hospital | `/department/ophthalmology/` | `src/app/department/ophthalmology/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 57 | Paediatric Cardiology - Rela Hospital | `/department/paediatric-cardiology/` | `src/app/department/paediatric-cardiology/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 58 | Paediatric HPB Surgery & Liver Transplantation - Rela Hospital | `/department/paediatric-hpb-surgery-liver-transplantation/` | `src/app/department/paediatric-hpb-surgery-liver-transplantation/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 59 | Paediatric Infectious Disease - Rela Hospital | `/department/paediatric-infectious-disease/` | `src/app/department/paediatric-infectious-disease/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 0 |
| 60 | Department of Paediatric Liver Transplantation - Rela Hospital | `/department/paediatric-liver-transplantation/` | `src/app/department/paediatric-liver-transplantation/client.js` | HeroSection, ImageContent, ImageSpaceContent, FullImageContent | 4 | 4 | 0 | 0 |
| 61 | Paediatric Nephrology - Rela Hospital | `/department/paediatric-nephrology/` | `src/app/department/paediatric-nephrology/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 62 | Paediatric Orthopaedics - Rela Hospital | `/department/paediatric-orthopaedics-2/` | `src/app/department/paediatric-orthopaedics-2/client.js` | HeroSection, ImageContent, ImageSpaceContent, Accordion | 4 | 4 | 0 | 1 |
| 63 | Paediatric Surgery - Rela Hospital | `/department/paediatric-surgery/` | `src/app/department/paediatric-surgery/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 64 | Paediatric Trauma - Rela Hospital | `/department/paediatric-trauma/` | `src/app/department/paediatric-trauma/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 65 | Pancreatic Transplantation - Rela Hospital | `/department/pancreatic-transplantation/` | `src/app/department/pancreatic-transplantation/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 66 | Plastic and Reconstructive Surgery in Chennai / Rela Hospital | `/department/plastic-and-reconstructive-surgery/` | `src/app/department/plastic-and-reconstructive-surgery/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 0 |
| 67 | Psychiatry and Psychotherapy - Rela Hospital | `/department/psychiatry-and-psychotherapy/` | `src/app/department/psychiatry-and-psychotherapy/client.js` | HeroSection, ImageContent, ImageSpaceContent, FullImageContent | 7 | 7 | 0 | 1 |
| 68 | Pulmonologist Near Me / Pulmonary Medicine / Rela Hospital | `/department/pulmonary-medicine/` | `src/app/department/pulmonary-medicine/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 69 | Radiation Oncology - Rela Hospital | `/department/radiation-oncology/` | `src/app/department/radiation-oncology/client.js` | HeroSection, ImageContent, ContentWithBg, ImageSpaceContent | 4 | 4 | 0 | 1 |
| 70 | Rare Diseases - Rela Hospital | `/department/rare-diseases/` | `src/app/department/rare-diseases/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 0 |
| 71 | Rela Centre For Mobility & Movement - Rela Hospital | `/department/rela-centre-for-mobility-movement/` | `src/app/department/rela-centre-for-mobility-movement/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 72 | Renal Transplantation - Rela Hospital | `/department/renal-transplantation/` | `src/app/department/renal-transplantation/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 73 | Robotic Surgery | `/department/robotic-surgery/` | `src/app/department/robotic-surgery/RoboticSurgeryClient.js` | Image (raw, bespoke page) | 5 | 0 | 5 | 0 |
| 74 | Best Surgical Gastroenterology Hospital in Chennai / Rela | `/department/surgical-gastroenterology-3/` | `src/app/department/surgical-gastroenterology-3/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 1 |
| 75 | Surgical Oncology - Rela Hospital | `/department/surgical-oncology/` | `src/app/department/surgical-oncology/client.js` | HeroSection, ImageContent, ImageSpaceContent, ContentWithSubCards, ContentWithBg | 6 | 6 | 0 | 1 |
| 76 | Transfusion Medicine Treatment in Chennai / Immunohematology Specialists in India | `/department/transfusion-medicine/` | `src/app/department/transfusion-medicine/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 1 |
| 77 | Urology Hospital Near Me / Urology Hospital in Chennai | `/department/urology/` | `src/app/department/urology/client.js` | HeroSection, ImageContent, ImageSpaceContent | 4 | 4 | 0 | 0 |
| 78 | Uterine Transplantation - Rela Hospital | `/department/uterine-transplantation/` | `src/app/department/uterine-transplantation/client.js` | HeroSection, ImageContent, ImageSpaceContent | 3 | 3 | 0 | 0 |
| 79 | Vascular surgery - Rela Hospital | `/department/vascular-surgery/` | `src/app/department/vascular-surgery/client.js` | HeroSection, ImageContent, ImageSpaceContent, Accordion | 5 | 5 | 0 | 1 |
| 80 | Women & Children's Hospital - Rela Hospital | `/department/women-childrens-hospital/` | `src/app/department/women-childrens-hospital/client.js` | HeroSection, ImageContent | 2 | 2 | 0 | 2 |

---

## C. Excluded Routes

Per the task's explicit scope rule, only single-segment main department pages (`src/app/department/<slug>/page.js`) were audited. Everything else under `src/app/department/` was excluded:

| Excluded category | Count | Example |
|---|---|---|
| `team` sub-pages | 65 | `cardiology/team` |
| `infrastructure-and-technology` (and spelling variants `infrastucture-and-technology`, `infrastructure-technology`) sub-pages | 31 | `endocrine-surgery/infrastucture-and-technology` |
| `treatments-and-procedures` (and variant `treatment-and-procedures`) sub-pages | 16 | `neurosurgery/treatment-and-procedures` |
| `achievements` sub-pages | 6 | `cardiology/achievements` |
| `services` sub-pages | 4 | `institute-of-advanced-paediatrics/general-paediatrics/services` |
| `diseases-and-conditions` sub-pages | 2 | `ophthalmology/diseases-and-conditions` |
| Other topic/condition-specific detail sub-pages (disease glossary entries, procedure leaflets, health-library articles, etc.) | 244 | `institute-of-liver-disease-transplantation/liver-cirrhosis`, `urology/kidney-stones` |
| Nested **subdepartment main pages** one level under a parent department (explicitly excluded per the task's instruction, even though each has its own `page.js`) | 8 | `institute-of-advanced-paediatrics/neonatology`, `institute-of-advanced-paediatrics/general-paediatrics`, `institute-of-advanced-paediatrics/paediatric-neurology`, `institute-of-advanced-paediatrics/paediatric-intensive-care-unit`, `institute-of-advanced-paediatrics/paediatric-endocrinology`, `institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation`, `institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation`, `institute-of-advanced-paediatrics/pediatric-surgery-and-urology` |
| Child pages of those nested subdepartments | 6 | `institute-of-advanced-paediatrics/neonatology/achievements`, `institute-of-advanced-paediatrics/general-paediatrics/services` |
| Directories with no main `page.js` at all | 2 | `medical-gastroenterology`, `spine-surgery` |
| **Total excluded `page.js` files under `src/app/department/`** | **374** | |

---

## D. Component-wise Summary

Full detail (file paths, CSS composition, hardcoded-vs-prop-driven status, dimension specs, layout/composition notes) is in `component-registry.json`. Summary:

**Updated in the Phase 1 refinement (2026-12-15):** Accordion, FullImageRightContent, FullImageContent, BgImageFixedSection and ImageContent are no longer fully hardcoded/mismatched — see Section M for the dynamic-binding conversion and dimension-correction details.

| Component | Raster image properties | Eligible | Manual review | Protected | Notes |
|---|---|---|---|---|---|
| HeroSection | image (single) | 78 | 0 | 0 | liver-transplant-hero.png shared across all 78 instances |
| ImageContent | image (single, prop-driven) | 78 | 0 | 0 | pediatric-overview.png shared across 57 — dimension corrected to 792x706 in this refinement, eliminating the previous mismatch |
| ImageSpaceContent | image (single) | 58 | 1 | 0 | 1 single-use instance (institute-of-womens-health, fertility-mobile.png) manually reviewed |
| ContentWithBgRight | image + mobileImage (pair) | 18 | 0 | 0 | lt-care.png/lt-care-m.png shared across 9 depts each |
| Accordion | dynamic `image` prop, default pu-sos.png (image_with_accordion variant only) | 13 | 0 | 0 | converted from hardcoded to a parent-driven variable in this refinement; dimension already corrected to 750x574 on disk; default FAQ variant still renders no image |
| ContentWithBg | bgImage (desktop) + mobile fallback (pair) | 10 | 0 | 0 | cardiac_legacy.png / when_lt.png shared |
| FullImageRightContent | dynamic `FullImageRightContentData.image`, default fertility-mobile.png (mobile-only) | 7 | 0 | 0 | converted from hardcoded to a parent-driven data property in this refinement; dimension already corrected to 978x798 on disk |
| FullImageContent | dynamic `FullImageContentData.image`, default rela-vision.png (rendered only BELOW 1500px — see corrected note in Section F) | 6 | 0 | 0 | converted from hardcoded to a parent-driven data property in this refinement; shared across 6 depts |
| ContentVectorImage | image (single) | 5 | 0 | 0 | so-about-img.png shared across all 5 |
| ContentWithSubCards | image (single) | 3 | 0 | 0 | semi-img.png shared across all 3 |
| ContentListBg | bgImage + image (pair) | 0 | 2 | 0 | single-use (institute-of-liver-disease-transplantation only) |
| BgImageFixedSection | dynamic `BgImageFixedSectionData.image`, default transfusion-mobile.png (mobile-only) | 1 | 0 | 0 | converted from hardcoded to a parent-driven data property in this refinement; filename/topic mismatch (built for Transfusion Medicine, used on Nuclear Medicine) was the motivating case for making this dynamic |
| Bespoke raw <Image> (department-of-clinical-nutrition) | 6 raw <Image> tags | 0 | 6 | 0 | bespoke page, no shared component |
| Bespoke raw <Image> (robotic-surgery) | 5 raw <Image> tags | 0 | 5 | 0 | bespoke page, no shared component |
| Bespoke raw <Image> (institute-of-liver-disease-transplantation) | 4 raw <Image> tags + 1 protected marquee | 0 | 4 | 1 | bespoke page, mixes shared components with raw JSX |
| DoctorsSlider | image (per doctor, DB-sourced) | 0 | 0 | 58 | protected — doctor portraits, resolved at request time |
| Cta | desktopImage + mobileImage (pair) | 0 | 0 | 0 | 0 raster instances — every observed usage is your-care.svg/your-care-m.svg (SVG), excluded entirely |
| Treatment / Specialities / DeptCardModel / IconBoxGrid / IconCardWithDoctor / Awards | — | 0 | 0 | 0 | 0 raster instances in any observed usage — SVG icons only, or no images at all |

Sum check: 354 = 295 catalogued + 59 protected = 354.

---

## E. Department-wise Image Requirements

Full per-instance detail (exact section/content association, original HTML + plain-text content snapshot, source property path, declared dimensions, generation target filename) is in `image-manifest.json`. One row per raster instance, grouped by department:

| Department | Component | Instance | Section heading | Image file | Declared dims | Actual dims | Eligibility |
|---|---|---|---|---|---|---|---|
| aasai | HeroSection | 1 | AASAI – Rela’s Fertility Unit. | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| aasai | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| aasai | ContentWithBg | 1 | Our Vision and Our Mission | cardiac_legacy.png | 1920x798 | 1920x798 | eligible |
| aasai | ImageSpaceContent | 1 | Our Core Values | pu-sos.png | 750x574 | 750x574 | eligible |
| aasai | FullImageRightContent | 1 | A Word from Our Lead Consultant | fertility-mobile.png | 978x978 | 978x798 | eligible |
| aasai | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| abdominal-trauma | HeroSection | 1 | Pediatric Surgery and Urology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| abdominal-trauma | ImageContent | 1 | Department Of Abdominal Trauma | cardiac-overview.png | 742x580 | 792x626 | eligible |
| abdominal-trauma | ContentWithBg | 1 | Lorem ipsum dolor sit amet consectetur. | cardiac_legacy.png | 1920x798 | 1920x798 | eligible |
| abdominal-trauma | ImageSpaceContent | 1 | Signs and symptoms of abdominal trauma | raising.png | 750x574 | 750x574 | eligible |
| abdominal-trauma | ContentWithBgRight | 1 | Lorem ipsum dolor sit amet consectetur. | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| abdominal-trauma | ContentWithBgRight | 1 | Lorem ipsum dolor sit amet consectetur. | lt-care-m.png | 945x721 | 945x721 | eligible |
| anaesthesia-intensive-care | HeroSection | 1 | Department of Anaesthesia and Intensive Care | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| anaesthesia-intensive-care | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| arthroplasty-joint-replacement | HeroSection | 1 | Department of Arthroplasty (Joint Replacement) | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| arthroplasty-joint-replacement | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| arthroscopy-sports-medicine | HeroSection | 1 | ARTHOSCOPY & SPORTS MEDICINE | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| arthroscopy-sports-medicine | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| bariatric-metabolic-surgery | HeroSection | 1 | Department Of Bariatric & Metabolic Surgery | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| bariatric-metabolic-surgery | ImageContent | 1 | Department Overview | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| cardiology | HeroSection | 1 | Department of Cardiology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| cardiology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| cardiology | ImageSpaceContent | 1 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| cardiology | ContentVectorImage | 1 | Diseases and Conditions | so-about-img.png | 697x689 | 697x689 | eligible |
| cardiothoracic-anaesthesia | HeroSection | 1 | Department Of Cardiothoracic Anaesthesia | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| cardiothoracic-anaesthesia | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| cardiothoracic-anaesthesia | ImageSpaceContent | 1 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| cardiothoracic-and-heart-lung-transplant-intensive-care-unit | HeroSection | 1 | Cardiothoracic And Heart & Lung Transplant Intensive Care Un | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| cardiothoracic-and-heart-lung-transplant-intensive-care-unit | ImageContent | 1 | Department Overview | cardiac-overview.png | 742x580 | 792x626 | eligible |
| cardiothoracic-and-heart-lung-transplant-intensive-care-unit | ImageSpaceContent | 1 | Multidisciplinary Critical Care & Advanced Life Support | pu-sos.png | 750x574 | 750x574 | eligible |
| cardiothoracic-and-vascular-surgery | HeroSection | 1 | Department of Cardiothoracic and Vascular Surgery | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| cardiothoracic-and-vascular-surgery | ImageContent | 1 | Department Overview | cardiac-overview.png | 742x580 | 792x626 | eligible |
| cardiothoracic-and-vascular-surgery | ImageSpaceContent | 1 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| centre-for-hearing-communication-swallow-sciences | HeroSection | 1 | Centre for Hearing, Communication &amp; Swallow Sciences | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| centre-for-hearing-communication-swallow-sciences | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| centre-for-hearing-communication-swallow-sciences | ImageSpaceContent | 1 | Why Rela | pu-sos.png | 750x574 | 750x574 | eligible |
| clinical-haematology-bmt-and-cellular-therapy | HeroSection | 1 | Clinical Hematology, BMT and Cellular Therapy | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| clinical-haematology-bmt-and-cellular-therapy | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| clinical-haematology-bmt-and-cellular-therapy | ImageSpaceContent | 1 | Why Rela | pu-sos.png | 750x574 | 750x574 | eligible |
| clinical-laboratory | HeroSection | 1 | Department of Clinical Laboratory | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| clinical-laboratory | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| clinical-laboratory | ImageSpaceContent | 1 | Milestones | pu-sos.png | 750x574 | 750x574 | eligible |
| clinical-laboratory | FullImageRightContent | 1 | Achievements | fertility-mobile.png | 978x978 | 978x798 | eligible |
| dental-surgery | HeroSection | 1 | Department of Dental Surgery | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| dental-surgery | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| department-of-clinical-nutrition | Image (raw, bespoke page) | 1 | (n/a) | keto-diet.jpg | 1920x1080 | 1920x1080 | manual_review |
| department-of-clinical-nutrition | Image (raw, bespoke page) | 1 | (n/a) | low-carbohydrate-diet.jpg | 1920x1080 | 1920x1080 | manual_review |
| department-of-clinical-nutrition | Image (raw, bespoke page) | 1 | (n/a) | parenteral-diet.jpg | 1920x1080 | 1920x1080 | manual_review |
| department-of-clinical-nutrition | Image (raw, bespoke page) | 1 | (n/a) | pregnancy-diet.jpg | 1920x1080 | 1920x1080 | manual_review |
| department-of-clinical-nutrition | Image (raw, bespoke page) | 1 | (n/a) | pcos-diet.jpg | 1920x1080 | 1920x1080 | manual_review |
| department-of-clinical-nutrition | Image (raw, bespoke page) | 1 | (n/a) | bone-health-diet.jpg | 1920x1080 | 1920x1080 | manual_review |
| department-of-geriatric-medicine | HeroSection | 1 | Geriatric Medicine | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| department-of-geriatric-medicine | ImageContent | 1 | Department Of Geriatric Medicine | cardiac-overview.png | 742x580 | 792x626 | eligible |
| department-of-geriatric-medicine | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| department-of-physical-medicine-rehabilitation | HeroSection | 1 | Physical Medicine Rehabilitation | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| department-of-physical-medicine-rehabilitation | ImageContent | 1 | Department Of Physical Medicine Rehabilitation | cardiac-overview.png | 742x580 | 792x626 | eligible |
| dermatology | HeroSection | 1 | Department of Dermatology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| dermatology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| dermatology | ImageSpaceContent | 1 | Common Skin Conditions | pu-sos.png | 750x574 | 750x574 | eligible |
| dermatology | ImageSpaceContent | 2 | Diagnostic Techniques | pu-sos.png | 750x574 | 750x574 | eligible |
| dermatology | ImageSpaceContent | 3 | Treatment Options | pu-sos.png | 750x574 | 750x574 | eligible |
| dermatology | ContentVectorImage | 1 | Preventive Measures and Skincare | so-about-img.png | 697x689 | 697x689 | eligible |
| dermatology | ImageSpaceContent | 4 | Who is a Dermatologist? | pu-sos.png | 750x574 | 750x574 | eligible |
| dermatology | ContentWithBgRight | 1 | What do dermatologists do? | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| dermatology | ContentWithBgRight | 1 | What do dermatologists do? | lt-care-m.png | 945x721 | 945x721 | eligible |
| dermatology | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| ear-nose-throat | HeroSection | 1 | Department Of Ear, Nose & Throat | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| ear-nose-throat | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| ear-nose-throat | ContentWithBgRight | 1 | Our Experts at Rela Hospital | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| ear-nose-throat | ContentWithBgRight | 1 | Our Experts at Rela Hospital | lt-care-m.png | 945x721 | 945x721 | eligible |
| emergency-medicine | HeroSection | 1 | Department of Emergency Medicine | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| emergency-medicine | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| emergency-medicine | ImageSpaceContent | 1 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| endocrine-surgery | HeroSection | 1 | Endocrine Surgery | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| endocrine-surgery | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| endocrine-surgery | ImageSpaceContent | 1 | Who Needs To Visit An Endocrine Surgeon? | pu-sos.png | 750x574 | 750x574 | eligible |
| endocrinology-and-diabetology | HeroSection | 1 | Department of Endocrinology and Diabetology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| endocrinology-and-diabetology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| endocrinology-and-diabetology | ContentWithBg | 1 | Who is an endocrinologist and a diabetologist? | cardiac_legacy.png | 1920x798 | 1920x798 | eligible |
| evening-clinic | HeroSection | 1 | Lorem ipsum dolor sit amet | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| evening-clinic | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| evening-clinic | ImageSpaceContent | 1 | Why choose Evening Clinics at Rela? | pu-sos.png | 750x574 | 750x574 | eligible |
| fetal-medicine | HeroSection | 1 | Department Of Fetal Medicine | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| fetal-medicine | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| general-surgery | HeroSection | 1 | Department of General Surgery | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| general-surgery | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| heart-and-lung-transplantation | HeroSection | 1 | Department of Heart and Lung Transplantation | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| heart-and-lung-transplantation | ImageContent | 1 | Department Overview | cardiac-overview.png | 742x580 | 792x626 | eligible |
| hepatology-medical-gastroenterology | HeroSection | 1 | Hepatology & Medical Gastroenterology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| hepatology-medical-gastroenterology | ImageContent | 1 | Excellence in Liver & Digestive Health Care | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| hepatology-medical-gastroenterology | ImageSpaceContent | 1 | Our Multidisciplinary Team Comprises: | pu-sos.png | 750x574 | 750x574 | eligible |
| hepatology-medical-gastroenterology | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| hepatology-medical-gastroenterology | ContentWithBgRight | 1 | Research & Academic Excellence | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| hepatology-medical-gastroenterology | ContentWithBgRight | 1 | Research & Academic Excellence | lt-care-m.png | 945x721 | 945x721 | eligible |
| hepatology-medical-gastroenterology | FullImageRightContent | 1 | Our Care Philosophy | fertility-mobile.png | 978x978 | 978x798 | eligible |
| hepatology-medical-gastroenterology | Accordion | 2 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| hpb-surgery-liver-transplantation | HeroSection | 1 | Department Of HPB Surgery & Liver Transplantation | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| hpb-surgery-liver-transplantation | ImageContent | 1 | Department Overview | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| hpb-surgery-liver-transplantation | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| hpb-surgery-liver-transplantation | ImageSpaceContent | 1 | The most common conditions we treat include | pu-sos.png | 750x574 | 750x574 | eligible |
| infectious-disease | HeroSection | 1 | Department of Infectious Disease | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| infectious-disease | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| infectious-disease | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| infectious-disease | ImageSpaceContent | 1 | Symptoms of Infectious Diseases | pu-sos.png | 750x574 | 750x574 | eligible |
| infectious-disease | ContentVectorImage | 1 | Diseases and Conditions | so-about-img.png | 697x689 | 697x689 | eligible |
| institute-of-advanced-paediatrics | HeroSection | 1 | Institute of Advanced Paediatrics | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-advanced-paediatrics | ImageContent | 1 | Institute Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| institute-of-anesthesia-and-critical-care | HeroSection | 1 | Institute of Anaesthesia & Critical Care | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-anesthesia-and-critical-care | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| institute-of-anesthesia-and-critical-care | ImageSpaceContent | 1 | Why is anaesthesia used? | pu-sos.png | 750x574 | 750x574 | eligible |
| institute-of-anesthesia-and-critical-care | FullImageRightContent | 1 | Different types of anaesthesia | fertility-mobile.png | 978x978 | 978x798 | eligible |
| institute-of-cancer-centre | HeroSection | 1 | Institute of Cancer Centre | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-cancer-centre | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| institute-of-cancer-centre | FullImageRightContent | 1 | Services | fertility-mobile.png | 978x978 | 978x798 | eligible |
| institute-of-cancer-centre | ImageSpaceContent | 1 | Why Rela | pu-sos.png | 750x574 | 750x574 | eligible |
| institute-of-cardiac-sciences | HeroSection | 1 | Rela Hospital Institute <br/><span>Of Cardiac Sciences</span | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-cardiac-sciences | ImageContent | 1 | Advancing The Possibilities Of Heart Care | cardiac-overview.png | 742x580 | 792x626 | eligible |
| institute-of-cardiac-sciences | ContentWithBg | 1 | A Legacy of Cardiac Excellence | cardiac_legacy.png | 1920x798 | 1920x798 | eligible |
| institute-of-cardiac-sciences | ImageSpaceContent | 1 | Raising the Standard Across Cardiac Care | raising.png | 750x574 | 750x574 | eligible |
| institute-of-liver-disease-transplantation | HeroSection | 1 | Find the Right Care<br/><span>for Your Liver</span> | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-liver-disease-transplantation | ImageContent | 1 | Expert Guidance for Your Liver Health | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| institute-of-liver-disease-transplantation | ContentWithBg | 1 | When Might You Need a Liver Transplant? | when_lt.png | 1920x798 | 1920x798 | eligible |
| institute-of-liver-disease-transplantation | ContentWithBgRight | 1 | Precision and Innovation of Our Liver Care | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| institute-of-liver-disease-transplantation | ContentWithBgRight | 1 | Precision and Innovation of Our Liver Care | lt-care-m.png | 945x721 | 945x721 | eligible |
| institute-of-liver-disease-transplantation | ContentListBg | 1 | Helping You Return to <span>Everyday Life</span> | return-bg.png | n/a (CSS bg) | 1920x711 | manual_review |
| institute-of-liver-disease-transplantation | ContentListBg | 1 | Helping You Return to <span>Everyday Life</span> | family.png | 719x423 | 719x423 | manual_review |
| institute-of-liver-disease-transplantation | Image (raw, bespoke page) | 1 | (n/a) | expert-diagram.png | 823x440 | 833x440 | manual_review |
| institute-of-liver-disease-transplantation | Image (raw, bespoke page) | 1 | (n/a) | usr.png | 60x60 | 60x60 | manual_review |
| institute-of-liver-disease-transplantation | Image (raw, bespoke page) | 1 | (n/a) | usr1.png | 60x60 | 60x60 | manual_review |
| institute-of-liver-disease-transplantation | Image (raw, bespoke page) | 1 | (n/a) | usr2.png | 60x60 | 60x60 | manual_review |
| institute-of-neuro-sciences | HeroSection | 1 | Institute of Neuro Sciences | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-neuro-sciences | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| institute-of-neuro-sciences | ContentWithBg | 1 | Neurocritical Care &amp; Acute Neuro Services | cardiac_legacy.png | 1920x798 | 1920x798 | eligible |
| institute-of-orthopaedics | HeroSection | 1 | Institute of Orthopaedics | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-orthopaedics | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| institute-of-orthopaedics | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| institute-of-renal-sciences | HeroSection | 1 | Institute of Renal Sciences | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-renal-sciences | ImageContent | 1 | Department Overview | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| institute-of-renal-sciences | ImageSpaceContent | 1 | What is the primary function of Kidneys? | pu-sos.png | 750x574 | 750x574 | eligible |
| institute-of-renal-sciences | FullImageContent | 1 | Diseases and Conditions | rela-vision.png | 885x721 | 885x721 | eligible |
| institute-of-reproductive-medicine | HeroSection | 1 | Institute of Reproductive Medicine | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-reproductive-medicine | ImageContent | 1 | Department Overview | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| institute-of-trauma-centre-and-care | HeroSection | 1 | Institute of Trauma Centre & Care | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-trauma-centre-and-care | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| institute-of-trauma-centre-and-care | ImageSpaceContent | 1 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| institute-of-womens-health | HeroSection | 1 | Institute of Women's Health | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| institute-of-womens-health | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| institute-of-womens-health | ImageSpaceContent | 1 | Diagnostic Tools | pu-sos.png | 750x574 | 750x574 | eligible |
| institute-of-womens-health | ImageSpaceContent | 2 | Fertility Care | fertility-mobile.png | 750x574 | 978x798 | manual_review |
| institute-of-womens-health | ImageSpaceContent | 3 | Fetal Care | pu-sos.png | 750x574 | 750x574 | eligible |
| institute-of-womens-health | ImageSpaceContent | 4 | Pregnancy Care & Delivery | pu-sos.png | 750x574 | 750x574 | eligible |
| institute-of-womens-health | ImageSpaceContent | 5 | New born Care | pu-sos.png | 750x574 | 750x574 | eligible |
| intensive-care-unit | HeroSection | 1 | Institute of Intensive Care Unit | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| intensive-care-unit | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| internal-medicine | HeroSection | 1 | Department of Internal Medicine | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| internal-medicine | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| interventional-radiology-and-imaging-services | HeroSection | 1 | Department of Interventional Radiology and Imaging Services | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| interventional-radiology-and-imaging-services | ImageContent | 1 | Department Overview | cardiac-overview.png | 742x580 | 792x626 | eligible |
| intestine-rehabilitation-unit | HeroSection | 1 | Welcome to the Centre of Excellence for Intestinal Rehabilit | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| intestine-rehabilitation-unit | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| intestine-rehabilitation-unit | ContentWithBg | 1 | Vision of the Centre | cardiac_legacy.png | 1920x798 | 1920x798 | eligible |
| intestine-rehabilitation-unit | ImageSpaceContent | 1 | Our Integrated Care Approach | pu-sos.png | 750x574 | 750x574 | eligible |
| intestine-rehabilitation-unit | ContentWithBgRight | 1 | Conditions Treated | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| intestine-rehabilitation-unit | ContentWithBgRight | 1 | Conditions Treated | lt-care-m.png | 945x721 | 945x721 | eligible |
| intestine-rehabilitation-unit | ImageSpaceContent | 2 | Our Services | pu-sos.png | 750x574 | 750x574 | eligible |
| irns | HeroSection | 1 | Intestinal Rehabilitation and Nutrition Support | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| irns | ImageContent | 1 | Department Overview | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| irns | ContentWithBg | 1 | Vision of the Centre | when_lt.png | 1920x798 | 1920x798 | eligible |
| irns | ImageSpaceContent | 1 | Our Integrated Care Approach | raising.png | 750x574 | 750x574 | eligible |
| irns | ImageSpaceContent | 2 | Our Services | raising.png | 750x574 | 750x574 | eligible |
| liver-anaesthesia-and-intensive-care | HeroSection | 1 | Liver Anaesthesia and Intensive Care | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| liver-anaesthesia-and-intensive-care | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| liver-anaesthesia-and-intensive-care | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| liver-anaesthesia-and-intensive-care | FullImageContent | 1 | Diagnosis | rela-vision.png | 885x721 | 885x721 | eligible |
| liver-anaesthesia-and-intensive-care | ImageSpaceContent | 1 | Why Rela | pu-sos.png | 750x574 | 750x574 | eligible |
| medical-oncology | HeroSection | 1 | Department of Medical Oncology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| medical-oncology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| medical-oncology | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| multidisciplinary-intensive-care-unit | HeroSection | 1 | Multidisciplinary Intensive Care Unit | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| multidisciplinary-intensive-care-unit | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| multidisciplinary-intensive-care-unit | ImageSpaceContent | 1 | Key Features: | pu-sos.png | 750x574 | 750x574 | eligible |
| multidisciplinary-intensive-care-unit | ContentWithBgRight | 1 | Diseases and Conditions | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| multidisciplinary-intensive-care-unit | ContentWithBgRight | 1 | Diseases and Conditions | lt-care-m.png | 945x721 | 945x721 | eligible |
| nephrology | HeroSection | 1 | Department of Nephrology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| nephrology | ImageContent | 1 | Department Overview | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| nephrology | ImageSpaceContent | 1 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| neuro-spine | HeroSection | 1 | Department Of Neuro Spine | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| neuro-spine | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| neuroendocrine-tumour | HeroSection | 1 | Department Of Neuroendocrine Tumour | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| neuroendocrine-tumour | ImageContent | 1 | Department Of Neuroendocrine Tumour | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| neuroendocrine-tumour | FullImageRightContent | 1 | Diseases and Conditions | fertility-mobile.png | 978x978 | 978x798 | eligible |
| neurology | HeroSection | 1 | Department of Neurology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| neurology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| neurology | ContentWithBgRight | 1 | What is a Neurologist? | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| neurology | ContentWithBgRight | 1 | What is a Neurologist? | lt-care-m.png | 945x721 | 945x721 | eligible |
| neurology | ContentWithSubCards | 1 | Lorem ipsum dolor sit amet consectetur. | semi-img.png | 656x597 | 656x597 | eligible |
| neurology | ImageSpaceContent | 1 | Milestones | pu-sos.png | 750x574 | 750x574 | eligible |
| neurology | FullImageContent | 1 | Diseases and Conditions | rela-vision.png | 885x721 | 885x721 | eligible |
| neurology | ContentVectorImage | 1 | Lethargy and reduced alertness | so-about-img.png | 697x689 | 697x689 | eligible |
| neurology | ImageSpaceContent | 2 | Neurology Subspecialities | pu-sos.png | 750x574 | 750x574 | eligible |
| neurosurgery | HeroSection | 1 | Department of Neuroscience | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| neurosurgery | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| neurosurgery | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| nuclear-medicine | HeroSection | 1 | Department Of Nuclear Medicine & Theranostics | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| nuclear-medicine | ImageContent | 1 | Department Overview | cardiac-overview.png | 742x580 | 792x626 | eligible |
| nuclear-medicine | FullImageRightContent | 1 | Oncology Imaging | fertility-mobile.png | 978x978 | 978x798 | eligible |
| nuclear-medicine | ImageSpaceContent | 1 | Tracers used, depending on clinical indication and availabil | pu-sos.png | 750x574 | 750x574 | eligible |
| nuclear-medicine | ContentWithBgRight | 1 | Personalised Radionuclide Therapy Planning | lt-care.png | n/a (CSS bg) | 945x721 | eligible |
| nuclear-medicine | ContentWithBgRight | 1 | Personalised Radionuclide Therapy Planning | lt-care-m.png | 945x721 | 945x721 | eligible |
| nuclear-medicine | ImageSpaceContent | 2 | Multidisciplinary Care | pu-sos.png | 750x574 | 750x574 | eligible |
| nuclear-medicine | ContentVectorImage | 1 | Why Choose Our Nuclear Medicine & Theranostics Centre? | so-about-img.png | 697x689 | 697x689 | eligible |
| nuclear-medicine | BgImageFixedSection | 1 | For Referring Physicians | transfusion-mobile.png | 1114x800 | 1114x800 | eligible |
| nuclear-medicine | ContentWithSubCards | 1 | Please provide at referral, where available | semi-img.png | 656x597 | 656x597 | eligible |
| nuclear-medicine | FullImageContent | 1 | Diseases and Conditions | rela-vision.png | 885x721 | 885x721 | eligible |
| obstetrics-and-gynaecology | HeroSection | 1 | Obstetrics and Gynaecology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| obstetrics-and-gynaecology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| obstetrics-and-gynaecology | ImageSpaceContent | 1 | Why Rela | pu-sos.png | 750x574 | 750x574 | eligible |
| ophthalmology | HeroSection | 1 | Ophthalmology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| ophthalmology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| ophthalmology | ImageSpaceContent | 1 | Why Rela | pu-sos.png | 750x574 | 750x574 | eligible |
| paediatric-cardiology | HeroSection | 1 | Department of Paediatric Cardiology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| paediatric-cardiology | ImageContent | 1 | Department Overview | cardiac-overview.png | 742x580 | 792x626 | eligible |
| paediatric-hpb-surgery-liver-transplantation | HeroSection | 1 | Department of Paediatric HPB Surgery & Liver Transplantation | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| paediatric-hpb-surgery-liver-transplantation | ImageContent | 1 | Department Overview | liver-transplant-overview.png | 742x580 | 742x580 | eligible |
| paediatric-hpb-surgery-liver-transplantation | ImageSpaceContent | 1 | The other service we offer are: | pu-sos.png | 750x574 | 750x574 | eligible |
| paediatric-infectious-disease | HeroSection | 1 | Department of Paediatric Infectious Disease | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| paediatric-infectious-disease | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| paediatric-liver-transplantation | HeroSection | 1 | Department of Paediatric Liver Transplantation | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| paediatric-liver-transplantation | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| paediatric-liver-transplantation | ImageSpaceContent | 1 | Why choose Rela Hospital For Paediatric liver transplantatio | pu-sos.png | 750x574 | 750x574 | eligible |
| paediatric-liver-transplantation | FullImageContent | 1 | Paediatric liver transplant programme @ Rela Hospital | rela-vision.png | 885x721 | 885x721 | eligible |
| paediatric-nephrology | HeroSection | 1 | Department of Paediatric Nephrology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| paediatric-nephrology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| paediatric-orthopaedics-2 | HeroSection | 1 | Department of Paediatric Orthopaedics | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| paediatric-orthopaedics-2 | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| paediatric-orthopaedics-2 | ImageSpaceContent | 1 | Paediatric Orthopaedics Services | pu-sos.png | 750x574 | 750x574 | eligible |
| paediatric-orthopaedics-2 | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| paediatric-surgery | HeroSection | 1 | Department of Paediatric Surgery | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| paediatric-surgery | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| paediatric-trauma | HeroSection | 1 | Department of Paediatric Trauma | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| paediatric-trauma | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| pancreatic-transplantation | HeroSection | 1 | Pancreatic Transplantation | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| pancreatic-transplantation | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| plastic-and-reconstructive-surgery | HeroSection | 1 | Plastic and Reconstructive Surgery | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| plastic-and-reconstructive-surgery | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| psychiatry-and-psychotherapy | HeroSection | 1 | Psychiatry and Psychotherapy | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| psychiatry-and-psychotherapy | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| psychiatry-and-psychotherapy | ImageSpaceContent | 1 | The brain is the hub that works to balance our functions, em | pu-sos.png | 750x574 | 750x574 | eligible |
| psychiatry-and-psychotherapy | ImageSpaceContent | 2 | Our mind is this complex. But do we give enough care to thes | pu-sos.png | 750x574 | 750x574 | eligible |
| psychiatry-and-psychotherapy | ImageSpaceContent | 3 | Mental health is a real deal | pu-sos.png | 750x574 | 750x574 | eligible |
| psychiatry-and-psychotherapy | FullImageContent | 1 | Diseases and Conditions | rela-vision.png | 885x721 | 885x721 | eligible |
| psychiatry-and-psychotherapy | ImageSpaceContent | 4 | Why Rela | pu-sos.png | 750x574 | 750x574 | eligible |
| pulmonary-medicine | HeroSection | 1 | Department of Pulmonary Medicine | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| pulmonary-medicine | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| radiation-oncology | HeroSection | 1 | Department of Radiation Oncology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| radiation-oncology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| radiation-oncology | ContentWithBg | 1 | Why Rela | cardiac_legacy.png | 1920x798 | 1920x798 | eligible |
| radiation-oncology | ImageSpaceContent | 1 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| rare-diseases | HeroSection | 1 | Where Rare Diseases Meet Rare Expertise | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| rare-diseases | ImageContent | 1 | Where Rare is Not Overlooked. It’s Understood. | pediatric-overview.png | 742x580 | 792x706 | eligible |
| rare-diseases | ImageSpaceContent | 1 | Why Choose Rela? | pu-sos.png | 750x574 | 750x574 | eligible |
| rela-centre-for-mobility-movement | HeroSection | 1 | Rela Centre For Mobility & Movement | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| rela-centre-for-mobility-movement | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| renal-transplantation | HeroSection | 1 | Department of Renal Transplantation | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| renal-transplantation | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| robotic-surgery | Image (raw, bespoke page) | 1 | (n/a) | robotic-overview.png | 826x703 | 735x682 | manual_review |
| robotic-surgery | Image (raw, bespoke page) | 1 | (n/a) | rela-surgery.png | 945x748 | 945x748 | manual_review |
| robotic-surgery | Image (raw, bespoke page) | 1 | (n/a) | robotic-rela.png | 620x726 | 620x727 | manual_review |
| robotic-surgery | Image (raw, bespoke page) | 1 | (n/a) | rela-with-robotic.png | 891x537 | 891x537 | manual_review |
| robotic-surgery | Image (raw, bespoke page) | 1 | (n/a) | donar.png | 678x695 | 678x695 | manual_review |
| surgical-gastroenterology-3 | HeroSection | 1 | Department Of Surgical Gastroenterology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| surgical-gastroenterology-3 | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| surgical-oncology | HeroSection | 1 | Department of Surgical Oncology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| surgical-oncology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| surgical-oncology | ImageSpaceContent | 1 | Multidisciplinary Cancer Care | pu-sos.png | 750x574 | 750x574 | eligible |
| surgical-oncology | ContentWithSubCards | 1 | Advanced Surgical Oncology Techniques | semi-img.png | 656x597 | 656x597 | eligible |
| surgical-oncology | ContentWithBg | 1 | Specialised Cancer Surgeries | cardiac_legacy.png | 1920x798 | 1920x798 | eligible |
| surgical-oncology | ImageSpaceContent | 2 | Beyond surgery | pu-sos.png | 750x574 | 750x574 | eligible |
| transfusion-medicine | HeroSection | 1 | Department of Transfusion Medicine | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| transfusion-medicine | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| transfusion-medicine | ImageSpaceContent | 1 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| urology | HeroSection | 1 | Department of Urology | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| urology | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| urology | ImageSpaceContent | 1 | How they are better than others | pu-sos.png | 750x574 | 750x574 | eligible |
| urology | ImageSpaceContent | 2 | Achievements | pu-sos.png | 750x574 | 750x574 | eligible |
| uterine-transplantation | HeroSection | 1 | Uterine Transplantation | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| uterine-transplantation | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| uterine-transplantation | ImageSpaceContent | 1 | Diseases and Conditions | pu-sos.png | 750x574 | 750x574 | eligible |
| vascular-surgery | HeroSection | 1 | Vascular Surgery | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| vascular-surgery | ImageContent | 1 | Department Overview | pediatric-overview.png | 742x580 | 792x706 | eligible |
| vascular-surgery | ImageSpaceContent | 1 | What is Vascular Surgery? | pu-sos.png | 750x574 | 750x574 | eligible |
| vascular-surgery | Accordion | 1 | (n/a) | pu-sos.png | 750x668 | 750x574 | eligible |
| vascular-surgery | ImageSpaceContent | 2 | Why Rela | pu-sos.png | 750x574 | 750x574 | eligible |
| women-childrens-hospital | HeroSection | 1 | Women Children Hospital | liver-transplant-hero.png | 830x500 | 830x500 | eligible |
| women-childrens-hospital | ImageContent | 1 | Department Overview | liver-transplant-overview.png | 742x580 | 742x580 | eligible |

---

## F. Responsive Image Requirements

Components that render a different raster asset (or a different rendering method entirely) at different viewport widths:

| Component | Desktop behavior | Mobile behavior | Breakpoint |
|---|---|---|---|
| HeroSection | next/image, 830x500 | same asset, same props (no separate mobile asset) | n/a — CSS-only reflow |
| ContentWithBg | CSS background-image, background-size:auto 100%, position top right, min-height 700px | next/image fallback, 1920x798, same filename | <1200px |
| ContentWithBgRight | CSS background via --bg-image, background-size:cover/center (>1400px) or 50% auto / right center (<=1400px) | separate `mobileImage` asset, next/image 945x721 | <1200px (mobileImage swap), 1400px (desktop background-size/position change) |
| Cta | desktopImage, next/image 700x679 | separate mobileImage, next/image 347x299 | 767px (both observed as SVG, excluded from raster scope) |
| Accordion (image_with_accordion) | hardcoded pu-sos.png, 750x668 | same asset (no responsive swap found) | n/a |
| FullImageContent | dynamic image (default rela-vision.png), 885x721, **rendered only BELOW 1500px** ("laptop" state — corrected in this refinement; the original audit had the direction backwards) | **no image at all at >=1500px** | 1500px |
| FullImageRightContent | **no image at all on desktop** | hardcoded fertility-mobile.png, 978x978 declared / 978x798 actual, mobile-only | <1200px |
| BgImageFixedSection | **no image at all on desktop** | hardcoded transfusion-mobile.png, 1114x800, mobile-only | <1200px |
| ContentListBg | next/image `image` prop, 719x423, rendered only at >=1400px ("not laptop") | `bgImage` CSS background always renders; `image` hidden below 1400px | 1400px |

No CSS `object-fit`/`object-position` overrides were found in any component's module CSS for these image elements — rendered aspect ratio follows each component's declared `<Image width/height>` props (or the CSS background-size rule for CSS-background cases), scaled by the container's percentage width. This was checked via source/CSS inspection only — no browser/viewport rendering was performed to confirm final on-screen pixel dimensions.

---

## G. Shared Placeholder Images

Images reused identically (same filename) across more than one department for the same component/slot. **Replacing any one of these affects every department listed — this is not a 1:1 department-to-image relationship.**

| Filename | Used by component(s) | Department count | Reference count | Declared dims | Actual dims | Dimension match? |
|---|---|---|---|---|---|---|
| liver-transplant-hero.png | HeroSection | 78 | 78 | 830x500 | 830x500 | Yes |
| pediatric-overview.png | ImageContent | 57 | 57 | 742x580 | 792x706 | NO — mismatch |
| pu-sos.png | Accordion, ImageSpaceContent | 43 | 67 | 750x668 (Accordion) / 750x574 (ImageSpaceContent) | 750x574 | NO — mismatch |
| liver-transplant-overview.png | ImageContent | 11 | 11 | 742x580 | 742x580 | Yes |
| cardiac-overview.png | ImageContent | 10 | 10 | 742x580 | 792x626 | NO — mismatch |
| lt-care.png | ContentWithBgRight | 9 | 9 | 945x721 | 945x721 | Yes |
| lt-care-m.png | ContentWithBgRight | 9 | 9 | 945x721 | 945x721 | Yes |
| cardiac_legacy.png | ContentWithBg | 8 | 8 | 1920x798 | 1920x798 | Yes |
| fertility-mobile.png | FullImageRightContent, ImageSpaceContent | 8 | 8 | 978x978 (FullImageRightContent) / 750x574 (ImageSpaceContent) | 978x798 | NO — mismatch |
| rela-vision.png | FullImageContent | 6 | 6 | 885x721 | 885x721 | Yes |
| so-about-img.png | ContentVectorImage | 5 | 5 | 697x689 | 697x689 | Yes |
| raising.png | ImageSpaceContent | 3 | 4 | 750x574 | 750x574 | Yes |
| semi-img.png | ContentWithSubCards | 3 | 3 | 656x597 | 656x597 | Yes |
| when_lt.png | ContentWithBg | 2 | 2 | 1920x798 | 1920x798 | Yes |

Three confirmed declared-vs-actual mismatches among the shared placeholders (will cause Next.js Image to stretch/crop if dimensions are not corrected alongside any replacement):
- `pediatric-overview.png`: declared 742x580 (ratio 1.28:1), actual 792x706 (ratio 1.12:1) — used by **57** departments via ImageContent.
- `pu-sos.png`: declared 750x668 (ratio 1.12:1) in Accordion, actual 750x574 (ratio 1.31:1) — used by **43** departments (67 total references across both components).
- `fertility-mobile.png`: declared 978x978 (ratio 1:1) in FullImageRightContent, actual 978x798 (ratio 1.23:1) — used by **8** departments via FullImageRightContent (a 9th usage, institute-of-womens-health via ImageSpaceContent, correctly declares 750x574 for a visually different crop and was treated as a separate single-use case, not part of this shared group).

---

## H. Protected Raster Images (never queued for generation)

Total: **59** instances.

| Category | Count | Basis |
|---|---|---|
| Doctor profile photographs (DoctorsSlider, DB-sourced via `doctorsData` prop at request time) | 58 | Authentic staff photographs — explicitly protected per task scope |
| Patient testimonial photographs (`internationalPatients[].image`, institute-of-liver-disease-transplantation, rendered in 2 duplicate marquee loops) | 1 (logical asset; appears twice) | Authentic patient photographs — explicitly protected per task scope |

58 of the 80 included departments have at least one doctor associated (and therefore render DoctorsSlider with real photos); the remaining 22 departments have 0 doctors in the current dataset and DoctorsSlider renders nothing for them — confirmed from source (`DoctorsSlider` returns `null` when `doctorsData` is empty), not treated as a missing/unresolved image.

---

## I. Manual Review Required

Total: **18** instances — all single-use images whose filenames already appear content-specific, so eligibility could not be auto-determined from source analysis alone:

| Department | Component | File | Reason |
|---|---|---|---|
| institute-of-liver-disease-transplantation | ContentListBg | return-bg.png | Single-use image for this exact component/section slot - may already be department-appropriate; requires manual content verification before deciding whether contextual regeneration is needed. |
| institute-of-liver-disease-transplantation | ContentListBg | family.png | Single-use image for this exact component/section slot - may already be department-appropriate; requires manual content verification before deciding whether contextual regeneration is needed. |
| institute-of-womens-health | ImageSpaceContent | fertility-mobile.png | Single-use image for this exact component/section slot - may already be department-appropriate; requires manual content verification before deciding whether contextual regeneration is needed. |
| department-of-clinical-nutrition | Image (raw, bespoke page) | keto-diet.jpg | Filename is already contextually specific to its section; visual verification needed to confirm the image content actually matches before deciding whether regeneration is warranted (not a clear generic-placeholder mismatch case). |
| department-of-clinical-nutrition | Image (raw, bespoke page) | low-carbohydrate-diet.jpg | Filename is already contextually specific to its section; visual verification needed to confirm the image content actually matches before deciding whether regeneration is warranted (not a clear generic-placeholder mismatch case). |
| department-of-clinical-nutrition | Image (raw, bespoke page) | parenteral-diet.jpg | Filename is already contextually specific to its section; visual verification needed to confirm the image content actually matches before deciding whether regeneration is warranted (not a clear generic-placeholder mismatch case). |
| department-of-clinical-nutrition | Image (raw, bespoke page) | pregnancy-diet.jpg | Filename is already contextually specific to its section; visual verification needed to confirm the image content actually matches before deciding whether regeneration is warranted (not a clear generic-placeholder mismatch case). |
| department-of-clinical-nutrition | Image (raw, bespoke page) | pcos-diet.jpg | Filename is already contextually specific to its section; visual verification needed to confirm the image content actually matches before deciding whether regeneration is warranted (not a clear generic-placeholder mismatch case). |
| department-of-clinical-nutrition | Image (raw, bespoke page) | bone-health-diet.jpg | Filename is already contextually specific to its section; visual verification needed to confirm the image content actually matches before deciding whether regeneration is warranted (not a clear generic-placeholder mismatch case). |
| institute-of-liver-disease-transplantation | Image (raw, bespoke page) | expert-diagram.png | Appears to be a diagram/illustration rather than a photograph - suitability for AI photo generation is uncertain; needs manual review of the actual asset. |
| institute-of-liver-disease-transplantation | Image (raw, bespoke page) | usr.png | Purpose unclear: could be generic decorative avatar icons (stock headshots) or could be treated as a protected authentic-photo category - authenticity cannot be determined from source alone. |
| institute-of-liver-disease-transplantation | Image (raw, bespoke page) | usr1.png | Purpose unclear: could be generic decorative avatar icons (stock headshots) or could be treated as a protected authentic-photo category - authenticity cannot be determined from source alone. |
| institute-of-liver-disease-transplantation | Image (raw, bespoke page) | usr2.png | Purpose unclear: could be generic decorative avatar icons (stock headshots) or could be treated as a protected authentic-photo category - authenticity cannot be determined from source alone. |
| robotic-surgery | Image (raw, bespoke page) | robotic-overview.png | Filenames already appear topic-specific to robotic surgery/donation (not an obviously-mismatched generic placeholder); visual verification of actual asset content is needed before deciding on regeneration. |
| robotic-surgery | Image (raw, bespoke page) | rela-surgery.png | Filenames already appear topic-specific to robotic surgery/donation (not an obviously-mismatched generic placeholder); visual verification of actual asset content is needed before deciding on regeneration. |
| robotic-surgery | Image (raw, bespoke page) | robotic-rela.png | Filenames already appear topic-specific to robotic surgery/donation (not an obviously-mismatched generic placeholder); visual verification of actual asset content is needed before deciding on regeneration. |
| robotic-surgery | Image (raw, bespoke page) | rela-with-robotic.png | Filenames already appear topic-specific to robotic surgery/donation (not an obviously-mismatched generic placeholder); visual verification of actual asset content is needed before deciding on regeneration. |
| robotic-surgery | Image (raw, bespoke page) | donar.png | Filenames already appear topic-specific to robotic surgery/donation (not an obviously-mismatched generic placeholder); visual verification of actual asset content is needed before deciding on regeneration. |

---

## J. Unresolved Image References

Total unresolved: **0**.

All image-bearing data was successfully resolved to a concrete filename via static AST analysis — 0 genuinely unresolved image references remain. During JSX traversal, the following non-image components were swept up by the generic "find every capitalized-tag component instance" pass and are noted here for completeness (not image issues):

| Component encountered | Why it is not an image reference |
|---|---|
| `TreatmentSidebar` | Navigation/layout wrapper for department-of-clinical-nutrition; renders no images itself |
| `Button` | Plain text/link button, no image prop |
| `Link` | next/link navigation element |
| `Card` (robotic-surgery local alias) | Wraps an already-counted SVG icon, not a separate raster reference |

---

## K. Image Generation Queue Summary (Phase 1 — informational only, `approvedForGeneration` is `false` for every entry)

| Status | Count |
|---|---|
| Eligible — queued for future consideration | 277 |
| Manual review — human decision required before any generation decision | 18 |
| Protected — permanently excluded from generation | 59 |
| SVG — excluded by format, out of raster scope entirely | 84 (tracked, not in image-manifest.json) |

Grouped by image type/role:
| Role | Eligible | Manual review |
|---|---|---|
| HeroSection | 78 | 0 |
| ImageContent | 78 | 0 |
| ImageSpaceContent | 58 | 1 |
| ContentWithBgRight | 18 | 0 |
| Image (raw, bespoke page) | 0 | 15 |
| Accordion | 13 | 0 |
| ContentWithBg | 10 | 0 |
| FullImageRightContent | 7 | 0 |
| FullImageContent | 6 | 0 |
| ContentVectorImage | 5 | 0 |
| ContentWithSubCards | 3 | 0 |
| ContentListBg | 0 | 2 |
| BgImageFixedSection | 1 | 0 |

---

## L. Future Implementation Considerations

1. **Shared-dependency risk**: 14 raster files are reused across multiple departments for the identical component slot (up to 78 departments for `liver-transplant-hero.png`). Any future Phase 2 generation/replacement step must NOT assume a 1:1 image-to-department relationship — regenerating a shared placeholder for one department's context will change it for every other department sharing that file unless the pipeline either (a) generates a department-specific replacement for every instance even when the source file is shared, or (b) explicitly batches shared-placeholder departments together with a deliberate shared-vs-unique decision per group. See Section G.
2. **Declared-vs-actual dimension mismatches**: 3 confirmed cases (`pediatric-overview.png`, `pu-sos.png`, `fertility-mobile.png` — Section G) where the `<Image width/height>` props passed in `client.js` do not match the real on-disk asset's pixel dimensions. Any generated replacement should target the *actual rendered* aspect ratio (verified via the component's CSS, not just the declared props) to avoid introducing new stretch/crop distortion — or the declared props should be corrected at the same time.
3. **Three fully bespoke pages** (`department-of-clinical-nutrition`, `robotic-surgery`, `institute-of-liver-disease-transplantation`) bypass the shared DepartmentComponents system entirely, using raw `<Image>` tags in custom JSX with their own CSS modules. A future automated replacement pipeline driven purely off the shared component registry would miss these entirely — they require their own hand-written matcher/replacement logic, not a generic component-prop rewrite.
4. **No browser/viewport rendering was performed in Phase 1.** All composition notes (background vs `<img>`, object-fit behavior, responsive breakpoints, text/image positioning) were derived from static source and CSS-module analysis only. Before any real image replacement, visually rendering each affected page at both desktop and mobile breakpoints is recommended to catch anything the static analysis could not (e.g. runtime conditional classes, parent-container overrides).
5. **Cta is raster-capable but 0 raster instances exist today** — every current usage supplies `your-care.svg`/`your-care-m.svg`. If a future department supplies a raster image to Cta instead, the component and registry entry would need to be revisited (the registry documents the prop contract regardless of current SVG-only usage).
6. **Single-use "manual_review" images may simply be correct as-is** — the 18 manual_review instances were flagged because their filenames are already department/topic-specific (not generic placeholders), not because they are known to be wrong. A human should visually confirm whether each genuinely needs regeneration before any Phase 2 work queues them.
7. **Protected-category boundaries are a judgment call in a few cases** — e.g. the `usr.png`/`usr1.png`/`usr2.png` small avatar icons on institute-of-liver-disease-transplantation (Section I) could not be confidently classified as either generic decorative icons or stand-ins for real people; they were left in manual_review rather than guessed into either eligible or protected.

---

## M. Phase 1 Refinement (2026-12-15): Dynamic Image Bindings, Dimension Updates & Context Extraction

This section documents a refinement pass completed after the initial Phase 1 audit above. It converted four previously hardcoded shared components into parent-driven, independently configurable images; corrected three component dimension specs to match the standard set out for the future automation; and added an `imageContext` field to every entry in `image-manifest.json` that distinguishes each image's as-displayed website content from the content judged usable for future image-generation context. **No images were generated, downloaded, or modified in this pass. No Magnific API calls were made.**

### M.1 Dynamic Image Conversion

| Component | Previously Hardcoded | Converted to Dynamic | Remaining Hardcoded |
|---|---:|---:|---:|
| Accordion | 13 | 13 | 0 |
| FullImageRightContent | 7 | 7 | 0 |
| FullImageContent | 6 | 6 | 0 |
| BgImageFixedSection | 1 | 1 | 0 |
| **Total** | **27** | **27** | **0** |

Every conversion kept the original shared asset as a backward-compatible default (`image || "original-filename.png"` for Accordion, `Data.image || "original-filename.png"` for the other three), so no visual change occurred for any of the 27 instances — confirmed by re-fetching all 20 affected department pages over HTTP (all returned 200; see M.4) and confirming `pu-sos.png` still resolves in the Accordion case, which is the only one of the four whose image renders in static SSR HTML (the other three are gated behind client-only `mobile`/`laptop` viewport state and do not appear in server-rendered HTML for any device size — this was true before the refinement as well, and is unchanged by it).

Modified shared components (all 5 authorised under the refinement's scope):
- `src/app/components/DepartmentComponents/Accordion/Accordion.js` — added optional `image` prop.
- `src/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent.js` — bound `FullImageRightContentData.image`.
- `src/app/components/DepartmentComponents/FullImageContent/FullImageContent.js` — bound `FullImageContentData.image`.
- `src/app/components/DepartmentComponents/BgImageFixedSection/BgImageFixedSection.js` — bound `BgImageFixedSectionData.image`.
- `src/app/components/DepartmentComponents/ImageContent/ImageContent.js` — dimension-only change (already prop-driven); see M.2.

Modified main department parent pages (21 files, 27 binding sites — some files contain more than one affected instance):

| Department page | Component(s) updated | New variable(s)/propert(ies) |
|---|---|---|
| `aasai/client.js` | Accordion, FullImageRightContent | `whyChooseImage`; `LeadConsultantData.image` |
| `department-of-geriatric-medicine/client.js` | Accordion | `geriatricFaqImage` |
| `dermatology/client.js` | Accordion | `appointmentImage` |
| `hepatology-medical-gastroenterology/client.js` | Accordion (×2), FullImageRightContent | `diagnosticProceduresImage`, `diseasesAndConditionsImage`; `CarePhilosophyData.image` |
| `hpb-surgery-liver-transplantation/client.js` | Accordion | `reasonsImage` |
| `infectious-disease/client.js` | Accordion | `transmissionImage` |
| `institute-of-orthopaedics/client.js` | Accordion | `diseasesAndConditionsImage` |
| `liver-anaesthesia-and-intensive-care/client.js` | Accordion, FullImageContent | `liverFunctionImage`; `DiagnosisData.image` |
| `medical-oncology/client.js` | Accordion | `cancerCareImage` |
| `neurosurgery/client.js` | Accordion | `achievementImage` |
| `paediatric-orthopaedics-2/client.js` | Accordion | `achievementImage` |
| `vascular-surgery/client.js` | Accordion | `diagnosisImage` |
| `clinical-laboratory/client.js` | FullImageRightContent | `AchievementsData.image` |
| `institute-of-anesthesia-and-critical-care/client.js` | FullImageRightContent | `TypesOfAnaesthesiaData.image` |
| `institute-of-cancer-centre/client.js` | FullImageRightContent | `ServicesData.image` |
| `neuroendocrine-tumour/client.js` | FullImageRightContent | `DiseasesData.image` |
| `nuclear-medicine/client.js` | FullImageRightContent, FullImageContent, BgImageFixedSection | `FullImageRightContentData.image`; `FullImageContentData.image`; `BgImageFixedSectionData.image` |
| `institute-of-renal-sciences/client.js` | FullImageContent | `DiseasesData.image` |
| `neurology/client.js` | FullImageContent | `FullImageContentData.image` |
| `paediatric-liver-transplantation/client.js` | FullImageContent | `ProgrammeData.image` |
| `psychiatry-and-psychotherapy/client.js` | FullImageContent | `FullImageContentData.image` |

Every one of the 27 introduced values is still the *original* shared filename (`pu-sos.png`, `fertility-mobile.png`, `rela-vision.png`, `transfusion-mobile.png`) — this refinement only makes each instance independently *editable* going forward; it does not change which asset currently displays anywhere.

### M.2 Image Dimension Updates

| Component | Previous Declared Dimensions | Updated Declared Dimensions | Status |
|---|---|---|---|
| ImageContent | 742 × 580 (one in-progress uncommitted edit on disk had it at 792 × 626) | **792 × 706** | Updated in this pass — now matches the shared pediatric-overview.png asset exactly |
| Accordion | 750 × 668 | **750 × 574** | Already corrected on disk before this pass began; confirmed matches the shared pu-sos.png asset exactly |
| FullImageRightContent | 978 × 978 | **978 × 798** | Already corrected on disk before this pass began; confirmed matches the shared fertility-mobile.png asset exactly |

**Discrepancy flagged:** at the time this refinement task was received, `ImageContent.js` had an uncommitted, in-progress edit on disk setting the height to `626` (neither the old `580` nor the task's requested `706`). This refinement applied the task's explicitly requested `792 × 706` rather than the in-progress `626` value, since the task document is the most recent explicit instruction and `706` is what matches the actual shared asset's real pixel height (confirmed via `sharp` in the original Phase 1 audit). If `626` was an intentional, different design decision, it was overwritten by this change — please flag if so.

FullImageContent and BgImageFixedSection dimensions were **not** changed (885×721 and 1114×800 respectively) per the task's explicit instruction to leave them as-is.

### M.3 Improved Image Context Extraction

A new `imageContext` field was added to every one of the 295 entries in `image-manifest.json`, built by a static-analysis pass that:
1. Takes the image's own associated section heading/content as Priority 1.
2. Detects Lorem Ipsum placeholder text and headings that are a near-exact, normalized match for a *different* real department's name (the two failure patterns the task specifically called out), rather than flagging every heading that merely lacks the current department's own slug keywords — an initial, stricter heuristic produced 63 false-positive "conflicts" on ordinary legitimate headings (e.g. "Common Skin Conditions", "Our Care Philosophy") and was tightened before being used.
3. Falls back to the department's own `ImageContentData` ("Department Overview") as Priority 2, then to the first other usable section on the same page as Priority 3, when Priority 1 content is invalid or too short (<40 characters).
4. Strips HTML markup and decodes HTML entities in all extracted text.
5. Never pulls content from a different department's page, and never fabricates clinical content — every `effectiveContent` value is a verbatim (whitespace-normalized) excerpt of real text that already exists elsewhere on that same department's own landing page.

**Context status breakdown (295 instances):**

| contextStatus | Count | Meaning |
|---|---:|---|
| `valid` | 257 | Original section heading and content were both usable as-is; no fallback needed |
| `resolved_with_fallback` | 27 | Original heading and/or content had an issue (Lorem Ipsum, a cross-department name leak, or insufficient length) and was supplemented/replaced using real content from elsewhere on the same page |
| `manual_review_required` | 11 | No usable content could be found anywhere on the page via static analysis (all 11 are raw, bespoke-page images on `department-of-clinical-nutrition` and `robotic-surgery`, whose custom JSX layout could not be walked by the same data-object resolution used for the shared-component pages) |

**Specific issues detected and resolved via same-page fallback (27 instances):**

| Issue type | Count | Example |
|---|---:|---|
| Original content too short/missing (Accordion `image_with_accordion` sections, whose own `AccordionData` items are short FAQ entries rather than descriptive prose) | 16 | `vascular-surgery` Accordion "Diagnosis" — fell back to that page's Department Overview |
| Lorem Ipsum placeholder heading and/or content | 7 | `evening-clinic` HeroSection — both heading and content were literally "Lorem ipsum dolor sit amet" |
| Heading is a verbatim leak from a different, specific department's name | 1 | `abdominal-trauma` HeroSection heading reads "Pediatric Surgery and Urology" (the actual name of a real, separate paediatric sub-department) — resolved using that same page's own Department Overview and "Types of Abdominal trauma" content instead |
| Generic Lorem Ipsum section title on a page also fed into image context search (`ContentWithBg`/`ContentWithBgRight` on abdominal-trauma; `ContentWithSubCards` on neurology) | 3 | `abdominal-trauma` ContentWithBg title "Lorem ipsum dolor sit amet consectetur." |

**Additional mismatch found during implementation, not auto-flagged by the heuristic:** `department-of-geriatric-medicine`'s Accordion section is titled "Common Gastro & Liver diseases in children" and its Treatment section text is literally "Lorem ipsum dolor sit amet, consectetur adipiscing elit...", on a page whose actual subject is adult/elderly geriatric care — a clear copy/paste leftover from a different, paediatric-themed page. The automated contextStatus still resolved to `resolved_with_fallback` for this instance (via the content-insufficiency path), correctly pulling in the page's real Department Overview content, but the specific cross-department leak in the Accordion's own title was identified by manual inspection while wiring the dynamic `image` prop, not by the heading-conflict heuristic (which only matches a near-exact full department name, not a thematically-mismatched phrase like this one). Recorded here for completeness since it is a genuine, real finding.

**Manual review required (11 instances — both bespoke pages, no fallback source could be mechanically located):**

| Department | File | Instances |
|---|---|---:|
| `department-of-clinical-nutrition` | `Client.js` | 6 |
| `robotic-surgery` | `RoboticSurgeryClient.js` | 5 |

These two pages were correctly excluded from automatic fallback resolution because their JSX uses `TreatmentSidebar`/raw `<Image>` markup rather than the named data-object pattern the extraction walks for every other page — consistent with Section D/J's existing finding that these two pages bypass the shared component system entirely.

### M.4 Validation Performed

| Check | Result |
|---|---|
| ESLint on all 5 modified shared components + 21 modified department pages | 0 errors, 0 warnings |
| HTTP 200 check on all 20 affected department routes (dev server) | 20/20 returned 200 |
| `pu-sos.png` (Accordion, dynamically bound) confirmed present in rendered SSR HTML | Confirmed on `vascular-surgery` |
| FullImageRightContent/FullImageContent/BgImageFixedSection dynamic images visible in static curl output | **Not observable this way** — all three are gated behind client-only `mobile`/`laptop` `useState` flags that default to `false` until hydration measures `window.innerWidth`, so their `<Image>` never appears in server-rendered HTML regardless of device; this is pre-existing behavior unrelated to this refinement. No browser/headless-rendering tool was available in this environment to verify the hydrated client-side output directly — this is a real limitation, not a claimed-but-unperformed check. |
| `image-manifest.json` JSON validity | Re-validated via `JSON.parse` after every edit — valid |
| `component-registry.json` JSON validity | Re-validated via `JSON.parse` after every edit — valid |
| Target filename / image ID uniqueness, `approvedForGeneration`/`status`/`prompt` invariants | Re-checked after the refinement — all still hold (0 collisions, all `false`/`not_started`/`null`) |
| No existing raster image file renamed, moved, or deleted | Confirmed — only `.js`/`.json`/`.md` files were touched; verified via the git diff summary below |

### M.5 Git Diff Summary (this refinement pass only)

```
 M src/app/components/DepartmentComponents/Accordion/Accordion.js
 M src/app/components/DepartmentComponents/BgImageFixedSection/BgImageFixedSection.js
 M src/app/components/DepartmentComponents/FullImageContent/FullImageContent.js
 M src/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent.js
 M src/app/components/DepartmentComponents/ImageContent/ImageContent.js
 M src/app/department/aasai/client.js
 M src/app/department/clinical-laboratory/client.js
 M src/app/department/department-of-geriatric-medicine/client.js
 M src/app/department/dermatology/client.js
 M src/app/department/hepatology-medical-gastroenterology/client.js
 M src/app/department/hpb-surgery-liver-transplantation/client.js
 M src/app/department/infectious-disease/client.js
 M src/app/department/institute-of-anesthesia-and-critical-care/client.js
 M src/app/department/institute-of-cancer-centre/client.js
 M src/app/department/institute-of-orthopaedics/client.js
 M src/app/department/institute-of-renal-sciences/client.js
 M src/app/department/liver-anaesthesia-and-intensive-care/client.js
 M src/app/department/medical-oncology/client.js
 M src/app/department/neuroendocrine-tumour/client.js
 M src/app/department/neurology/client.js
 M src/app/department/neurosurgery/client.js
 M src/app/department/nuclear-medicine/client.js
 M src/app/department/paediatric-liver-transplantation/client.js
 M src/app/department/paediatric-orthopaedics-2/client.js
 M src/app/department/psychiatry-and-psychotherapy/client.js
 M src/app/department/vascular-surgery/client.js
 M automation/department-images/image-manifest.json
 M automation/department-images/component-registry.json
 M automation/department-images/image-audit.md
```

No file outside this list, and outside the pre-existing unrelated changes noted in Section A of the original Phase 1 audit (`AllLocationsSlider.js`, `ContactUsClient.js`, `locations/page.js`, `rela-clinics/page.js`, the CSV, and `rela-hospital-mirayee/`), was touched.

### M.6 Assumptions and Limitations

1. `ImageContent.js`'s height was set to the task-specified `706` even though an in-progress, uncommitted edit on disk had it at `626` immediately before this task began — see the discrepancy note in M.2.
2. The heading-conflict detector only catches a near-exact match against another specific, named department's full identity (or paediatric terminology appearing on a non-paediatric page) — it will not catch every possible thematic mismatch (see the `department-of-geriatric-medicine` example in M.3, found manually instead).
3. No browser/headless rendering was performed to visually confirm the mobile/laptop-only image variants after conversion — only static source review, ESLint, and HTTP 200 checks were performed (see M.4).
4. `effectiveContent` values are verbatim excerpts of real page text selected by the fallback priority order, not newly written or paraphrased descriptions — they may read awkwardly out of context (e.g. list items concatenated with spaces) since no language generation was used to smooth them, by design (to avoid fabricating content).
