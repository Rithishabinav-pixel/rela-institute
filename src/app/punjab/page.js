import DepartmentReleaseSections from '../components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import PunjabClient from './PunjabClient';
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials';
import { canonicalUrl } from '@/lib/seo';

export const revalidate = 3600;

export const metadata = {
  title: "Expert Healthcare for Patients from Punjab - Rela Hospital",
  description: "Access advanced medical expertise at Rela Hospital, Chennai. From specialist consultations to complex treatments, we support patients from Punjab throughout their healthcare journey.",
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
