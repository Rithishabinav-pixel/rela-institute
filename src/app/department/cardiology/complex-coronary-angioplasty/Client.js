import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'complex-coronary-angioplasty'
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
<h2 className={style.subHeading}>Complex Coronary Angioplasty with Advanced Imaging Technology (IVUS &amp; OCT)</h2>

{/* page contents here  */}
<p>The <strong>cardiac procedures</strong> have undergone major technological advancements in the recent years helping the medical fraternity in much faster and accurate diagnosis. <strong><Link href="/department/cardiology/complex-coronary-angioplasty">Complex Coronary Angioplasty</Link></strong> with Imaging Technology is one such invention that is greatly aiding the medical experts.</p>
<p><b>IVUS:</b> Known as <strong>Intravascular Ultrasound</strong>, IVUS is usually recommended to determine the amount of plaque build-up in epicardial coronary artery. A specially designed catheter with a tiny ultrasound probe attached to computerized ultrasound equipment gets inserted into the coronary arteries. The IVUS not only provides a complete understanding of the regression and progression of <strong>artherosclerotic </strong>lesions but also helps the expert take stock of hidden plaque or atheroma. This procedure comes in diagnosing patients with restenosis.</p>
<p><b>Intravascular OCT:</b></p>
<p>Intravascular Optical Coherence Tomography helps in examining coronary arteries and this procedure offers high resolution of the blocked tubes. It can in fact help the expert doctor in differentiating between fibrous, lipid-rich or calcified plaque. It also provides other detailed information during angioplasty helping the cardiologist to decide upon the type of stent implantation especially in the patients suffering from restenosis.</p>

</div>

        </div>
    </section>
  )
}
