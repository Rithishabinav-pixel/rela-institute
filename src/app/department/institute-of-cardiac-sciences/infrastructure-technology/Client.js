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
      Infrastructure & Technology
    </h1>
    <p>
      Besides high-end surgical techniques, the department also offers a wide
      range of diagnostic procedures in order to decide upon the further
      course of treatment.
    </p>
  </div>

  <h2 className={style.subHeading}>Electrocardiography (ECG)</h2>

  <p>
    An electrocardiography or ECG helps in measuring the electric activity of
    the heartbeat. The ECG will analyse the timing of top and lower chambers.
    An abnormal ECG is usually an indication of impending cardiac problem and
    would help the <b>cardiologist</b> to decide upon the further course of
    treatment.
  </p>

  <h2 className={style.subHeading}>Treadmill Test</h2>

  <p>
    Treadmill test or a stress test assess how your heart is functioning
    during intense activity like exercise, work. The test reveals if the
    blood supply is getting reduced while the patient is running on the
    treadmill and if the heart is pumping more blood. It measures heart rate,
    blood pressure, ECG and the doctor will also consider how tired the
    patient is after the test.
  </p>

  <h2 className={style.subHeading}>3D Echocardiography</h2>

  <p>
    The 3D Echocardiography or 3Dimensional Echocardiography gives complete
    evaluation of both left ventricle and right ventricle, ejection fraction
    with imaging reference. Since it provide the total picture of the
    functioning of heart, it helps the cardiologist in reaching an accurate
    diagnosis.
  </p>

  <h4>Advanced Echocardiography</h4>

  <p>
    An advanced echocardiography provides advanced imaging to diagnose the
    conditions like atrial and ventricular septal defects, blocked heart
    valves and various other abnormalities related to heart functioning.
    With the help of clear imaging, the cardiologist will understand the
    condition of the patient and decide upon the further treatment.
  </p>

  <h4>Transoesophageal ECHO Cardiography</h4>

  <p>
    Transesophageal Echo Cardiography or TEE is a test that provides with
    complete imaging of the heart functioning aided by ultrasound. Under this
    procedure, a thin tube is passed through the mouth and then esophagus.
    Since the esophagus is closely located to heart if facilitates better
    pictures with utmost clarity to understand the structure of the heart and
    valves.
  </p>

  <h4>128 Slice Cardiac CT</h4>

  <p>
    128 Slice Cardiac Computing Tomography provides overall information about
    the heart and its functioning by providing the cardiologists all
    necessary information to rule out or diagnose life threatening conditions
    like <b>pulmonary embolism</b>, aortic dissection, acute coronary
    syndrome. The test provides computerized imaging procured through narrow
    beam of x-rays even in the cross-sectional or slices as they are often
    referred to.
  </p>

  <h2 className={style.subHeading}>Holter Monitoring</h2>

  <p>
    Holter monitoring is done to evaluate the heart&rsquo;s activity for a
    period of 24 hours to 48 hours. A battery operated portable device, it is
    attached to the skin with electrodes. Doctors would recommend holter
    monitoring if the patient complains of fast or slow heartrate, feeling
    dizzy and also to assess the functioning of pacemaker.
  </p>

  <h2 className={style.subHeading}>Myocardial Perfusion Scintigraphy</h2>

  <p>
    Myocardial Perfusion Scintigraphy is a nuclear medicine imaging test in
    which radioactive tracer gets injected in small amounts to assess the
    blood supply to the heart. It gives a clear understanding of the
    difference in blood supply during rest and stress and also helps the
    doctor to diagnose the damage to the heart after suffering a heart
    attack.
  </p>

  <h2 className={style.subHeading}>PET-Scan</h2>

  <p>
    Positron Emission Tomography or PET scan is a nuclear medicine imaging
    test in which radioactive tracer gets injected in small amounts to take
    pictures of the heart. It is recommended in the case of diagnosing{' '}
    <Link href="/department/cardiothoracic-and-vascular-surgery/coronary-artery-bypass-grafting">
      <b>coronary artery disease</b>
    </Link>{' '}
    and also to assess the damage of heart following a heart attack. In
    certain cases, it is also done to assess if an angioplasty, stenting,
    coronary artery bypass surgery would help the patient in complete
    recovery.
  </p>
</div>


      </div>
    </section>
  );
}
