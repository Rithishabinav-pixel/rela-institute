import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Cardiac Sciences';
const DEPT_URL = "department/institute-of-cardiac-sciences"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-cardiac-sciences" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Achievements
    </h1>
  </div>

  <p><b>Cardiovascular Thoracic:</b></p>

  <ul className="common_list">
    <li>As a team we have conducted more than 5000 cardiac procedures in last ten years</li>
    <li>Success rates on par with worldwide benchmarks</li>
    <li>
      Our areas of expertise are:
      <ul className="common_list">
        <li>Surgery for thoracic aortic diseases including TEVAR</li>
        <li>Total arterial revascularization CABG</li>
        <li>Valve preserving surgeries for valvular lesions of the heart</li>
        <li>Minimally invasive cardiac procedures and thoracic procedures (VATS)</li>
      </ul>
    </li>
    <li>First team in state to conduct successful CABGs in post-liver transplant patients</li>
    <li>First team to organise and conduct Cardiac support group for Comprehensive Cardiac rehabilitation.</li>
  </ul>

  <p><b>Cardiology:</b></p>

  <ul className="common_list">
    <li>Successfully completed over 800 Cath procedures since inception of the hospital, that includes 700 coronary angiograms, over 100 PTCA (angioplasty) procedures.</li>
    <li>Successfully performed Rotablation assisted PTCA procedure in chronic liver disease patient listed for transplant.</li>
    <li>Successfully performed over 40 primary PTCA procedures with average door to balloon time less than 90 minutes.</li>
  </ul>
</div>


      </div>
    </section>
  );
}
