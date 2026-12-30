import DepartmentReleaseSections from '../components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import PunjabClient from './PunjabClient';
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials';
import { canonicalUrl } from '@/lib/seo';

export const revalidate = 3600;

export const metadata = {
  title: "Rela Hospital in Punjab | Specialist and Transplant Care",
  description: "Rela Hospital in Punjab: explore cardiac, liver, cancer, orthopaedic, lung and transplant care, and contact our team for an appointment.",
  alternates: { canonical: canonicalUrl('/punjab') },
};


export default async function page() {

   const [allTestimonialsResult, featuredTestimonialsResult] = await Promise.all([

      listAllTestimonialsPublic({ cursor: 0, limit: 20 }).catch(() => ({ items: [] })),
      listFeaturedTestimonialsPublic({ cursor: 0, limit: 5 }).catch(() => ({ items: [] })),
    ]);
  
    const allTestimonials = allTestimonialsResult.items;
    const featuredTestimonials = featuredTestimonialsResult.items;

  return (
    <>
    
   <PunjabClient allTestimonials={allTestimonials} featuredTestimonials={featuredTestimonials}/>
   <DepartmentReleaseSections bg="reverse" departmentSlug="institute-of-liver-disease-transplantation" />

    </>
  )
}
