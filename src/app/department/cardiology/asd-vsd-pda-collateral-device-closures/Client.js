import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'asd-vsd-pda-collateral-device-closures'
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
<h2 className={style.subHeading}>ASD/VSD/PDA/Collateral Device Closures</h2>

{/* page contents here  */}
<p><strong><Link href="/department/cardiology/asd-vsd-pda-collateral-device-closures">Atrial Septal Defect (ASD)</Link></strong>, <strong>Ventricular Septal Defect (VSD)</strong> and <strong>Patent Ductus Arteriosus (PDS)</strong> are congenital birth defects diagnosed in children but can be found in grownups at a later stage. Under these conditions, the blood flows from left side of the heart to the right, mounting a lot of workload on the heart.</p>
<p><strong>Advanced closure methods</strong> with the help of catheters also known as <strong>device closures</strong> come in handy in treating these life-threatening ailments without going for an open-heart surgery. In this technique, a catheter gets inserted via groin and then guided to the heart. After reaching the defect, an umbrella like device gets placed on the defect. The device not only corrects the blood flow but closes the defect over a period of time.</p>

</div>

        </div>
    </section>
  )
}
