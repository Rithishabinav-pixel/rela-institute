import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'diagnostic-cardiac-catheterisation'
const PAGE_NAME = 'Cardiology'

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
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiology" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Cardiology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Diagnostic Cardiac Catheterisation</h2>

{/* page contents here  */}
<p><strong><Link href="/department/cardiology/diagnostic-cardiac-catheterisation">Cardiac Catheterisation</Link></strong> is a diagnostic procedure to treat various <strong>cardiovascular </strong>conditions. Under this procedure a long, thin catheter gets inserted into the body via groin, arm or neck to locate narrowed or blocked arteries, measure oxygen and pressure, to check the functioning of right and left ventricles, to extract a tissue from the heart, diagnosing congenital heart ailments and also to study defects in <strong>heart valves</strong>.</p>
<p>It is also often used as a part of angiogram and <strong>angioplasty </strong>for interventional purposes.</p>

</div>

        </div>
    </section>
  )
}
