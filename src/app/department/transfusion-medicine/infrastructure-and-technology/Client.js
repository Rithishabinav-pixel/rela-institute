import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Transfusion Medicine';
const DEPT_URL = "department/transfusion-medicine"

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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/transfusion-medicine" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <p>At the Department of Transfusion Medicine at Rela Hospital, some of the infrastructure and technology employed by the Department of Transfusion Medicine are:</p>
    <ul className="common_list">
      <li>Well equipped with automated blood collection monitors for whole blood collection and state of the art &ndash; apheresis technology for plateletpheresis using Amicor, Amicus (Fresenius Kabi) &amp; Optia spectra (to perform Therapeutic Apheresis and Peripheral blood Stem cell collection.)</li>
      <li>Fully automated IH-500 Analyser using gel card technology for Blood Grouping &amp; Typing, crossmatching and Antibody screen</li>
      <li>100% component separation facility by Refrigerated centrifuge, automated component separators and universal leukofiltration.</li>
      <li>Blood Bank Refrigerators, Deep freezers and platelet agitators with appropriate temperature to store various components.</li>
      <li>Individual Donor (ID)-NAT testing based on Transcription Mediated Amplification by Procleix Ultrio Assay</li>
    </ul>
  </div>
</div>


      </div>
    </section>
  );
}
