-- AlterTable
ALTER TABLE "appointment_enquiries" ADD COLUMN     "deviceType" TEXT,
ADD COLUMN     "referrerUrl" TEXT;

-- AlterTable
ALTER TABLE "contact_enquiries" ADD COLUMN     "deviceType" TEXT,
ADD COLUMN     "referrerUrl" TEXT,
ADD COLUMN     "source" TEXT;

-- AlterTable
ALTER TABLE "content_enquiries" ADD COLUMN     "articleSlug" TEXT,
ADD COLUMN     "articleTitle" TEXT,
ADD COLUMN     "deviceType" TEXT,
ADD COLUMN     "referrerUrl" TEXT,
ADD COLUMN     "source" TEXT;

-- AlterTable
ALTER TABLE "doctor_enquiries" ADD COLUMN     "deviceType" TEXT,
ADD COLUMN     "referrerUrl" TEXT,
ADD COLUMN     "source" TEXT;

-- AlterTable
ALTER TABLE "package_enquiries" ADD COLUMN     "deviceType" TEXT,
ADD COLUMN     "referrerUrl" TEXT,
ADD COLUMN     "source" TEXT;

-- AlterTable
ALTER TABLE "website_enquiries" ADD COLUMN     "deviceType" TEXT,
ADD COLUMN     "referrerUrl" TEXT,
ADD COLUMN     "source" TEXT;
