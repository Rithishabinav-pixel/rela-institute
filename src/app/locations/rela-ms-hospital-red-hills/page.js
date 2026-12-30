import { canonicalUrl } from '@/lib/seo'
import Client from './client'
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials'

export const metadata = {
  title: "Rela MS Hospital - Red Hills - Rela Hospital",
  description: "Welcome to Rela MS Hospital Red Hills. Experience expert medical care, advanced facilities, and compassionate treatment for your health needs. Visit us now!",
  alternates: { canonical: canonicalUrl('/locations/rela-ms-hospital-red-hills') },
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
