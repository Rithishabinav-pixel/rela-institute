import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Liver Transplantation';
const DEPT_URL = "department/institute-of-liver-disease-transplantation"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-liver-disease-transplantation" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Domino Liver Transplant
    </h1>
    <p>
      A <b>domino liver transplant</b> involves a recipient needing liver receiving one from a donor with
      familial amyloidosis. The new liver helps the recipient improve his or her conditon. After receiving
      the healthy liver, the patient may suffer from amyloidosis, though this takes some time to show up,
      sometimes even 20 years.
    </p>
    <p>
      Doctors usually choose recipients about 60 years or above, who will not develop any symptoms before
      they die of natural causes. Once the transplant takes place, doctors usually monitor the donor for
      signs and symptoms of the transplant condition.
    </p>
  </div>

  <h2 className={style.subHeading}>
    WHY Rela Hospital
  </h2>

  <h3>Advantages/Expertise</h3>

  <p>
    At Rela Hospital, we believe that all suffering is curative. And so it is with{' '}
    <b>Domino Liver Transplant</b>. The founding belief at <b><Link href="/">Dr Rela Hospital</Link></b>,
    Chennai, India is that we must always be in a state of preparedness for all eventualities. To live that
    principle, our centre brings under its roof the best in this niche area from different corners of the
    world.
  </p>

  <p>
    Our liver specialists are internationally trained and can therefore perform surgeries of any complexity,
    and to perfection. This comes through particularly when we meet with <b>Domino liver transplant success</b>.
    Our outcomes of all procedures have always been impressive and though we don&rsquo;t bask in such
    successes, it&rsquo;s a nice feeling to know that we save precious lives. Day after day.
  </p>

  <p>
    Our multidisciplinary teams comprising surgeons,{' '}
    <b><Link href="/department/institute-of-cancer-centre/team">oncologists</Link></b>, <b>hepatologists</b>,
    <b> radiologists </b>and other specialists work together to rid you of this condition and improve the
    quality of your life after surgery. Our skills and techniques are international class, so we offer the
    kind of treatment technique that you would get in a good hospital anywhere abroad, at a fraction of the
    cost.
  </p>

  <p>
    We&rsquo;re on par with the rest of the world in our treatment methods and pre and post-operative care.
    We&rsquo;re also caring, think on our feet and are affordably priced.
  </p>

  <p>
    To know more about us and our techniques of performing <b>Domino liver transplantation in Chennai</b>,
    drop by or visit us at our hospital, Chrompet, Chennai, India. It will be a pleasure to introduce you to
    our role in <b>Domino liver transplant surgery in India</b>.
  </p>
</div>


      </div>
    </section>
  );
}
