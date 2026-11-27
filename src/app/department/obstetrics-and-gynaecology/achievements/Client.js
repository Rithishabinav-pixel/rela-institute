import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Obstetrics and Gynaecology';
const DEPT_URL = "department/obstetrics-and-gynaecology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/obstetrics-and-gynaecology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Achievements
    </h1>

    <ul className="common_list">
      <li>First Geriatric Emergency unit in India</li>
      <li>As a team we have saved more than 2000 lives in the past two years</li>
    </ul>
  </div>
</div>


      </div>
    </section>
  );
}
