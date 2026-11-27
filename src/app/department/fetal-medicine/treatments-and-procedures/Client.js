import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Fetal Medicine';

export default function Client() {


  return (
    <section className={`common_section ${style.treatmentPage}`}>
      <div className={`container section_container ${style.container}`}>
        <TreatmentSidebar
          mode="anchors"
          items={treatmentLinks}
          title={treatmentLinks[0].name}
        />

        <div className={style.content}>
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/fetal-medicine" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Treatments &amp; Procedures
            </h1>
          </div>

          <h2 id="obstetric-and-gynaecological-scans" className={style.subHeading}>
            Obstetric and Gynaecological Scans
          </h2>
          <ul className="common_list">
            <li>Normal Pregnancy</li>
            <li>High Risk Pregnancy</li>
          </ul>

          <h2 id="3d-ultrasound" className={style.subHeading}>
            3D Ultrasound
          </h2>

          <h2 id="interventional-procedures" className={style.subHeading}>
            Interventional Procedures
          </h2>
          <ul className="common_list">
            <li>Biopsies</li>
            <li>Aspirations Drainage of Fluid Collections</li>
            <li>Transvaginal Interventional Procedures</li>
          </ul>

          <h2 id="prenatal-diagnostic" className={style.subHeading}>
            Prenatal Diagnostic
          </h2>
          <ul className="common_list">
            <li>Chorion Villus Sampling (CVS) &ndash; around 12 weeks</li>
            <li>Fetal Blood Sampling (FBS)</li>
            <li>Amniocentesis</li>
          </ul>

          <h2 id="fetal-therapeutic-procedures" className={style.subHeading}>
            Fetal Therapeutic Procedures
          </h2>
          <ul className="common_list">
            <li>Intrauterine Fetal Transfusion</li>
            <li>Shunt Procedures</li>
            <li>Coil Embolization</li>
            <li>Management of TTTS</li>
            <li>Multifetal Reduction</li>
            <li>State-of-the-Art Equipments</li>
            <li>High end machines facilitating improved diagnosis</li>
            <li>3D, 4D Imaging</li>
            <li>STIC</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
