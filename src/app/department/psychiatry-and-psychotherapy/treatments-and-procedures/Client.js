import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Psychiatry and Psychotherapy';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/psychiatry-and-psychotherapy" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Psychiatry and Psychotherapy: Treatments &amp; Procedures
            </h1>
          </div>

          <h2 id="management-and-treatment-of" className={style.subHeading}>
            Management and Treatment of
          </h2>
          <ul className="common_list">
            <li>
              Organic, including symptomatic, mental disorders (dementia,
              delirium, other mental disorders due to brain damage.
            </li>
            <li>
              <b>De-addiction psychiatry.</b>
            </li>
            <li>
              Schizophrenia, schizotypal, schizoaffective disorders and
              delusional disorders.
            </li>
            <li>
              Mood (affective) disorders (depressive disorders, bipolar
              affective disorders).
            </li>
            <li>
              Neurotic, stress-related and somatoform disorders (anxiety
              disorders, obsessive-compulsive disorders, acute stress
              reaction, post-traumatic stress disorder and adjustment
              disorder).
            </li>
            <li>
              Behavioural syndromes associated with physiological
              disturbances and physical factors (eating disorders,
              non-organic sleep disorders, sexual dysfunction not caused by
              the organic disorder).
            </li>
            <li>
              <b>Disorders of adult personality and behavior.</b>
            </li>
            <li>
              Child psychiatry (Mental Retardation, Autism, <b>ADHD</b>,
              Behavioural And Emotional Disorder)
            </li>
            <li>
              <b>Geriatric psychiatry.</b>
            </li>
            <li>Cognitive Behaviour Therapy</li>
            <li>Mindfulness Based Therapies</li>
            <li>Multi &ndash; Organ Transplant Psychological Services</li>
            <li>Psycho oncology Services</li>
            <li>Counselling for Infertility</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
