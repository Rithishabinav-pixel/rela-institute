import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Uterine Transplantation';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/uterine-transplantation" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Uterine Transplantation: Treatments &amp; Procedures
            </h1>
          </div>

          <h2 id="the-transplant-program" className={style.subHeading}>
            The Transplant Program
          </h2>
          <p>
            In such cases, uterine transplant remains the most viable option
            for having baby in which a healthy uterus from the donor can be
            transplanted into the patient&rsquo;s body and the embryo is
            transferred to the transplanted uterus in a women. It is
            generally advised after marriage to facilitate conception. The
            women should be in legal relation with partner before going into
            such major program. The donor should be less than 55yrs, healthy
            and with no comorbidities. As of today relative Donor is
            encouraged. The program consists of following steps
          </p>
          <ul className="common_list">
            <li>Evaluation of infertile couple</li>
            <li><b>IVF</b>/ICSI to create an embryo and freeze the same</li>
            <li>Donor selection and evaluation</li>
            <li><b>Uterus transplantation</b></li>
            <li><b>Immune suppression therapy</b></li>
            <li><b>Embryo Transfer</b></li>
            <li>Follow up for rejection</li>
          </ul>
          <p>
            This program is a lengthy process and takes at least 4 to six
            months min from IVF to go for embryo transfer. Women and family
            are given multiple counselling to understand and always adoption
            and surrogacy options were discussed.
          </p>

          <h2 id="other-indications" className={style.subHeading}>
            Other Indications for Uterine Transplant
          </h2>
          <p>
            Uterine transplant is also considered for women who have lost
            their uterus during delivery due to excessive postpartum
            bleeding, asherman syndrome where endometrium is scarred, and
            lost uterus for gynecological emergency or cancer.
          </p>
        </div>
      </div>
    </section>
  );
}
