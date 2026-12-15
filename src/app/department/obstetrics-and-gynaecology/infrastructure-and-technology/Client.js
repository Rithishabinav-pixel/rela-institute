import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Obstetrics and Gynaecology';
const DEPT_URL = "department/obstetrics-and-gynaecology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/obstetrics-and-gynaecology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure &amp; Technology
    </h1>
    <p>
      At Rela&rsquo;s, the infrastructural facilities are comparable to
      international standards. We provide the latest facilities available
      in the medical field. We are proud to have the most scientific and
      futuristic technologies available for comfort and safety of the
      patient.
    </p>
  </div>

  <h3>Obstetrics</h3>
  <ul className="common_list">
    <li>Antenatal Check-up&rsquo;s</li>
    <li>3D Ultra Sonogram</li>
    <li>High risk Pregnancy Management</li>
    <li>CTG (Cardio Toco Graphy)</li>
    <li>Fetal Medicine &ndash; NT Scan with first trimester screening, second trimester screening, Anomaly Scan, CVS (Chorionic Villus Sampling), Amniocentises, Cardiocentises, Fetal ECHO</li>
    <li>Tertiary NICU Care</li>
    <li>Management of all post-delivery complications</li>
  </ul>

  <h3>Gynecology</h3>
  <ul className="common_list">
    <li>Pap smear</li>
    <li>Ultra Sonogram</li>
    <li>Digital Mammography</li>
    <li>CT scan</li>
    <li>MRI</li>
    <li>Hysteroscopy</li>
    <li>Laparoscopy</li>
    <li>Biopsy</li>
    <li>D &amp; C</li>
    <li>Copper &ndash; T Insertion and Removal</li>
    <li>Digital video colposcope</li>
    <li>Cystoscopy</li>
  </ul>

  <h3>Infertility</h3>
  <ul className="common_list">
    <li>Evaluation of male and female partners</li>
    <li>Tubal Evaluation like Saline Sonosalpingogram, HSG</li>
    <li>Ovulation Induction, Follicular Monitoring</li>
    <li>IUI</li>
    <li>IVF, ICSI, TESA</li>
    <li>Embryo Transfer</li>
    <li>Hysteroscopy</li>
    <li>Laparoscopy</li>
  </ul>
</div>


      </div>
    </section>
  );
}
