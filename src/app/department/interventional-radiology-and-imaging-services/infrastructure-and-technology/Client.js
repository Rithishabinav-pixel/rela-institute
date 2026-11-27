import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Interventional Radiology and Imaging Services';
const DEPT_URL = "department/interventional-radiology-and-imaging-services"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/interventional-radiology-and-imaging-services" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <p>
      We, at Rela Hospital, offer a number of different Radiology & Imaging
      services as part of our treatments and procedures. Hepato-biliary
      Radiology Services in Rela Hospital are comparable to the best across
      the globe. Below are some, but not all, of the services that we
      provide.
    </p>
  </div>

  <ul className="common_list">
    <li>Computerized Radiography</li>
    <li>
      Ultrasound
      <ul>
        <li>General Ultrasound</li>
        <li>Obstetric Ultrasound and Fetal Medicine</li>
        <li>Doppler Ultrasound</li>
      </ul>
    </li>
    <li>Digital Mammogram</li>
    <li>Digital Fluoroscopy</li>
    <li>
      128 slice Computerized Tomography (Siemens Perspective)
      <ul>
        <li>Plain and Contrast CT studies</li>
        <li>Liver transplant work-up: Donor hepatic angiogram and volumetry</li>
        <li>Cerebral, Coronary, Pulmonary, Renal and peripheral angiogram</li>
        <li>Thoracic and Abdominal aortogram</li>
        <li>CT Perfusion</li>
        <li>CT Enterography</li>
        <li>Cardiac CT &ndash; Congenital Heart disease, RF ablation and TAVI planning</li>
      </ul>
    </li>
    <li>
      3 Tesla Magnetic Resonance Imaging (Philips Ingenia)
      <ul>
        <li>Plain and Contrast studies</li>
        <li>Liver transplant work-up</li>
        <li>Neuroimaging: MR Spectroscopy, Functional MRI, Diffusion Tensor imaging and MR perfusion</li>
        <li>Cardiac MRI: Function and Viability, Cardiac Flow analysis</li>
        <li>Musculoskeletal MRI: Shoulder, Elbow, Wrist, Hips, Knee, Ankle and Foot</li>
        <li>
          Miscellaneous &ndash; Brachial plexus imaging, Whole body Diffusion
          &ndash; DWIBS, Breast MRI, Multi-parametric Prostate MRI, MR
          Defecogram and Pelvic Floor Imaging and Non-contrast MR angiogram
          of extremities
        </li>
      </ul>
    </li>
  </ul>
</div>


      </div>
    </section>
  );
}
