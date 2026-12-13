import Client from './client';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

export const metadata = {
  title: "Neuroendocrine Tumour - Rela Hospital",
  description: "Neuroendocrine Tumours are cancers that begin in specialised cells called Neuroendocrine cells. Neuroendocrine cells have traits similar to those of nerve cells and hormone-producing cells.",
}

const departmentName = "neuroendocrine-tumour"

export default function Page() {
  return (
    <>
      <Client />
      <DepartmentReleaseSections bg="reverse" departmentSlug={departmentName} />
    </>
  );
}
