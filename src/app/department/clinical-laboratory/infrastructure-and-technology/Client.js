import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Clinical Laboratory';
const DEPT_URL = "department/clinical-laboratory"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/clinical-laboratory" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
  </div>

  <h4>Clinical labs</h4>

  <ul className="common_list">
    <li>Histopathology</li>
    <li>Cytopathology</li>
    <li>Microbiology</li>
    <li><b>Serology</b></li>
    <li>Clinical chemistry</li>
    <li><b>Haematology</b></li>
    <li>Coagulation</li>
    <li>Clinical Pathology</li>
    <li>Transplant immunology</li>
  </ul>

  <h4>Molecular diagnostics</h4>

  <ul className="common_list">
    <li><b>Leica advanced processor:</b> ASP6025 &ndash; Automated Vacuum Tissue Processor</li>
    <li>Leica microtome</li>
    <li>Leica cryostat</li>
    <li>Leica Stainer</li>
    <li>Roche Ventana automated immunostainer</li>
    <li>Leica slide scanner for reporting&rsquo;s and consultation</li>
    <li>Leica immunofluorescence microscope</li>
    <li>Beckmann Flow cytometer</li>
    <li>Roche chemistry analyser</li>
    <li>Biomerieux culture systems MaldiTof system</li>
    <li>Abbott Architect and biomerieux serology systems</li>
    <li>BD TB culture unit</li>
    <li>BIOFIRE FILMARRAY</li>
    <li>For multiplex PCR studies</li>
    <li>Qiagen pcr</li>
    <li>Nephelometer siemens</li>
    <li>Coagulations analysers</li>
    <li>Gene xpert</li>
    <li>D10 HPLC</li>
    <li>D-10&trade; Hemoglobin Testing System for HbA1c, HbA2 and HbF</li>
    <li>Autoimmune lab with IF microscope</li>
  </ul>
</div>


      </div>
    </section>
  );
}
