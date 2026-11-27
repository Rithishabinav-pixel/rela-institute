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
      Ovulation Induction
    </h1>
    <p>
      Ovulation induction uses infertility medication and hormonal therapy
      to stimulate the development and release of one or more eggs from the
      ovary. Historically, these drugs were designed to induce ovulation in
      women who did not ovulate on their own typically women with irregular
      cycles, as a result of ambulation. The goal is to produce a single,
      Healthy egg to achieve pregnancy
    </p>
  </div>
</div>


      </div>
    </section>
  );
}
