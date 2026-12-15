import DepartmentReleaseSections from "@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections";
import Client from "./client";

export const metadata = {
  title: "Neonatology - Rela Hospital",
};

export default function Page() {
  return (
    <>
      <Client />
      <DepartmentReleaseSections bg="" departmentSlug="institute-of-advanced-paediatrics/neonatology" />
    </>
  );
}
