import { listHealthPackagesPublic } from '@/lib/health-packages'
import HealthPackagesClient from './HealthPackagesClient'
import { canonicalUrl } from '@/lib/seo'

export const revalidate = 3600

export const metadata = {
  title: "Health Check Up Packages in Chennai | Rela Hospital",
  description: "Compare health check up packages at Rela Hospital, Chromepet. View tests and consultations included, check prices and book your health check.",
  alternates: { canonical: canonicalUrl('/health-packages') },
}

export default async function HealthPackagesPage() {
  const packages = await listHealthPackagesPublic()
  const packagesWithLink = packages.map((pkg) => ({ ...pkg, link: `/health-packages/${pkg.slug}` }))

  return <HealthPackagesClient packages={packagesWithLink} />
}
