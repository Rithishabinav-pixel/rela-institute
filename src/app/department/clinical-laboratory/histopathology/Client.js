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
      Histopathology
    </h1>
  </div>

  <p><strong>Histopathology </strong>is equipped with advanced tissue processing equipment’s, automated cryostat for intraoperative frozen sections consultation and fully automated immunohistochemistry strainers for rapid turnaround times. <strong>Cytopathology </strong>provides liquid-based cytology (LBC) tests and fine-needle aspiration services. We have a large number of <strong>IMMUNOHISTOCHEMISTRY</strong> antibodies for correct tumour typing. We have full immunofluorescence for renal biopsy studies.</p>
</div>


      </div>
    </section>
  );
}
