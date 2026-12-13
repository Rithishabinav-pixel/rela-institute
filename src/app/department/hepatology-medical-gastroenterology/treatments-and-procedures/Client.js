import React from 'react';
import Link from 'next/link';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Medical Gastroenterology';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/hepatology-medical-gastroenterology" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Medical Gastroenterology: Treatments &amp; Procedures
            </h1>
            <p>
              Our specialists at the gastroenterology department at Dr. Rela’s
              Institute and Medical Center have in-depth experience treating
              patients with digestive health disorders affecting the
              gallbladder, liver, small intestine, and other parts of the
              digestive system. Our team of doctors works together to identify
              the most effective treatment approach for each patient.
            </p>
            <p>
              At Dr. Rela’s Institute, we provide appropriate care for a wide
              range of gastroenterological conditions. You can contact us to
              book an appointment for a consultation. Our specialists will
              assess your condition and determine the most suitable treatment
              for your needs.
            </p>
          </div>

          <h2 id="what-are-the-conditions-treated" className={style.subHeading}>
            What are the conditions treated?
          </h2>
          <p>
            Our gastroenterology specialists evaluate and treat a range of
            digestive health conditions, including the following:
          </p>

          <h3 id="abdominal-pain">Abdominal Pain</h3>
          <p>
            Abdominal pain is common and can range from a mild stomach ache
            that settles quickly to severe or persistent pain that lasts for
            weeks or months. Seek medical advice if the pain is severe,
            persistent, or makes movement difficult. It is especially
            important to seek assessment if abdominal pain occurs with any of
            these symptoms:
          </p>
          <ul className="common_list">
            <li>Bloody stools</li>
            <li>Fever</li>
            <li>Unexplained weight loss</li>
            <li>Yellowing of the skin or eyes</li>
            <li>Unusual tenderness when touching the abdomen</li>
            <li>Abdominal swelling</li>
            <li>Nausea and vomiting</li>
          </ul>

          <h3 id="achalasia">Achalasia</h3>
          <p>
            Achalasia is a rare disorder that makes it difficult for food and
            liquids to pass from the oesophagus (the swallowing tube connecting
            the mouth to the stomach) into the stomach. It usually occurs when
            the nerves in the oesophagus do not function properly. The
            oesophagus may gradually become enlarged and lose its ability to
            move food into the stomach. Food can collect in the oesophagus and
            may sometimes be regurgitated into the mouth. Although there is no
            definitive cure for achalasia, treatment can help manage symptoms.
            Depending on the individual case, treatment may include
            endoscopic procedures. Symptoms may include:
          </p>
          <ul className="common_list">
            <li>Difficulty swallowing food or liquids</li>
            <li>Heartburn</li>
            <li>Respiratory complications, including pneumonia</li>
            <li>Weight loss</li>
            <li>Frequent chest pain</li>
            <li>Regurgitation of food or saliva</li>
          </ul>

          <h3 id="adrenoleukodystrophy">
            Adrenoleukodystrophy (ALD)
          </h3>
          <p>
            Adrenoleukodystrophy (ALD) is an inherited condition that damages
            the myelin sheath, the protective covering that insulates nerve
            cells in the brain. The body has difficulty breaking down
            very-long-chain fatty acids (VLCFAs), which can then build up in
            the brain, adrenal glands, and nervous system. There are different
            forms of ALD. X-linked ALD is the most common form and is caused by
            a change in a gene on the X chromosome. It generally affects males
            more severely.
          </p>

          <h3 id="alcoholic-hepatitis">Alcoholic hepatitis</h3>
          <p>
            Alcoholic hepatitis is inflammation of the liver associated with
            heavy or prolonged alcohol consumption. It does not develop in
            every person who drinks heavily, but continued alcohol use after a
            diagnosis can increase the risk of serious liver damage and other
            life-threatening complications. Stopping alcohol consumption is
            an important part of management; medical support may be needed to
            do this safely. Symptoms can include yellowing of the skin and
            whites of the eyes, fluid accumulation in the abdomen, loss of
            appetite, fatigue, weakness, and kidney problems.
          </p>

          <h3 id="ampullary-cancer">Ampullary Cancer</h3>
          <p>
            Ampullary cancer is a rare cancer that develops in the ampulla of
            Vater, the area where the bile duct and pancreatic duct meet and
            empty into the small intestine. As the disease progresses, it may
            affect nearby structures. Treatment depends on the stage and
            individual circumstances and may involve major surgery to remove
            the tumour and some surrounding tissue. Possible symptoms include:
          </p>
          <ul className="common_list">
            <li>Yellowing of the skin and eyes</li>
            <li>Abdominal pain</li>
            <li>Bleeding from the rectum</li>
            <li>Fever</li>
            <li>Nausea and vomiting</li>
            <li>Unexplained weight loss</li>
          </ul>

          <h3 id="amyloidosis">Amyloidosis</h3>
          <p>
            Amyloidosis is a group of rare conditions in which abnormal
            proteins called amyloid build up in organs and tissues, affecting
            their normal function. The heart, kidneys, liver, and digestive
            tract may be affected. Amyloid can be formed from different
            proteins, and the type of amyloidosis depends on the protein
            involved and the underlying cause.
          </p>
          <p>
            Some forms of amyloidosis are associated with other diseases, and
            treating the underlying condition may help manage them. Other
            forms can be serious and require specialist care.
          </p>
          <p>
            Treatment depends on the type of amyloidosis and the organs
            involved. It may include medicines such as chemotherapy or other
            targeted treatments to reduce amyloid production and control
            symptoms. In selected cases, an organ or stem-cell transplant may
            be considered.
          </p>

          <h2 id="procedures" className={style.subHeading}>
            Procedures
          </h2>
          <p>
            Depending on your symptoms and clinical assessment, your
            gastroenterologist may recommend specific investigations or
            procedures to diagnose or treat a gastrointestinal condition. The
            following are some procedures used in gastroenterology.
          </p>

          <h3 id="barium-swallow">Barium Swallow</h3>
          <p>
            A barium swallow is an imaging test that uses X-rays to examine the
            upper gastrointestinal tract, including the oesophagus, the back
            of the mouth, and the throat. Fluoroscopy, a type of X-ray that
            shows movement in real time, may also be used. During the test, the
            patient swallows a liquid containing barium, which helps the
            structures being examined appear more clearly on X-ray images.
          </p>
          <p>
            A barium swallow can help investigate symptoms such as vomiting,
            abdominal pain, unexplained weight loss, or difficulty swallowing.
            It can help identify problems affecting the oesophagus and
            pharynx. Your doctor may recommend this test when conditions such
            as the following are suspected:
          </p>
          <ul className="common_list">
            <li>Cancers of the pharynx, head, neck, or oesophagus</li>
            <li>Ulcers</li>
            <li>Hiatal hernia</li>
            <li>Muscle disorders</li>
            <li>Structural abnormalities, such as pouches or growths</li>
            <li>Achalasia</li>
            <li>Gastro-oesophageal reflux disease (GERD)</li>
          </ul>

          <h3 id="upper-gi-endoscopy">Upper GI Endoscopy</h3>
          <p>
            Upper gastrointestinal (GI) endoscopy is a procedure used to
            examine and, in some cases, treat conditions affecting the upper
            digestive tract. This includes the oesophagus, stomach, and
            duodenum (the first part of the small intestine). The procedure
            uses a long, flexible tube called an endoscope, which has a light
            and a camera at its tip. The endoscope is gently passed through the
            mouth and into the oesophagus, stomach, and duodenum. Images from
            the camera are displayed on a monitor, allowing the doctor to
            examine the lining of these organs.
          </p>
          <p>
            Upper GI endoscopy may be used to investigate symptoms or
            conditions such as:
          </p>
          <ul className="common_list">
            <li>Strictures or blockages</li>
            <li>Bleeding in the upper GI tract</li>
            <li>Unexplained weight loss</li>
            <li>Chest pain</li>
            <li>Tumours, which may be cancerous or non-cancerous</li>
            <li>Coeliac disease</li>
            <li>Infections in the upper GI tract</li>
            <li>Difficulty swallowing</li>
          </ul>

          <h3 id="colon-cancer-screening-and-colonoscopy">
            Colon Cancer Screening and Colonoscopy
          </h3>
          <p>
            Colonoscopy is a procedure used to examine the inside of the rectum
            and colon for polyps, cancer, and other abnormalities. It is
            performed using a flexible tube with a camera. During the
            procedure, the doctor may take tissue samples for biopsy. Certain
            polyps or abnormal growths can also be removed during the
            examination, when appropriate.
          </p>

          <h3 id="endoscopic-retrograde-cholangiopancreatography">
            Endoscopic Retrograde Cholangiopancreatography (ERCP)
          </h3>
          <p>
            Endoscopic retrograde cholangiopancreatography (ERCP) is a
            procedure used to diagnose and treat problems involving the bile
            ducts, gallbladder, liver, and pancreas. It combines endoscopy and
            X-ray imaging. The doctor guides an endoscope through the mouth,
            oesophagus, and stomach into the duodenum. A thin tube is then
            passed through the endoscope and contrast dye is introduced into
            the relevant ducts so they can be seen on X-ray images.
          </p>
          <p>ERCP may help investigate or treat:</p>
          <ul className="common_list">
            <li>Causes of abdominal pain</li>
            <li>Causes of yellowing of the skin and eyes</li>
            <li>Leaks from the pancreatic or bile ducts</li>
            <li>Tumours</li>
            <li>Stones or blockages in the bile ducts</li>
            <li>Infections in the bile ducts</li>
          </ul>

          <h2 id="winding-up" className={style.subHeading}>
            Winding Up
          </h2>
          <p>
            Gastrointestinal symptoms should not be ignored, particularly when
            they are persistent, severe, or accompanied by other concerning
            signs. Timely medical assessment can help identify the cause and
            ensure that appropriate care is started.
          </p>
          <p>
            If you are looking for specialist gastroenterology care, the team
            at Dr. Rela Institute and Medical Centre can assess your condition
            and discuss suitable diagnostic and treatment options. Contact us
            to book an appointment with our specialists.
          </p>
        </div>
      </div>
    </section>
  );
}
