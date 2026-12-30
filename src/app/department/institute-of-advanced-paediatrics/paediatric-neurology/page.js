import { canonicalUrl } from '@/lib/seo'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export const metadata = {
  title: "Paediatric Neurology - Rela Hospital",
  description: "Paediatric neurology refers to a specialized branch of medicine that deals with the diagnosis and management of neurological conditions in neonates, infants, children and adolescents.",
  alternates: { canonical: canonicalUrl('/department/institute-of-advanced-paediatrics/paediatric-neurology') },
}

export default  function Page() {
   return (
     <>
     <Client />
     <DepartmentReleaseSections bg="" departmentSlug="institute-of-advanced-paediatrics" />
     </>
   )
  
  
}
