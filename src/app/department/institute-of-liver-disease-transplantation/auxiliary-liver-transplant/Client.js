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
      Auxiliary Liver Transplantation
    </h1>
    <p>
      <b>Auxiliary Partial Orthotopic Liver Transplantation</b> (A-OLTX) is a procedure wherein a portion of
      the original liver is removed surgically, while the rest is left in its original place. This procedure
      gives the patient temporary support until the donor&rsquo;s liver recovers after which immunosuppression
      is withdrawn.
    </p>
  </div>

  <h2 className={style.subHeading}>
    The Auxiliary Partial Orthotopic Liver Transplantation (A-OLTX) Process
  </h2>

  <p>
    This procedure involves surgically removing a part of the{' '}
    <Link href="/department/institute-of-liver-disease-transplantation/living-donor-liver-transplantation">
      liver of a healthy donor
    </Link>{' '}
    and attaching it to the recipient&rsquo;s diseased one. The liver belonging to the donor continues to stay
    intact until the organ recovers. When it does, the diseased liver is removed.
  </p>

  <p>
    Many hospitals that conduct cutting edge{' '}
    <b>
      <Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">
        liver transplantation surgery
      </Link>
    </b>{' '}
    perform this procedure regularly, thus making it easy for children to be recipients when required. In
    fact, it is also used to treat those patients with acute liver failure wherein their diseased livers are
    given enough time to recover.
  </p>

  <p>
    Traditional liver transplantation calls for patients to be on{' '}
    <Link href="/articles/immunosuppressants-and-their-role-in-organ-transplantation">immunosuppressant medications</Link> for the rest of their
    lives. However, A-OLTX patients need not. Once a section of the donor&rsquo;s liver is attached to the
    patient&rsquo;s failing one, the former helps to clear the patient&rsquo;s system of toxins and prevent
    brain injury in the recovery period.
  </p>

  <p>
    Once the patient&rsquo;s original liver recovers, the donor&rsquo;s liver generally withers away.
    Consequently, many patients are also well enough to stop taking immunosuppressant medications.
  </p>

  <p>
    This procedure suits children very well as it helps their livers regenerate to the highest level
    possible. Young adults too can benefit from this procedure.
  </p>

  <h2 className={style.subHeading}>
    <b>The Recovery Phase</b>
  </h2>

  <p>
    <b>Post-auxiliary liver transplantation</b>, the patient is required to visit the hepatologist about
    twice a week for the next three months. After this period, the patient&rsquo;s primary doctor might see
    the patient, though the hepatologist will continue to see the patient once a month for the rest of the
    first year after surgery.
  </p>

  <p>
    In ideal conditions, the hepatologist and the transplant surgeon monitor the progress of the patient by
    taking blood exams. They also discuss the patient&rsquo;s progress with the primary doctor.
  </p>

  <p>
    After the first year after surgery, the patient&rsquo;s follow-up care is initiated. Should the patient
    ever require emergency care, he can be quickly discharged after being given it. Once home, he or she
    should follow-up on his progress with the transplant doctor within a couple of days of being discharged
    from hospital.
  </p>

  <h2 className={style.subHeading}>
    Prognosis for Auxiliary Liver Transplantation Recovery
  </h2>

  <p>
    Eighty-eight per cent of all patients undergoing <b>auxiliary liver transplantation</b> survive the
    operation when checked a year later. However, this figure depends on whether the patient was at home
    when the surgery took place or in a hospital&rsquo;s intensive care unit.
  </p>

  <p>
    Five years after surgery, the survival rate falls to 75%. However, in recent times, these survival rates
    have been improving due to the use of better-quality immunosuppressive medications and surgeons
    adeptness to perform this procedure. Another factor that contributes to better surgery outcomes is the
    patient&rsquo;s keenness to adhere to the post-transplantation schedule set out for him.
  </p>

  <p>
    If a patient develops fever within the first year of surgery, he or she is admitted to the hospital.
    Those who cannot take the prescribed immunosuppressive medicines due to vomiting should also be admitted
    to the hospital.
  </p>

  <p>
    Those patients who suffer from fever after completing a year of surgery and who are no longer taking
    immunosuppression medication can be seen as outpatients on a case-to-case basis.
  </p>

  <h2 className={style.subHeading}>
    Possible Complications Post-Surgery
  </h2>

  <p>Certain problems may arise after surgery, which would help patients to be prepared with. These are:</p>

  <ul className="common_list">
    <li>Infected T-tube site</li>
    <li>Dislodged T-tube</li>
    <li>Leaking bile</li>
    <li>Biliary stenosis</li>
    <li>Infections such as viruses like Herpes, Cytomegalovirus, fungal and bacterial</li>
    <li>Diabetes</li>
    <li>High blood pressure</li>
    <li>High cholesterol</li>
  </ul>

  <h2 className={style.subHeading}>
    Self-Care at Home
  </h2>

  <p>Self-care at home involves attention in various aspects of the patient&rsquo;s life, such as:</p>

  <h4>Exercise and mobility</h4>

  <p>
    Home care after this surgery involves the basic building up of endurance to perform small tasks of daily
    life. Patients may need help with walking and care should be taken so that their lungs are kept healthy
    and they do not contract pneumonia.
  </p>

  <h4>Diet</h4>

  <p>
    Diet may begin with ice chips, then he can progress to clear liquids and lastly to solids. Post-recovery,
    patients should eat well-balanced meals, and after three to six months of self-care at home, the patient
    can consider getting back to work, if it is approved by his primary transplant doctor.
  </p>

  <h4>Increasing immunity</h4>

  <p>
    For better survival of the liver and to prevent his body from rejecting the new one, the patient must
    continue to take medications lifelong. This will raise his immunity level and keep him free of
    infections.
  </p>

  <h2 className={style.subHeading}>
    WHY Rela Hospital
  </h2>

  <h4>Advantages/Expertise</h4>

  <p>
    Though this isn&rsquo;t a new phenomenon in liver transplantation surgery, yet innovations in the past
    three decades have made it more focused and cutting edge in approach. This has led to great{' '}
    <b>auxiliary liver transplant success</b>, an experience you will face when you come to the Dr. Rela
    Hospital, Chrompet, Chennai, India.
  </p>

  <p>
    Known for its high success rate in this niche area, this medical centre offers you its best team of
    surgeons and support staff for the most complicated cases in liver transplantation. With the help of
    modern diagnostic methods, the team here can <b>auxiliary liver transplant indications</b> in time before
    the case can become complicated.
  </p>

  <p>
    Over the years, this centre&rsquo;s has found success in so many cases of auxiliary liver transplantation
    that it is now better known as the place to go to for{' '}
    <b>auxiliary liver transplantation in Chennai</b>.
  </p>

  <p>
    Highly acclaimed for its proficiency in this field, it compares well with specialist hospitals who are
    also known for successfully performing <b>auxiliary liver transplant surgery in India</b>.
  </p>

  <p>
    To know more about this surgery or to meet with our specialists, please make an appointment on{' '}
    <a href="tel:+914466667777">+91 44 6666 7777</a>
  </p>
</div>


      </div>
    </section>
  );
}
