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
      Achievements
    </h1>
  </div>

  <p>Our Clinical Laboratory – The Pinnacle of Technology</p>
  <ul className="common_list">
      <li>NABL (National Accreditation Board for Testing and Calibration Laboratories) Certified laboratory</li>
      <li>It is also among the few labs in the city that offers both SARS-COV2 Real time RT-PCR test and CBNAAT Cephied&nbsp;Xpert<sup>®&nbsp;</sup>Xpress SARS-CoV-2&nbsp;(A rapid test for the detection of the 2019 novel coronavirus that causes COVID-19)</li>
      <li>All Inflammatory biomarkers, haematology tests and coagulation assays for covid-19 are available under one roof</li>
      <li>SARS-CoV-2 IgG antibody test is also available</li>
  </ul>
</div>


      </div>
    </section>
  );
}
