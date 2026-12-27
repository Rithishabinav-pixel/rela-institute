import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Reproductive Medicine';
const DEPT_URL = "department/institute-of-reproductive-medicine"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-reproductive-medicine" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Surgical Operative Services
    </h1>
  </div>

  <h2 className={style.subHeading}>
    Laparoscopy
  </h2>

  <p>
    <b>Laparoscopy </b>is a minimally invasive procedure that is done through small incisions in order to
    look at organs in the abdominal region and then diagnose the condition, for further treatment. In certain
    cases, laparoscopy is also done to treat the conditions like abdominal scar tissues, adhesions, pelvic
    infections, endometriosis, etc.
  </p>

  <p>
    At <b><Link href="/">Dr. Rela Institute</Link></b> we undertake the following <b>Laparoscopy surgeries</b>:
    &ndash;
  </p>

  <ul className="common_list">
    <li>Diagnostic Laparoscopy &ndash; To rule out reasons for infertility</li>
    <li>Adhesions release</li>
    <li>Ovarian Cyst removal</li>
    <li>Treatment for all tubal pathology</li>
    <li>Uterine surgeries</li>
    <li><b>Endometriosis </b>&ndash; Diagnosis, Laser therapy, Chocolate Cyst removal</li>
    <li>Fibroid removal</li>
    <li>Adenomyoma removal</li>
    <li>Tubal recanalization</li>
  </ul>

  <h2 className={style.subHeading}>
    Hysteroscopy
  </h2>

  <p>
    Under <b>Hysteroscopy</b>, the fertility specialist looks inside the uterus to diagnose the reasons
    behind failed implantation, any congenital defects and space. A minimally invasive procedure, it is done
    either under general anesthesia.
  </p>

  <p>
    Evidence states Pre IVF / ICSI Hysteroscopy helps in ruling out undiagnosed polyps and improves the
    success. Some of the common hysteroscopy procedures done at <b>Dr. Rela Institute </b>include: &ndash;
  </p>

  <ul className="common_list">
    <li><b>Hysteroscopy Endometrial Biopsy</b></li>
    <li>Polypectomy</li>
    <li>Myomectomy (Sub Mucus)</li>
    <li>Septal resection &ndash; Uterine anomaly correction</li>
    <li>Tubal block removal by Cornual Catherization</li>
    <li>Metroplasty</li>
    <li>Endometrial resection</li>
    <li>Cervical stenosis &ndash; Dilatation &amp; resection</li>
  </ul>

  <h2 className={style.subHeading}>
    Myomectomy
  </h2>

  <p>
    <b>Myomectomy </b>is done for the patient suffering from uterine fibroids, usually for the benign or
    non-cancerous ones. It is a surgical procedure, done generally in the patients in reproductive age. It is
    conservative procedure done for infertile patients to ensure that the uterine is intact. This procedure
    can be done either through laparoscopy or open surgery based on the conditions of the patient and status
    of the fibroids.
  </p>

  <p>
    With the advancement of technology and techniques in this field, the myomectomy can be done as a day
    care procedure, subject to conditions.
  </p>

  <h2 className={style.subHeading}>
    Tubal Cannulation
  </h2>

  <p>
    <b>Tubal Cannulation</b> is done in the case of blocked fallopian tubes. This procedure clears the
    blockages, opening the fallopian tubes making them patent again. This gives a good chance for the
    patient to try natural conception, who otherwise shall require <b>IVF </b>/ ICSI. Success of this
    procedure depends on: &ndash;
  </p>

  <ul className="common_list">
    <li>Type and site of the block</li>
    <li>Health of the tube</li>
    <li>Age of the patient</li>
    <li>Presence of previous adhesions or surgeries</li>
  </ul>
</div>


      </div>
    </section>
  );
}
