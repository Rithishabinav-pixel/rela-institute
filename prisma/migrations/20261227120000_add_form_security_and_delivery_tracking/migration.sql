ALTER TABLE "appointment_enquiries" ADD COLUMN     "adminEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "emailAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "emailError" TEXT,
ADD COLUMN     "emailLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "emailSentAt" TIMESTAMP(3),
ADD COLUMN     "submissionKey" TEXT,
ADD COLUMN     "userEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "zohoLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "zohoRecordId" TEXT;

ALTER TABLE "career_enquiries" ADD COLUMN     "adminEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "emailAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "emailError" TEXT,
ADD COLUMN     "emailLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "emailSentAt" TIMESTAMP(3),
ADD COLUMN     "submissionKey" TEXT,
ADD COLUMN     "userEmailSentAt" TIMESTAMP(3);

ALTER TABLE "contact_enquiries" ADD COLUMN     "adminEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "emailAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "emailError" TEXT,
ADD COLUMN     "emailLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "emailSentAt" TIMESTAMP(3),
ADD COLUMN     "submissionKey" TEXT,
ADD COLUMN     "userEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "zohoLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "zohoRecordId" TEXT;

ALTER TABLE "content_enquiries" ADD COLUMN     "adminEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "emailAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "emailError" TEXT,
ADD COLUMN     "emailLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "emailSentAt" TIMESTAMP(3),
ADD COLUMN     "submissionKey" TEXT,
ADD COLUMN     "userEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "zohoLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "zohoRecordId" TEXT;

ALTER TABLE "doctor_enquiries" ADD COLUMN     "adminEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "emailAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "emailError" TEXT,
ADD COLUMN     "emailLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "emailSentAt" TIMESTAMP(3),
ADD COLUMN     "submissionKey" TEXT,
ADD COLUMN     "userEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "zohoLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "zohoRecordId" TEXT;

ALTER TABLE "package_enquiries" ADD COLUMN     "adminEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "emailAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "emailError" TEXT,
ADD COLUMN     "emailLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "emailSentAt" TIMESTAMP(3),
ADD COLUMN     "submissionKey" TEXT,
ADD COLUMN     "userEmailSentAt" TIMESTAMP(3),
ADD COLUMN     "zohoLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "zohoRecordId" TEXT;

ALTER TABLE "website_enquiries" ADD COLUMN     "submissionKey" TEXT,
ADD COLUMN     "zohoLastAttemptAt" TIMESTAMP(3),
ADD COLUMN     "zohoRecordId" TEXT;

CREATE TABLE "form_rate_limits" (
    "key" TEXT NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "windowStart" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "form_rate_limits_pkey" PRIMARY KEY ("key")
);

CREATE UNIQUE INDEX "appointment_enquiries_submissionKey_key" ON "appointment_enquiries"("submissionKey");

CREATE UNIQUE INDEX "career_enquiries_submissionKey_key" ON "career_enquiries"("submissionKey");

CREATE UNIQUE INDEX "contact_enquiries_submissionKey_key" ON "contact_enquiries"("submissionKey");

CREATE UNIQUE INDEX "content_enquiries_submissionKey_key" ON "content_enquiries"("submissionKey");

CREATE UNIQUE INDEX "doctor_enquiries_submissionKey_key" ON "doctor_enquiries"("submissionKey");

CREATE UNIQUE INDEX "package_enquiries_submissionKey_key" ON "package_enquiries"("submissionKey");

CREATE UNIQUE INDEX "website_enquiries_submissionKey_key" ON "website_enquiries"("submissionKey");
