import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Liver Anaesthesia and Intensive Care';
const DEPT_URL = "department/liver-anaesthesia-and-intensive-care"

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/liver-anaesthesia-and-intensive-care" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Infrastructure and Technology
            </h1>
            <p>
              We possess a 36-bed strong liver ICU and a 24-bed liver
              transplant ICU specially designed to provide 24/7 adult and
              pediatric liver care. Our intensive care units are backed by
              skilled medical professionals with extensive experience and a
              commitment to provide patients with the care that will ensure
              a high quality of life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
