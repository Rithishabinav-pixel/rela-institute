import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

const PAGE_NAME = 'Liver Transplantation';
const DEPT_URL = "department/institute-of-liver-disease-transplantation"


export default function Client() {


  return (
    <>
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
      Swap Liver Transplant
    </h1>
  </div>

  <h2 className={style.subHeading}>
    Overview
  </h2>

  <p>
    A patient needing a healthy liver but cannot find one that&rsquo;s compatible with the recipient
    normally has no other option but to undergo <b>swap liver transplantation</b>. Until recently, any
    organs including the liver that was required for transplantation, was generally provided by the
    relatives of a brain-dead donor.
  </p>

  <p>
    Through this method of liver transplantation, many patients have a chance to live and return to a
    state of healthy and normal activity. With advancements in surgical techniques and more effective
    drugs, <Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">liver transplantation</Link> has
    become more successful. These factors have also contributed to giving the patient a higher
    post-operative survival rate while also increasing his quality of life.
  </p>

  <p>
    The success of <b><Link href="/department/nephrology">kidney transplantations</Link></b> gave a fillip
    to swap liver transplantations. Now, it is commonly used to save the lives of patients requiring
    healthy livers.
  </p>

  <h2 className={style.subHeading}>
    The Swap Liver Transplantation Method
  </h2>

  <p>
    This method of <b>liver transplantation</b> works well when the living related donor&rsquo;s liver is
    incompatible with that of the recipient. In such cases, a swapping of donors between two pairs of
    people is possible.
  </p>

  <p>
    In this method, there is a very easy give and take understanding between these two pairs of people,
    where each pair comprises a giver and a taker. Each pair gets a healthy liver that they are compatible
    with. According to Indian law, this method is only allowed when donors are near relatives.
  </p>

  <h2 className={style.subHeading}>
    WHY Rela Hospital
  </h2>

  <h2 className={style.subHeading}>
    Advantages/Expertise
  </h2>

  <p>
    With cutting edge technology, many experienced <b><Link href="/department/institute-of-liver-disease-transplantation/team">liver specialists</Link></b> and
    allied staff, the Dr. Rela Hospital, Chennai, India, has helped to bring cheer in the lives of
    patients with chronic liver ailments. Right from diagnosing the extent of liver damage to pinpointing
    the best solution for the patient&rsquo;s liver disease, Rela Hospital has been at the forefront of
    curing all kinds of liver ailments and disease.
  </p>

  <p>
    Swap liver transplant may seem like a complex surgery to many. But at Rela Hospital, our collective
    expertise in this field has brought us quick and proven <b>swap liver transplant success</b>.
  </p>

  <p>
    Our internationally trained hepatologists now have experienced eyes to spot <b>swap liver transplant
    indications</b>, which quickens the pace of treatment and alleviates the suffering of patients.
  </p>

  <p>
    With our continual success rate in this niche area, we are recognized for our mastery in <b>swap
    liver transplantation in Chennai</b>. We are hopeful for the day when our medical centre will be
    known as the No. 1 hub for <b>swap liver transplant surgery in India</b>.
  </p>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="institute-of-liver-disease-transplantation" />

    </>
  );
}
