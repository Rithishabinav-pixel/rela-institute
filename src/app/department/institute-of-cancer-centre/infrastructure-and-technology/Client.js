import React from 'react';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Institute of Cancer Centre';
const DEPT_URL = "department/institute-of-cancer-centre"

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-cancer-centre" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Infrastructure and Technology
            </h1>
          </div>

          <h3>TRUE BEAM</h3>
          <p>
            The TrueBeam™ System is an advanced radiotherapy system from Varian
            Medical Systems that has opened the door to new Possibilities for
            treating lung, breast, prostate, head and neck and other cancers.
            It is designed to deliver more safest and most powerful cancer
            treatments with pinpoint accuracy and precision. It uniquely
            integrates advanced imaging and motion management technologies
            within a sophisticated and relaxing architecture that allows our
            radiation oncologists to quickly offer treatments for patients
            while monitoring and compensating for tumour motion.
          </p>

          <h3>PET-CT</h3>
          <p>
            Positron Emission Tomography (PET) scan is an imaging test that
            can help reveal the metabolic or biochemical function of
            patients&rsquo; tissue and organs for early detection and
            accurate cancer staging. It uses a radioactive drug(tracer) to
            show both normal and abnormal metabolism of the tracer in
            diseases before the disease shows up on other imaging tests such
            as computerised tomography (CT) and magnetic resonance imaging
            (MRI). This way, it helps the oncologists to accurate analysis of
            cancer treatment and follow-up accurately.
          </p>

          <h3>Mammogram</h3>
          <p>
            A mammogram is an X-ray of the breast which enable our
            oncologists to find the early onset of breast cancer at the
            earliest, even when there are no symptoms. It is further used for
            screening by the departments to detect and diagnose breast
            disease in women with breast problems such as a lump, pain or
            nipple discharge. Suppose the patients are pregnant and have a
            medical history or prior surgeries. In that case, they are
            expected to inform doctors and radiologists before screening as
            it exposes patients to fewer doses of ionising radiation.
          </p>
        </div>
      </div>
    </section>
  );
}
