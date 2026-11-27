import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Radiation Oncology';
const DEPT_URL = "department/radiation-oncology"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/radiation-oncology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure & Technology
    </h1>
    <p>
      AT Rela&rsquo;s, our radiation therapy team frequently collaborates with
      leading manufacturers of radiation therapy equipment on research and
      development. As a result, we have early access to advanced radiation
      technology. Using this advanced technology enables a range of radiation
      therapy treatments for cancer. Our infrastructure is also incomparable
      to other hospitals in the region.
    </p>
  </div>

  <h3>Truebeam Linear Accelerator</h3>

  <ul className="common_list">
    <li>
      The TrueBeamTM System is an advanced radiotherapy system from
      Varian Medical Systems that has opened the door to new possibilities
      for the treatment of lung, breast, prostate, head, and neck as well as
      other cancers.
    </li>
    <li>
      It is designed to deliver more safest and most powerful cancer
      treatments with pinpoint accuracy and precision.
    </li>
    <li>
      It uniquely integrates advanced imaging and motion management
      technologies within a sophisticated and relaxing architecture that
      makes it possible for our radiation oncologists to offer treatments
      for patients more quickly while monitoring and compensating for tumor
      motion.
    </li>
  </ul>

  <h3>Brachytherapy</h3>

  <ul className="common_list">
    <li>
      Brachytherapy is a kind of local radiation therapy that is performed
      on a specific part of your body by placing radioactive material
      contained in seeds, ribbons, or capsules. It is also called internal
      therapy at times.
    </li>
    <li>
      This type of therapy allows the doctors to deliver high dosages of
      radiation to a more specific part of the body.
    </li>
    <li>
      This kind of therapy causes fewer side effects than any normal
      radiation therapy.
    </li>
  </ul>

  <p>The different types of brachytherapy are:</p>

  <ol className="common_list">
    <li>
      <b>Low-dose rate (LDR)</b> &ndash; LDR implants emit low doses of
      radiation for 1 to 7 days.
    </li>
    <li>
      <b>High-dose-rate (HDR)</b> &ndash; HDR implants emit high doses of
      radiation for 10 to 20 minutes. Treatment time varies from twice a day
      for up to five days to once a week for up to five weeks.
    </li>
    <li>
      <b>Permanent</b> &ndash; Radioactive implants emit radiation 24/7
      until there is no radiation left in them. The implants or the seeds,
      which are almost the size of grain remain in your body permanently.
    </li>
  </ol>
</div>


      </div>
    </section>
  );
}
