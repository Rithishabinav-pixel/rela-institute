import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Urology';
const DEPT_URL = "department/urology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/urology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure and Technology
    </h1>
  </div>

<ul className='common_list'>
    <li>Urologists available 24 hours a day, 365 days a year</li>
    <li>30 Watt Holmium laser for stones</li>
    <li>120 watt Thulium laser for prostate surgery</li>
    <li>Urodynamics including videourodynamics and electromyography (EMG)</li>
    <li>TRUS or prostate biopsy</li>
    <li>Flexible ureteroscopy and laser lithotripsy for smaller renal stones</li>
    <li>Mini-Perc for larger renal stones</li>
    <li>All advanced laparoscopic procedures offered</li>
    <li>Advanced Uro-radiology interventional procedures like renal artery embolisation, nephrostomy by a dedicated and experienced interventional radiology team</li>
</ul>

</div>


      </div>
    </section>
  );
}
