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
    <h2 className={style.subHeading}>Exclusive Facility At RIMC</h2>
    <ul className="common_list">
      <li>Family Centered Care</li>
      <li>Neonatal Liver Transplant</li>
      <li>Transportation of Sick Babies &ndash; 24 x 7</li>
    </ul>
  </div>
</div>


      </div>
    </section>
  );
}
