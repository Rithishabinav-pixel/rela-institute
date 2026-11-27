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
      Antenatal Classes
    </h1>
    <p>
      Antenatal classes also known as prenatal classes provide education and
      support to expectant parents. These classes address topics such as
      labour stage, pain management, nutrition and fitness during pregnancy,
      breastfeeding and infant care. Participation in antenatal classes
      promotes physical and emotional preparedness, equipping couples for a
      smoother pregnancy journey and a more confident transition into
      parenthood.
    </p>
  </div>
</div>


      </div>
    </section>
  );
}
