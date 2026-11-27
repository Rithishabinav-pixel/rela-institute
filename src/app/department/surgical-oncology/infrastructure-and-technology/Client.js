import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Surgical Oncology';
const DEPT_URL = "department/surgical-oncology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/surgical-oncology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <p>
      The department of Surgical Oncology boasts of the best infrastructure
      and technology. The constant advancements in the field of technology
      are implemented to provide best results for patients with cancer.
    </p>
  </div>

  <h2 className={style.subHeading}>
    Robotic Oncology Surgery
  </h2>

  <p>
    Robotic Oncology Surgery with the da Vinci system promises a high
    definition and a minimally invasive alternative to open surgery and
    laparoscopy. Robotic surgery only requires a few tiny incisions and
    offers great vision, precision, and control for the doctors. The
    patients have been seen to recover sooner and move on to other
    additional treatments if in case they need any and get back with their
    daily life quicker.
  </p>

  <p>
    At Rela, robotic surgery enables an efficient operation to be performed
    keeping the nerves and other critical structures intact because of
    better visualization.
  </p>

  <p>Some of the important benefits of this technique include:</p>

  <ul className="common_list">
    <li>Significantly reduced pain</li>
    <li>Lower risk of complications or infections</li>
    <li>Less blood loss (Fewer Incisions made)</li>
    <li>Shorter hospital stay</li>
    <li>Equivalent cancer cure rates as open surgery.</li>
  </ul>
</div>


      </div>
    </section>
  );
}
