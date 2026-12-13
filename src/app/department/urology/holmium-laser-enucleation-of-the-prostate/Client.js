import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'holmium-laser-enucleation-of-the-prostate'
const PAGE_NAME = 'Urology'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="urology"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/urology" />

{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Urology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Holmium Laser Enucleation of the Prostate (HoLEP)/Thulium Enucleation of Prostate(ThulEP)</h2>

{/* page contents here  */}
<p><b>HolEP/ThulEP</b> is a modern alternative to the standard <b><Link href="/department/urology/holmium-laser-enucleation-of-the-prostate">Transurethral Resection of the Prostate (TURP)</Link></b> procedure for bladder outflow obstruction due to prostate enlargement (BPH). It is a minimally invasive treatment for BPH done using laser.</p>

<h4>What does the procedure involve?</h4>
<p><b>HoLEP/ThulEP</b> may be performed under either a <b>spinal anaesthetic </b>or a full general anaesthetic. A telescope is placed through the penis to prostate, where a high-powered holmium/thulium laser is used to separate the obstructing prostate tissue from its surrounding capsule and to push it in large chunks into the bladder. An instrument called <b>morcellator </b>is then used through a telescope device to cut the prostate lobes into very small pieces which are then removed with a suction device from the bladder. Finally, a catheter is placed in the penis to drain the bladder overnight.</p>
<p>This tissue can be analysed to identify whether there was any evidence for cancerous change within the prostate. This differs from some other laser procedures which work by completely destroying the prostate tissue that is removed (called <b>ablation</b>).</p>

<h4>Who is it suitable for?</h4>
<p>It can be performed on men of any age with <b>urinary obstruction</b> caused by an enlarged prostate. It is particularly indicated in men with large prostates (over 60mls in size) and men on medications to thin the blood such as warfarin, aspirin or clopidogrel in whom it cannot be stopped.</p>

<h4>What are the advantages</h4>
<ul className='common_list'>
    <li>There is no upper size limit of prostate that can be operated upon &ndash; traditionally men with prostates over 100ml in size needed major open surgery which can now be done with minimally invasive technique of <b>HoLEP/ThulEP</b></li>
    <li>In the traditional TURP operation, complications from surgery sharply rise after 60 minutes of the operation time limiting the amount of tissue that can be removed. If done by laser technique there is no such restriction and more tissue can be removed thus benefiting patient in the long run</li>
    <li>There is often less bleeding than after a <b>TURP</b></li>
    <li>Discharge is often quicker than after TURP at 1-2 days</li>
    <li>The chance of recurrence requiring further surgery is very low</li>
    <li>Patients who are on blood thinning medications such as warfarin, aspirin and clopidrogel might sustain harm if the medication is stopped before TURP. These patients can have their prostate removed by <b>HoLEP </b>without having to stop these medications</li>
    <li>Rapid recovery</li>
    <li>Lower complication rate</li>
    <li>No metabolic or electrolyte complications</li>
    <li>Ability to destroy bladder stones if present</li>
</ul>

<h4>What are the disadvantages of HoLEP?</h4>
<p>The procedure takes slightly longer than a <b>TURP </b>and requires specialist training</p>
</div>

        </div>
    </section>
  )
}
