import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../../infraSidebar';
import style from '../../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

const PAGE_NAME = 'Paediatric Haematology, Oncology & Bone Marrow Transplantation';
const DEPT_URL = "department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure and Technology
    </h1>
    <p>
      This state of the art facility is managed by a dedicated team of paediatric haemato-oncologists,
      bone marrow transplant specialists, paediatric intensivists, infectious disease specialists,
      pathologists, counsellors and dedicated nurses specialized in this field. We are ably supported by:
    </p>
  </div>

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

   <DepartmentReleaseSections departmentSlug="institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" />

    </>
  );
}
