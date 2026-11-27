import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Dental Surgery';
const DEPT_URL = "department/dental-surgery"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/dental-surgery" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Achievements
    </h1>
  </div>

  <ul className="common_list">
    <li>Specialized team to manage patients with different medical conditions like Organ failure, Blood dyscrasias, Malignancy.</li>
    <li>Comprehensive and Holistic approach towards the dental management of patients.</li>
    <li>Intensive care for dental emergencies.</li>
  </ul>
</div>


      </div>
    </section>
  );
}
