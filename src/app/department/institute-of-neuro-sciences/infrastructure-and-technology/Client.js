import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Institute of Neuro Sciences';
const DEPT_URL = "department/institute-of-neuro-sciences"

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-neuro-sciences" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Infrastructure and Technology
            </h1>
            <h2 className={style.subHeading}>Advanced Monitoring &amp; Technology</h2>
            <ul className="common_list">
              <li>Multimodal neuromonitoring</li>
              <li>Continuous EEG</li>
              <li>Point-of-care ultrasound</li>
              <li>Transcranial Doppler</li>
              <li>High-end neuroimaging</li>
              <li>24/7 endovascular &amp; neurosurgical support</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
