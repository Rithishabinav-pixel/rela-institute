import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'elective-coronary-angiography-and-angioplasty'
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
<h2 className={style.subHeading}>Elective Coronary Angiography and Angioplasty</h2>

{/* page contents here  */}
<p>An elective <b>Coronary Angiography and Angioplasty</b> is done to diagnose and to treat the conditions related to heart and blood vessels. It is recommended if the patient complains about chest pain, discomfort or pain in jaw, neck and arms, sudden episodes of chest pain, abnormal results in heart stress tests, a heart valve problem, congenital <b>heart disease</b>. The elective angiography and <b>angioplasty </b>serve as preventive measures to save the heart from an impending heart attack or a stroke.</p>
<p>The <b>Coronary Angiogram procedure</b> is aided by an x-ray machine and a dye gets inserted into the blood vessels. The <b>x-ray</b> machine then takes the imaging of blood vessels and the expert would be able to view clogged arteries, if any. These images are called angiograms.</p>
<p>If the expert diagnoses clogged arteries, then an <b><Link href="/department/cardiology/primary-angioplasty">angioplasty </Link></b>would follow the angiogram. <b>Angioplasty or Percutaneous Coronary </b>Intervention is done under the local anaesthesia, in which a catheter gets inserted into the main artery through the thigh or arm. The balloon passed over the wire through the catheter then gets inflated opening the artery after which a medicated metal stent gets placed facilitating blood flow. The stent thus becomes the permanent part in the body and reduces the risk for further cardiac events.</p>
</div>

        </div>
    </section>
  )
}
