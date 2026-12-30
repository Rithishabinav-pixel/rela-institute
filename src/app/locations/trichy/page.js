import { canonicalUrl } from '@/lib/seo'
import Client from './client'
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials'

export const metadata = {
  title: "Rela Clinic – Pallikaranai",
  description: "Located in the heart of Pallikaranai, Rela Clinic brings world-class healthcare closer to everyday life. Designed for convenience and continuity, the clinic offers access to experienced doctors, essential diagnostics, and smooth referral pathways to advanced care—without the need to travel long distances.",
  alternates: { canonical: canonicalUrl('/locations/trichy') },
  robots: { index: false, follow: false },
}

export default async function page() {
  const [allTestimonialsResult, featuredTestimonialsResult] = await Promise.all([
    listAllTestimonialsPublic({ cursor: 0, limit: 20 }).catch(() => ({ items: [] })),
    listFeaturedTestimonialsPublic({ cursor: 0, limit: 5 }).catch(() => ({ items: [] })),
  ])
  const allTestimonials = allTestimonialsResult.items
  const featuredTestimonials = featuredTestimonialsResult.items
  return <Client allTestimonials={allTestimonials} featuredTestimonials={featuredTestimonials} />
}
