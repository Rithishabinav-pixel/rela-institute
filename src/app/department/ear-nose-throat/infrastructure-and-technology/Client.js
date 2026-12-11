import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Ear, Nose & Throat';
const DEPT_URL = "department/ear-nose-throat"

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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/ear-nose-throat" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <h3>Theatre Equipment&rsquo;s:</h3>
    <ul className="common_list">
      <li>Endoscopy (0&rsquo;, 30&rsquo;, 45&rsquo;) &ndash; adult rigid</li>
      <li>Camera, monitor, light source etc</li>
      <li>Microdebrider, disposable blades</li>
    </ul>
  </div>
</div>


      </div>
    </section>
  );
}
