import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = "Women & Children's Hospital";
const DEPT_URL = "department/women-childrens-hospital"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/women-childrens-hospital" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Painless Labour and Delivery
    </h1>
    <p>
      This focuses on minimising the discomfort associated with childbirth. It
      involves various techniques and medical interventions to manage pain
      effectively. Epidural anaesthesia is a common and effective method to
      block pain during labour. Other methods include relaxation techniques,
      breathing exercises, nitrous oxide, massage and counter-pressure, TENS
      (Transcutaneous electrical nerve stimulation) and support from birthing
      partner. Expected mothers must discuss the option with the healthcare
      provider for a more personalised approach.
    </p>
  </div>
</div>


      </div>
    </section>
  );
}
