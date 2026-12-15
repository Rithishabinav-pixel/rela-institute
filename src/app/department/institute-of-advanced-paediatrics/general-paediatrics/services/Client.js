import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'General Paediatrics';

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
      <div className={`container section_container ${style.container}`}>
        <TreatmentSidebar
          mode="anchors"
          items={treatmentLinks}
          title={treatmentLinks[0].name}
        />

        <div className={style.content}>
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-advanced-paediatrics/general-paediatrics" />

          <div id="top">
            <h1 className={style.pageHeading}>
              General Paediatrics: Services
            </h1>
          </div>

          <h2 id="outpatient-department" className={style.subHeading}>Outpatient Department</h2>
          <ul className="common_list">
            <li>Well Baby Clinic</li>
            <li>Vaccination Clinic</li>
            <li>Asthma and Allergy Clinic</li>
            <li>High Risk New Born Clinic</li>
            <li>Child Developmental Clinic</li>
            <li>Nutritional Counselling</li>
            <li>Lactational Counselling Clinic</li>
            <li>Master Health Check up</li>
            <li>Genetic Counselling</li>
            <li>Adolescent Care</li>
            <li>Obesity Clinic</li>
          </ul>

          <h3 id="well-baby-clinic">Well Baby Clinic</h3>
          <p>
            It is specialized target-oriented health care set up clinic for children under 6 years.
            It deals with the total well-being of children and family and promotes, preventive,
            curative and rehabilitation, health service for children. It helps to monitor child
            growth and development, prevents disease through immunization, and also helps to
            provide proper nutritional advice for both the mother and the child.
          </p>

          <h3 id="vaccination-clinic">Vaccination Clinic</h3>
          <p>
            It is very important for new-born babies and children to get vaccinated against
            different diseases especially infectious diseases. Immunization and Vaccination
            Clinic offers a wide range of vaccination services to help protect and prevent
            against many common diseases which can be infected by virus and bacteria and
            causes serious or life-threatening sickness and sometimes may lead to lifelong
            health problems. We are providing regular vaccine as well optional vaccine.
          </p>

          <h3 id="high-risk-new-born-clinic">High Risk New Born Clinic</h3>
          <p>
            Some baby who have spent time in the neonatal intensive care unit (NICU), may be
            at risk for developmental difficulties.
          </p>
          <ul className="common_list">
            <li>Low birth weight</li>
            <li>Neonatal illness</li>
            <li>Infants who had severe respiratory distress</li>
          </ul>
          <p>
            Here we are providing regular evaluation of growth and development to prevent
            developmental disability.
          </p>

          <h3 id="nutritional-counselling">Nutritional Counselling</h3>
          <p>
            Adequate nutrition is fundamental to the growth and development of infants and
            children. Balanced and healthy diet strengthens your child&rsquo;s immune system,
            helps him or her maintain healthy weight, and aids in his or her brain and bone
            development.
          </p>

          <h3 id="lactational-counselling-clinic">Lactational Counselling Clinic</h3>
          <p>
            Lactation counselling is a procedure in which a therapist assists clients in
            overcoming various issues that affect their mental health. Counselling session
            can help you relax, calm your mind and manage the situation better. An
            experienced counsellor takes out time to listen to the issues in detail and
            counsels you on how to deal with the situation in a positive way.
          </p>

          <h3 id="genetic-counselling">Genetic Counselling</h3>
          <p>
            Genetic counselling involves talking about genetic condition with a health
            professional. It can help you understand more about an inherited condition
            and causes of it.
          </p>

          <h3 id="adolescent-care">Adolescent Care</h3>
          <p>
            Adolescence can be a tough time for teens and parents, as young people go
            through dramatic physical and emotional changes, seek to become independent,
            and sometimes turn to risky behavior&rsquo;s. An adequate, well-balanced diet.
            Maintain a normal body weight.
          </p>

          <h3 id="obesity-clinic">Obesity Clinic</h3>
          <p>
            An obesity clinic is a facility that helps people struggling with obesity
            through dietary and exercise plans.
          </p>

          <h3 id="master-health-check-up">Master Health Check up</h3>
          <p>
            Preventive healthcare focuses on your child&rsquo;s health by monitoring
            his/her development. It also helps in prevention and early detection of
            illness or diseases. It incorporates a thorough physical examination,
            Laboratory investigations and developmental &amp; behavioral assessment. It is
            important to undergo dental checkup in order to keep the teeth and gums
            healthy. Vision checkup gives early warning about potential eye problems. In
            addition, the parents can address any concerns they have about their child
            with Pediatrician.
          </p>
          <p>Program comprises of</p>
          <ul className="common_list">
            <li>Consultation</li>
            <li>Examination by Paediatrician</li>
            <li>Dental screening</li>
            <li>Vision screening</li>
            <li>Laboratory Services</li>
            <li>Blood group</li>
            <li>Complete Hemogram</li>
            <li>Urine Routine</li>
          </ul>
          <p>Additional tests will be done when clinically indicated.</p>

          <h3 id="child-developmental-clinic">Child Developmental Clinic</h3>
          <p>Services offered:</p>
          <ul className="common_list">
            <li>Developmentally Supportive Care</li>
            <li>Neurological Examination of High Risk Newborn (Hammersmith Method)</li>
            <li>
              Neuro Developmental Screening
              <ul className="common_list">
                <li>Denver</li>
                <li>Mchat</li>
                <li>Dassi</li>
                <li>Bsid-Iii</li>
              </ul>
            </li>
            <li>Early Stimulation /Intervention Program</li>
            <li>Physical Therapy</li>
            <li>Occupational Therapy</li>
            <li>Speech and Language Assessment And Therapy</li>
            <li>Neurobehavioral Assessment Behavioral Scale of Child</li>
          </ul>

          <h2 id="inpatient-department" className={style.subHeading}>Inpatient Department</h2>
          <ul className="common_list">
            <li>Paediatric general ward</li>
            <li>Private room</li>
            <li>Semi private room</li>
            <li>Deluxe room</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
