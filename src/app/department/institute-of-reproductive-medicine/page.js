import { canonicalUrl } from '@/lib/seo'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export const metadata = {
  title: "Reproductive Medicine - Rela Hospital",
  description: "Infertility or inability to procreate, is unfortunately a major issue that is being confronted by millions of couples across the globe. Reproductive system is quite a complex structure in the human body, where physical, mental, hormonal, emotional factors should align for the reproductive health to be fully functional.",
  alternates: { canonical: canonicalUrl('/department/institute-of-reproductive-medicine') },
}

export default function Page() {
  return(
<>
<Client />
  <DepartmentReleaseSections departmentSlug="institute-of-reproductive-medicine" />
</>

  )
  
  ;
}
