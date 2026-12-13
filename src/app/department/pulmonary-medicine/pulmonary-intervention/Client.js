import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'pulmonary-intervention'
const PAGE_NAME = 'Pulmonary Medicine'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="pulmonary-medicine"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/pulmonary-medicine" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Pulmonary Medicine</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Pulmonary Intervention</h2>

{/* page contents here  */}
<p><b>Endobronchial Ultrasound (EBUS)</b> is a cutting-edge, minimally invasive diagnostic procedure used to evaluate the lungs and surrounding structures, including lymph nodes, to detect lung cancer, infections, and inflammatory conditions such as sarcoidosis and pulmonary lymphoma.</p>

<h3>How EBUS Works?</h3>
<p>During the procedure, a flexible bronchoscope, equipped with an ultrasound probe, is inserted through the mouth or nose into the lungs. High-frequency sound waves generate real-time images of the airways, lymph nodes, and nearby tissues, helping doctors assess abnormalities seen in X-rays or CT scans. EBUS allows for tissue biopsies through a technique called <b>Transbronchial Needle Aspiration (TBNA)</b>, making it effective for both diagnosis and staging of lung cancer.</p>

<h3>Clinical Advantages</h3>
<ul className='common_list'>
    <li><b>Minimally Invasive</b>: No need for incisions or surgery, ensuring quicker recovery times.</li>
    <li><b>Accurate Diagnosis</b>: Provides detailed images and biopsy samples for precise diagnosis and staging of lung cancer, as well as identifying infections or inflammatory conditions.</li>
    <li><b>Outpatient Procedure</b>: Typically done under local anaesthesia with a short recovery period.</li>
</ul>
<p>At Dr. Rela Hospital, we utilize advanced EBUS technology to provide accurate diagnoses and effective treatment plans, ensuring the best possible outcomes for our patients. With 100+ procedures completed, our team is highly experienced in delivering precise results. Contact us to learn more or to schedule an appointment.</p>

</div>

        </div>
    </section>
  )
}
