import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../../infraSidebar';
import style from '../../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

const PAGE_NAME = 'Paediatric Haematology, Oncology & Bone Marrow Transplantation';
const DEPT_URL = "department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation"


export default function Client() {


  return (
    <>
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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Achievements
    </h1>
  </div>

  <ul className="common_list">
    <li>As a team, we have performed more than 700 BMT over the last 10 years</li>
    <li>First team in the state of Tamil Nadu to perform haploidentical BMT for Thalassaemia</li>
    <li>Our area of expertise is haploidentical BMT (both T-cell deplete and T-cell replete) for both malignant and non-malignant disorders in children</li>
  </ul>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" />

    </>
  );
}
