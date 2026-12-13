import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'HPB Surgery & Liver Transplantation';
const DEPT_URL = "department/hpb-surgery-liver-transplantation"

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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/hpb-surgery-liver-transplantation" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <ul className="common_list">
      <li>Electrocardiography (ECG)</li>
      <li>Treadmill testing</li>
      <li>3D Echocardiography</li>
      <li>Advanced Echocardiography</li>
      <li>Transesophageal ECHO Cardiography</li>
      <li>128 Slice Cardiac CT</li>
      <li>Holter Monitoring</li>
      <li>MYOCARDIAL PERFUSION SCINTIGRAPHY</li>
      <li>PET-SCAN</li>
    </ul>
  </div>
</div>


      </div>
    </section>
  );
}
