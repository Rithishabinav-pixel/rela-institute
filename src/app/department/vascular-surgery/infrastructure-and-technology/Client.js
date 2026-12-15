import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Vascular Surgery';
const DEPT_URL = "department/vascular-surgery"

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/vascular-surgery" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Infrastructure and Technology
            </h1>
            <p>
              Rela Hospital&rsquo;s vascular surgical department houses the
              very best in medical equipment. From High-Tech labs that
              diagnose conditions accurately and effectively to the latest
              surgical equipment, Rela Hospital&rsquo;s Department of
              Vascular Surgery is equipped to treat any condition you might
              have.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
