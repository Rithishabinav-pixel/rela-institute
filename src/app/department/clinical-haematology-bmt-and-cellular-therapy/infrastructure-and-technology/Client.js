import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Clinical Hematology, BMT and Cellular Therapy';
const DEPT_URL = "department/clinical-haematology-bmt-and-cellular-therapy"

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/clinical-haematology-bmt-and-cellular-therapy" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Infrastructure and Technology
            </h1>
            <h3>State-of-the-Art Facilities</h3>
            <p>Our department is supported by:</p>
          </div>

          <ul className="common_list">
            <li><b>24&times;7 Critical Care</b> with specialists trained in managing CVADs and isolation units</li>
            <li><b>Round-the-clock Blood Bank</b> with full apheresis capability</li>
            <li><b>Specially trained nursing staff</b> for CVAD management and neutropenic care</li>
            <li><b>Comprehensive Laboratory Services</b>, including hematology, histopathology, immunology, flow cytometry, and advanced molecular diagnostics</li>
            <li><b>Advanced Radiology</b>, including PET-CT</li>
            <li><b>Dedicated Chemotherapy Day Care Facility</b></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
