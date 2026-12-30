import { canonicalUrl } from '@/lib/seo'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';
import Client from './client';

export const metadata = {
  title: "Abdominal Trauma Treatment Near Me | Rela Hospital, Chennai",
  description: "Abdominal trauma can be caused by Injury confined to the abdominal area or may be accompanied by multi-system trauma | Abdominal Trauma Treatment Near Me",
  alternates: { canonical: canonicalUrl('/department/abdominal-trauma') },
}

export default function Page() {
  return (
<>
<Client />
  <DepartmentReleaseSections bg="reverse" departmentSlug="abdominal-trauma" />
</>
  )
  
}
