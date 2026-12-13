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
      Clinical Biochemistry
    </h1>
  </div>

  <p>We ensure that the patient receive accurate results in the shortest possible time with our fully automated <strong>clinical chemistry</strong> analyzers which are manned by highly trained and motivated <strong>lab technologists</strong>. Our state of the art nephelometer and capillary <strong>electrophoresis </strong>provide most accurate results. We are also performing basic <strong>toxicology screening</strong> like drug assays, organophosphate poisoning screen, drugs of abuse testing and therapeutic drugs monitoring (Tacrolimus, Cyclosporine, etc..). All the instruments are directly interfaced with HIS and after the verification by competent staff results can be viewed by clinicians at outpatient services and nurses and clinicians at inpatient services at wards. The complete automation and <strong>LIS </strong>interfacing of equipment’s allows us to perform effective standardization of test procedures to maintain accuracy and precision of testing with nil operator variation and minimal <strong>TAT </strong>of reporting.</p>
</div>


      </div>
    </section>
  );
}
