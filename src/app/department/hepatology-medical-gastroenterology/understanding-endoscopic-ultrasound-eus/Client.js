import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Hepatology & Medical Gastroenterology';
const DEPT_URL = "department/hepatology-medical-gastroenterology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/hepatology-medical-gastroenterology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Understanding Endoscopic Ultrasound (EUS)
    </h1>
    <p>
      <b>Advanced Diagnosis &amp; Treatment for Digestive Diseases</b>
    </p>
    <p>
      <b><Link href="/doctor/dr-mohamed-bilal-azam">Dr. Mohamed Bilal Azam</Link></b><br />
      Consultant Gastroenterologist &ndash; EUS &amp; Therapeutic Endoscopy<br />
      Dr. Rela Institute &amp; Medical Centre
    </p>
  </div>

  <h2 className={style.subHeading}>
    What is Endoscopic Ultrasound (EUS)?
  </h2>

  <p>Endoscopic Ultrasound (<b>EUS</b>) is an advanced medical procedure that combines:</p>

  <p>
    <b>Endoscopy</b> &ndash; a flexible tube with a camera inserted through the mouth<br />
    <b>Ultrasound</b> &ndash; sound waves that create detailed images of internal organs
  </p>

  <p>This allows doctors to see *very detailed images of the digestive tract and nearby organs from inside the body*.</p>

  <p>Unlike regular scans, EUS can closely examine:</p>

  <ul className="common_list">
    <li>Pancreas</li>
    <li>Bile ducts</li>
    <li>Liver</li>
    <li>Gallbladder</li>
    <li>Lymph nodes</li>
    <li>Digestive tract wall</li>
  </ul>

  <p>EUS also allows doctors to *perform procedures and biopsies during the same examination*.</p>

  <h2 className={style.subHeading}>
    Why is EUS Done?
  </h2>

  <p>Your doctor may recommend EUS to diagnose or treat conditions involving the digestive system.</p>

  <p>Common reasons include</p>

  <ul className="common_list">
    <li>Evaluation of <b>pancreatic diseases</b></li>
    <li>Detecting <b>tumors or cancers</b></li>
    <li>Investigating <b>unexplained abdominal pain</b></li>
    <li>Checking <b>bile duct blockage or jaundice</b></li>
    <li>Evaluating <b><Link href="/articles/gallbladder-stones-causes-symptoms-types-and-treatment">gallstones</Link> or bile duct stones</b></li>
    <li>Assessing <b>liver diseases</b></li>
    <li>Investigating <b>digestive tract swelling or lumps</b></li>
  </ul>

  <p>Organs That Can Be Examined with EUS</p>

  <p>EUS can evaluate several organs located near the digestive tract.</p>

  <ul className="common_list">
    <li>Pancreas</li>
    <li>Bile duct</li>
    <li>Gallbladder</li>
    <li>Liver</li>
    <li>Stomach and duodenum</li>
    <li>Lymph nodes around the abdomen</li>
  </ul>

  <p>This makes EUS one of the *most precise tools for diagnosing abdominal diseases*.</p>

  <h2 className={style.subHeading}>
    Procedures That Can Be Done Using EUS
  </h2>

  <p>EUS is not only a diagnostic test&mdash;it can also treat several conditions.</p>

  <h3>1. EUS-Guided Biopsy (FNA/FNB)</h3>
  <p>A small needle is used to obtain tissue samples from:</p>
  <ul className="common_list">
    <li>Pancreatic masses</li>
    <li>Liver lesions</li>
    <li>Lymph nodes</li>
    <li>Other abdominal tumors</li>
  </ul>
  <p>This helps confirm diagnosis <b>without surgery</b>.</p>

  <h3>2. EUS-Guided Biliary Drainage</h3>
  <p>Used when bile ducts are blocked and <b>ERCP cannot be performed</b>.</p>
  <p>
    Example:<br />
    Bile duct obstruction due to <b>pancreatic cancer</b>
  </p>
  <p>A stent can be placed to <b>relieve jaundice and restore bile flow</b>.</p>

  <h3>3. EUS-Guided Choledochoduodenostomy</h3>
  <p>A minimally invasive procedure to create a passage between:</p>
  <ul className="common_list">
    <li>Bile duct</li>
    <li>Duodenum</li>
  </ul>
  <p>This allows bile to drain internally using a <b>metal stent</b>.</p>

  <h3>4. EUS-Guided Pancreatic Interventions</h3>
  <p>EUS helps manage:</p>
  <ul className="common_list">
    <li>Pancreatic tumors</li>
    <li>Pancreatic cysts</li>
    <li>Pancreatic duct problems</li>
  </ul>

  <h3>5. EUS-Guided Liver Biopsy</h3>
  <p>EUS can safely obtain <b>tissue samples from the liver</b> through the stomach or intestine.</p>
  <p>Benefits:</p>
  <ul className="common_list">
    <li>Less pain</li>
    <li>More accurate sampling</li>
    <li>Access to both liver lobes</li>
  </ul>

  <p>Real Clinical Examples from Our Centre</p>
  <p>At <b>Dr. Rela Institute &amp; Medical Centre</b>, EUS is used to perform advanced procedures.</p>
  <p><b>Case Example</b></p>
  <p>A patient with <b>pancreatic head cancer</b> developed:</p>
  <ul className="common_list">
    <li>Bile duct blockage (jaundice)</li>
    <li>Duodenal obstruction</li>
  </ul>
  <p>Using <b>EUS-guided techniques</b>, doctors successfully performed:</p>
  <ul className="common_list">
    <li>Biliary metal stent placement</li>
    <li>Duodenal stent placement</li>
  </ul>
  <p>This relieved symptoms and restored digestive flow <b>without major surgery</b>.</p>

  <h2 className={style.subHeading}>
    Advantages of EUS
  </h2>

  <ul className="common_list">
    <li>Minimally invasive</li>
    <li>Highly accurate diagnosis</li>
    <li>Early detection of cancer</li>
    <li>Allows biopsy during the same procedure</li>
    <li>Can perform therapeutic procedures</li>
    <li>Faster recovery compared to surgery</li>
  </ul>

  <h2 className={style.subHeading}>
    What to Expect During the Procedure
  </h2>

  <ul className="common_list">
    <li>The procedure is usually done under <b>sedation</b></li>
    <li>A flexible endoscope is passed through the mouth</li>
    <li>The test usually takes <b>30&ndash;60 minutes</b></li>
    <li>Most patients go home <b>the same day</b></li>
  </ul>

  <h2 className={style.subHeading}>
    Is EUS Safe?
  </h2>

  <p>EUS is generally a <b>very safe procedure</b> when performed by trained specialists.</p>
  <p>Complications are rare but may include:</p>
  <ul className="common_list">
    <li>Bleeding</li>
    <li>Infection</li>
    <li>Pancreatitis (rare)</li>
  </ul>
  <p>Your doctor will explain all risks before the procedure.</p>

  <h2 className={style.subHeading}>
    EUS Services Available
  </h2>

  <p>At <b>Dr. Rela Institute &amp; Medical Centre</b></p>
  <ul className="common_list">
    <li>Diagnostic EUS</li>
    <li>EUS-guided biopsy (FNA/FNB)</li>
    <li>EUS biliary drainage</li>
    <li>EUS choledochoduodenostomy</li>
    <li>EUS pancreatic interventions</li>
    <li>EUS-guided liver biopsy</li>
  </ul>

  <h2 className={style.subHeading}>
    Consultation
  </h2>

  <p>
    <b>Dr. Mohamed Bilal Azam</b><br />
    Consultant Gastroenterologist<br />
    Special interest in EUS &amp; Advanced Endoscopic Interventions
  </p>
  <p>Dr. Rela Institute &amp; Medical Centre</p>
  <p>Early diagnosis saves lives. Advanced endoscopy allows precise treatment with minimal discomfort.</p>
</div>


      </div>
    </section>
  );
}
