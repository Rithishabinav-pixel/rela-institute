import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

const PAGE_NAME = "Women & Children's Hospital";
const DEPT_URL = "department/women-childrens-hospital"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/women-childrens-hospital" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Preconception Counselling
    </h1>
    <p>
      Expecting couples can meet up with our doctors for counselling sessions before planning for a
      pregnancy. During this visit a thorough family and past medical, and surgical history, of both
      parents are obtained, as well as a Physical examination of the prospective mother-to-be is
      performed. This includes assessment of potential risk, factors and medical complications that may
      arise during the period of pregnancy. Thereby reducing maternal morbidity and mortality. Improving
      the mother&rsquo;s preconceptional health results in improved reproductive health outcomes. We wish
      you a safe and happy parenthood.
    </p>
  </div>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="women-childrens-hospital" />

    </>
  );
}
