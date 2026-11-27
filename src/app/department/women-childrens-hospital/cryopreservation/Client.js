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
      Cryopreservation
    </h1>
    <p>
      The most reproductive activity for a woman lies in her early twenties. In this era, we find almost
      half of the women who fall in this reproductive age group do not have children. This is mostly due
      to career priorities, financial constraints, have not found the right partner yet or personal
      reasons. Unfortunately, a woman&rsquo;s biological clock is ticking and does not keep pace,
      resulting in several challenges when starting a family. Thanks to emerging technologies in the
      field of in vitro fertilisation, we provide the option to cryopreserve or freeze her eggs in the
      early reproductive years and use these eggs to have a baby when she is ready in the future. Women
      increasingly opt for oocyte cryopreservation as the method to preserve or delay their fertility.
    </p>
  </div>

  <p>
    Freezing the sperm is a boon for men who have medical issues like cancer or those men with low sperm
    count or are about to undergo surgery on the reproductive organ
  </p>

  <p>
    Freezing of gametes or embryos helps you start a family in the future.
  </p>

  <p>
    Our fertility specialist works closely with you during the process
  </p>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="women-childrens-hospital" />

    </>
  );
}
