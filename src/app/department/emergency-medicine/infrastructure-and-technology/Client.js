import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Emergency Medicine';
const DEPT_URL = "department/emergency-medicine"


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
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/emergency-medicine" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Infrastructure and Technology
    </h1>
    <p>
      Rela&rsquo;s Department of Emergency Medicine is ideally located in
      the Heart of the city and easily accessible by road and rail and
      metro services. We are at closest proximity to the airport. The
      department has designated triage, resuscitation areas, designated
      isolation bed in the emergency to receive high end septic &amp;
      infective patients. We also have the ideal decontamination room. Our
      patients can avail the video assisted-patient counselling suite.
    </p>

    <p>
      We are proud to have private examining enclosures well supported by
      24-hour advanced laboratory and radiological services round the
      clock, 24-hour pharmacy, minor procedure room, plaster rooms. Our
      designated Fast Track emergency to reduce patient waiting time is one
      of a kind and practically the most unique service we offer. Apart
      from these infrastructural facilities, we also have emergency
      dialysis unit and a world class round the clock liver services
      comparable to the best around the globe, making us the best critical
      care specialist in Chennai. Our facilities help keep up the quality
      of various procedures routinely performed by emergency physicians.
    </p>

    <p>
      The technology used at Rela&rsquo;s Department of Emergency Medicine
      has no parallel, as we use the latest, cutting edge technology to
      serve our patients in the fastest and the best way.
    </p>

    <ul className="common_list">
      <li>
        A Comprehensive Senior Multispecialty Trauma Team Capable of
        Handling Complex Polytrauma Patients.
      </li>
      <li>18 Bedded Emergency room with International Triaging System</li>
      <li>Fleet of 8 High Tech ambulances with advanced technology</li>
      <li>Dedicated Liver Emergency Care</li>
      <li>First Emergency room having an Operation theatre</li>
    </ul>
  </div>
</div>


      </div>
    </section>
  );
}
