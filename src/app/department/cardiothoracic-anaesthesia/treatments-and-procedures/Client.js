import React from 'react';
import Link from 'next/link';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Cardiothoracic Anaesthesia';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiothoracic-anaesthesia" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Treatments &amp; Procedures
            </h1>
            <p>
              <Link href="/">Dr. Rela Hospital</Link>{' '}
              <b><Link href="/department/cardiothoracic-anaesthesia/team">Cardiothoracic anaesthesia team</Link></b>{' '}
              provide 24/7 services to a broad range of contemporary and
              novel procedures in the field of <b>Cardiothoracic surgery</b>.
            </p>
          </div>

          <h2 id="cardiothoracic-surgery" className={style.subHeading}>
            Cardiothoracic Surgery
          </h2>
          <ul className="common_list">
            <li>Coronary artery bypass grafting</li>
            <li><b>Complete heart valve repair/replacement</b></li>
            <li>Aortic dissection, Thoracic Aorta aneurysm repair</li>
            <li>
              Surgical closure of congenital heart defects (Atrial septal
              defect, Ventricular septal defect, Patent ductus arteriosus)
            </li>
            <li>
              Thoracic procedures like lobectomy, Pneumonectomy, Wedge
              resection of lung, etc.
            </li>
          </ul>

          <h2 id="interventional-cardiology" className={style.subHeading}>
            Interventional Cardiology
          </h2>
          <p>
            Apart from the aforementioned procedures, we also provide
            services in the field of interventional cardiology.
          </p>
          <ul className="common_list">
            <li><b>Device closure of congenital heart defects</b></li>
            <li>Coronary angioplasty</li>
            <li>Permanent pacemaker insertion</li>
            <li>Intra-aortic balloon pump placement</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
