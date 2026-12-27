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
      Research
    </h1>
  </div>

  <h2 className={style.subHeading}>
    Clinical Research
  </h2>

  <p>
    <b>Safety of liver Transplantation</b>
    <br />
    <b>Liver transplantation</b> is a complex surgical procedure. Continuing research from around the
    world has greatly improved the safety and success of this operation. Our current areas of research
    are the role of portal haemodynamics in recipient and donor surgery, methods of improving outcomes of
    &lsquo;small for size&rsquo; transplants, transplanting the very small infants and the role of <Link href="/department/institute-of-liver-disease-transplantation">auxiliary
    liver transplantation</Link> in selected liver diseases.
  </p>

  <p>
    <b>Vascular resection for HPB Tumors</b>
    <br />
    Most patients with tumors of the bile duct and pancreas involving surrounding blood vessels are
    considered incurable and never offered surgery. Surgery in these cases is challenging because of the
    complex anatomy in the hepatic hilum. Our current research suggests that radical resection of these
    tumors along with the involved blood vessels and immediate careful reconstruction of the blood supply
    to the liver provides a chance of cure for these patients.
  </p>

  <h2 className={style.subHeading}>
    Basic Research
  </h2>

  <p>
    <b>Liver Regeneration</b>
    <br />
    <Link href="/department/institute-of-liver-disease-transplantation/scientific-publications">Modern
    liver transplantation and liver surgery</Link> is based on the unique phenomenon of liver
    regeneration. There is still little clarity regarding the factors that initiate, propagate and
    terminate the regeneration process. Better understanding of these factors has the potential to
    radically improve the safety of liver surgery for transplant patients, donors and for patients with
    liver tumors. Our research is focused on understanding the mechanics of liver regeneration and the
    role of milieu modification in controlling the process.
  </p>

  <p>
    <b>Biliary Atresia</b>
    <br />
    Biliary atresia is the most common cause of cholestatic liver disease in children. When diagnosed
    early (within 2months of birth), a majority will improve with a minor operation called
    &lsquo;Portoenterostomy&rsquo;. If diagnosis is delayed, liver transplantation is the only chance of
    survival for these children. Our research is investigating the etiopathogenesis of biliary atresia
    and its progression to end stage liver disease. We will be looking into these at cellular and
    molecular levels using histopathology, immunohistochemistry and immunofluorescence. We are
    collaborating on this project with Cincinnati Children&rsquo;s Hospital Medical Centre, Ohio USA.
  </p>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="institute-of-liver-disease-transplantation" />

    </>
  );
}
