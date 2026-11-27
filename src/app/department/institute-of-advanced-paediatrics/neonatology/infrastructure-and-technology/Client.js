import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../../infraSidebar';
import style from '../../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Neonatology';
const DEPT_URL = "department/institute-of-advanced-paediatrics/neonatology"


export default function Client() {


  return (
    <section className={`common_section ${style.treatmentPage}`}>
      <div className={`container section_container ${style.container}`}>
        <TreatmentSidebar
          mode="links"
          items={infraSidebar}
          type="infra"
          title="Quick Links"
          deptSlug={DEPT_URL}
        />

       <div className={style.content}>
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-advanced-paediatrics/neonatology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure &amp; Technology
    </h1>
    <p>
      Rela&rsquo;s advanced infrastructure and technology allows our neonatologists to be as efficient as
      possible in treating our patients. Computers in the NICU are linked to computers in the
      laboratories and radiology. This system enables the results: blood tests, x-rays, ultrasounds, and
      other imagery to be available to NICU doctors and staff quickly. We are on par with global
      standards for infrastructure and technology, creating a niche for ourselves in the neonatology
      field, especially in Chennai.
    </p>
  </div>
</div>


      </div>
    </section>
  );
}
