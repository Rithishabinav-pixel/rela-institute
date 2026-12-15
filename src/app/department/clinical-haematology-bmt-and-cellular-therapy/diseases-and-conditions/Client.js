import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Clinical Hematology, BMT and Cellular Therapy';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/clinical-haematology-bmt-and-cellular-therapy" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Clinical Hematology, BMT and Cellular Therapy: Diseases &amp; Conditions
            </h1>
          </div>

          <h2 id="diseases-and-conditions" className={style.subHeading}>Diseases and Conditions</h2>

          <h3 id="who-can-benefit">Who Can Benefit From Us?</h3>
          <p>Patients experiencing any of the following should consult our specialists:</p>
          <ul className="common_list">
            <li>Anaemia, thrombocytopenia, pancytopenia</li>
            <li>High or abnormal WBC counts</li>
            <li>Prolonged bleeding, easy bruising, or frequent nosebleeds</li>
            <li>Family history of blood disorders</li>
          </ul>
          <p>Conditions we commonly treat:</p>
          <ul className="common_list">
            <li>Nutritional anaemia (iron, B12, folate deficiency)</li>
            <li>Bleeding disorders and clotting disorders (including haemophilia, von Willebrand disease)</li>
            <li>Young thrombophilia</li>
            <li>Polycythemia</li>
            <li>Hemolytic anaemias (thalassemia, sickle cell disease)</li>
            <li>ITP and platelet function disorders</li>
            <li>Aplastic anaemia (inherited and acquired)</li>
            <li>Hemophagocytic lymphohistiocytosis</li>
          </ul>

          <h3 id="hemato-oncology-care">Hemato-Oncology Care</h3>
          <ul className="common_list">
            <li>Acute lymphoblastic leukemia (ALL)</li>
            <li>Acute myeloid leukemia (AML)</li>
            <li>Myeloproliferative neoplasms (CML, CLL, myelofibrosis)</li>
            <li>Hodgkin&rsquo;s and Non-Hodgkin&rsquo;s lymphomas</li>
            <li>Multiple myeloma</li>
          </ul>

          <h2 id="services" className={style.subHeading}>Services</h2>
          <ul className="common_list">
            <li>Evaluation and management of all benign and malignant blood disorders</li>
            <li>Personalised, painless bone marrow diagnostic procedures</li>
            <li>Tumour board review for all newly diagnosed malignancies</li>
            <li>Chemotherapy as per international standard protocols</li>
            <li>Comprehensive diagnosis and management of haemophilia</li>
            <li>Antenatal care for hematological conditions, including prenatal diagnosis of genetic disorders</li>
            <li>Treatment of paediatric and adult hematologic malignancies (leukemia, lymphoma, MDS)</li>
            <li>Specialised clinics for anaemia, multiple myeloma, and inherited bone marrow failure syndromes</li>
            <li>
              Stem cell transplantation for lymphoid and myeloid malignancies:
              <ul className="common_list">
                <li>Autologous HSCT</li>
                <li>Allogeneic HSCT</li>
                <li>Haploidentical HSCT</li>
                <li>Matched related and unrelated HSCT</li>
              </ul>
            </li>
            <li>
              Palliative and hospice care for patients with special needs
              <br />
              Advanced Immunotherapy, including CAR-T Cell Therapy
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
