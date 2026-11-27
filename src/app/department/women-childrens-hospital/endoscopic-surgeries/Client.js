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
      Endoscopic Surgeries
    </h1>
    <p>
      Endoscopy procedures in gynaecology include hysteroscopy procedures. Hysteroscopy is done through
      the vagina for assessing the inner problems of the uterus. This is generally done for infertility
      workups and any problem inside the uterus like endometrial polyps and excessive bleeding during
      periods. Hysteroscopy can be done for both diagnosis of a disease and for treatment purposes also
      Hysteroscopy procedures are usually day-care procedures.
    </p>
  </div>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="women-childrens-hospital" />

    </>
  );
}
