import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../../infraSidebar';
import style from '../../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

const PAGE_NAME = 'Paediatric Intensive Care Unit';
const DEPT_URL = "department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit"


export default function Client() {


  return (
    <>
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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit" />

  <div id="top">
  <h1 className={style.pageHeading}>
    Infrastructure and Technology
  </h1>
</div>

<ul className="common_list">
  <li>7 bedded PICU /HDU Care with facilities for Non-Invasive/Invasive Mechanical Ventilation</li>
  <li>Separate solid organ Paediatric ICU (World’s largest Transplant ICU)</li>
  <li>4 bedded BMT/Hemo Onc PICU</li>
  <li>Extra Corporeal Life Support (ECLS) like Renal Replacement Therapy (CKRT/SLED/IHD), Plasmapheresis (TPE), ECMO</li>
  <li>Neuromonitoring device such as continuous EEG, NIRS etc</li>
  <li>Cardiac Output monitoring – non invasive and invasive technologies such as PICCO</li>
  <li>Paediatric Bronchoscopy</li>
  <li>All Allied Paediatric subspecialty Consultant service- Gastroenterology & Hepatology, Hemato oncology, Paediatric surgery, Paediatric Orthopedics, Cardiology, Nephrology and Neurology team</li>
</ul>

  <ul className="common_list">
    <li>24 x 7 PICU care &ndash; 12 bedded Paediatric Intensive care Unit managed by a team of internationally trained Paediatric Intensivists</li>
    <li>Comprehensive lab services &ndash; including Haematology, Histopathology, Immunology and advanced molecular diagnostics like flowcytometry</li>
    <li>Round-the-clock Blood Bank with facilities for apheresis</li>
    <li>Ultramodern 24 hours Radiology department including state of the art PET-CT scan</li>
    <li>State of the art BMT cubicles with 1:1 nursing</li>
  </ul>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="institute-of-advanced-paediatrics" />

    </>
  );
}
