import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'chronic-total-occlusion-pci'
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
<h2 className={style.subHeading}>Chronic Total Occlusion PCI</h2>

{/* page contents here  */}
<p>A <Link href="/department/cardiology/chronic-total-occlusion-pci"><strong>Chronic Total Occlusion Percutaneous</strong> </Link>Coronary Intervention is done to clear blockages that have been present for more than 3 months, often a result of atherosclerosis. It is done in the case of completely blocked arteries and the duration of the procedure varies from patient to patient. This requires a greater expertise as the doctor uses both antegrade and retrograde approaches to reach to the blockage. After identifying the blockage, the expert <strong>cardiologist </strong>would insert catheter into the collateral vessels for entering the blocked artery. An inflated balloon then gets placed and blown up at the tip of the catheter facilitating a wide opening of the arteries for restoring blood flow and also place a stent.</p>

</div>

        </div>
    </section>
  )
}
