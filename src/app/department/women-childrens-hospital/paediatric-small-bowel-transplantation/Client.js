import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = "Women & Children's Hospital";
const DEPT_URL = "department/women-childrens-hospital"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/women-childrens-hospital" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Paediatric Small Bowel Transplantation
    </h1>
    <p>
      The <b>small intestine</b> is the most important part of the digestive
      system, as it breaks down food into smaller particles, which the body
      absorbs to create eneregy. It is also essential for absorption of vital
      nutrients, minerals and vitamins. <b>Intestinal failure</b> can develop
      when a person&apos;s small intestine does not provide the necessary
      long-term nutrition needed to sustain a normal life. This can either
      happen due to shortening of the intestinal length from previous
      operations involving removal of large portions of small intestines or
      due to failure of absorptive mechanisms within the intestine, with a
      normal length. Intestinal failure leads to need for additional
      long-term nutrition to be delivered through large veins in the body.
      This is called &lsquo;<b>total parenteral nutrition&rsquo; (TPN)</b>.
    </p>
  </div>

  <p>
    Patients with irreversible intestinal failure may require all or most of
    their nutrients and calories through TPN, which is given through
    catheter placed in the arm, neck, groin or chest. Patients on TPN may
    live for many years, but long-term use of TPN can result in serious
    complications, such as repeated infections, clotting of the large blood
    vessels, electrolyte imbalances, liver damage and micronutrient
    deficiences. So although TPN sustains life in the short to mid-term,
    long-term use can lead to various complications, thereby reducing the
    lifespan of the patient. These TPN feeds are better done at{' '}
    <Link href="/">highly specialist hospitals</Link>, as they will be more
    experienced in reducing the risk of line infections and delaying the
    long-term complications of TPN.
  </p>

  <p>
    A small bowel (intestinal) transplant is an operation to replace a
    shrotened or non-functioning small bowel with a healthy bowel from a
    donor. In some instances, other organs such as liver, pancreas, stomach
    or large bowel are transplanted along with the small bowel transplant.
    When the operation involves more than small bowel, it is called as
    multivisceral transplant (MVT). The liver is included as part of small
    bowel transplant when there is long-term damage to the liver from the
    total parenteral nutrition leading to scarring of the liver (fibrosis or
    cirrhosis). The pancreas is included as it attaches to the small bowel
    and thereby including it makes the operation technically less
    challenging. Stomach and large bowel are included depending on if there
    has been damage to these organs from previous operations the patient
    might have had.
  </p>

  <p>
    <b>Small bowel and multivisceral transplant</b> are highy specialised
    operations that are only carried out in a small number of specialist
    centres Worlwide. They are not commonly perfomed, although the number of
    procedures carried out has increased in recent years. The small bowel
    for transplant mostly comes from the deceased (cadaveric) donor, but
    needs extensive matching to avoid/reduce the risk of rejection. Hence the
    waiting time for small bowel transplant can be longer, until which time
    the patient continues on TPN feeds. In some instances, the small bowel
    can be obtained from the living donor, but due to the risk to the donor,
    these are not commonly performed worlwide.
  </p>

  <p>
    Not all patients with intestinal failure are suitable for small bowel
    transplant. Due to the complexity of the procedure, only some patients
    may be considered following a rigorous assessment. The assessment
    bascially involves review by a multidisciplinary team involving
    physician, surgeon, anaesthetist, nutrition specialist, endoscopist and
    others.
  </p>

  <p>
    The main aim of a small bowel or a multi-visceral transplant is to
    improve both the quality and the length of patient&apos;s life. Following
    a <b>successful small bowel transplant</b>, the patient will be able to
    start eating a week following the transplant, initially in small amounts
    and subsequently increased depending on the recovery of the transplanted
    bowel. They will need multiple medications in the initial period, which
    will reduce over a period of time. The patient will need regular
    surveillance of their small bowel with endoscopy to ensure there is no
    rejection. In a minority of patient, the small bowel transplant might not
    completely make them independent on oral diet, so they may need part of
    their nutrition through line feeds. Over a period of time, this may
    change depending on the adaptation of the small bowel.
  </p>

  <p>
    After the small bowel transplant, the patient will need medications to
    prevent rejection of the transplanted bowel. These are the{' '}
    <Link href="/articles/immunosuppressants-and-their-role-in-organ-transplantation/">
      immunosuppression
    </Link>{' '}
    medications which reduce the immunity and prevent the body from
    rejecting the organs. These need to be taken lifelong. Although these
    medications does add the risk of infections or developing cancers, the
    risk far outweighs the benefit of living with life threatening
    intestinal failure and TPN.
  </p>
</div>


      </div>
    </section>
  );
}
