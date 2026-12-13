import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Clinical Laboratory';
const DEPT_URL = "department/clinical-laboratory"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/clinical-laboratory" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Haematology &amp; Coagulation
    </h1>
  </div>

  <p>We have high throughput fully automated 5-part <strong>Haematology</strong> analyser, ESR analyser and urine analyser. We have automated <strong>HPLC </strong>analyser for thalassemia and sickle cell condition evaluation. We have the most advanced automation and quality management, for routine to speciality coagulation assays. We have state of the art Flow cytometry equipped with 3 lasers. We have the largest panel of antibodies for leukaemia and <strong>MRD </strong>studies.</p>
</div>


      </div>
    </section>
  );
}
