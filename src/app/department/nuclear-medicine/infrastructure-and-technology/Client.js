import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Nuclear Medicine';
const DEPT_URL = "department/nuclear-medicine"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/endocrine-surgery" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure and Technology
    </h1>
  </div>

<ul className='common_list'>
    <li><strong>PET/CT</strong> — Siemens Biograph</li>
    <li><strong>PET/CT and MRI</strong> — Available as separate modalities, with fused images available for assessment</li>
    <li><strong>SPECT/CT (Gamma Camera)</strong> — Siemens Evo Excel</li>
    <li><strong>Dedicated Radioisotope Therapy Wards</strong> — Two fully equipped, deluxe-type therapy wards</li>
    <li>Radiopharmacy and hot laboratory facilities</li>
    <li>Standardised radiopharmaceutical dispensing, where available</li>
    <li>Dosimetry capabilities, where available</li>
    <li><strong>Radiation Safety Infrastructure</strong> — AERB-compliant</li>
    <li>Image-guided procedure support</li>
    <li>Coordinated multidisciplinary oncology support</li>
</ul>
 
</div>


      </div>
    </section>
  );
}
