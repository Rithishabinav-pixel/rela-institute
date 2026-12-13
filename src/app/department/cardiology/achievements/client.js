import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Cardiology';
const DEPT_URL = "department/cardiology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Achievements
    </h1>
  </div>

  <ul className="common_list">
    <li>Successfully completed over 800 Cath procedures since inception of the hospital, that includes 700 coronary angiograms, over 100 PTCA (angioplasty) procedures.</li>
    <li>Successfully performed <strong>Rotablation assisted PTCA procedure</strong> in <Link href="/department/institute-of-liver-disease-transplantation/chronic-liver-disease">chronic liver disease</Link> patient listed for transplant.</li>
    <li>Successfully performed over 40 primary PTCA procedures with average door to balloon time less than 90 minutes.</li>
  </ul>
</div>


      </div>
    </section>
  );
}
