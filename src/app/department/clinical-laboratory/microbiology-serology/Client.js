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
      Microbiology and Serology
    </h1>
  </div>

  <p>The department offers specialized diagnostic services in the areas of</p>
  <ul className="common_list">
      <li>Bacteriology</li>
      <li>Mycology (Fungal infections)</li>
      <li>Mycobacteriology (Tuberculosis)</li>
      <li>Examination of urine and stool</li>
      <li>Serology for viral infections.</li>
      <li>Molecular diagnostic methods for viral infections.</li>
  </ul>
  <p>All the above tests are accredited by the National Accreditation Board for Laboratories (NABL). The quality systems are compliant with the ISO / IEC 15189 standard guidelines. The department is equipped with automated state of the art technology that includes MALDI-TOF besides BacT alert and Vitek 2 for Bacteriology, CMIA , ELFA and ELISA for Serology, MGIT for Mycobacteriology , Real time PCR for Virology, CBNAAT for multiple parameters. The department provides services 24×7. The technologists and staff of the department are trained to work independently, to ensure smooth functioning and compliance with the quality systems. The menu of tests includes all the facilities required for the rapid and accurate diagnosis for management of infections in patients. The department serves as a referral centre for some of the advanced diagnostic tests. The department provides services for environmental surveillance testing in the hospital.</p>
</div>


      </div>
    </section>
  );
}
