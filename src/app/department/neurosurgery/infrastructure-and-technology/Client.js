import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Neurosurgery';
const DEPT_URL = "department/neurosurgery"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/neurosurgery" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure and Technology
    </h1>
  </div>

<ul className='common_list'>
    <li>Fully equipped dedicated state of art Neuro OT and Neuro ICU</li>
    <li>High End Microscope with FL-580, IG</li>
    <li>High end Neuro-endoscope</li>
    <li>Intraoperative monitoring- Awake craniotomy, electrocorticography, SSEP, BAER, Nerve monitoring</li>
    <li>Neuro navigation</li>
    <li>Real time ICP monitoring</li>
    <li>Transcranial Doppler</li>
    <li>Minimal invasive spine procedure -like endoscopic discectomy, MIMS stabilization</li>
</ul>

</div>


      </div>
    </section>
  );
}
