import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Cardiothoracic Anaesthesia';
const DEPT_URL = "department/cardiothoracic-anaesthesia"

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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiothoracic-anaesthesia" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <p>
      The <strong>cardiothoracic operation theatre</strong> is equipped with highly sophisticated instruments on par with international standards. The <strong>cardiothoracic unit </strong>have all the modern facilities including Extracorporeal membrane oxygenator both adult &amp; pediatrics to provide exemplary care for all patients undergoing high risk surgical procedures. The cardiothoracic unit have a exclusive transesophagealecho machine with 4D imaging for real time diagnosis and management.
    </p>
    <p>
      The cardiothoracic intensive care unit has state of the art facility with completely equipped beds for invasive hemodynamic monitoring and management including continuous cardia output, intra-aortic balloon pump etc. The <strong>cardiothoracic intensive care unit</strong> also has an isolation suite to treat critically ill and infected patients.
    </p>
    <p>
      Our goal is to provide the safest clinical care for cardiac patients without compromising the quality by using modern improvises techniques.
    </p>
  </div>
</div>


      </div>
    </section>
  );
}
