import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export default  function Page() {
   return (
     <>
     <Client />
     <DepartmentReleaseSections bg="" departmentSlug="institute-of-advanced-paediatrics/paediatric-neurology" />
     </>
   )
  
  
}
