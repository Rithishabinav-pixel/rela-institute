import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../../infraSidebar';
import style from '../../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Neonatology';
const DEPT_URL = "department/institute-of-advanced-paediatrics/neonatology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-advanced-paediatrics/neonatology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Achievements
    </h1>
    <p>
      Some of our achievement are listed here but then our ultimate achievement is the smile on your
      infant&rsquo;s lips and your face.
    </p>
    <ul className='common_list'>
  <li>
    <Link href="/department/endocrinology-and-diabetology/treatments-and-procedures/">
      Treatments and Procedures
    </Link>
  </li>
  <li>
    <Link href="/department/emergency-medicine/achievements/">
      Achievements
    </Link>
  </li>
  <li>
    <Link href="/department/radiation-oncology/infrastructure-and-technology/">
      Infrastructure and Technology
    </Link>
  </li>
  <li>
    <Link href="/department/institute-of-liver-disease-transplantation/team/">
      Team
    </Link>
  </li>
</ul>
  </div>
</div>


      </div>
    </section>
  );
}
