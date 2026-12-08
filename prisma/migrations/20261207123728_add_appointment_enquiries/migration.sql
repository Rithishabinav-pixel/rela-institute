-- CreateTable
CREATE TABLE "appointment_enquiries" (
    "id" SERIAL NOT NULL,
    "source" TEXT NOT NULL DEFAULT 'prof-mohamed-rela',
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "medicalIssue" TEXT NOT NULL,
    "reportMethod" TEXT NOT NULL,
    "reportUrl" TEXT,
    "preferredWeek" TIMESTAMP(3) NOT NULL,
    "pageUrl" TEXT,
    "emailStatus" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "appointment_enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "appointment_report_files" (
    "id" SERIAL NOT NULL,
    "appointmentEnquiryId" INTEGER NOT NULL,
    "storedPath" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "appointment_report_files_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "appointment_report_files" ADD CONSTRAINT "appointment_report_files_appointmentEnquiryId_fkey" FOREIGN KEY ("appointmentEnquiryId") REFERENCES "appointment_enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;
