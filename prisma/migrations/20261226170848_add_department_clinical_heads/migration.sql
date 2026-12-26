CREATE TABLE "department_clinical_heads" (
    "id" SERIAL NOT NULL,
    "departmentId" INTEGER NOT NULL,
    "doctorId" INTEGER NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "department_clinical_heads_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "department_clinical_heads_departmentId_sortOrder_idx" ON "department_clinical_heads"("departmentId", "sortOrder");

CREATE INDEX "department_clinical_heads_doctorId_idx" ON "department_clinical_heads"("doctorId");

CREATE UNIQUE INDEX "department_clinical_heads_departmentId_doctorId_key" ON "department_clinical_heads"("departmentId", "doctorId");

ALTER TABLE "department_clinical_heads" ADD CONSTRAINT "department_clinical_heads_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "departments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "department_clinical_heads" ADD CONSTRAINT "department_clinical_heads_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "doctors"("id") ON DELETE CASCADE ON UPDATE CASCADE;
