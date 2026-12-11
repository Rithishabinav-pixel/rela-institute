import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Institute of Orthopaedics';
const DEPT_URL = "department/institute-of-orthopaedics"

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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-orthopaedics" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <p>Rela Hospital&rsquo;s Orthopaedics and Spine Surgery is equipped with the latest medical technology. Keeping patient safety in mind, it offers proper and comprehensive diagnosis by specialist Orthopaedics. Due to the features of its state-of-the-art equipment, Rela Hospital&rsquo;s Orthopaedics and Spine Surgery is ranked among the leading hospitals in India.The hospital is specifically equipped with the following:</p>
  </div>
</div>


      </div>
    </section>
  );
}
