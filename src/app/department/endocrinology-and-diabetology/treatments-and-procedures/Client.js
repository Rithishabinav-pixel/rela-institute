import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Endocrinology and Diabetology';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/endocrinology-and-diabetology" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Treatments &amp; Procedures
            </h1>
            <ul className="common_list">
              <li><b>Diabetes and diabetes related complications</b></li>
              <li>Inpatient diabetes management</li>
              <li>Transplant endocrinology and diabetology</li>
              <li>Metabolic disorders (like dyslipidemia, obesity)</li>
              <li>Pituitary and neuroendocrinology</li>
              <li>Thyroid and thyroid cancer</li>
              <li>
                Parathyroid disorders (calcium and phosphate related
                issues), Endocrine treatment for transgender
              </li>
              <li>Metabolic work up for kidney stones</li>
              <li><b>PCOS</b> and other hormone related causes for irregular cycle and menopause</li>
              <li>Hormonal reasons for male and female infertility</li>
              <li>Male and female hypogonadism</li>
              <li><b>Osteoporosis, Obesity</b></li>
              <li>
                Adrenal gland disorder (pheochromocytoma, adrenal
                insufficiency and cancer of adrenal gland)
              </li>
              <li>Hirsutism</li>
              <li>Short stature and its hormonal treatment</li>
              <li><b>Gynecomastia</b></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
