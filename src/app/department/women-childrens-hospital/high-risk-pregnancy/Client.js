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
      High Risk Pregnancy
    </h1>
    <p>
      This involves increased potential complications for the health of the mother, baby or both.
      Factors contributing to high risk include maternal age, multiple pregnancies, pre-existing medical
      conditions like heart disease, seizures, hypertension, anaemia, diabetes, thyroid disorder, RH
      isoimmunisation pregnancy, obesity, autoimmune disorder, infectious diseases, renal diseases,
      jaundice, fetal anomalies, fetal growth restriction, placental abruption, Placenta Previa, cervical
      incompetence, Preterm labour, Ectopic pregnancy, molar pregnancy. Close monitoring and specialised
      care are crucial to manage risks and ensure healthy outcomes. A multidisciplinary team approach
      with a well-equipped Intensive care Unit is vital to navigate potential issues and make informed
      decisions for the well-being of both mother and baby.
    </p>
  </div>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="women-childrens-hospital" />

    </>
  );
}
