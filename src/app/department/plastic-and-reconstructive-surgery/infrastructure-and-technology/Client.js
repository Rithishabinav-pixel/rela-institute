import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Plastic and Reconstructive Surgery';
const DEPT_URL = "department/plastic-and-reconstructive-surgery"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/plastic-and-reconstructive-surgery" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <p>
      Rela&rsquo;s Department of Plastic and Reconstructive Surgery is able
      to maintain best practice healthcare and patient care outcomes by
      implementing the latest proven technologies and advanced models of
      patient care. Our infrastructure and technology are the best in the
      field and we are intent on helping every patient who gets admitted
      into our facility.
    </p>
  </div>
</div>


      </div>
    </section>
  );
}
