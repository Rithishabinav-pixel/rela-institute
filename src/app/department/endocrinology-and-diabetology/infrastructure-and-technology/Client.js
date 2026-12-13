import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Endocrinology & Diabetology';
const DEPT_URL = "department/endocrinology-and-diabetology"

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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/endocrinology-and-diabetology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <ul className="common_list">
      <li>Direct outpatient consultation</li>
      <li>Inpatient diabetes care and management</li>
      <li>Diabetes discharge plan</li>
      <li>Discussion with your Physician/Endocrinology/diabetes consultant upon discharge so that the follow up can be easy with your physician after discharge.</li>
      <li>Video conference and tele consultation</li>
      <li>Diabetes education</li>
      <li>Dietician consultation for the management of metabolic disorders</li>
    </ul>
  </div>
</div>


      </div>
    </section>
  );
}
