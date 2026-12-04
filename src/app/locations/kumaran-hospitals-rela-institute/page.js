import Client from './client'
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials'

export default async function page() {
  const [allTestimonialsResult, featuredTestimonialsResult] = await Promise.all([
    listAllTestimonialsPublic({ cursor: 0, limit: 20 }).catch(() => ({ items: [] })),
    listFeaturedTestimonialsPublic({ cursor: 0, limit: 5 }).catch(() => ({ items: [] })),
  ])
  const allTestimonials = allTestimonialsResult.items
  const featuredTestimonials = featuredTestimonialsResult.items
  return <Client allTestimonials={allTestimonials} featuredTestimonials={featuredTestimonials} />
}
