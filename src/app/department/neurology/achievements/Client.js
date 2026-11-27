import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Neurology';
const DEPT_URL = "department/neurology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/neurology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Achievements
    </h1>
    <p>
      The Department of Neurology has emergency stroke services catering to
      the neighbourhood hospitals. Many patients have benefitted with the
      comprehensive stroke care that they received resulting in improvement
      of neurological deficits.
    </p>

    <p>
      All our neurointerventional procedures have been successful with
      patients having a better quality of life.
    </p>

    <p>
      Regular Botox injections are done with many patients having dramatic
      improvement and a better quality of life.
    </p>

    <p>
      We also have 24/7 plasma exchange facilities available resulting in
      prompt and immediate treatment for polyradiculoneuropathies. Many
      patients have benefitted from this and have achieved complete power
      restoration.
    </p>
  </div>
</div>


      </div>
    </section>
  );
}
