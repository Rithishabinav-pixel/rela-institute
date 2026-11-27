import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Obstetrics and Gynaecology';
const DEPT_URL = "department/obstetrics-and-gynaecology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/obstetrics-and-gynaecology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
  </div>

  <ul className="common_list">
    <li>A Comprehensive Senior Multispecialty Trauma Team Capable of Handling Complex Polytrauma Patients.</li>
    <li>18 Bedded Emergency room with International Triaging System</li>
    <li>Fleet of 8 High Tech ambulances with advanced technology</li>
    <li>Dedicated Liver Emergency Care</li>
    <li>First Emergency room having an Operation theatre</li>
  </ul>
</div>


      </div>
    </section>
  );
}
