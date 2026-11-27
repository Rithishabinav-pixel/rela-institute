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
      Gynae-Oncology
    </h1>
    <p>
      Gynaecological cancer includes cervical cancer, uterine cancer, ovarian cancer, vaginal cancer, and
      Vulval cancer. These cancers can be diagnosed and treated by a Gynaec oncologist. Both robotic and
      laparoscopic surgery are done for gynaecological-related cancers. Screening tests are available for
      diagnosing cervical cancer and vaccines are also available.
    </p>
  </div>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="women-childrens-hospital" />

    </>
  );
}
