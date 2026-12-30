import { canonicalUrl } from '@/lib/seo'
import Client from './client'
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials'

export const metadata = {
  title: "Rela Clinic in Nanganallur | Doctor Consultation",
  description: "Visit Rela Clinic, your clinic in Nanganallur, for doctor consultations and follow-up care, with referral to Rela Hospital when needed.",
  alternates: { canonical: canonicalUrl('/locations/rela-clinic-nanganallur') },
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
