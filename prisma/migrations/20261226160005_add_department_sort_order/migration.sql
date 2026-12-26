ALTER TABLE "departments" ADD COLUMN "sortOrder" INTEGER NOT NULL DEFAULT 0;

WITH "requested" ("slug", "position") AS (
  VALUES
    ('institute-of-liver-disease-transplantation', 1),
    ('hepatology-medical-gastroenterology', 2),
    ('institute-of-cardiac-sciences', 3),
    ('institute-of-cancer-centre', 4),
    ('institute-of-renal-sciences', 5),
    ('institute-of-reproductive-medicine', 6),
    ('intensive-care-unit', 7),
    ('institute-of-advanced-paediatrics', 8),
    ('institute-of-anesthesia-and-critical-care', 9),
    ('institute-of-neuro-sciences', 10),
    ('institute-of-orthopaedics', 11),
    ('institute-of-trauma-centre-and-care', 12),
    ('institute-of-womens-health', 13),
    ('intestine-rehabilitation-unit', 14),
    ('institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation', 15),
    ('dermatology', 16),
    ('internal-medicine', 17),
    ('plastic-and-reconstructive-surgery', 18),
    ('nuclear-medicine', 19),
    ('department-of-physical-medicine-rehabilitation', 20),
    ('urology', 21),
    ('clinical-laboratory', 22),
    ('centre-for-hearing-communication-swallow-sciences', 23),
    ('psychiatry-and-psychotherapy', 24),
    ('bariatric-metabolic-surgery', 25),
    ('endocrinology-and-diabetology', 26),
    ('infectious-disease', 27),
    ('pulmonary-medicine', 28),
    ('interventional-radiology-and-imaging-services', 29),
    ('vascular-surgery', 30),
    ('department-of-geriatric-medicine', 31),
    ('transfusion-medicine', 32),
    ('ear-nose-throat', 33),
    ('department-of-clinical-nutrition', 34),
    ('ophthalmology', 35)
),
"ranked" AS (
  SELECT
    "d"."id",
    ROW_NUMBER() OVER (
      ORDER BY ("r"."position" IS NULL), "r"."position", "d"."name", "d"."id"
    ) - 1 AS "position"
  FROM "departments" "d"
  LEFT JOIN "requested" "r" ON "r"."slug" = "d"."slug"
)
UPDATE "departments"
SET "sortOrder" = "ranked"."position"
FROM "ranked"
WHERE "departments"."id" = "ranked"."id";
