import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'primary-angioplasty'
const PAGE_NAME = 'Cardiac Sciences'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="cardiology"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/institute-of-cardiac-sciences" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Cardiology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Primary Angioplasty</h2>

{/* page contents here  */}
<h4>24x 7 With A Door to Balloon Time Of 30 -60 Minutes</h4>
<p><b>Primary Angioplasty</b> also known <b>Percutaneous Coronary Intervention</b> is a life-saving procedure which is usually done in the cases of acute myocardial infarction or heart attack in layman&rsquo;s terms. It treats blocked <b>coronary arteries</b>, and restores immediate blood flow to the heart. Under local <b>anaesthesia</b>, a catheter gets inserted into the main artery through the thigh or arm. The balloon passed over the wire through the catheter then gets inflated opening the artery after which a medicated metal stent gets placed facilitating blood flow. The stent thus becomes the permanent part in the body and reduces the risk for further cardiac events.</p>
<p>Since, every second counts in saving the life during a heart attack, this facility is available 24&times;7 and we ensure performing it within 30 to 60 minutes, soon after suffering from it.</p>
</div>

        </div>
    </section>
  )
}
