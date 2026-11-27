import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Ear, Nose & Throat';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/ear-nose-throat" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Ear, Nose &amp; Throat: Treatments &amp; Procedures
            </h1>
          </div>

          <h2 id="opd-procedures" className={style.subHeading}>
            OPD Procedures
          </h2>
          <ul className="common_list">
            <li>Diagnostic nasal endoscopy</li>
            <li>Video Laryngoscopy</li>
            <li>Examine of ear under microscope/endoscope</li>
            <li>FB removal (Ear, Nose, Oral cavity)</li>
            <li>Wax removal</li>
            <li>Post-op suction clearance of nose</li>
            <li>Nasal, Nasopharyngeal, Oral biopsies</li>
          </ul>

          <h2 id="theatre-procedures" className={style.subHeading}>
            Theatre Procedures
          </h2>
          <ul className="common_list">
            <li>Functional endoscopic sinus surgery (FESS)</li>
            <li>Septoplasty, Turbinoplasty</li>
            <li>Polypectomy</li>
            <li>Myringoplasty</li>
            <li>Mastoidectomy</li>
            <li>Tonsillectomy</li>
            <li>Adenoidectomy</li>
            <li>Microlaryngeal surgeries</li>
            <li>Myringotomy</li>
            <li>Endoscopic skull bone</li>
            <li>CSF leak repair/removal of pituitary tumors</li>
            <li>Endoscopic Orbital Decompression</li>
            <li>Tracheostomy</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
