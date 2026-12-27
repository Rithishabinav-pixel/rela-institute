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
      Monosegmental Liver Transplantation
    </h1>
  </div>

  <p>
    <b>Monosegmental liver transplant success</b> makes it a feasible option with a good level of graft
    survival is done in babies with symptoms of liver failure. Due to the paucity of little pediatric
    organ donors, reduced size liver transplantation has developed among children.
  </p>

  <p>
    Monosegmental liver transplantation is usually done in babies for several reasons. This is a
    challenge as the donor&rsquo;s liver has to be altered to fit the small size of an infant&rsquo;s
    body. This means that only someone with the requisite technical expertise can perform such a complex
    surgery.
  </p>

  <p>
    However, the difference between the weights of the donor and the recipient can restrict using this
    procedure, despite the left lobe being transplanted successfully.
  </p>

  <h3>WHY Rela Hospital</h3>

  <h3>Advantages/Expertise</h3>

  <p>
    No matter how sensitive and complex this procedure may be, Prof. Rela&rsquo;s healthcare facility at
    Chennai, the Dr. Rela Hospital, focuses on providing the highest level of liver care to children and
    adults. This hospital, dedicated entirely to liver care, responds to the needs of a variety of
    patients.
  </p>

  <p>
    This hospital is committed to being at international level in its techniques, infrastructural
    facilities and international level surgeons and other allied specialists. It functions from a
    sprawling 36-acre sprawl comprising 450 beds including 130 critical care beds, 14 theatres, modern
    labs and radiology centres.
  </p>

  <p>
    This institute is committed to providing expert-level care in all its various disciplines with extra
    focus on care for critical illness and multi-organ harvesting. One of the world&rsquo;s largest
    intensive care units dedicated to liver treatment is housed here. Additionally, its specialised care
    in all disciplines and its commitment to offer primary and secondary care at international standards
    are exemplary.
  </p>

  <p>
    Despite its many specialities, this hospital is known for its position in liver treatment,
    particularly complex surgeries like <b>Monosegmental liver transplantation in Chennai</b>.
  </p>

  <p>
    If you would like to know more about it or the fact that we are one of the few hospitals to do
    <b> Monosegmental liver transplant surgery in India</b>, please call <a href="tel:+914466667777"><b>+91 44 6666 7777</b></a> for
    an appointment
  </p>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="institute-of-liver-disease-transplantation" />

    </>
  );
}
