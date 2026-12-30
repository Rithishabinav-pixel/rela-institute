import { listHealthPackagesPublic } from '@/lib/health-packages'
import HealthPackagesClient from './HealthPackagesClient'
import { canonicalUrl } from '@/lib/seo'

export const revalidate = 3600

export const metadata = {
  title: "Health Packages - Rela Hospital",
  description: "Explore comprehensive health check packages at Rela Hospital, designed to help you monitor and manage your health proactively.",
  alternates: { canonical: canonicalUrl('/health-packages') },
}

export default async function HealthPackagesPage() {
  const packages = await listHealthPackagesPublic()
  const packagesWithLink = packages.map((pkg) => ({ ...pkg, link: `/health-packages/${pkg.slug}` }))

  return <HealthPackagesClient packages={packagesWithLink} />
}
