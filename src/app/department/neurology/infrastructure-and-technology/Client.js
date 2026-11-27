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
      Infrastructure and Technology
    </h1>
    <p>
      In addition to its own state-of-the-art diagnostic equipment (EMG
      system, EEG system and evoked potentials device), which are
      neurological disorders symptom checker, the Department of Neurology
      is fully supported by the modern infrastructure and excellent
      scientific personnel of the imaging department (CT, MRI, ultrasounds,
      interventional radiology, scintigraphy, etc), haematology, clinical
      biochemistry and immunology, as well as the fully equipped ICU and
      ODC.
    </p>
  </div>
</div>


      </div>
    </section>
  );
}
