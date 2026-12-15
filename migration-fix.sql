-- AlterTable
ALTER TABLE "appointment_enquiries" ADD COLUMN     "zohoAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "zohoError" TEXT,
ADD COLUMN     "zohoStatus" TEXT,
ADD COLUMN     "zohoSyncedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "contact_enquiries" ADD COLUMN     "zohoAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "zohoError" TEXT,
ADD COLUMN     "zohoStatus" TEXT,
ADD COLUMN     "zohoSyncedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "content_enquiries" ADD COLUMN     "zohoAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "zohoError" TEXT,
ADD COLUMN     "zohoStatus" TEXT,
ADD COLUMN     "zohoSyncedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "doctor_enquiries" ADD COLUMN     "zohoAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "zohoError" TEXT,
ADD COLUMN     "zohoStatus" TEXT,
ADD COLUMN     "zohoSyncedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "package_enquiries" ADD COLUMN     "zohoAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "zohoError" TEXT,
ADD COLUMN     "zohoStatus" TEXT,
ADD COLUMN     "zohoSyncedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "website_enquiries" ADD CONSTRAINT "website_enquiries_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE INDEX "website_enquiries_phone_formName_createdAt_idx" ON "website_enquiries"("phone", "formName", "createdAt");

