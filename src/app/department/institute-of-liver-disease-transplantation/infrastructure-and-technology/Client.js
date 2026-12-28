import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Liver Transplantation';
const DEPT_URL = "department/institute-of-liver-disease-transplantation"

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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-liver-disease-transplantation" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
  </div>

  <p>
    At the Rela Institute of Liver Disease & Transplantation (RILDT), our infrastructure is built to meet
    the highest global standards of safety, precision, and excellence in liver care. Every component of
    our ecosystem, from critical care to surgical technology, is designed to support complex treatments
    with unmatched reliability.
  </p>

  <p>
    Our key infrastructure strengths include:
  </p>

  <ul className="common_list">
    <li>
      Advanced Robotic Surgical Platform (Da Vinci System) integrated into our transplant program,
      enabling minimally invasive liver and donor surgeries with enhanced precision, reduced blood loss,
      faster recovery, and superior safety.
    </li>
    <li>
      The world’s largest liver intensive care unit (LICU) with advanced monitoring systems, ensuring
      round-the-clock specialist-driven care for critically ill patients.
    </li>
    <li>
      India’s first dedicated and integrated liver emergency care ambulance, engineered for rapid
      response and seamless pre-hospital stabilisation.
    </li>
    <li>
      14 state-of-the-art operating theatres, equipped with next-generation surgical systems that
      support highly complex hepatobiliary and transplant procedures.
    </li>
  </ul>

  <p>
    Together, these technologies strengthen RILDT’s position as a global leader in liver disease
    management, bringing the highest standards of innovation and care to every patient who walks
    through our doors.
  </p>
</div>


      </div>
    </section>
  );
}
