import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Endocrine Surgery';
const DEPT_URL = "department/endocrine-surgery"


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

  <h2 className={style.subHeading}>Supporting Infrastructure</h2>

  <p>
    It is imperative to read into the lab and other diagnostic results to
    decide upon the exact treatment for the critically ill patient, at the
    earliest. The infrastructure facilities at RIMS are of world class
    quality and these equipment aid in the early detection of condition, for
    a faster recovery.
  </p>

  <ul className="common_list">
    <li>State-of-the-art laboratory facilities</li>
    <li>
      Microbiology laboratory has advanced equipment for rapid detection of
      infection and to offer guidance with the use of appropriate
      antibiotics
    </li>
    <li>
      State-of-the-art radiology facilities and experienced radiologists for
      all possible bedside diagnostics the ICU
    </li>
    <li>
      A very popular interventional radiology department with facilities
      for bedside procedures in
    </li>
    <li>
      Individual cubicles for all patients &ndash; some of our ICUs have
      natural light which helps with maintenance of sleep wake cycle in
      patients who stay in ICU for longer time
    </li>
    <li>
      Adequate isolation facilities for patients with multi drug resistant
      organisms
    </li>
    <li>
      ICU beds with multi-position features. Specialised mattresses for
      prevention of bed sores and other pressure injuries are also
      available.
    </li>
  </ul>

  <h2 className={style.subHeading}>Available Equipment</h2>

  <ul className="common_list">
    <li>
      Dedicated ICU ABG machine and Point-of-care viscoelastic testing
      machines like
    </li>
    <li>Thromboelastogram, ROTEM</li>
    <li>Target control infusion pumps and syringe pumps</li>
    <li>Feeding pumps and strict protocols for feeding</li>
    <li>Central oxygen and vacuum supply</li>
    <li>Advanced hemodynamic monitoring devices</li>
    <li>Ultrasound machine for POCUS</li>
    <li>Warming devices for body warming and intravenous fluids</li>
    <li>Sequential compression devices for DVT prophylaxis</li>
    <li>
      Advanced airway equipment as per international guidelines including
      fibreoptic bronchoscopes dedicated for ICUs
    </li>
    <li>State-of-the-art ventilators</li>
    <li>Transport ventilator</li>
    <li>High-flow nasal cannula</li>
    <li>Non-invasive ventilation (ICU ventilator and portable)</li>
    <li>Dedicated ICU Bronchoscope</li>
    <li>Bedside X-ray</li>
    <li>Bedside Echocardiogram machines dedicated to ICUs</li>
    <li>
      State-of-the-art dialysis machines including continuous renal
      replacement therapy
    </li>
    <li>Bedside EEG machines Procedures which could be performed in ICU</li>
    <li>Bedside endoscopy for unstable patients with UGI bleeding</li>
    <li>Bronchoscopy &ndash; diagnostic and therapeutic procedures</li>
    <li>Percutaneous tracheostomy at the bedside</li>
    <li>Bedside trans-esophageal ECHO</li>
    <li>Diagnostic / therapeutic pleural tapping and paracentesis</li>
    <li>Fully-equipped for urgent ICD placement</li>
    <li>IABP insertion</li>
    <li>Pericardiocentesis / pigtail placement</li>
    <li>
      Transvenous and transcutaneous pacing and acute MI management and
      monitoring
    </li>
    <li>ECMO bedside cannulation and care</li>
    <li>Provision of various dialysis modalities (SLED/CRRT/SCUF)</li>
    <li>Transcranial Doppler</li>
    <li>Bispectral index</li>
    <li>Cerebral oximetry</li>
    <li>ICP monitoring</li>
  </ul>

  <h2 className={style.subHeading}>Unique Features</h2>

  <ul className="common_list">
    <li>
      Manned by a highly professional and experienced team of doctors and
      nursing staff
    </li>
    <li>Supported by a multidisciplinary team of doctors</li>
    <li>
      An exclusive hotline number (+91 44 6666 7700) for liver-related
      emergencies
    </li>
    <li>
      State-of-the-art technology including point of care testing to
      provide timely and efficient care
    </li>
    <li>
      Various forms of organ support such as Ventilator, Non-invasive
      Ventilation, High Flow Nasal Oxygen (HFNO), Renal Replacement Therapy,
      Liver assist devices andplasmapheresis, Extra-Corporeal Membrane
      Oxygenator (ECMO), Nitric Oxide therapy, cough assist device
    </li>
    <li>
      Specialised in using blood purification techniques with cytokine and
      endotoxin removal filters for patients with sepsis
    </li>
    <li>
      Excellence in procedures like endoscopy, bronchoscopy and
      interventional radiology procedures performed by dedicated team of
      experts
    </li>
    <li>Swift transportation options for patients with critical liver ailments</li>
    <li>
      We are a premier teaching institution offering various university
      accredited courses such as Liver Transplant Anaesthesia, Liver
      Intensive Care and Allied sciences. These highly desirable courses are
      attended by national and international students alike.
    </li>
    <li>
      We also conduct periodic audits and training to ensure quality ICU
      care, on par with international standards.
    </li>
  </ul>
</div>


      </div>
    </section>
  );
}
