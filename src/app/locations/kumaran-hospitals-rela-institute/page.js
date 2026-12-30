import { canonicalUrl } from '@/lib/seo'
import Client from './client'
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials'

export const metadata = {
  title: "Kumaran Hospitals & Rela Institute - Rela Hospital",
  description: "Kumaran Hospitals is a 125 bedded super speciality and multi-speciality healthcare center established in the year 1989 by Dr. S. Palaniswamy and Dr. P. Manimekalai to provide a wide spectrum of high quality medical services at affordable costs.",
  alternates: { canonical: canonicalUrl('/locations/kumaran-hospitals-rela-institute') },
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
