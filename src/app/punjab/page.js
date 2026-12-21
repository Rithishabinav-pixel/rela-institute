import DepartmentReleaseSections from '../components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import PunjabClient from './PunjabClient';
import { listAllTestimonialsPublic, listFeaturedTestimonialsPublic } from '@/lib/testimonials';

export const revalidate = 3600;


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
