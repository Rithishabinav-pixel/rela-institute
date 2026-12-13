import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Paediatric Orthopaedics';
const DEPT_URL = "department/paediatric-orthopaedics-2"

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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/paediatric-orthopaedics-2" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <p>At the department of paediatric orthopaedics, we are committed to deliver excellence in children care through various services such as</p>
    <ul className="common_list">
      <li>Magnetic Resonance Imaging (MRI)</li>
      <li>CT and musculoskeletal ultrasound</li>
      <li>Orthobiologics in adolescent cartilage and sports injuries</li>
      <li>Out-patient surgery</li>
      <li>Physical therapy</li>
      <li>Telemedicine</li>
      <li>In-patient service</li>
      <li>State of the art theatre complex with C-Arm (Imaging intensifier)</li>
    </ul>
  </div>
</div>


      </div>
    </section>
  );
}
