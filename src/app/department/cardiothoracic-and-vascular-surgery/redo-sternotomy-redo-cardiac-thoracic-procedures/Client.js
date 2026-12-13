import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'redo-sternotomy-redo-cardiac-thoracic-procedures'
const PAGE_NAME = 'Cardiothoracic and Vascular Surgery'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="cardiothoracic-and-vascular-surgery"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiothoracic-and-vascular-surgery" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Cardiothoracic and Vascular Surgery</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Redo Sternotomy/Redo Cardiac &amp; Thoracic Procedures</h2>

{/* page contents here  */}
<p>If a patient has to undergo the same procedure after few years of the surgery, then it is termed as &ldquo;Redo&rdquo; of the same procedure.</p>
<p>Redo Sternotomies or Redo Cardiac &amp; Thoracic Procedures require an excellent medical expertise and experience. It is referred after carefully assessing the patient&rsquo;s condition, diagnosis and involves advanced medical tools.</p>
<p>Redo Valve Surgery is done in the case of blocked grafts, failed valve repair, progressive valvular lesion, prosthetic valve dysfunction, valve thrombosis, prosthetic valve endocarditis.</p>
<p>Pediatric patients too undergo Redo Cardiac procedures, mostly owing to staged procedures. It means, the patient may have to undergo certain surgeries with the age, for the better functioning of the heart. It is also done in case of failed procedure earlier.</p>
<ul className='common_list'>
<li>Coronary Artery Bypass Grafting</li>
<li>Aortic Valve Replacements/ Repair</li>
<li>Mitral Valve Surgery</li>
<li>Redo Sternotomy/Redo Cardiac &amp; Thoracic Procedures</li>
<li>Minimally Invasive Cardiac Surgery (MICS)</li>
<li>Thoracic Endovascular Aortic Repair (TEVAR)</li>
</ul>
<ul className='common_list'>
<li>Aortic Aneurysm Surgery</li>
<li>Valve Sparing or Valve Repairing Surgery</li>
<li>Bentall Procedure</li>
<li>Lung Resection</li>
<li>Video Assisted Thoracoscopic Surgeries (VATS)</li>
<li>Decortication</li>
<li>Thoracic Trauma Surgery</li>
<li>Mediastinal Tumours</li>
<li>Atrial Septal and Ventricular Septal Defects Closure</li>
<li>PDA Ligation</li>
<li>Pacemaker Insertion &amp; Battery Change</li>
<li>Maze Procedure</li>
<li>Pulmonary Endarterectomy</li>
</ul>
</div>

        </div>
    </section>
  )
}
