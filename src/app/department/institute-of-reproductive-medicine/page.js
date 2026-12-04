import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export default function Page() {
  return(
<>
<Client />
  <DepartmentReleaseSections departmentSlug="institute-of-reproductive-medicine" />
</>

  )
  
  ;
}
