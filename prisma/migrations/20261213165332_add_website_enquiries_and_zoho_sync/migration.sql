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

-- CreateTable
CREATE TABLE "website_enquiries" (
    "id" SERIAL NOT NULL,
    "formName" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "message" TEXT,
    "details" JSONB,
    "attachmentPath" TEXT,
    "attachmentOriginalName" TEXT,
    "pageUrl" TEXT,
    "zohoStatus" TEXT,
    "zohoAttempts" INTEGER NOT NULL DEFAULT 0,
    "zohoError" TEXT,
    "zohoSyncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "website_enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "website_enquiries_phone_formName_createdAt_idx" ON "website_enquiries"("phone", "formName", "createdAt");
