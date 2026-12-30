import { canonicalUrl } from '@/lib/seo'
import Client from './client'
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials'

export const metadata = {
  title: "Clinic in Adyar | Rela Clinic Consultations",
  description: "Visit Rela Clinic, a clinic in Adyar for outpatient consultations across key specialties, with diagnostic support and Rela Hospital referrals.",
  alternates: { canonical: canonicalUrl('/locations/rela-clinic-adyar') },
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
