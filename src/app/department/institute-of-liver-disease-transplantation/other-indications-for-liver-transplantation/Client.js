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
      Other Indications for Liver Transplantation
    </h1>
    <p>
      Liver transplantation in children is recommended to those who have severe liver damage due to
      acute liver failure, chronic liver failure or complications of cholestasis. In infants, the most
      common indication of liver transplantation is biliary atresia accounting for 50% of all paediatric
      liver transplants. Other indications leading to paediatric transplant include: hepatoblastoma,
      hepatocellular carcinoma and metabolic liver diseases such as: Propionic Acidemia, Wilson&rsquo;s
      Disease, Alagille Syndrome, Alpha 1 Antitrypsin Deficiency, Budd Chiari Syndrome, Criggler Najjar
      Syndrome, Primary Biliary Cholangitis etc&hellip;
    </p>
  </div>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="institute-of-liver-disease-transplantation" />

    </>
  );
}
